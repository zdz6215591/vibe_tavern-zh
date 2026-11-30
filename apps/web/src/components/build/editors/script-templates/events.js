/**
 * 动态场景事件
 * 根据最新消息中的关键词触发变化
 */
const last = context.chat.lastMessage.toLowerCase();

// 地点相关事件
if (last.includes('restaurant') || last.includes('cafe')) {
  context.character.scenario += ' The cozy establishment has ambient sounds of clinking dishes and soft music.';
  context.character.personality += ', notices and comments on the atmosphere around them';
}
if (last.includes('park') || last.includes('outside')) {
  context.character.scenario += ' They are outdoors with natural surroundings and fresh air.';
  context.character.personality += ', observant of nature and weather';
}

// 里程碑事件
if (context.chat.messageCount === 10) {
  context.character.scenario += ' Suddenly, their phone rings with an unexpected call.';
}

// 关键词触发
if (last.includes('secret')) {
  context.character.personality += ', becomes mysterious when secrets are mentioned';
  context.character.scenario += ' {{char}} becomes slightly more thoughtful.';
}
