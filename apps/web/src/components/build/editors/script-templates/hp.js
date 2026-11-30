/**
 * HP 追踪器
 * 带伤害/治疗结算的持久化生命值系统
 */
const hp = context.state.get('hp', 100);
const last = context.chat.lastMessage.toLowerCase();
let newHp = hp;

// 受到伤害
if (last.includes('hit') || last.includes('attack')) {
  const dmg = Math.floor(Math.random() * 15) + 5;
  newHp = Math.max(0, hp - dmg);
  context.state.set('hp', newHp);
  context.character.personality += '\n[HP] ' + newHp + '/100 (took ' + dmg + ' damage)';
}

// 治疗
if (last.includes('heal') || last.includes('potion')) {
  const heal = Math.floor(Math.random() * 20) + 10;
  newHp = Math.min(100, hp + heal);
  context.state.set('hp', newHp);
  context.character.personality += '\n[HP] ' + newHp + '/100 (healed ' + heal + ')';
}

// 濒危状态
if (newHp <= 20 && newHp > 0) {
  context.character.scenario += ' {{char}} is badly wounded and struggling to stay standing.';
}
if (newHp === 0) {
  context.character.scenario += ' {{char}} has collapsed from their injuries.';
}
