// 三个游戏共用的入口（样式在 shared/gate.css）：一张场景画，控件是画里的东西。
// gateHtml 生成结构，bindGate 接事件；名字没填、房间号不对时那件东西自己晃一下，不弹文字提示。
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shake = (el) => el.animate([{ translate: '-50% -50%' }, { translate: 'calc(-50% - .5em) -50%' }, { translate: 'calc(-50% + .4em) -50%' }, { translate: 'calc(-50% - .25em) -50%' }, { translate: '-50% -50%' }], { duration: 320 });
// 各主题里烛火的位置（x 是图宽的百分比，y 是图高的百分比）
const FLAMES = { tower: [[37, 44.6], [39.1, 40.2], [60.8, 39.9], [62.8, 44.6]], tavern: [[35.9, 38.6], [64, 38.6]], council: [[39.1, 36.1], [60.8, 36.1]] };

// theme: 'tower' | 'tavern' | 'council'；title 用英文，空格处会折成两行；action 是大石牌上的字；lock=false 时不放房间号；extra 是游戏自己加的小玩意
export function gateHtml({ theme, title, name = '', action = '开一桌', lock = true, extra = '' }) {
  return `
  <section class="gate ${theme}"><div class="g-scene">
    ${(FLAMES[theme] || []).map(([x, y], i) => `<i class="g-flame" style="left:${x}%;top:${y}%;animation-delay:${-i * .7}s"></i>`).join('')}
    <h1 class="g-title">${esc(title).replace(/ /g, '<br>')}</h1>
    <input class="g-name" maxlength="10" placeholder="名字" value="${esc(name)}" autocomplete="off" spellcheck="false">
    ${lock ? '<form class="g-lock"><input class="g-code" maxlength="5" placeholder="房间号" autocomplete="off" spellcheck="false"><button class="g-seal" aria-label="加入"></button></form>' : ''}
    <button type="button" class="g-go"><b>${esc(action)}</b></button>
    ${extra}
  </div></section>`;
}

// onAction(name)：点大石牌；onJoin(code, name)：填了房间号后回车或点火漆印，code 已经过 normalize（返回空串表示不合法）
export function bindGate(root, { onAction, onJoin, normalize = (s) => s.trim().toUpperCase(), onFail = () => {} }) {
  const gate = root.querySelector('.gate');
  const nm = gate.querySelector('.g-name'), code = gate.querySelector('.g-code'), lock = gate.querySelector('.g-lock'), go = gate.querySelector('.g-go');
  // 名字长了就把字缩小，始终写在那一页里
  const fit = () => { const n = [...nm.value].length; nm.style.fontSize = n > 4 ? `calc(var(--g-name-size, 2.3em) * ${Math.max(.5, 4 / n)})` : ''; };
  nm.addEventListener('input', fit); fit();
  const name = () => {
    const v = nm.value.trim();
    if (v) return v;
    nm.focus(); shake(nm); onFail();
    return null;
  };
  go.onclick = () => { const n = name(); if (n) onAction(n); };
  nm.onkeydown = (e) => { if (e.key === 'Enter') (lock && code.value.trim() ? lock.requestSubmit() : go.click()); };
  if (lock) {
    code.oninput = () => lock.classList.toggle('ready', !!normalize(code.value));
    lock.onsubmit = (e) => {
      e.preventDefault();
      const c = normalize(code.value);
      if (!c) { code.focus(); shake(code); onFail(); return; }
      const n = name();
      if (n) onJoin(c, n);
    };
  }
  return gate;
}
