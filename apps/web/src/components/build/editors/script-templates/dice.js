/**
 * 骰子投掷器
 * 响应最新一条用户消息中的 /roll 命令。
 *
 * 支持的语法：
 *   /roll d20              — 单颗骰子
 *   /roll 3d6              — 多颗骰子
 *   /roll 1d20+5           — 带 +/- 修正值
 *   /roll 2d20 adv         — D&D 优势（取最高）
 *   /roll 2d20 dis         — D&D 劣势（取最低）
 *
 * 结果按消息缓存 —— 重新生成时返回相同的点数。
 * 输出会作为系统消息注入，在追踪面板中对 LLM 可见。
 */
(() => {
  const text = context.chat.lastMessage || '';
  const cmd = /\/roll\s+(\d+)?\s*d\s*(\d+|%)\s*([+-]\d+)?\s*(adv|dis|advantage|disadvantage)?/gi;
  const matches = [...text.matchAll(cmd)];
  if (matches.length === 0) return;

  // 每消息稳定缓存 —— 相同的输入消息 ⇒ 重新生成时得到相同的掷骰结果
  const cacheKey = 'roll_' + text.length + '_' + text.slice(-32);
  let results = context.state.get(cacheKey);

  if (!Array.isArray(results)) {
    results = [];
    for (const m of matches) {
      const count = parseInt(m[1] || '1', 10);
      const sidesRaw = m[2];
      const sides = sidesRaw === '%' ? 100 : parseInt(sidesRaw, 10);
      const mod  = m[3] ? parseInt(m[3], 10) : 0;
      const mode = (m[4] || '').toLowerCase();

      if (sides < 2 || count > 100 || count < 1) continue;

      const rolls = [];
      for (let i = 0; i < count; i++) rolls.push(context.randomInt(1, sides));

      let kept = rolls.slice();
      let note = '';
      const isAdv = mode === 'adv' || mode === 'advantage';
      const isDis = mode === 'dis' || mode === 'disadvantage';

      if ((isAdv || isDis) && rolls.length >= 2) {
        // 取最高（adv）或最低（dis）；其余丢弃
        const picked = isAdv ? Math.max(...rolls) : Math.min(...rolls);
        const pickedIdx = rolls.indexOf(picked);
        kept = [picked];
        const dropped = rolls.filter((_, i) => i !== pickedIdx);
        note = ' (' + (isAdv ? 'advantage' : 'disadvantage') + ', dropped ' + dropped.join(', ') + ')';
      }

      const sum = kept.reduce((a, b) => a + b, 0) + mod;
      const modStr = mod > 0 ? '+' + mod : (mod < 0 ? String(mod) : '');
      const formula = count + 'd' + sidesRaw + modStr;
      const keptStr = kept.join(kept.length > 1 ? ' + ' : '');

      results.push({ formula, keptStr, sum, note });
    }
    context.state.set(cacheKey, results);
  }

  if (results.length > 0) {
    const line = results
      .map(r => '🎲 ' + r.formula + ' → ' + r.sum + '   [' + r.keptStr + ']' + r.note)
      .join('  ·  ');
    context.chat.injectMessage('[骰子] ' + line, 'system');
  }
})();
