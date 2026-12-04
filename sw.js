// Halcyon Days 的离线缓存（Service Worker）
// GitHub Pages 对所有文件只缓存 10 分钟，而且每次发布都会让全部文件失效：
// 隔一阵再打开要逐个回服务器确认，发布后又会整套重新下载。这里自己管缓存：
// - 页面（HTML）：每次都向服务器确认有没有新版本，保证发布后马上生效；网络 3 秒没回音就先用本机存的那份。
// - 其余同站文件：按 MANIFEST 里的内容指纹存。指纹没变就直接用本机的，变了才重新下载。
//   MANIFEST 由 tools/sw-manifest.py 生成（tools/bump.sh 会调用），别手改。
// 联机用的 WebSocket 不经过这里。

const CACHE = 'hd-v1';
// MANIFEST-BEGIN
const MANIFEST = {"assets/app/app-192.png":"eb5e276619","assets/app/app-512.png":"f31cd35cd2","assets/app/apple-180.png":"0e888c85ab","assets/bazaar/back-s.webp":"e8296cb76e","assets/bazaar/back.webp":"d9f85e1bef","assets/bazaar/bell.webp":"783e86ff0d","assets/bazaar/bg.webp":"729fbe8a98","assets/bazaar/face.webp":"55fd5e96bc","assets/bazaar/g-bread.webp":"7a9c33f226","assets/bazaar/g-cabbage.webp":"de3903ec6e","assets/bazaar/g-fish.webp":"985399348c","assets/bazaar/g-yarn.webp":"c19e0e7ce8","assets/bazaar/logo-64.png":"ca9d563108","assets/bazaar/logo-64.webp":"5bb26ac6f1","assets/bazaar/logo.png":"4083ee8747","assets/council/back.webp":"701358a549","assets/council/blind-b.webp":"7c78ced7f2","assets/council/blind-s.webp":"1f8cd1079d","assets/council/btn-call.webp":"ef92ba40e5","assets/council/btn-fold.webp":"540fbc1f89","assets/council/btn-raise.webp":"ba4051a8a2","assets/council/btn-shove.webp":"c202da0789","assets/council/candle-body.webp":"1c74601c94","assets/council/candle-flame.jpg":"2262da97ee","assets/council/coin-copper.webp":"07b0087609","assets/council/coin-gold.webp":"9f747c003a","assets/council/coin-royal.webp":"1d300faa97","assets/council/coin-silver.webp":"10831b9ca1","assets/council/hall.webp":"e45e4ef1a8","assets/council/icon-180.png":"8d2e1373e4","assets/council/icon-64.png":"d9fdf4e23a","assets/council/knob.webp":"72d9e2a35c","assets/council/lobby.webp":"d4fd11d2a2","assets/council/oak.webp":"e0bbebfc70","assets/council/plate.webp":"55b1942cdd","assets/council/rail.webp":"1baf69eb2e","assets/council/seal.webp":"80ca749b8d","assets/council/table.webp":"1875aed96c","assets/council/tag.webp":"8756298803","assets/doors/bazaar-l.jpg":"7f3b5bd8b9","assets/doors/bazaar-r.jpg":"66c6b0d025","assets/doors/council-l.jpg":"4a662791c5","assets/doors/council-r.jpg":"251b2e89fc","assets/doors/tavern-l.jpg":"1c5735469e","assets/doors/tavern-r.jpg":"90a46bfb33","assets/doors/tower-l.jpg":"930d891de8","assets/doors/tower-r.jpg":"14aa4c6990","assets/fonts/kreon-700.woff2":"ea7e0bb1ba","assets/fonts/notoserif-900-more.woff2":"4bf11f0c76","assets/fonts/notoserif-900.woff2":"f69a39dec8","assets/fonts/uncial-400.woff2":"7251aae4a0","assets/fonts/wenkai-400.woff2":"817b941ea6","assets/fonts/wenkai-700-more.woff2":"9b54823fd1","assets/fonts/wenkai-700.woff2":"52cb6ec78d","assets/gate/bazaar-scene.webp":"97a27dc5df","assets/gate/council-scene.webp":"c76ccfa552","assets/gate/tavern-scene.webp":"bd01fd5ebf","assets/gate/tower-hall-day.webp":"8fa75a7d7b","assets/gate/tower-hall.webp":"39073dd389","assets/gate/tower-scene.webp":"5641781960","assets/hp/bg.webp":"1aeae943ab","assets/hp/c1.webp":"03adbad7f2","assets/hp/c2.webp":"3deb152269","assets/hp/c3.webp":"0900680147","assets/hp/c4.webp":"963d190911","assets/hp/c5.webp":"e4cdc55dc8","assets/hp/c6.webp":"044f9f62e0","assets/hp/c7.webp":"b77edec957","assets/hp/c8.webp":"cab800d19c","assets/hp/draft.webp":"5f19354819","assets/hp/entry.webp":"6431f9e50c","assets/hp/fx-cut.webp":"662a9ae93d","assets/hp/fx-owl.webp":"62c5aa8d74","assets/hp/fx-serpent.webp":"dea3ef7c1f","assets/hp/fx-stag.webp":"e4607f3b2a","assets/hp/fx-wand.webp":"054e43f59c","assets/hp/hall.webp":"8c8f75435e","assets/hp/i-book.webp":"d1c382398c","assets/hp/i-gear.webp":"1a85bf7c4d","assets/hp/i-gem.webp":"c652e75b56","assets/hp/i-gem0.webp":"12075c2086","assets/hp/i-hp.webp":"659b855e5b","assets/hp/i-letter.webp":"3f59e7d785","assets/hp/i-score.webp":"9cbecb449f","assets/hp/i-scroll.webp":"5ab1aa2be7","assets/hp/icon-64.png":"5e9065a464","assets/hp/icon.png":"c04450d3b2","assets/hp/logo.webp":"429701ec00","assets/hp/pf-bolt.webp":"137f87f48c","assets/hp/pf-boom.webp":"1fe7b244fc","assets/hp/pf-fireball.webp":"1ff6f09e27","assets/hp/pf-hat.webp":"09ad98408a","assets/hp/pf-heart.webp":"68c3284111","assets/hp/pf-ice.webp":"252d2e7658","assets/hp/pf-lips.webp":"4bb6dac4aa","assets/hp/pf-mug.webp":"9e237fd3aa","assets/hp/pf-rose.webp":"b971e49da8","assets/hp/pf-shard.webp":"d1c656601d","assets/hp/pf-soot.webp":"10ae511cde","assets/hp/pf-wind.webp":"91ce4ce0db","assets/hp/portraits/01.jpg":"cadd45802f","assets/hp/portraits/02.jpg":"48c7030410","assets/hp/portraits/03.jpg":"3e08c31b21","assets/hp/portraits/04.jpg":"a03e200d6c","assets/hp/portraits/05.jpg":"782ff2832e","assets/hp/portraits/06.jpg":"55a4104bf2","assets/hp/portraits/07.jpg":"a699f0d710","assets/hp/portraits/08.jpg":"e18704920d","assets/hp/portraits/09.jpg":"eea985db6f","assets/hp/portraits/10.jpg":"833a1b2b6c","assets/hp/portraits/11.jpg":"f1c7232a9c","assets/hp/portraits/12.jpg":"ab31d454ca","assets/hp/portraits/13.jpg":"1041d33eeb","assets/hp/portraits/14.jpg":"fa1bc3857e","assets/hp/portraits/15.jpg":"24e1d30b6a","assets/hp/portraits/16.jpg":"a7812fa9e5","assets/hp/t1.jpg":"5a4ab9d22b","assets/hp/t2.jpg":"4a8078b418","assets/hp/t3.jpg":"dab951a2e5","assets/hp/t4.jpg":"1bac8662dc","assets/hp/t5.jpg":"0eb0e0f973","assets/hp/t6.jpg":"7275e386b1","assets/hp/t7.jpg":"f4b24d37c0","assets/hp/t8.jpg":"bd48e5bb4a","assets/hp/tal-greed.webp":"46d4597bbd","assets/hp/tal-hunter.webp":"f4b40cbd46","assets/hp/tal-lucky.webp":"b02af586c9","assets/hp/tal-seer.webp":"f65f6da0cb","assets/hp/tal-tough.webp":"0b88a84389","assets/hp/tal-ward.webp":"f3faea566d","assets/hp/ui-groove.webp":"345b9eb9d0","assets/hp/ui-panel.webp":"8a0d22f8f7","assets/hp/ui-pframe.webp":"2a613c058d","assets/hp/ui-plank.webp":"4f9f5b2767","assets/hp/ui-plaque.webp":"223cd935fa","assets/hp/ui-scrap.webp":"29a82fd2c1","assets/hp/ui-trough.webp":"130fff7f46","assets/hp/ui-wframe.webp":"5cb2e8138e","assets/icon-holdem.png":"07d0e0b9fe","assets/icon-holdem.svg":"ad06ffb5f8","assets/icon-site.svg":"0b55b7a39c","assets/icon-yaoshan-64.png":"32cd38a4ae","assets/icon-yaoshan.png":"3c51982328","assets/ing/1.png":"037c4b4a77","assets/ing/2.png":"7df49c5aba","assets/ing/3.png":"18967e88f6","assets/ing/4.png":"d2af5e5157","assets/ing/5.png":"554bbb00b3","assets/ing/6.png":"07cc55b33d","assets/ing/7.png":"abfcc48d83","assets/ing/8.png":"4390e205ef","assets/ing/back.png":"c0dfdc0f48","assets/logo-site.png":"4523078874","assets/logo-site.webp":"d64178c580","assets/magic/bg2.jpg":"795401d087","assets/magic/bg3.jpg":"341cbb911f","assets/magic/c1.webp":"74229ee4e1","assets/magic/c2.webp":"d7d93d9a09","assets/magic/c3.webp":"cdc2e69de4","assets/magic/c4.webp":"01dc996cc9","assets/magic/c5.webp":"ef23cfab15","assets/magic/c6.webp":"1c84a7f8f3","assets/magic/c7.webp":"789a8c3f84","assets/magic/c8.webp":"3aae416a68","assets/magic/fx-crack.png":"29d6f28ed3","assets/magic/fx-slash.png":"d5ea646235","assets/magic/fx-splat.png":"61c79ecdb5","assets/magic/fx-x.png":"ab408c7e45","assets/magic/ivory.jpg":"e0b0b8c901","assets/magic/logo.png":"21faa2480c","assets/magic/logo.webp":"f9815ba683","assets/magic/p-bow.jpg":"eb6e3204b9","assets/magic/p-coffee.jpg":"6e6ff8389c","assets/magic/p-fire.jpg":"dd5d3fc489","assets/magic/p-ice.jpg":"37a949a504","assets/magic/p-kiss.jpg":"5b0612b00f","assets/magic/p-rose.jpg":"fe49232496","assets/magic/p-thunder.jpg":"e26cb392c8","assets/magic/p-wind.jpg":"34b2cd8fef","assets/magic/parch.jpg":"3d41a11d5a","assets/magic/s1.jpg":"55757bdae6","assets/magic/s2.jpg":"f6505a27f1","assets/magic/s3.jpg":"db71f5698e","assets/magic/s4.jpg":"6c08fe0c67","assets/magic/s5.jpg":"dc1a943755","assets/magic/s6.jpg":"2397d4896d","assets/magic/s7.jpg":"21477cf80c","assets/magic/s8.jpg":"bbd71ce391","assets/magic/slate.jpg":"5ea1a404e3","assets/magic/stone-b.png":"2660cec831","assets/magic/stone-b.webp":"fbd590f97a","assets/magic/stone-f.png":"2d0788ea8e","assets/magic/stone-f.webp":"45ee4ff186","assets/magic/t1.jpg":"4b45768caa","assets/magic/t2.jpg":"96b0b2356f","assets/magic/t3.jpg":"7caa3c0135","assets/magic/t4.jpg":"918ee27934","assets/magic/t5.jpg":"1e85b87063","assets/magic/t6.jpg":"659fec1926","assets/magic/t7.jpg":"bf3f4d9234","assets/magic/t8.jpg":"6c7f721430","assets/music/battle-march.m4a":"0c2f83375c","assets/music/council-feast.m4a":"d7e7a4ee9e","assets/music/council-rejoice.m4a":"90bff37904","assets/music/sting-defeat.m4a":"242ba0b247","assets/music/sting-victory.m4a":"78b27d190d","assets/music/tavern-inn.m4a":"4207d3b0ae","assets/music/tavern-minstrel.m4a":"eb72903afb","assets/music/tense-war.m4a":"0fae8e48e6","assets/music/tower-bard.m4a":"4e9833c87d","assets/music/tower-explore.m4a":"236da6eb3a","assets/music/town-harvest.m4a":"ce417c9183","assets/music/town-market.m4a":"c076c6d6b0","assets/og/bazaar.jpg":"b680d96586","assets/og/holdem.jpg":"4be5d6faff","assets/og/home.jpg":"914829b44a","assets/og/tavern.jpg":"455a4d16cb","assets/og/yaoshan.jpg":"4999943d67","assets/portraits/01.jpg":"0f1c4052d2","assets/portraits/02.jpg":"d305a66655","assets/portraits/03.jpg":"2451ca7c14","assets/portraits/04.jpg":"fdf1af69df","assets/portraits/05.jpg":"1c5fee9add","assets/portraits/06.jpg":"5a9732995c","assets/portraits/07.jpg":"a91c65047c","assets/portraits/08.jpg":"adc2ee05a2","assets/portraits/09.jpg":"3ddf8d1249","assets/portraits/10.jpg":"be608d2701","assets/portraits/11.jpg":"8f2935f058","assets/portraits/12.jpg":"72dad9fc11","assets/portraits/13.jpg":"b3829b022b","assets/portraits/14.jpg":"8baf10735c","assets/portraits/15.jpg":"c5125a8870","assets/portraits/16.jpg":"4c9299f585","assets/sign-barrel.png":"e802f5cd37","assets/sign-barrel.webp":"4459fb7e74","assets/sign-bell.png":"5f5c545cee","assets/sign-bell.webp":"cb281c1a31","assets/sign-plank.png":"9dec95dce9","assets/sign-plank.webp":"005af2fae4","assets/sign-shield.png":"b26516b858","assets/sign-shield.webp":"b6ec0ce9b1","assets/sign-stone.png":"cc1b2a03ad","assets/sign-stone.webp":"f360ddeb78","assets/tavern/bg.webp":"53905a41e7","assets/tavern/card-ale.webp":"186b9c1191","assets/tavern/card-back.webp":"79f5675578","assets/tavern/card-cheese.webp":"501b5ee6fc","assets/tavern/card-jester.webp":"6b4d2291b2","assets/tavern/card-roast.webp":"63a4ee3f99","assets/tavern/coin.webp":"7ce31a4391","assets/tavern/cyl-s.webp":"6d0c776953","assets/tavern/cylinder.webp":"8da96894c8","assets/tavern/i-bell.webp":"9b9a974fb2","assets/tavern/i-book.webp":"51ca4e2d71","assets/tavern/i-gear.webp":"8f74741483","assets/tavern/i-letter.webp":"f23933ae1f","assets/tavern/i-scroll.webp":"402aab1d3d","assets/tavern/letter.webp":"0f7752aab6","assets/tavern/logo-64.png":"8d9f06c938","assets/tavern/logo-64.webp":"c2f06cced1","assets/tavern/logo.png":"1858484f20","assets/tavern/orn-corner.webp":"d34c106155","assets/tavern/orn-divider.webp":"d61061678e","assets/tavern/parch.webp":"a99714575a","assets/tavern/revolver.webp":"1ce3f0db5f","assets/tavern/wood.webp":"47eb291076","assets/tavern/x-mark.webp":"8c97ade0d3","assets/town.jpg":"ae2573432b","assets/town.webp":"98458eddd4","shared/account.js":"45f5e409db","shared/avatar.js":"568d9b1855","shared/base.css":"7025d4345a","shared/door.js":"0dc5f5d9d8","shared/fonts.css":"31f3dae4d6","shared/fx.js":"588fdee1be","shared/gate.css":"296649b72f","shared/gate.js":"01b23f6370","shared/mqtt.min.js":"cb8b17a6e4","shared/music.js":"a54486bc9e","shared/net.js":"e3da5a984f","shared/room.js":"aa768a1277","games/bazaar/app.js":"f89ec7eef4","games/bazaar/engine.js":"82030474a2","games/bazaar/sound.js":"0adff21fee","games/bazaar/style.css":"d0ec097ae3","games/bazaar/vfx.js":"7f99bdb8ac","games/holdem/app.js":"1d8f4ed182","games/holdem/bots.js":"b0d681a648","games/holdem/engine.js":"0533795e83","games/holdem/host.js":"649635c4fa","games/holdem/sound.js":"45a315c750","games/holdem/style.css":"78d6897d1a","games/holdem/vfx.js":"8730061bb7","games/tavern/app.js":"f83f2fd92e","games/tavern/engine.js":"c11bf26e03","games/tavern/sound.js":"5cb2e35e2c","games/tavern/style.css":"6653291987","games/tavern/vfx.js":"d520be7791","games/yaoshan/app.js":"56d70083a6","games/yaoshan/engine.js":"dbabfbc6d5","games/yaoshan/props.js":"3833fe1dc2","games/yaoshan/sound.js":"472f892c39","games/yaoshan/style.css":"937e0f8f87","games/yaoshan/vfx.js":"0ce4c4e03c"};
// MANIFEST-END

const BASE = new URL('./', self.location).pathname; // 例如 /halcyon-days/

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    // 清掉指纹已经不在清单里的旧文件
    const cache = await caches.open(CACHE);
    for (const req of await cache.keys()) {
      const u = new URL(req.url);
      const path = u.pathname.slice(BASE.length);
      const h = u.searchParams.get('__h');
      if (h && MANIFEST[path] !== h) await cache.delete(req);
    }
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

const timeout = (ms) => new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));

async function page(req) {
  const cache = await caches.open(CACHE);
  const key = new URL(req.url); key.search = ''; key.hash = '';
  const net = fetch(req, { cache: 'no-cache' }).then(async (res) => {
    if (res.ok && res.type === 'basic') await cache.put(key.href, res.clone());
    return res;
  });
  try {
    return await Promise.race([net, timeout(3000)]);
  } catch {
    const hit = await cache.match(key.href);
    if (hit) { net.catch(() => {}); return hit; }
    return net; // 本机也没有，只能继续等网络
  }
}

async function asset(req, path, h) {
  const cache = await caches.open(CACHE);
  const key = new URL(BASE + path, self.location); key.searchParams.set('__h', h);
  const hit = await cache.match(key.href);
  if (hit) return hit;
  // no-cache：让浏览器的 HTTP 缓存去服务器确认一次，免得刚发布的 10 分钟里拿到旧文件
  const res = await fetch(req, { cache: 'no-cache' });
  if (res.ok && res.status === 200 && res.type === 'basic') await cache.put(key.href, res.clone());
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin || !u.pathname.startsWith(BASE)) return;
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    e.respondWith(page(req));
    return;
  }
  const path = decodeURIComponent(u.pathname.slice(BASE.length));
  const h = MANIFEST[path];
  if (h && !req.headers.has('range')) e.respondWith(asset(req, path, h));
});
