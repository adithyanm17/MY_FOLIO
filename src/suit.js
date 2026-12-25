// The race kit: helmet, suit print, gloves and boots. All artwork is original and carries Adithyan's own names.
import * as THREE from 'three';
import { smin, smax, egg, rod, sculpt } from './sdf.js';
import { canvas, texture, noise, fabric } from './textures.js';

const PI = Math.PI, clamp = THREE.MathUtils.clamp, smooth = THREE.MathUtils.smoothstep, lerp = THREE.MathUtils.lerp;
export const C = { navy: '#111a30', deep: '#090e1c', blue: '#183f96', red: '#b30f1c', yellow: '#ffc425', white: '#e4e6e6' };
const font = (c, px, weight = 800) => { c.font = `${weight} ${px}px "Anek Latin", sans-serif`; if ('fontStretch' in c) c.fontStretch = 'expanded'; c.textAlign = 'center'; c.textBaseline = 'middle'; };
const words = (c, t, x, y, px, color, { turn = 0, width, weight } = {}) => { c.save(); c.translate(x, y); c.rotate(turn); font(c, px, weight); c.fillStyle = color; c.fillText(t, 0, 0, width); c.restore(); };
// Own emblem: a monogram on a sun disc with speed chevrons
function emblem(c, x, y, r) {
  c.save(); c.translate(x, y); c.fillStyle = C.yellow; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.fillStyle = C.red; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const a = s * r * (.72 + i * .5), h = r * (.62 - i * .13), w = s * r * .3; c.beginPath(); c.moveTo(a, -h); c.lineTo(a + w, -h); c.lineTo(a + w * 2.3, 0); c.lineTo(a + w, h); c.lineTo(a, h); c.lineTo(a + w * 1.3, 0); c.fill(); }
  words(c, 'AM', 0, r * .08, r * 1.02, C.navy); c.restore();
}
function patch(c, t, x, y, w, h, bg, ink, turn = 0) {
  c.save(); c.translate(x, y); c.rotate(turn); c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * .16); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 1.5; c.setLineDash([5, 4]); c.stroke(); c.setLineDash([]); words(c, t, 0, h * .06, h * .62, ink, { width: w * .88 }); c.restore();
}

const W = 2048, H = 1536, M = W / .94, X = m => W / 2 + m * M, Y = m => H - (m + .13) * M; // metres to pixels; x = 0 is the chest centre
// Stitched seam: a dark groove with thread either side
function seam(c, pts) { for (const [d, color, w, dash] of [[0, 'rgba(0,0,0,.55)', 3.5, []], [6, 'rgba(210,220,240,.3)', 1.6, [6, 4]], [-6, 'rgba(210,220,240,.3)', 1.6, [6, 4]]]) { c.strokeStyle = color; c.lineWidth = w; c.setLineDash(dash); c.beginPath(); pts.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x + d, y)); c.stroke(); } c.setLineDash([]); }
// Print the creases into the artwork, so logos wrinkle with the cloth
const crease = (c, w, h, shade, tw, th) => { c.save(); c.globalCompositeOperation = 'overlay'; c.globalAlpha = .6; for (let x = 0; x < w; x += tw) for (let y = 0; y < h; y += th) c.drawImage(shade, x, y, tw + 1, th + 1); c.restore(); };
const torsoArt = shade => texture(canvas(W, H, c => {
  c.fillStyle = C.navy; c.fillRect(0, 0, W, H);
  for (const s of [-1, 1]) { // flank panels with red piping
    const edge = d => { c.beginPath(); c.moveTo(X(s * (.262 + d)), 0); c.bezierCurveTo(X(s * (.2 + d)), Y(.42), X(s * (.158 + d)), Y(.3), X(s * (.172 + d)), Y(.12)); c.lineTo(X(s * (.13 + d)), H); c.lineTo(X(s * .29), H); c.lineTo(X(s * .29), 0); c.closePath(); };
    c.fillStyle = C.red; edge(-.007); c.fill(); c.fillStyle = C.blue; edge(0); c.fill();
    words(c, 'BHUDHA DRIFTS', X(s * .222), Y(.185), .032 * M, C.white, { turn: -s * PI / 2, width: .23 * M });
  }
  words(c, 'ADITHYAN', X(0), Y(.365), .062 * M, C.white, { width: .25 * M });
  emblem(c, X(0), Y(.292), .026 * M);
  words(c, 'Bhudha Drifts', X(0), Y(.225), .05 * M, C.red, { width: .24 * M });
  patch(c, 'PYTHON', X(-.093), Y(.425), .07 * M, .023 * M, C.white, C.navy); patch(c, 'REACT', X(.093), Y(.425), .07 * M, .023 * M, C.blue, C.white);
  patch(c, 'FLUTTER', X(-.082), Y(.165), .07 * M, .022 * M, C.navy, C.white); patch(c, 'ESP32', X(.082), Y(.165), .064 * M, .022 * M, C.white, C.navy);
  // zip under its flap
  c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(X(.012), 0, 3, H); c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 2; c.setLineDash([7, 5]); c.beginPath(); c.moveTo(X(.009), 0); c.lineTo(X(.009), H); c.stroke(); c.setLineDash([]);
  // back, split across the seam
  for (const x of [0, W]) { words(c, 'ADITHYAN M', x, Y(.38), .06 * M, C.white, { width: .27 * M }); emblem(c, x, Y(.29), .036 * M); words(c, 'Bhudha Drifts', x, Y(.21), .05 * M, C.red, { width: .24 * M }); }
  // belt
  c.fillStyle = C.deep; c.fillRect(0, Y(.052), W, .042 * M); c.fillStyle = 'rgba(255,255,255,.14)'; for (const y of [.049, .014]) for (let x = 0; x < W; x += 12) c.fillRect(x, Y(y), 7, 2);
  patch(c, 'AM', X(.02), Y(.031), .05 * M, .03 * M, C.red, C.white);
  for (const s of [-1, 1]) seam(c, [[X(s * .135), Y(.5)], [X(s * .125), Y(.4)], [X(s * .118), Y(.25)], [X(s * .11), Y(.055)]]);
  crease(c, W, H, shade, W / 3, W / 3);
}));
// Sleeves: the outer face is the middle of the canvas, the shoulder (or elbow) its lower edge
const sleeveArt = (upper, shade) => texture(canvas(1024, 1024, (c, w) => {
  c.fillStyle = C.navy; c.fillRect(0, 0, w, w); c.fillStyle = C.blue; c.fillRect(0, 0, 130, w); c.fillRect(w - 130, 0, 130, w); c.fillStyle = C.red; c.fillRect(130, 0, 16, w); c.fillRect(w - 146, 0, 16, w);
  if (upper) { c.fillStyle = C.red; c.fillRect(0, 826, w, 14); c.fillStyle = C.blue; c.fillRect(0, 838, w, 200); c.save(); c.translate(512, 715); c.rotate(PI); emblem(c, 0, 0, 62); c.restore(); [['PYTHON', C.white, C.navy], ['SPRING BOOT', C.blue, C.white], ['POSTGRESQL', C.red, C.white]].forEach((p, i) => patch(c, p[0], 512, 560 - i * 118, 300, 88, p[1], p[2], PI)); }
  else { words(c, 'ADITHYAN', 512, 450, 140, C.white, { turn: -PI / 2, width: 520 }); c.fillStyle = C.red; c.fillRect(0, 0, w, 60); }
  seam(c, [[250, 0], [250, w]]); seam(c, [[774, 0], [774, w]]); crease(c, w, w, shade, w, w);
}));

const nomex = (cloth, map, repeat = [1, 1]) => { const normalMap = cloth.normal.clone(); normalMap.repeat.set(...repeat); return new THREE.MeshPhysicalMaterial({ map: map || null, color: map ? '#fff' : C.navy, roughness: .74, normalMap, normalScale: new THREE.Vector2(.85, .85), sheen: .35, sheenRoughness: .45, sheenColor: new THREE.Color('#6a7890') }); };

// Cylinder-wrap a sculpted body so the print meets cleanly at the back
export function wrapTorso(geo) {
  const g = geo.toNonIndexed(), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i += 3) {
    const u = [0, 1, 2].map(k => Math.atan2(p.getX(i + k) / .172, p.getZ(i + k) / .118) / (2 * PI) + .5), wide = Math.max(...u) - Math.min(...u) > .5;
    u.forEach((q, k) => uv.setXY(i + k, wide && q < .5 ? q + 1 : q, (p.getY(i + k) + .13) * M / H));
  }
  return g;
}
export function suitMaterials() {
  const cloth = fabric(), body = torsoArt(cloth.shade); body.wrapS = THREE.RepeatWrapping;
  const stripe = texture(canvas(256, 4, c => { c.fillStyle = C.navy; c.fillRect(0, 0, 256, 4); c.fillStyle = C.red; c.fillRect(231, 0, 4, 4); c.fillStyle = C.blue; c.fillRect(235, 0, 21, 4); }));
  stripe.wrapT = THREE.RepeatWrapping;
  return { torso: nomex(cloth, body, [3, 2.3]), upper: nomex(cloth, sleeveArt(true, cloth.shade)), fore: nomex(cloth, sleeveArt(false, cloth.shade)), leg: nomex(cloth, stripe, [.6, 1]), plain: nomex(cloth, undefined, [1, .3]) };
}

// A sleeve: radius along its length, gathered into folds where the arm bends
export function sleeve(y0, y1, radius, gather) {
  const nu = 56, nv = 60, pos = [], uv = [], idx = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const t = j / nv, y = lerp(y0, y1, t), a = (i / nu - .5) * 2 * PI, sx = Math.sin(a), cz = Math.cos(a), n = noise(sx * 1.6 + 20, cz * 1.6 + y * 26 + 20) - .5;
    const g = gather(t), r = radius(t) + g * (Math.sin(y * 210 + sx * 2.2 + n * 9) * .0045 + n * .012) + n * .006 * Math.min(1, t * 3);
    pos.push(sx * r, y, cz * r); uv.push(i / nu, t);
    if (i < nu && j < nv) { const q = j * (nu + 1) + i; idx.push(q, q + 1, q + nu + 1, q + 1, q + nu + 2, q + nu + 1); }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals(); weld(geo, nu, nv); return geo;
}
function weld(geo, nu, nv) { const n = geo.attributes.normal, v = new THREE.Vector3(), w = new THREE.Vector3(); for (let j = 0; j <= nv; j++) { const a = j * (nu + 1), b = a + nu; v.fromBufferAttribute(n, a).add(w.fromBufferAttribute(n, b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); } }

// ---------- gloves. Fingers along +y, back of the hand +z, thumb +x (a left hand)
const KNUCKLE = [[.031, .093, .0108, [.044, .027, .021]], [.0105, .097, .011, [.049, .031, .022]], [-.0105, .093, .0106, [.045, .029, .022]], [-.030, .084, .0098, [.035, .021, .019]]];
const POSES = {
  type: { curl: [[14, 28, 16], [14, 32, 18], [14, 30, 18], [12, 26, 16]], spread: [.05, .01, -.035, -.09], thumb: [[.02, .016, -.008], [.047, .05, -.016], [.056, .078, -.024], [.053, .102, -.032]] },
  point: { curl: [[4, 7, 5], [74, 96, 48], [78, 96, 48], [80, 94, 46]], spread: [0, 0, 0, 0], thumb: [[.02, .016, -.012], [.042, .046, -.03], [.034, .078, -.046], [.012, .092, -.057]] },
};
export const FINGERTIP = new THREE.Vector3(.031, .191, -.014);
export function glove(pose) {
  const { curl, spread, thumb } = POSES[pose], bones = [], groups = [];
  KNUCKLE.forEach(([x, y, r, len], f) => {
    const chain = [[x * .62, .012, 0, x, y, 0, .0165, r * 1.22]]; let px = x, py = y, pz = 0, a = 0;
    len.forEach((l, i) => { a += curl[f][i] * PI / 180; const nx = px + Math.sin(spread[f]) * l * Math.cos(a), ny = py + Math.cos(a) * l, nz = pz - Math.sin(a) * l, w = [1.08, .98, .9, .8]; chain.push([px, py, pz, nx, ny, nz, r * w[i], r * w[i + 1]]); px = nx; py = ny; pz = nz; }); bones.push(chain);
  });
  groups.push(thumb.slice(1).map((q, i) => [...thumb[i], ...q, [.0165, .0128, .0112][i], [.0128, .0112, .0094][i]]));
  const run = (chain, x, y, z, k) => { let d = 9; for (const b of chain) d = smin(d, rod(x, y, z, ...b), k); return d; };
  const shape = (x, y, z) => {
    let d = 9; for (const c of bones) d = smin(d, rod(x, y, z, ...c[0]), .016); // palm
    for (const c of bones) d = smin(d, run(c.slice(1), x, y, z, .0035), .0042);
    d = smin(d, run(groups[0], x, y, z, .005), .009);
    d = smin(d, rod(x, y, z, 0, -.012, 0, 0, .022, 0, .026, .024), .018); // wrist
    const cuff = smax(Math.hypot(x, z * 1.12) - .0345 - Math.sin(y * 420) * .0004, Math.abs(y + .022) - .021, .006);
    d = smin(d, cuff, .004);
    return d + (noise(x * 150 + 30, y * 95 + z * 90 + 30) - .5) * .0016 * smooth(y, .0, .03);
  };
  return sculpt(shape, [-.062, -.05, -.082], [.082, .215, .04], .0036, (c, x, y, z) => {
    c.set(C.navy); const across = Math.abs(x) < .05;
    if (z < -.011 && pose === 'type') c.set('#15171c');                               // suede palm
    if (across && z > .004 && y > .066 && y < .082) c.set(C.red);                    // knuckle band
    if (across && z > .004 && y >= .082 && y < .087) c.set(C.white);
    if (y < -.001 && y > -.043) c.set(Math.abs(y + .021) < .008 ? C.red : C.deep);  // strap
  });
}

// ---------- helmet. A shape sampled along rays from its centre, so the livery maps like a globe
const shell = (x, y, z) => {
  let d = egg(x, y, z, 0, .046, -.014, .124, .122, .147);
  d = smin(d, egg(x, y, z, 0, -.058, .046, .088, .066, .108), .075);
  d = smin(d, egg(x, y, z, 0, -.045, -.05, .106, .075, .098), .05);
  return smax(d, -(y + .118 - z * .06), .02);
};
const PORT = { mid: .1, half: .285, wide: 1.72 };  // eye port, in radians
const portEdge = a => PORT.half * Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(a) / PORT.wide), 4.5)), .5), portMid = a => PORT.mid + .05 * (a / PORT.wide) ** 2;
function radiusAt(a, e) {
  const dx = Math.sin(a) * Math.cos(e), dy = Math.sin(e), dz = Math.cos(a) * Math.cos(e); let lo = .05, hi = .24;
  for (let i = 0; i < 15; i++) { const m = (lo + hi) / 2; shell(dx * m, dy * m, dz * m) < 0 ? lo = m : hi = m; } return lo;
}
function globe(nu, nv, at, uvAt) {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const [a, e, r] = at(i / nu, j / nv); pos.push(Math.sin(a) * Math.cos(e) * r, Math.sin(e) * r, Math.cos(a) * Math.cos(e) * r); uv.push(...uvAt(i / nu, j / nv, a, e));
    if (i < nu && j < nv) { const q = j * (nu + 1) + i; idx.push(q, q + 1, q + nu + 1, q + 1, q + nu + 2, q + nu + 1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const livery = () => texture(canvas(2048, 1024, (c, w, h) => {
  const px = a => w / 2 + a / (2 * PI) * w, py = e => h / 2 - e / PI * h;
  c.fillStyle = C.white; c.fillRect(0, 0, w, h);
  const blob = (color, pts) => { c.fillStyle = color; c.beginPath(); c.moveTo(px(pts[0][0]), py(pts[0][1])); for (let i = 1; i < pts.length; i += 3) c.bezierCurveTo(...[0, 1, 2].flatMap(k => [px(pts[i + k][0]), py(pts[i + k][1])])); c.fill(); };
  for (const s of [-1, 1]) {
    const f = pts => pts.map(p => [p[0] * s, p[1]]);
    blob(C.blue, f([[3.3, .5], [2.6, .62], [2.1, .42], [1.5, -.12], [1.1, -.42], [.7, -.52], [.34, -.5], [.5, -.75], [.9, -1], [1.2, -1.6], [2, -1.6], [3.3, -1.6], [3.3, -1.6], [3.3, -1], [3.3, 0], [3.3, .5]]));
    blob(C.navy, f([[3.3, .28], [2.6, .4], [2.15, .22], [1.62, -.28], [1.2, -.6], [.9, -.7], [.62, -.72], [.8, -.9], [1, -1.1], [1.2, -1.6], [2, -1.6], [3.3, -1.6], [3.3, -1.6], [3.3, -1], [3.3, 0], [3.3, .28]]));
    blob(C.yellow, f([[3.3, .62], [2.6, .74], [2.05, .52], [1.5, 0], [2.05, .44], [2.6, .66], [3.3, .54], [3.3, .56], [3.3, .6], [3.3, .62]]));
  }
  // crown: a red swoop from brow to nape, edged in navy and yellow
  for (const [color, drop] of [[C.navy, .115], [C.yellow, .05], [C.red, 0]]) { c.fillStyle = color; c.beginPath(); c.moveTo(0, 0); for (let i = 0; i <= 256; i++) { const a = (i / 256 - .5) * 2 * PI; c.lineTo(px(a), py(.93 - .13 * Math.cos(a) + .1 * Math.cos(a * 3) - drop)); } c.lineTo(w, 0); c.fill(); }
  c.fillStyle = C.navy; c.fillRect(0, 0, w, py(1.33));
  for (const s of [-1, 1]) { emblem(c, px(s * 2.12), py(.02), 50); words(c, 'ADITHYAN', px(s * 1.28), py(-.5), 50, C.white, { turn: s * .36, width: 220 }); }
  words(c, 'Bhudha Drifts', px(0), py(-.4), 44, C.red, { width: 190 });
  for (const x of [0, w]) words(c, 'ADITHYAN M', x, py(.28), 60, C.navy, { width: 330 });
  // chin vents
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { c.save(); c.translate(px(s * (.12 + i * .1)), py(-.6 + i * .012)); c.fillStyle = '#07090d'; c.beginPath(); c.roundRect(-13, -16, 26, 32, 8); c.fill(); c.restore(); }
  // rubber around the eye port and the base
  c.fillStyle = '#0b0d11'; c.beginPath(); for (let i = 0; i <= 200; i++) { const a = -PORT.wide * 1.02 + i / 200 * 2.04 * PORT.wide; c.lineTo(px(a), py(portMid(a) + portEdge(a / 1.02) + .012)); } for (let i = 200; i >= 0; i--) { const a = -PORT.wide * 1.02 + i / 200 * 2.04 * PORT.wide; c.lineTo(px(a), py(portMid(a) - portEdge(a / 1.02) - .03)); } c.fill();
  for (let i = 0; i <= 256; i++) { const a = (i / 256 - .5) * 2 * PI; c.fillRect(px(a) - 1, py(-.83 + .13 * Math.cos(a)), w / 256 + 2, h); }
}));
export function makeHelmet() {
  const g = new THREE.Group(), nu = 200, nv = 130, add = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  const paint = new THREE.MeshPhysicalMaterial({ map: livery(), roughness: .34, clearcoat: 1, clearcoatRoughness: .04 }), carbon = new THREE.MeshPhysicalMaterial({ color: '#0d0f13', roughness: .4, clearcoat: .7, clearcoatRoughness: .2 }), steel = new THREE.MeshStandardMaterial({ color: '#c3c7cb', metalness: 1, roughness: .3 });
  const body = globe(nu, nv, (u, v) => {
    const a = (u - .5) * 2 * PI, e = (v - .5) * PI * .9999, r = radiusAt(a, e), lid = portEdge(a), inPort = Math.abs(a) < PORT.wide ? smooth(lid - Math.abs(e - portMid(a)), -.03, .03) : 0;
    const crown = Math.exp(-(((Math.abs(a) - .32) / .07) ** 2)) * smooth(e, .62, .72) * (1 - smooth(e, .98, 1.1)); // two raised air ducts
    return [a, e, r - inPort * .006 + crown * .005];
  }, (u, v) => [u, v]); weld(body, nu, nv); add(body, paint);
  const glass = new THREE.MeshPhysicalMaterial({ color: '#3a2a20', roughness: .05, metalness: .9, clearcoat: 1, clearcoatRoughness: .02, iridescence: .45, iridescenceIOR: 1.7, iridescenceThicknessMinimum: 250, iridescenceThicknessMaximum: 250, envMapIntensity: 1.5, side: THREE.DoubleSide });
  const over = (top, bottom, lift) => (u, v) => { const a = (u - .5) * 2 * PORT.wide * .995, q = portEdge(a), e = portMid(a) + lerp(bottom, top, v) * q, rim = Math.min(1, Math.min(u, 1 - u) * 40, Math.min(v, 1 - v) * 14); return [a, e, radiusAt(a, e) + lift * Math.sqrt(rim) - .001]; };
  add(globe(110, 30, over(1, -1, .0032), (u, v) => [u, v]), glass);
  // name strip across the top of the visor
  const strip = texture(canvas(2048, 128, (c, w, h) => { c.fillStyle = C.navy; c.fillRect(0, 0, w, h); c.fillStyle = C.red; c.fillRect(0, h - 12, w, 12); for (const x of [.5, .2, .8]) words(c, 'ADITHYAN', w * x, h * .48, 92, C.white, { width: 360 }); }));
  add(globe(110, 8, (u, v) => { const [a, e, r] = over(1.03, .56, .0046)(.07 + u * .86, v); return [a, e, r]; }, (u, v) => [u, v]), new THREE.MeshPhysicalMaterial({ map: strip, roughness: .35, clearcoat: .8, side: THREE.DoubleSide }));
  // visor hinges, tether posts, rear spoiler
  for (const s of [-1, 1]) {
    const on = (a, e, out) => { const r = radiusAt(a, e) + out; return new THREE.Vector3(Math.sin(a) * Math.cos(e) * r, Math.sin(e) * r, Math.cos(a) * Math.cos(e) * r); };
    const stud = (a, e, r, h, mat, out) => { const m = add(new THREE.CylinderGeometry(r * .86, r, h, 32), mat); m.position.copy(on(a, e, out)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), m.position.clone().normalize()); };
    stud(s * 1.6, .15, .0165, .007, carbon, .003); stud(s * 1.6, .15, .006, .004, steel, .008); stud(s * 2.05, -.42, .0085, .012, steel, .004);
    const rib = add(new THREE.CapsuleGeometry(.0055, .07, 6, 14), carbon); rib.position.copy(on(PI - s * .34, .52, .002)); rib.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), on(PI - s * .3, .85, 0).sub(on(PI - s * .38, .2, 0)).normalize());
  }
  const lip = globe(60, 10, (u, v) => { const a = PI + (u - .5) * 1.7, e = -.3 + v * .2, r = radiusAt(a, e) + .014 * Math.sin(v * PI * .5) * Math.pow(Math.sin(u * PI), .6) * (v < 1 ? 1 : 0); return [a, e, r]; }, (u, v) => [u, v]); add(lip, carbon).material.side = THREE.DoubleSide;
  return g;
}
