// 同一桌人换着玩不同的游戏，不用重开房间。
// 房间号 = 游戏首字母 + 四位桌号（盲咒 YK7Q2、德州 HK7Q2……桌号 K7Q2 不变）。
// 房主换游戏时，在桌号频道上留一条“现在去 X 游戏、房间号是 …”；同桌的人不管停在哪个游戏页，收到就跟过去，
// 晚到或拿着旧链接进来的人也会被带到现在这一桌。房主身份跟着走：新房间也由他开。
// 用法（每个游戏进房以后调一次）：joinParty({ game: 'tavern', room: ROOM, isHost })
import { partyLink, myId } from './net.js?v=20261205221844';

export const GAMES = [
  { id: 'yaoshan', prefix: 'Y', name: '盲咒', icon: 'assets/hp/icon-64.png' },
  { id: 'holdem', prefix: 'H', name: '德州扑克', icon: 'assets/council/icon-64.png' },
  { id: 'tavern', prefix: 'T', name: '大话酒馆', icon: 'assets/tavern/logo-64.webp' },
  { id: 'bazaar', prefix: 'B', name: '德国心脏病', icon: 'assets/bazaar/logo-64.webp' },
  { id: 'undercover', prefix: 'U', name: '谁是卧底', icon: 'assets/undercover/logo-64.webp' },
];
const FRESH = 6 * 3600e3; // 超过 6 小时的去向不再理会
const root = new URL('../', import.meta.url);
const asParam = () => new URLSearchParams(location.search).get('as');

export const gameOf = (room) => GAMES.find((g) => g.prefix === room[0]);
export const roomFor = (gameId, room) => GAMES.find((g) => g.id === gameId).prefix + room.slice(1);
export function urlFor(gameId, room) {
  const u = new URL(`games/${gameId}/`, root);
  u.searchParams.set('room', room);
  const as = asParam(); if (as) u.searchParams.set('as', as);
  return u.href;
}

let link = null;
export async function joinParty({ game, room, isHost }) {
  if (!room || room.length !== 5) return null;
  const town = new URLSearchParams(location.search).get('town'); // 从小岛走进来的：换游戏就是回岛上走去别家
  if (town) return backToIsland(town, game);
  const base = room.slice(1);
  let moving = false;
  const go = (g, r) => { if (moving) return; moving = true; document.documentElement.classList.add('party-moving'); location.href = urlFor(g, r); };
  try {
    link = await partyLink(base, (m) => {
      if (!m || !m.room || !m.game || m.room === room || Date.now() - (m.at || 0) > FRESH) return;
      if (!GAMES.some((g) => g.id === m.game)) return;
      go(m.game, m.room);
    });
  } catch { return null; }
  // 房主进了房间就把“这桌在这儿”留下；别人收到的是同一个房间号，不会动
  if (isHost) link.announce({ game, room, at: Date.now(), by: myId() });
  if (isHost) mountButton(game, room, (to) => {
    const r = roomFor(to, room);
    const as = asParam();
    (as ? sessionStorage : localStorage).setItem(`${to}-host-${r}`, '1');
    link.announce({ game: to, room: r, at: Date.now(), by: myId() });
    setTimeout(() => go(to, r), 350); // 给消息一点时间发出去
  });
  return link;
}

function backToIsland(town, game) {
  const u = new URL('./', root); u.searchParams.set('town', town); u.searchParams.set('from', game); const as = asParam(); if (as) u.searchParams.set('as', as);
  for (const a of document.querySelectorAll('a.tb-name')) a.href = u.href;
  const bar = document.querySelector('.tb-right'); if (!bar || bar.querySelector('.party-btn')) return null;
  const b = document.createElement('a'); b.className = 'ib party-btn'; b.href = u.href; b.setAttribute('aria-label', '出去'); b.dataset.tip = '出去';
  b.innerHTML = `<img src="${new URL('assets/v2/i-door.webp', root).href}" alt="" style="width:30px;height:30px;object-fit:contain">`; bar.append(b); return null;
}

// 顶栏右边加一枚“换游戏”的招牌钮，点开挂下来一块木牌，列出别的游戏
function mountButton(current, room, onPick) {
  const bar = document.querySelector('.tb-right');
  if (!bar || bar.querySelector('.party-btn')) return;
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'ib party-btn'; btn.setAttribute('aria-label', '换游戏'); btn.dataset.tip = '换游戏';
  btn.innerHTML = `<img src="${new URL('assets/logo-site.png', root).href}" alt="">`;
  const menu = document.createElement('div');
  menu.className = 'party-pick'; menu.setAttribute('role', 'menu');
  menu.innerHTML = GAMES.filter((g) => g.id !== current).map((g) =>
    `<button type="button" role="menuitem" data-g="${g.id}"><img src="${new URL(g.icon, root).href}" alt="" onerror="this.style.visibility='hidden'">${g.name}</button>`).join('');
  const set = bar.querySelector('#btnSet');
  bar.insertBefore(btn, set || null);
  document.body.append(menu);
  const place = () => { const r = btn.getBoundingClientRect(); menu.style.top = `${r.bottom + 10}px`; menu.style.right = `${Math.max(8, innerWidth - r.right - 6)}px`; };
  const close = () => { if (!menu.classList.contains('on')) return; menu.classList.remove('on'); menu.classList.add('out'); };
  menu.addEventListener('animationend', (e) => { if (e.animationName === 'party-out') menu.classList.remove('out'); });
  btn.onclick = (e) => { e.stopPropagation(); if (menu.classList.contains('on')) return close(); place(); menu.classList.remove('out'); menu.classList.add('on'); };
  menu.onclick = (e) => { const b = e.target.closest('button[data-g]'); if (!b) return; menu.querySelectorAll('button').forEach((x) => { x.disabled = true; }); b.classList.add('chosen'); onPick(b.dataset.g); };
  addEventListener('pointerdown', (e) => { if (!e.target.closest('.party-pick, .party-btn')) close(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  addEventListener('resize', () => { if (menu.classList.contains('on')) place(); });
}
