// 进场的门：每个游戏页在 <head> 里放一行
//   <script src="../../shared/door.js?v=20261130204539" data-door="tower" data-sound="yaoshan-sound" data-wait="门后要用的大图,逗号分隔" data-ready="内容渲染出来后能命中的选择器"></script>
// 这一行放在自己的样式表之后、外站字体样式表之前（同步脚本会等它前面的样式表下完才执行）。
// 页面第一帧就是关着的门，字体、图片、脚本都在门后加载；准备好了门向里推开。
// 只在“走进来”时出现：从别处导航过来才演，刷新、前进后退、同一个游戏里跳转都不演。
// 开门那一刻 <html> 会带上 door-opening 类，游戏可以用它给自己的内容做进场。
// 离线缓存（../sw.js）：本地开发时默认不装，免得改了代码看不到；要试就 localStorage.setItem('sw-dev', 1)
(() => {
  const s = document.currentScript;
  const dev = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && !localStorage.getItem('sw-dev');
  if (!('serviceWorker' in navigator) || dev || !s) return;
  const url = new URL('../sw.js', s.src);
  addEventListener('load', () => navigator.serviceWorker.register(url.pathname, { scope: new URL('./', url).pathname }).catch(() => {}), { once: true });
})();

(() => {
  const me = document.currentScript;
  const kind = me && me.dataset.door;
  if (!kind) return;
  const nav = performance.getEntriesByType('navigation')[0];
  const dir = new URL('.', location.href).href;
  const sameGame = document.referrer && document.referrer.startsWith(dir);
  if ((nav && nav.type !== 'navigate' && nav.type !== 'prerender') || sameGame) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const base = new URL('../assets/doors/', me.src).href;
  const root = document.documentElement;
  const door = document.createElement('div');
  door.className = 'door';
  door.setAttribute('aria-hidden', 'true');
  door.innerHTML = '<div class="cam"><b class="leaf l"><i></i></b><b class="leaf r"><i></i></b></div><i class="seam"></i><i class="arch"></i>';
  door.style.setProperty('--l', `url("${base}${kind}-l.jpg")`);
  door.style.setProperty('--r', `url("${base}${kind}-r.jpg")`);
  root.appendChild(door);
  root.classList.add('door-shut');

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const decode = (src) => { const im = new Image(); im.src = src; return im.decode().catch(() => {}); };
  const decoded = (side) => decode(`${base}${kind}-${side}.jpg`);
  // data-wait="a.jpg,b.webp"：门后第一屏要用的大图，解码完再开门，免得开门时才解码掉帧
  const hero = Promise.all((me.dataset.wait || '').split(',').filter(Boolean).map((u) => decode(new URL(u.trim(), location.href).href)));
  // 不等整页 load（那会把联机库、还没用到的图都算进去），只等第一屏真正要用的：
  // 页面内容渲染出来（data-ready 给的选择器命中，没给就等 DOMContentLoaded）、字体样式表到齐
  const until = (test) => new Promise((r) => { const t = () => (test() ? r() : setTimeout(t, 40)); t(); });
  const sel = me.dataset.ready;
  const loaded = sel ? until(() => document.querySelector(sel)) : new Promise((r) => (document.readyState !== 'loading' ? r() : addEventListener('DOMContentLoaded', r, { once: true })));
  const active = new Promise((r) => (document.prerendering ? document.addEventListener('prerenderingchange', r, { once: true }) : r()));
  // 字体：样式表到齐、内容也渲染了，再过一帧才问字体好了没有。字体只多等一小会儿——
  // 网慢时宁可先开门、字体随后换上，也不让人对着关着的门干等
  const fonts = Promise.all([loaded, until(() => document.readyState !== 'loading' && ![...document.querySelectorAll('link[rel=stylesheet]')].some((l) => !l.sheet || l.media === 'print'))])
    .then(() => new Promise((r) => requestAnimationFrame(() => (document.fonts ? document.fonts.ready.then(r) : r()))));

  // 门轴的吱呀声和推到底的一声闷响。音频环境第一次创建很慢（几十到上百毫秒），
  // 所以等跨页过渡播完、门静止关着的时候再建（这时画面上没东西在动，慢一点也看不出来），建好再开门；
  // 浏览器不让出声就当场关掉。
  let ac = null;
  const vtDone = new Promise((r) => {
    addEventListener('pagereveal', (e) => (e.viewTransition ? e.viewTransition.finished.then(r, r) : r()), { once: true });
    setTimeout(r, 1500);
  });
  const audioReady = vtDone.then(() => new Promise((r) => setTimeout(() => {
    try {
      const key = me.dataset.sound;
      if (key && localStorage.getItem(key) === '0') return r();
      const AC = window.AudioContext || window.webkitAudioContext;
      ac = new AC();
      if (ac.state !== 'running') { ac.close(); ac = null; }
    } catch { ac = null; }
    r();
  }, 0)));
  function sound() {
    if (!ac) return;
    try {
      const t = ac.currentTime, out = ac.createGain();
      out.gain.value = .5; out.connect(ac.destination);
      const creak = ac.createOscillator(), cg = ac.createGain(), cf = ac.createBiquadFilter();
      creak.type = 'sawtooth'; creak.frequency.setValueAtTime(62, t + .05); creak.frequency.exponentialRampToValueAtTime(118, t + .5); creak.frequency.exponentialRampToValueAtTime(84, t + .8);
      cf.type = 'bandpass'; cf.frequency.value = 520; cf.Q.value = 5;
      cg.gain.setValueAtTime(0, t); cg.gain.linearRampToValueAtTime(.16, t + .16); cg.gain.linearRampToValueAtTime(.07, t + .6); cg.gain.linearRampToValueAtTime(0, t + .85);
      creak.connect(cf).connect(cg).connect(out); creak.start(t + .05); creak.stop(t + .9);
      const n = ac.createBuffer(1, ac.sampleRate * .5, ac.sampleRate), d = n.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
      const thud = ac.createBufferSource(), tf = ac.createBiquadFilter(), tg = ac.createGain();
      thud.buffer = n; tf.type = 'lowpass'; tf.frequency.value = 170; tg.gain.value = 1.5;
      thud.connect(tf).connect(tg).connect(out); thud.start(t + .78);
      const low = ac.createOscillator(), lg = ac.createGain();
      low.frequency.setValueAtTime(74, t + .78); low.frequency.exponentialRampToValueAtTime(36, t + 1.05);
      lg.gain.setValueAtTime(.5, t + .78); lg.gain.exponentialRampToValueAtTime(.001, t + 1.15);
      low.connect(lg).connect(out); low.start(t + .78); low.stop(t + 1.2);
      setTimeout(() => ac.close(), 1500);
    } catch { /* 没有声音也不影响开门 */ }
  }

  function open() {
    // 门后的画面先在门还关着时画出来（第一次绘制最重，藏在门后面看不见），过两帧再开门
    root.classList.remove('door-shut');
    requestAnimationFrame(() => requestAnimationFrame(swing));
  }

  function swing() {
    // 全部只动 transform 和 opacity（合成线程上跑，不掉帧）：
    // 门板先往里一顿（推门的劲），再加速转开；同时镜头往前推，门板被推出画面；门缝的光涌出来，石拱的暗边退开
    const [cam, seam, arch] = door.children;
    const [l, r] = cam.children;
    const D = 1250;
    const keys = (sign) => [
      { transform: 'rotateY(0deg)', easing: 'cubic-bezier(.35, 0, .65, 1)' },
      { transform: `rotateY(${sign * -3}deg)`, offset: .12, easing: 'cubic-bezier(.45, 0, .25, 1)' },
      { transform: `rotateY(${sign * 78}deg)`, offset: .72, easing: 'cubic-bezier(.2, .6, .3, 1)' },
      { transform: `rotateY(${sign * 96}deg)` },
    ];
    const shade = [{ opacity: 0 }, { opacity: 0, offset: .12 }, { opacity: .55, offset: .6 }, { opacity: .85 }];
    root.classList.add('door-opening');
    sound();
    const o = { duration: D, fill: 'forwards' };
    l.animate(keys(1), o);
    r.animate(keys(-1), o);
    l.firstChild.animate(shade, o);
    r.firstChild.animate(shade, o);
    cam.animate([{ transform: 'scale(1)' }, { transform: 'scale(1)', offset: .12 }, { transform: 'scale(1.32)', easing: 'cubic-bezier(.4, 0, .2, 1)' }], o);
    seam.animate([
      { opacity: .7, transform: 'scaleX(.4)' },
      { opacity: .85, transform: 'scaleX(.3)', offset: .12 },
      { opacity: 1, transform: 'scaleX(2.2)', offset: .5, easing: 'ease-out' },
      { opacity: 0, transform: 'scaleX(5)' },
    ], o);
    arch.animate([{ opacity: 1 }, { opacity: 1, offset: .35 }, { opacity: 0 }], o);
    door.animate([{ backgroundColor: '#0d0907' }, { backgroundColor: 'rgba(13, 9, 7, 0)', offset: .45 }, { backgroundColor: 'rgba(13, 9, 7, 0)' }], o).onfinish = () => {
      door.remove();
      root.classList.remove('door-opening');
    };
  }


  // 最少关 420ms（让跨页过渡先落到门上）；内容和大图最多等 2.6 秒，字体最多等 1.4 秒
  active.then(() => Promise.all([
    wait(420),
    Promise.race([Promise.all([loaded, hero, decoded('l'), decoded('r')]), wait(2600)]),
    Promise.race([fonts, wait(1400)]),
    Promise.race([audioReady, wait(1600)]),
  ])).then(() => requestAnimationFrame(open));
})();
