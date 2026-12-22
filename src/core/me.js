// 我是谁：编号、名字、长相。?as=名字 用来在同一浏览器里扮演第二个人。
import { genCode, myId } from '../../shared/net.js';
import { CAST } from '../island/walker.js';
const q = new URLSearchParams(location.search);
export const AS = (q.get('as') || '').slice(0, 10);
export const store = AS ? sessionStorage : localStorage;
export const me = {
  id: AS ? 'dbg_' + AS : myId(),
  get name() { return AS || localStorage.getItem('sanren-name') || ''; }, set name(v) { if (!AS) localStorage.setItem('sanren-name', v); },
  get who() { const w = store.getItem('hd-who'); return CAST.includes(w) ? w : CAST[[...(this.id)].reduce((a, c) => a + c.charCodeAt(0), 0) % 8]; }, set who(v) { store.setItem('hd-who', v); },
};
const clean = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
let t = clean(q.get('town')); const r = clean(q.get('room')); if (t.length !== 4 && r.length === 5) t = r.slice(1);
export const invited = t.length === 4;
export const town = invited ? t : (store.getItem('hd-town') || genCode(4)); store.setItem('hd-town', town);
export const startIn = r.length === 5 ? r[0] : '';
export const link = () => `${location.origin}${location.pathname}?town=${town}`;
export const setUrl = (room) => { const u = new URL(location.href); u.searchParams.set('town', town); room ? u.searchParams.set('room', room) : u.searchParams.delete('room'); history.replaceState(null, '', u); };
