// Every surface is drawn here at load time, so the site ships no image textures.
import * as THREE from 'three';

export function random(seed) { return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const lattice = (() => { const r = random(7), a = new Float32Array(65536); for (let i = 0; i < a.length; i++) a[i] = r(); return a; })();
const L = (x, y, px, py) => lattice[((x % px + px) % px) + 256 * ((y % py + py) % py)];
export function noise(x, y, px = 256, py = 256) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return (L(i, j, px, py) * (1 - a) + L(i + 1, j, px, py) * a) * (1 - b) + (L(i, j + 1, px, py) * (1 - a) + L(i + 1, j + 1, px, py) * a) * b;
}
const fbm = (x, y, p) => (noise(x, y, p, p) + noise(x * 2, y * 2, p * 2, p * 2) * .5 + noise(x * 4, y * 4, p * 4, p * 4) * .25) / 1.75;

export function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
export function texture(c, { srgb = true, repeat } = {}) {
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
function pixels(w, h, fn) {
  return canvas(w, h, ctx => {
    const im = ctx.createImageData(w, h);
    for (let y = 0, o = 0; y < h; y++) for (let x = 0; x < w; x++, o += 4) { const c = fn(x / w, y / h, x, y); im.data[o] = c[0]; im.data[o + 1] = c[1]; im.data[o + 2] = c[2]; im.data[o + 3] = 255; }
    ctx.putImageData(im, 0, 0);
  });
}
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

export function wood(dark, light, { planks = 0, repeat = [1, 1], size = 512 } = {}) {
  const map = pixels(size, size, (u, v) => {
    let seam = 0, off = 0;
    if (planks) {
      const row = Math.floor(v * planks), f = v * planks - row; off = row * 13.7;
      const joint = Math.abs(((u + row * .37) % 1) - .5) < .002;
      seam = f < .025 || joint ? .55 : 0; off += Math.floor(u + row * .37 + .5) * 5;
    }
    const wave = noise(u * 4 + off, v * 4 + off, 256, 256) * 1.6;
    const grain = noise(u * 5 + off, v * 90 + wave * 9 + off), fine = noise(u * 22 + off, v * 250);
    const ring = .5 + .5 * Math.sin((v * 9 + wave * 1.5 + off) * 6.28), pore = noise(u * 60 + off, v * 480) > .82 ? .9 : 1;
    const t = grain * .46 + fine * .34 + ring * .2, tone = planks ? .82 + noise(off * 3.1, off) * .34 : 1;
    return mix(dark, light, t).map(c => c * tone * pore * (1 - seam));
  });
  return texture(map, { repeat });
}
// Worn cloth, 30 cm square and seamless: creases, puckers and a visible weave.
// Returns a normal map and a shading tile to print under the artwork.
export function fabric(size = 1024) {
  const n = size / 2, big = new Float32Array(n * n), h = new Float32Array(size * size);
  for (let y = 0, o = 0; y < n; y++) for (let x = 0; x < n; x++, o++) {
    const u = x / n, v = y / n, wx = noise(u * 4, v * 4, 4, 4) * 1.5, wy = noise(u * 4 + 50, v * 4 + 50, 4, 4) * 1.5;
    const a = 1 - Math.abs(noise(u * 3 + wx, v * 9 + wy, 3, 9) * 2 - 1), b = 1 - Math.abs(noise(u * 10 + wy * 2, v * 7 + wx * 2, 10, 7) * 2 - 1), c = noise(u * 36, v * 30, 36, 30);
    big[o] = a * a * .62 + b * b * b * .3 + c * .05;
  }
  const at = (x, y) => big[((y + n) % n) * n + (x + n) % n];
  for (let y = 0, o = 0; y < size; y++) for (let x = 0; x < size; x++, o++) {
    const i = x >> 1, j = y >> 1, f = (x & 1) / 2, g = (y & 1) / 2;
    h[o] = ((at(i, j) * (1 - f) + at(i + 1, j) * f) * (1 - g) + (at(i, j + 1) * (1 - f) + at(i + 1, j + 1) * f) * g) * 20 + (((x + y) & 3) < 2 ? .22 : 0) + ((x - y) & 7 ? 0 : .12); // twill
  }
  const H = (x, y) => h[((y + size) % size) * size + (x + size) % size];
  const normal = texture(pixels(size, size, (u, v, x, y) => { const a = H(x - 1, y) - H(x + 1, y), b = H(x, y + 1) - H(x, y - 1), l = Math.hypot(a, b, 1.6); return [127.5 + a / l * 127.5, 127.5 + b / l * 127.5, 127.5 + 1.6 / l * 127.5]; }), { srgb: false, repeat: [1, 1] });
  const shade = pixels(n, n, (u, v, x, y) => { const k = 150 + (at(x, y) - (at(x + 5, y) + at(x - 5, y) + at(x, y + 5) + at(x, y - 5)) / 4) * 520 + at(x, y) * 70; return [k, k, k]; });
  return { normal, shade };
}
export const plaster = repeat => texture(pixels(512, 512, (u, v) => { const n = fbm(u * 24, v * 24, 24) * 150 + fbm(u * 60 + 3, v * 60, 60) * 90; return [n, n, n]; }), { srgb: false, repeat });
export const weave = (repeat, size = 128) => texture(pixels(size, size, (u, v, x, y) => { const a = ((x >> 1) + (y >> 1)) % 2 ? 190 : 120, n = a + noise(x * .7, y * .7) * 60; return [n, n, n]; }), { srgb: false, repeat });

// The open-collar print shirt from the portrait: ink-wash leaves on pale cloth.
export const shirtPrint = () => texture(canvas(512, 512, (c, w) => {
  const r = random(21); c.fillStyle = '#ece6d6'; c.fillRect(0, 0, w, w);
  for (let i = 0; i < 26; i++) {
    const x = r() * w, y = r() * w, a = r() * 6.28, s = 26 + r() * 46, shade = ['#6f7471', '#8f958c', '#4c5352', '#a9a58f'][i % 4];
    for (const dx of [-w, 0, w]) for (const dy of [-w, 0, w]) {
      c.save(); c.translate(x + dx, y + dy); c.rotate(a); c.fillStyle = shade; c.globalAlpha = .72;
      for (let k = -3; k <= 3; k++) { c.save(); c.rotate(k * .34); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * .16, -s * .6, 0, -s * (1.25 - Math.abs(k) * .13)); c.quadraticCurveTo(-s * .16, -s * .6, 0, 0); c.fill(); c.restore(); }
      c.restore();
    }
  }
}), { repeat: [1, 1] });

export const skyline = () => texture(canvas(1024, 768, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8fb9cf'); g.addColorStop(.45, '#f6dcae'); g.addColorStop(.7, '#ffc276'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.filter = 'blur(5px)'; const r = random(5);
  for (let k = 0; k < 3; k++) { c.fillStyle = ['#c9a98e', '#94826f', '#5c6153'][k]; let x = -30; while (x < w) { const bw = 40 + r() * 90, bh = 90 + r() * 170 - k * 25; c.fillRect(x, h * (.78 + k * .07) - bh, bw, h); x += bw + r() * 26; } }
  c.filter = 'blur(9px)';
  for (let i = 0; i < 130; i++) { c.fillStyle = ['#41603a', '#587a41', '#7b9447', '#2e4a33'][i % 4]; c.beginPath(); c.arc(r() * w, h * .86 + r() * h * .2 - Math.sin(i) * 26, 22 + r() * 44, 0, 7); c.fill(); }
}));

const font = (px, weight = 600, width = '') => `${weight} ${width} ${px}px "Anek Latin", sans-serif`;
export function spine(title, sub, bg, ink, { mark, w = 128, h = 640 } = {}) {
  return texture(canvas(w, h, c => {
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    c.fillStyle = ink; c.globalAlpha = .9; c.fillRect(0, 26, w, 5); c.fillRect(0, h - 31, w, 5); c.globalAlpha = 1;
    if (mark) mark(c, w / 2, 92, w * .3);
    c.save(); c.translate(w / 2, h - 58); c.rotate(-Math.PI / 2); c.textBaseline = 'middle';
    let px = 52; do { c.font = font(px--, 700); } while (c.measureText(title).width > h - (mark ? 230 : 120));
    c.fillText(title, 0, sub ? -12 : 2); if (sub) { c.font = font(22, 500); c.globalAlpha = .8; c.fillText(sub, 0, 27); }
    c.restore();
  }));
}
export function label(w, h, bg, draw) { return texture(canvas(w, h, c => { c.fillStyle = bg; c.fillRect(0, 0, w, h); draw(c, w, h); })); }

export const marks = {
  gear(c, x, y, r) { c.save(); c.translate(x, y); for (let i = 0; i < 8; i++) { c.rotate(Math.PI / 4); c.fillRect(-r * .2, -r * 1.05, r * .4, r * .5); } c.lineWidth = r * .42; c.strokeStyle = c.fillStyle; c.beginPath(); c.arc(0, 0, r * .6, 0, 7); c.stroke(); c.restore(); },
  dial(c, x, y, r) { c.save(); c.lineCap = 'round'; c.strokeStyle = '#ffc51f'; c.lineWidth = r * .46; c.beginPath(); c.arc(x, y, r * .8, .8, 5.48); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + r * .85, y, r * .27, 0, 7); c.fill(); c.restore(); },
  key(c, x, y, r) { c.save(); c.strokeStyle = c.fillStyle; c.lineWidth = r * .3; c.beginPath(); c.arc(x, y - r * .45, r * .48, 0, 7); c.stroke(); c.fillRect(x - r * .15, y, r * .3, r * 1.1); c.fillRect(x, y + r * .5, r * .5, r * .2); c.fillRect(x, y + r * .86, r * .4, r * .2); c.restore(); }
};

export function drawSheet(c, w, h, groups, active) {
  c.fillStyle = '#f7f6ee'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#b9c9c6'; for (let x = 32; x < w; x += 32) for (let y = 32; y < h; y += 32) c.fillRect(x - 1, y - 1, 2.4, 2.4);
  const left = 205, row = h / groups.length; c.textBaseline = 'alphabetic';
  groups.forEach((g, i) => {
    const y = i * row + 4, on = i === active;
    if (on) { c.fillStyle = '#ffcf4d'; c.beginPath(); c.moveTo(left - 14, y + 14); c.lineTo(w - 26, y + 8); c.lineTo(w - 34, y + 54); c.lineTo(left - 20, y + 60); c.fill(); }
    c.fillStyle = '#16302f'; c.font = '46px Kalam'; c.fillText(g.name, left, y + 50);
    c.fillStyle = on ? '#16302f' : '#47605d'; c.font = '30px Kalam';
    const words = g.items.join(', ').split(' '); let line = '', yy = y + 88;
    for (const word of words) { if (c.measureText(line + word).width > w - left - 30) { c.fillText(line, left, yy); line = ''; yy += 33; } line += word + ' '; }
    c.fillText(line, left, yy);
  });
}
