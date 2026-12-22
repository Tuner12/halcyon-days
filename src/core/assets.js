// 贴图加载：解码放到主线程外，避免进场时卡一下。
import { Texture, SRGBColorSpace, NoColorSpace, LinearFilter, LinearMipmapLinearFilter, ClampToEdgeWrapping } from 'three';
const base = new URL('../assets/v2/', import.meta.url).href;
export const V = typeof __BUILD__ === 'undefined' ? 'dev' : __BUILD__;
export const assetUrl = (n) => `${base}${n}?v=${V}`;
const cache = new Map();
export function tex(name, { srgb = true, mips = true, flip = true, aniso = 4 } = {}) {
  const key = `${name}|${srgb}|${mips}|${flip}`;
  if (cache.has(key)) return cache.get(key);
  const p = fetch(assetUrl(name)).then((r) => { if (!r.ok) throw new Error(`${name} ${r.status}`); return r.blob(); })
    .then((b) => createImageBitmap(b, { imageOrientation: flip ? 'flipY' : 'none', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }))
    .then((img) => {
      const t = new Texture(img); t.flipY = false; t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace;
      t.generateMipmaps = mips; t.minFilter = mips ? LinearMipmapLinearFilter : LinearFilter; t.magFilter = LinearFilter;
      t.wrapS = t.wrapT = ClampToEdgeWrapping; t.anisotropy = aniso; t.needsUpdate = true; t.size = [img.width, img.height]; return t;
    }).catch((e) => { cache.delete(key); throw e; });
  cache.set(key, p); return p;
}
// 只读像素（走路网格用）
export async function pixels(name) {
  const b = await (await fetch(assetUrl(name))).blob(), i = await createImageBitmap(b, { colorSpaceConversion: 'none' });
  const c = document.createElement('canvas'); c.width = i.width; c.height = i.height;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); return x.getImageData(0, 0, i.width, i.height);
}
export const slowNet = () => { const c = navigator.connection; return !!(c && (c.saveData || /2g|3g/.test(c.effectiveType || ''))); };
