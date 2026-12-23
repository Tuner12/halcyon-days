import { slowNet } from '../core/assets.js';
// 岛上能玩的地方。加一个新活动 = 建一个文件夹 + 在这里加一行。
//   id 对上 island/layout.js 里的房子；load() 给出 enter(ctx)。
export const PLACES = [
  { id: 'tavern', name: '大话酒馆', prefix: 'T', load: () => import('./tavern/index.js') },
  { id: 'bell', name: '德国心脏病', prefix: 'B', load: () => import('./bell/index.js') },
  { id: 'holdem', name: '德州扑克', prefix: 'H', load: () => import('./holdem/index.js') },
  { id: 'spell', name: '出包魔法师', prefix: 'Y', load: () => import('./spell/index.js') },
  { id: 'spy', name: '谁是卧底', prefix: 'U', load: () => import('./spy/index.js') },
];
export const placeOf = (id) => PLACES.find((p) => p.id === id);
// 岛上闲下来时，一家一家把代码先取好，走到门口不用等
const idle = (fn) => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 4000 }) : setTimeout(fn, 300));
if (!slowNet()) setTimeout(() => { let i = 0; const next = () => i < PLACES.length && idle(() => PLACES[i++].load().catch(() => {}).then(() => setTimeout(next, 700))); next(); }, 9000);
