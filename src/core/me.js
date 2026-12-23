// 我是谁：编号、名字、长相。?as=名字 用来在同一浏览器里扮演第二个人。
import { myId } from '../../shared/net.js';
import { CAST } from '../island/walker.js';
const q = new URLSearchParams(location.search);
export const AS = (q.get('as') || '').slice(0, 10);
export const store = AS ? sessionStorage : localStorage;
export const me = {
  id: AS ? 'dbg_' + AS : myId(),
  get name() { return AS || localStorage.getItem('sanren-name') || ''; }, set name(v) { if (!AS) localStorage.setItem('sanren-name', v); },
  get who() { const w = store.getItem('hd-who'); return CAST.includes(w) ? w : CAST[[...(this.id)].reduce((a, c) => a + c.charCodeAt(0), 0) % 8]; }, set who(v) { store.setItem('hd-who', v); },
};
// 一个网址就是一座岛：谁打开都在同一座岛上。?at=tavern 直接进那间屋。?town=XXXX 是另外一座岛（测试用，旧的邀请链接也还能用）
const HOME = 'HOME', clean = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
let t = clean(q.get('town')); const r = clean(q.get('room')); if (t.length !== 4 && r.length === 5) t = r.slice(1);
export const town = t.length === 4 ? t : HOME;
export const startAt = q.get('at') || '', startIn = r.length === 5 ? r[0] : '';
const address = (at, base) => { const u = new URL(base); for (const k of ['town', 'room', 'at', 'from']) u.searchParams.delete(k); if (town !== HOME) u.searchParams.set('town', town); if (at) u.searchParams.set('at', at); return u.href; };
let inAt = ''; export const link = () => address(inAt, location.origin + location.pathname);   // 在屋里复制的链接，朋友点开就坐到这桌
export const setUrl = (at) => { inAt = at || ''; history.replaceState(null, '', address(inAt, location.href)); };
