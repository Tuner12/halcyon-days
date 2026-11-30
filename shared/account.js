// 本机账号：名字 + 密码存在这台设备的浏览器里（密码只存加盐哈希）。
// 没有服务器，所以换设备或清掉浏览器数据就没了；它的用处是让同一台设备上的几个人各用各的名字、头像和段位。
const KEY = 'hd-accounts', CUR = 'hd-current';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } };
const hex = (buf) => [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, '0')).join('');
async function digest(pw, salt) {
  return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${salt}:${pw}`)));
}
export function currentAccount() {
  const n = localStorage.getItem(CUR);
  return n && load()[n] ? n : '';
}
function setCurrent(name) {
  localStorage.setItem(CUR, name);
  localStorage.setItem('sanren-name', name);
}
export async function register(name, pw) {
  name = String(name || '').trim();
  if (!name || [...name].length > 10) throw new Error('名字要 1–10 个字');
  if (String(pw || '').length < 4) throw new Error('密码至少 4 位');
  const all = load();
  if (all[name]) throw new Error('这个名字在这台设备上已经注册过了');
  const salt = hex(crypto.getRandomValues(new Uint8Array(8)));
  all[name] = { salt, hash: await digest(pw, salt), at: Date.now() };
  localStorage.setItem(KEY, JSON.stringify(all));
  // 把注册前捏好的头像带进新账号
  const av = localStorage.getItem('sanren-avatar');
  if (av) localStorage.setItem(`sanren-avatar:${name}`, av);
  setCurrent(name);
}
export async function login(name, pw) {
  name = String(name || '').trim();
  const a = load()[name];
  if (!a) throw new Error('这台设备上没有这个账号');
  if (await digest(pw, a.salt) !== a.hash) throw new Error('密码不对');
  setCurrent(name);
}
export function logout() { localStorage.removeItem(CUR); }
// 登录后，头像、段位这些各人各存一份
export function scoped(key) {
  const n = currentAccount();
  return n ? `${key}:${n}` : key;
}
