/**
 * 命运骰模板
 *
 * 传统的 d20 检定，对照固定的结果区间。用户设定或角色都可以掷骰；
 * 结果是 `strict` —— 一个具有约束力的结果，外加一段简短的叙事约束，
 * GM 应当照此处理。
 *
 * 区间：
 *   1          — 严重受挫
 *   2–7        — 受挫
 *   8–13       — 混合 / 不确定
 *   14–19      — 有利
 *   20         — 关键机遇
 *
 * 骰子脚本 API（参见编辑器中的 Dice API 参考）：
 *   - `context.dice.register({ id, label, notation, actors, resolution, help?, resolve })`
 *     在发现阶段调用一次；`notation` 在检定时声明。
 *   - 在 `resolve()` 内部，冻结的掷骰上下文从 VM 全局变量读取：
 *     `context.dice.roll(notation)`、`context.actor`、`context.priorAttempts`。
 *     这里没有 `attempt` 参数 —— `resolve()` 不接收任何参数。
 */
context.dice.register({
  id: "fate_die",
  label: "Fate Die",
  notation: "1d20",
  actors: ["persona", "character"],
  resolution: "strict",
  help: "Fate d20: 1 critical setback, 2-7 setback, 8-13 mixed, 14-19 favorable, 20 critical opportunity.",
  resolve: function () {
    var r = context.dice.roll("1d20");
    var total = r.total;

    var outcome, constraint, degree;
    if (total === 1) {
      outcome = "Critical Setback";
      constraint = "The worst possible outcome occurs, with compounding complications.";
      degree = "-2";
    } else if (total <= 7) {
      outcome = "Setback";
      constraint = "The action fails or introduces a serious complication.";
      degree = "-1";
    } else if (total <= 13) {
      outcome = "Mixed / Uncertain";
      constraint = "The action succeeds at a cost, or the situation escalates unpredictably.";
      degree = "0";
    } else if (total <= 19) {
      outcome = "Favorable";
      constraint = "The action succeeds as intended.";
      degree = "+1";
    } else {
      outcome = "Critical Opportunity";
      constraint = "The action succeeds flawlessly, granting an unexpected advantage.";
      degree = "+2";
    }

    return {
      faces: r.faces,
      modifier: r.modifier,
      subtotal: r.subtotal,
      total: total,
      final: { total: total, outcome: outcome, degree: degree, constraint: constraint },
    };
  },
});
