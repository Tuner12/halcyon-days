// 三个游戏共用的入口（样式在 shared/gate.css）。
// gateHtml 生成结构，bindGate 接事件；名字没填、房间号不对时物件自己晃一下，不弹文字提示。
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shake = (el) => el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-9px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(0)' }], { duration: 320 });

// theme: 'tower' | 'tavern' | 'council'；action 是大按钮上的字；lock=false 时不放房间号锁牌；extra 是游戏自己加的小玩意
export function gateHtml({ theme, title, logo = '', name = '', action = '开一桌', lock = true, extra = '' }) {
  return `
  <section class="gate ${theme}">
    ${extra}
    <div class="g-banner">${logo ? `<img src="${logo}" alt="">` : ''}<h1>${esc(title)}</h1></div>
    <label class="g-scroll"><input class="g-name" maxlength="10" placeholder="名字" value="${esc(name)}" autocomplete="off" spellcheck="false"></label>
    <button type="button" class="g-stone"><b>${esc(action)}</b></button>
    ${lock ? '<form class="g-lock"><input class="g-code" maxlength="5" placeholder="房间号" autocomplete="off" spellcheck="false"><button aria-label="加入"></button></form>' : ''}
  </section>`;
}

// onAction(name)：点大按钮；onJoin(code, name)：填了房间号回车或点锁孔，code 已经过 normalize（返回空串表示不合法）
export function bindGate(root, { onAction, onJoin, normalize = (s) => s.trim().toUpperCase(), onFail = () => {} }) {
  const gate = root.querySelector('.gate');
  const nm = gate.querySelector('.g-name'), code = gate.querySelector('.g-code'), lock = gate.querySelector('.g-lock');
  const name = () => {
    const v = nm.value.trim();
    if (v) return v;
    nm.focus(); shake(nm.parentElement); onFail();
    return null;
  };
  gate.querySelector('.g-stone').onclick = () => { const n = name(); if (n) onAction(n); };
  nm.onkeydown = (e) => { if (e.key === 'Enter' && !lock) gate.querySelector('.g-stone').click(); };
  if (lock) {
    code.oninput = () => lock.classList.toggle('ready', !!normalize(code.value));
    lock.onsubmit = (e) => {
      e.preventDefault();
      const c = normalize(code.value);
      if (!c) { code.focus(); shake(lock); onFail(); return; }
      const n = name();
      if (n) onJoin(c, n);
    };
  }
  return gate;
}
