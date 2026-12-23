// 岛上能玩的地方。加一个新活动 = 建一个文件夹 + 在这里加一行。
//   id 对上 island/layout.js 里的房子；load() 给出 enter(ctx)；还没重做的先用 page 打开旧页面。
export const PLACES = [
  { id: 'tavern', name: '大话酒馆', prefix: 'T', load: () => import('./tavern/index.js') },
  { id: 'bell', name: '德国心脏病', prefix: 'B', load: () => import('./bell/index.js') },
  { id: 'holdem', name: '德州扑克', prefix: 'H', page: 'holdem' },
  { id: 'spell', name: '出包魔法师', prefix: 'Y', load: () => import('./spell/index.js') },
  { id: 'spy', name: '谁是卧底', prefix: 'U', page: 'undercover' },
];
export const placeOf = (id) => PLACES.find((p) => p.id === id);
