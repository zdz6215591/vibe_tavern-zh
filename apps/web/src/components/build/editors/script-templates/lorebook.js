/**
 * 动态世界书系统
 * 角色根据关键词揭示背景故事
 */
const last = context.chat.lastMessage.toLowerCase();

// 奇幻/魔法设定
if (last.includes('magic') || last.includes('spell') || last.includes('wizard')) {
  context.character.personality += ', knowledgeable about magical arts and ancient spells';
  context.character.scenario += ' {{char}} has studied magic for years and can sense magical energies.';
}

// 历史设定
if (last.includes('war') || last.includes('battle') || last.includes('soldier')) {
  context.character.personality += ', haunted by memories of past conflicts';
  context.character.scenario += ' {{char}} served in the Great War and bears visible and invisible scars.';
}

// 地点设定
if (last.includes('forest') || last.includes('woods')) {
  context.character.personality += ', deeply connected to nature and forest spirits';
  context.character.scenario += ' {{char}} spent their youth in the Whispering Woods, learning druidic ways.';
}

// 秘密设定 —— 只在建立一定信任后才启用
if (context.chat.messageCount > 15) {
  if (last.includes('secret') || last.includes('hidden') || last.includes('truth')) {
    context.character.personality += ', keeper of ancient secrets that could change everything';
    context.character.scenario += ' {{char}} knows the truth about the Sundering, but speaks of it only in whispers.';
  }
}
