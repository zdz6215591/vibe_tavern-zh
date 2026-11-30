/**
 * 对话记忆系统
 * 角色会记住此前提到过的兴趣
 */
(() => {
  if (context.chat.messageCount < 10) return;

  const last = context.chat.lastMessage.toLowerCase();

  // 检测提到的爱好
  const hobbies = ['reading', 'gaming', 'cooking', 'sports', 'art', 'music'];
  const mentioned = hobbies.filter(h => last.includes(h));

  if (mentioned.length > 0) {
    context.character.personality += ", remembers {{user}}'s interest in " + mentioned.join(' and ');
    context.character.scenario += ' {{char}} shows interest in ' + mentioned.join(' and ') + ' topics.';
  }

  // 检测偏好表达
  if (last.includes('favorite') || last.includes('love') || last.includes('like')) {
    context.character.personality += ", attentive to {{user}}'s preferences and opinions";
  }
})();
