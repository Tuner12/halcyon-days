// 进场的门：每个游戏页在 <head> 里放一行
//   <script src="../../shared/door.js?v=20261130144338" data-door="tower" data-sound="yaoshan-sound"></script>
// 页面第一帧就是关着的门，字体、图片、脚本都在门后加载；准备好了门向里推开。
// 只在“走进来”时出现：从别处导航过来才演，刷新、前进后退、同一个游戏里跳转都不演。
// 开门那一刻 <html> 会带上 door-opening 类，游戏可以用它给自己的内容做进场。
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
  door.innerHTML = '<i class="glow"></i><i class="leaf l"><b></b></i><i class="leaf r"><b></b></i>';
  door.style.setProperty('--l', `url("${base}${kind}-l.jpg")`);
  door.style.setProperty('--r', `url("${base}${kind}-r.jpg")`);
  root.appendChild(door);
  root.classList.add('door-shut');

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const decoded = (side) => { const im = new Image(); im.src = `${base}${kind}-${side}.jpg`; return im.decode().catch(() => {}); };
  const loaded = new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
  const active = new Promise((r) => (document.prerendering ? document.addEventListener('prerenderingchange', r, { once: true }) : r()));
  const fonts = new Promise((r) => (document.fonts ? document.fonts.ready.then(r) : r()));

  // 门轴的吱呀声和推到底的一声闷响；浏览器不让出声就算了
  function sound() {
    try {
      const key = me.dataset.sound;
      if (key && localStorage.getItem(key) === '0') return;
      const AC = window.AudioContext || window.webkitAudioContext;
      const ac = new AC();
      if (ac.state !== 'running') { ac.close(); return; }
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
    const [glow, l, r] = door.children;
    const D = 1050, ease = 'cubic-bezier(.55, 0, .2, 1)';
    const swing = (sign) => [
      { transform: 'rotateY(0deg)', opacity: 1, easing: 'cubic-bezier(.3, 0, .7, 1)' },
      { transform: `rotateY(${sign * -2.2}deg)`, opacity: 1, offset: .13, easing: ease },
      { transform: `rotateY(${sign * 84}deg)`, opacity: 1, offset: .8, easing: 'ease-out' },
      { transform: `rotateY(${sign * 93}deg)`, opacity: 0 },
    ];
    root.classList.remove('door-shut');
    root.classList.add('door-opening');
    sound();
    l.animate(swing(1), { duration: D, fill: 'forwards' });
    r.animate(swing(-1), { duration: D, fill: 'forwards' });
    for (const leaf of [l, r]) leaf.firstChild.animate([{ opacity: 0 }, { opacity: 0, offset: .13 }, { opacity: .62 }], { duration: D, fill: 'forwards' });
    glow.animate([
      { opacity: 0, transform: 'scaleX(.04)' },
      { opacity: 0, transform: 'scaleX(.04)', offset: .12 },
      { opacity: 1, transform: 'scaleX(.9)', offset: .45, easing: 'ease-out' },
      { opacity: 0, transform: 'scaleX(2.6)' },
    ], { duration: D, fill: 'forwards' }).onfinish = () => {
      door.remove();
      root.classList.remove('door-opening');
    };
  }

  // 最少关 420ms（让跨页过渡先落到门上），最多等 3 秒
  active.then(() => Promise.all([wait(420), Promise.race([Promise.all([loaded, fonts, decoded('l'), decoded('r')]), wait(3000)])])).then(() => requestAnimationFrame(open));
})();
