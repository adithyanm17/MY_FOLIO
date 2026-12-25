// Objects on the shelves. Each project is a thing you can pick up.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { spine, label, marks, texture, canvas, random } from './textures.js';

export const std = (color, roughness = .6, more = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...more });
export const gloss = (color, more = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .32, clearcoat: .8, clearcoatRoughness: .15, ...more });
export const metal = (color = '#b8bdbd', roughness = .28) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 1 });
export function put(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}
export const box = (w, h, d, r = .006, s = 3) => new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export const cyl = (r, h, s = 32, r2 = r) => new THREE.CylinderGeometry(r2, r, h, s);
const flat = Math.PI / 2;
const paper = std('#efece2', .95), black = std('#15181a', .55), rubber = std('#17191a', .9);

export function book(w, h, d, bg, ink, title, sub, opts = {}) {
  const g = new THREE.Group(), cover = std(bg, opts.rough ?? .62);
  put(g, box(w - .006, h - .012, d - .01, .002), paper, 0, h / 2, -.004);
  put(g, box(.004, h, d, .0018), cover, -w / 2 + .002, h / 2, 0); put(g, box(.004, h, d, .0018), cover, w / 2 - .002, h / 2, 0);
  put(g, box(w, h, .008, .0035), cover, 0, h / 2, d / 2 - .002);
  if (title) put(g, new THREE.PlaneGeometry(w * .94, h * .985), new THREE.MeshStandardMaterial({ map: spine(title, sub, bg, ink, { mark: opts.mark, h: 640, w: Math.round(640 * w / h) }), roughness: .55 }), 0, h / 2, d / 2 + .0023);
  return g;
}

export function documentBinder() {
  const g = book(.088, .315, .25, '#15171c', '#ffffff', 'Document Control', '', { mark: marks.dial, rough: .4 });
  return g;
}

function wheel(r, w, hub = '#d8dbd8') {
  const g = new THREE.Group();
  put(g, new THREE.TorusGeometry(r * .74, r * .28, 14, 30), rubber, 0, 0, 0).scale.z = w / (r * .56);
  put(g, cyl(r * .56, w * .8, 26), metal(hub, .35), 0, 0, 0, flat); put(g, cyl(r * .18, w * .95, 14), std('#5b6060', .5), 0, 0, 0, flat);
  return g;
}

export function bus() { // drives toward local +x
  const g = new THREE.Group(), red = gloss('#c22a1c'), yellow = gloss('#f3b521'), glass = new THREE.MeshPhysicalMaterial({ color: '#16272b', roughness: .06, metalness: .2, clearcoat: 1 }), L = .3, W = .098;
  put(g, box(L, .046, W, .012, 5), red, 0, .046, 0);
  put(g, box(L - .002, .013, W + .0012, .004), yellow, 0, .066, 0);
  put(g, box(L - .006, .05, W - .008, .013, 5), glass, 0, .096, 0);
  put(g, box(L - .002, .024, W, .011, 5), yellow, 0, .129, 0);
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) put(g, box(.007, .052, .004, .0015), yellow, -.137 + i * .0435, .096, s * (W / 2 - .003));
  for (const s of [-1, 1]) put(g, box(.007, .052, .006, .002), yellow, .143, .096, s * .04);
  // roof rack with luggage
  for (const s of [-1, 1]) { put(g, cyl(.0016, .17, 8), metal(), -.03, .155, s * .036, 0, 0, flat); for (const x of [-.11, -.03, .05]) put(g, cyl(.0014, .016, 8), metal(), x, .148, s * .036); }
  put(g, box(.055, .022, .05, .005), std('#7b5638', .7), -.08, .153, .004); put(g, box(.042, .028, .042, .008), std('#35606a', .75), -.022, .156, -.008); put(g, box(.05, .017, .036, .005), std('#d9d2bd', .8), .03, .15, .006);
  const board = texture(canvas(512, 72, (c, w, h) => { c.fillStyle = '#14191a'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd35a'; c.font = '700 50px "Anek Latin"'; c.textAlign = 'center'; c.fillText('TRAVELS ERP', w / 2, 54); }));
  const sign = new THREE.MeshStandardMaterial({ map: board, emissive: '#ffffff', emissiveMap: board, emissiveIntensity: .5, roughness: .4 });
  put(g, new THREE.PlaneGeometry(.12, .0165), sign, .02, .129, W / 2 + .0006);
  put(g, new THREE.PlaneGeometry(.07, .0135), sign, L / 2 + .0006, .129, 0, 0, flat);
  const lamp = std('#fff4cf', .2, { emissive: '#ffdf9a', emissiveIntensity: 1.6 }), tail = std('#ff3a25', .3, { emissive: '#ff2a10', emissiveIntensity: .8 });
  for (const s of [-1, 1]) { put(g, new THREE.SphereGeometry(.0085, 18, 12), lamp, L / 2 - .002, .044, s * .034).scale.x = .5; put(g, box(.004, .016, .008, .002), tail, -L / 2, .05, s * .038); }
  put(g, box(.008, .009, W + .002, .003), metal(), L / 2, .027, 0); put(g, box(.005, .012, .044, .002), black, L / 2 + .001, .046, 0);
  const wheels = [];
  for (const x of [-.092, .096]) for (const s of [-1, 1]) { const w = wheel(.023, .016); w.position.set(x, .023, s * (W / 2 - .006)); g.add(w); wheels.push(w); }
  g.userData.wheels = wheels; return g;
}

export function signpost(text) {
  const g = new THREE.Group(); put(g, cyl(.0028, .19, 12), metal('#8f9695', .4), 0, .095, 0); put(g, cyl(.013, .005, 24), black, 0, .003, 0);
  const t = label(320, 110, '#12514a', (c, w, h) => { c.strokeStyle = '#f4f7f3'; c.lineWidth = 5; c.strokeRect(9, 9, w - 18, h - 18); c.fillStyle = '#f4f7f3'; c.font = '650 52px "Anek Latin"'; c.textAlign = 'center'; c.fillText(text, w / 2, 73); });
  put(g, box(.124, .044, .004, .002), std('#12514a', .5), 0, .2, 0); put(g, new THREE.PlaneGeometry(.122, .042), new THREE.MeshStandardMaterial({ map: t, roughness: .5 }), 0, .2, .0024);
  return g;
}

export function phone() {
  const g = new THREE.Group(), s = new THREE.Group(); g.add(s); s.position.set(0, .093, 0); s.rotation.x = -.2;
  put(s, box(.082, .168, .009, .0045, 5), metal('#30373a', .35));
  const t = label(328, 680, '#f1f5f2', (c, w) => {
    c.fillStyle = '#12514a'; c.fillRect(0, 0, w, 150); c.fillStyle = '#fff'; c.font = '650 40px "Anek Latin"'; c.fillText('ERP on mobile', 26, 104);
    ['Orders', 'Stock', 'Approvals', 'Staff'].forEach((n, i) => { const x = 24 + (i % 2) * 146, y = 176 + (i >> 1) * 146; c.fillStyle = ['#f5b32e', '#cfe3dc', '#dfe3f3', '#f3d4c8'][i]; c.beginPath(); c.roundRect(x, y, 134, 134, 18); c.fill(); c.fillStyle = '#16302f'; c.font = '600 27px "Anek Latin"'; c.fillText(n, x + 14, y + 112); });
    for (let i = 0; i < 3; i++) { c.fillStyle = '#dbe5e0'; c.beginPath(); c.roundRect(24, 484 + i * 62, 280, 48, 12); c.fill(); }
  });
  put(s, new THREE.PlaneGeometry(.076, .16), new THREE.MeshStandardMaterial({ map: t, emissive: '#fff', emissiveMap: t, emissiveIntensity: .35, roughness: .15 }), 0, 0, .0047);
  put(g, box(.066, .008, .07, .003), metal('#30373a', .4), 0, .004, .002); put(g, box(.05, .07, .005, .002), metal('#30373a', .4), 0, .036, -.022, -.2); put(g, box(.066, .014, .008, .003), metal('#30373a', .4), 0, .012, .026);
  return g;
}

export function deskPhone() {
  const g = new THREE.Group(), body = std('#d8dcd6', .45), dark = std('#23292b', .5);
  put(g, box(.17, .03, .15, .01), body, 0, .025, 0, .2); put(g, box(.042, .024, .165, .01, 5), dark, -.058, .062, 0, .2);
  put(g, box(.044, .03, .042, .012, 5), dark, -.058, .063, .062, .2); put(g, box(.044, .03, .042, .012, 5), dark, -.058, .087, -.058, .2);
  const t = label(256, 128, '#bfe0c4', c => { c.fillStyle = '#18342a'; c.font = '600 34px "Anek Latin"'; c.fillText('Factory floor', 18, 54); c.font = '500 28px "Anek Latin"'; c.fillText('Calling…', 18, 96); });
  put(g, new THREE.PlaneGeometry(.082, .036), new THREE.MeshStandardMaterial({ map: t, emissive: '#fff', emissiveMap: t, emissiveIntensity: .3 }), .03, .0535, -.04, .2 - flat);
  for (let i = 0; i < 12; i++) put(g, box(.017, .006, .013, .0025), dark, .007 + (i % 3) * .023, .0465 - (i >> 2) * 0 - Math.floor(i / 3) * .0038, .004 + Math.floor(i / 3) * .018, .2);
  const pts = []; for (let i = 0; i <= 160; i++) { const a = i / 160; pts.push(new THREE.Vector3(-.085 - Math.sin(a * 3.14) * .022 + Math.cos(i * .9) * .005, .035 - Math.sin(a * 3.14) * .02 + Math.sin(i * .9) * .005, .07 - a * .13)); }
  put(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 500, .0018, 6), dark);
  return g;
}

export function raceCar() { // nose toward +x
  const g = new THREE.Group(), blue = gloss('#1b3fb0'), trim = gloss('#f5b32e'), carbon = std('#17191b', .4);
  put(g, box(.21, .006, .062, .003), carbon, -.01, .014, 0);
  const nose = put(g, cyl(.02, .12, 24, .007), blue, .105, .03, 0, 0, 0, -flat); nose.scale.x = .75;
  const tub = put(g, new THREE.SphereGeometry(.03, 32, 20), blue, .0, .035, 0); tub.scale.set(2.2, .72, .82);
  const tail = put(g, new THREE.SphereGeometry(.026, 28, 18), blue, -.055, .042, 0); tail.scale.set(2.4, .95, .6);
  for (const s of [-1, 1]) { const pod = put(g, new THREE.SphereGeometry(.022, 24, 16), blue, -.028, .028, s * .031); pod.scale.set(2.2, .72, .7); put(g, box(.03, .012, .003, .001), trim, -.02, .031, s * .0465); }
  put(g, box(.026, .005, .15, .002), trim, .155, .014, 0); for (const s of [-1, 1]) put(g, box(.034, .018, .003, .001), blue, .153, .019, s * .075);
  put(g, box(.026, .004, .092, .002), trim, -.118, .073, 0); put(g, box(.02, .004, .092, .002), blue, -.123, .06, 0); for (const s of [-1, 1]) put(g, box(.036, .045, .003, .001), blue, -.118, .055, s * .046);
  put(g, new THREE.TorusGeometry(.019, .0025, 10, 28, Math.PI), carbon, .012, .055, 0, flat, 0, -flat); put(g, new THREE.SphereGeometry(.0125, 22, 16), gloss('#f2f2ec'), -.008, .058, 0); put(g, box(.012, .005, .018, .002), black, .002, .059, 0);
  for (const [x, r, w] of [[.092, .025, .022], [-.088, .027, .028]]) for (const s of [-1, 1]) { const h = wheel(r, w, '#444b4d'); h.position.set(x, r, s * .064); g.add(h); put(g, cyl(.002, .04, 8), carbon, x, r + .003, s * .038, flat); }
  return g;
}

export function robotArm() {
  const g = new THREE.Group(), o = gloss('#f08a24'), d = std('#262b2d', .5); g.userData.joints = [];
  put(g, cyl(.045, .02, 40), d, 0, .01, 0); const turn = new THREE.Group(); g.add(turn); put(turn, cyl(.032, .03, 32, .028), o, 0, .034, 0);
  const seg = (parent, y, len, rot) => { const j = new THREE.Group(); j.position.y = y; j.rotation.z = rot; parent.add(j); put(j, cyl(.017, .042, 28), d, 0, 0, 0, flat); put(j, box(.022, len, .024, .007), o, 0, len / 2, 0); g.userData.joints.push(j); return j; };
  const a = seg(turn, .058, .1, .42), b = seg(a, .1, .085, -1.35), c = seg(b, .085, .038, -.75); g.userData.turn = turn;
  for (const s of [-1, 1]) { put(c, box(.005, .03, .012, .002), metal(), s * .011, .055, 0, 0, 0, s * -.3); put(c, box(.005, .022, .012, .002), metal(), s * .0125, .077, 0, 0, 0, s * .32); }
  // the sensor pads that read the muscle signal
  const curve = new THREE.CatmullRomCurve3([[-.04, .008, .02], [-.07, .004, .045], [-.085, .005, .03], [-.105, .005, .05]].map(p => new THREE.Vector3(...p)));
  put(g, new THREE.TubeGeometry(curve, 30, .0016, 6), std('#c23a2c', .6)); put(g, cyl(.013, .004, 24), std('#e7e9e4', .7), -.107, .003, .052); put(g, cyl(.005, .006, 16), metal(), -.107, .005, .052);
  return g;
}

export function waterRobot() {
  const g = new THREE.Group(), hull = gloss('#e9ede8'), teal = gloss('#1c8a8c');
  for (const s of [-1, 1]) { const f = put(g, new THREE.CapsuleGeometry(.017, .15, 10, 24), hull, 0, .025, s * .048, 0, 0, flat); f.scale.set(.9, 1, 1); put(g, new THREE.CapsuleGeometry(.0172, .02, 8, 24), teal, .055, .025, s * .048, 0, 0, flat); }
  put(g, box(.13, .009, .094, .003), teal, -.012, .044, 0); put(g, box(.06, .034, .056, .008), hull, -.034, .065, 0);
  const panel = label(256, 256, '#12233f', c => { c.strokeStyle = '#6f88b0'; c.lineWidth = 3; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, 256); c.moveTo(0, i * 64); c.lineTo(256, i * 64); c.stroke(); } });
  put(g, box(.078, .004, .078, .001), metal(), -.034, .088, 0, 0, 0, .1); put(g, new THREE.PlaneGeometry(.074, .074), new THREE.MeshPhysicalMaterial({ map: panel, roughness: .15, clearcoat: 1 }), -.0342, .0905, 0, -flat, .1, 0);
  put(g, box(.1, .003, .062, .001), std('#2a3032', .8), .066, .036, 0, 0, 0, -.42); for (let i = 0; i < 7; i++) put(g, box(.003, .009, .06, .001), teal, .03 + i * .0125, .054 - i * .0056, 0, 0, 0, -.42);
  put(g, cyl(.0012, .05, 8), metal(), -.058, .105, .02); put(g, new THREE.SphereGeometry(.004, 14, 10), std('#ff5c36', .4, { emissive: '#ff3d14', emissiveIntensity: 1 }), -.058, .131, .02);
  return g;
}

export function chipBoard() {
  const g = new THREE.Group(), b = new THREE.Group(); g.add(b); b.position.set(0, .083, 0); b.rotation.x = -.24;
  const t = label(640, 460, '#0f5a3c', (c, w, h) => {
    const r = random(4); c.strokeStyle = '#2f8a60'; c.lineWidth = 5; c.lineJoin = 'round';
    for (let i = 0; i < 38; i++) { let x = Math.round(r() * 40) * 16, y = Math.round(r() * 28) * 16; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 3; k++) { r() > .5 ? x += (r() > .5 ? 1 : -1) * 64 : y += (r() > .5 ? 1 : -1) * 64; c.lineTo(x, y); } c.stroke(); c.fillStyle = '#dcb85a'; c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); }
    c.fillStyle = '#e9f3ea'; c.font = '600 30px "Anek Latin"'; c.fillText('module counter', 26, h - 26);
  });
  put(b, box(.205, .148, .004, .0018), std('#0f5a3c', .5)); put(b, new THREE.PlaneGeometry(.202, .145), new THREE.MeshPhysicalMaterial({ map: t, roughness: .4, clearcoat: .5 }), 0, 0, .0022);
  put(b, box(.052, .052, .008, .002), std('#1a1d1f', .4), -.045, .012, .006); put(b, new THREE.PlaneGeometry(.046, .046), new THREE.MeshStandardMaterial({ map: label(128, 128, '#1c2022', c => { c.fillStyle = '#c9d0cd'; c.font = '650 30px "Anek Latin"'; c.fillText('Verilog', 16, 72); }), roughness: .5 }), -.045, .012, .0101);
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { put(b, box(.0022, .006, .002, .0008), metal('#d9d9d2'), -.065 + i * .005, .012 + s * .0285, .0035); put(b, box(.006, .0022, .002, .0008), metal('#d9d9d2'), -.045 + s * .0285, -.008 + i * .005, .0035); }
  const wave = label(320, 190, '#0b1413', (c, w) => { c.strokeStyle = '#8df0a8'; c.lineWidth = 6; [16, 32, 64].forEach((p, k) => { c.beginPath(); for (let x = 0, on = 0; x <= w; x += p, on ^= 1) { const y = 50 + k * 58 - on * 32; c.lineTo(x, y); c.lineTo(x + p, y); } c.stroke(); }); });
  put(b, box(.072, .045, .006, .002), black, .055, .014, .005); put(b, new THREE.PlaneGeometry(.065, .038), new THREE.MeshStandardMaterial({ map: wave, emissive: '#fff', emissiveMap: wave, emissiveIntensity: .8 }), .055, .014, .0083);
  for (let i = 0; i < 4; i++) put(b, new THREE.SphereGeometry(.003, 12, 8), std('#ffc94d', .3, { emissive: '#ffae1a', emissiveIntensity: i % 2 ? 2 : .1 }), .03 + i * .014, -.028, .004);
  put(g, box(.17, .012, .04, .004), std('#8a5a34', .6), 0, .006, .01); return g;
}

export function templateCards() {
  const g = new THREE.Group();
  const card = (x, z, ry, bg, draw) => { const s = new THREE.Group(); s.position.set(x, .082, z); s.rotation.set(-.13, ry, 0, 'YXZ'); g.add(s); put(s, box(.13, .16, .008, .003), std('#f2f4f1', .5)); put(s, new THREE.PlaneGeometry(.12, .15), new THREE.MeshPhysicalMaterial({ map: label(480, 600, bg, draw), roughness: .3, clearcoat: .5 }), 0, 0, .0042); };
  card(.04, -.03, -.16, '#e9ece4', (c, w) => { c.fillStyle = '#25302b'; c.font = '650 50px "Anek Latin"'; c.fillText('The shop', 36, 80); ['#c1764a', '#6d8c74', '#e2b64a', '#4c6f8a'].forEach((k, i) => { c.fillStyle = '#fff'; c.beginPath(); c.roundRect(36 + (i % 2) * 212, 120 + (i >> 1) * 226, 196, 206, 14); c.fill(); c.fillStyle = k; c.beginPath(); c.arc(134 + (i % 2) * 212, 205 + (i >> 1) * 226, 52, 0, 7); c.fill(); c.fillRect(56 + (i % 2) * 212, 288 + (i >> 1) * 226, 100, 10); }); });
  card(-.045, .03, .14, '#3a45c9', (c, w, h) => { c.fillStyle = '#fff'; c.font = '700 92px "Anek Latin"'; c.fillText('Your', 40, 130); c.fillText('portfolio', 40, 214); c.fillStyle = '#ffc857'; c.beginPath(); c.arc(330, 420, 104, 0, 7); c.fill(); c.fillStyle = '#ff7f5c'; c.fillRect(48, 350, 180, 180); });
  return g;
}

export function bottle() {
  const g = new THREE.Group(), glass = new THREE.MeshPhysicalMaterial({ color: '#6b3510', roughness: .1, clearcoat: 1, metalness: .1 });
  const make = (s, x, z) => { const b = new THREE.Group(); b.position.set(x, 0, z); b.scale.setScalar(s); g.add(b);
    put(b, new THREE.LatheGeometry([[0, 0], [.03, 0], [.034, .004], [.034, .088], [.029, .103], [.013, .114], [.013, .126], [0, .126]].map(p => new THREE.Vector2(...p)), 40), glass); put(b, cyl(.0155, .024, 30), std('#e9e4d2', .5), 0, .136, 0);
    const t = label(512, 256, '#f1eedd', (c, w) => { c.textAlign = 'center'; c.fillStyle = '#365a35'; c.font = '700 50px "Anek Latin"'; c.fillText('Gayathri', w / 2, 118); c.fillText('Naturals', w / 2, 172); c.beginPath(); c.ellipse(w / 2, 46, 11, 26, .6, 0, 7); c.fill(); });
    const l = put(b, new THREE.CylinderGeometry(.0345, .0345, .05, 40, 1, true, -1.3, 2.6), new THREE.MeshStandardMaterial({ map: t, roughness: .8 }), 0, .047, 0); l.castShadow = false; };
  make(1.05, -.03, 0); make(.74, .042, .022); return g;
}

export function scooter() { // faces +x
  const g = new THREE.Group(), c = gloss('#2c7f86'), seat = std('#3a2a20', .6), chrome = metal('#d6dad8', .18);
  for (const x of [-.058, .066]) { const w = wheel(.024, .013); w.position.set(x, .024, 0); g.add(w); }
  const rear = put(g, new THREE.SphereGeometry(.036, 32, 20), c, -.05, .052, 0); rear.scale.set(1.25, .88, .72); put(g, box(.075, .008, .042, .004), c, .012, .031, 0);
  put(g, box(.012, .07, .05, .006), c, .046, .064, 0, 0, 0, .28); const fender = put(g, new THREE.SphereGeometry(.028, 26, 16, 0, 6.283, 0, 1.3), c, .066, .026, 0); fender.scale.z = .5;
  put(g, box(.074, .015, .034, .007, 5), seat, -.045, .09, 0); put(g, cyl(.004, .07, 12), chrome, .042, .1, 0, 0, 0, .28); put(g, cyl(.0028, .078, 12), chrome, .031, .135, 0, flat); for (const s of [-1, 1]) { put(g, cyl(.0045, .018, 14), black, .031, .135, s * .038, flat); put(g, cyl(.0012, .024, 8), chrome, .034, .147, s * .027); put(g, new THREE.SphereGeometry(.009, 18, 12), chrome, .034, .161, s * .027).scale.x = .35; }
  put(g, new THREE.SphereGeometry(.0125, 22, 16), chrome, .043, .125, 0); put(g, new THREE.SphereGeometry(.0105, 20, 14), std('#fff5d8', .2, { emissive: '#ffe6ad', emissiveIntensity: .7 }), .049, .125, 0);
  const blink = std('#ff9a1f', .3, { emissive: '#ff8400', emissiveIntensity: 0 }); for (const s of [-1, 1]) { put(g, new THREE.SphereGeometry(.0055, 14, 10), blink, .05, .108, s * .021); put(g, new THREE.SphereGeometry(.0055, 14, 10), blink, -.09, .062, s * .016); }
  g.userData.blink = blink; return g;
}

// A curved leaf with a folded midrib and wavy edge, growing along +y from its stalk
function leafShape(len, wide, droop, across) {
  const pos = [], uv = [], idx = [], along = across * 2;
  for (let j = 0; j <= along; j++) for (let i = 0; i <= across; i++) {
    const t = j / along, q = i / across * 2 - 1, half = wide / 2 * Math.pow(Math.sin(Math.PI * Math.pow(t, .78)), .8), x = q * half;
    pos.push(x, len * (t - t * t * .12), -droop * t * t + Math.abs(q) * half * .42 + Math.sin(t * 17 + q * 2) * half * .07 * Math.abs(q)); uv.push(i / across, t);
    if (i < across && j < along) { const k = j * (across + 1) + i; idx.push(k, k + 1, k + across + 1, k + 1, k + across + 2, k + across + 1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
let leaves; // young and old leaf, with veins
const leafMats = () => leaves ||= [['#1f3d20', '#5d7f45'], ['#33552a', '#83a05c']].map(([base, vein]) => new THREE.MeshPhysicalMaterial({ roughness: .4, side: 2, clearcoat: .25, clearcoatRoughness: .4, map: label(256, 512, base, (c, w, h) => {
  c.strokeStyle = vein; c.lineCap = 'round'; c.globalAlpha = .16; c.lineWidth = 20; for (let i = 0; i < 11; i++) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(w / 2, h - i * 50 - 25); c.quadraticCurveTo(w / 2 + s * 70, h - i * 50 - 60, w / 2 + s * 135, h - i * 50 - 105); c.stroke(); }
  c.globalAlpha = .75; c.lineWidth = 2.2; for (let i = 0; i < 11; i++) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(w / 2, h - i * 50); c.quadraticCurveTo(w / 2 + s * 70, h - i * 50 - 35, w / 2 + s * 135, h - i * 50 - 80); c.stroke(); } c.lineWidth = 6; c.beginPath(); c.moveTo(w / 2, h); c.lineTo(w / 2, 0); c.stroke();
}) }));
// Rubber plant standing on the floor
export function floorPlant() {
  const g = new THREE.Group(), r = random(41), mats = leafMats(), geo = leafShape(.24, .125, .075, 8), bark = std('#4d3c2c', .9), up = new THREE.Vector3(0, 1, 0);
  put(g, new THREE.LatheGeometry([[0, 0], [.13, 0], [.165, .27], [.172, .275], [.172, .3], [.155, .3], [.15, .26], [0, .26]].map(p => new THREE.Vector2(...p)), 56), std('#b9b4a8', .9)); put(g, new THREE.CircleGeometry(.151, 40), std('#2c211a', 1), 0, .265, 0, -Math.PI / 2);
  for (let k = 0; k < 4; k++) {
    const a = k * 1.6 + .4, lean = .12 + r() * .14, tall = .85 + r() * .4, path = new THREE.CatmullRomCurve3([0, .35, .7, 1].map(t => new THREE.Vector3(Math.cos(a) * (.04 + lean * t * t * 1.4), .26 + t * tall, Math.sin(a) * (.04 + lean * t * t * 1.4))));
    put(g, new THREE.TubeGeometry(path, 20, .0075, 8), bark);
    for (let i = 0; i < 17; i++) { const t = .16 + i / 17 * .84, leaf = put(g, geo, mats[i > 13 ? 1 : 0]); leaf.position.copy(path.getPointAt(t)); leaf.rotation.set(0, i * 2.4 + k + r() * .5, 0); leaf.rotateX(1.25 - t * .75 + (r() - .5) * .35); leaf.rotateZ((r() - .5) * .3); leaf.scale.setScalar(.72 + r() * .4 - (t > .9 ? .25 : 0)); }
  }
  return g;
}
export function plant(seed = 3, s = 1) {
  const g = new THREE.Group(), r = random(seed), [leaf, leaf2] = leafMats();
  put(g, new THREE.LatheGeometry([[0, 0], [.045, 0], [.06, .09], [.063, .092], [.063, .1], [.055, .1], [.05, .08], [0, .08]].map(p => new THREE.Vector2(...p)), 40), std('#c9ccc4', .85));
  const geo = leafShape(.14, .092, .05, 6);
  for (let i = 0; i < 20; i++) { const a = i * 2.4, tilt = .25 + r() * .85, h = .05 + r() * .13, st = new THREE.Group(); st.position.y = .08; st.rotation.set(0, a, 0); g.add(st); const t = new THREE.Group(); t.rotation.x = tilt * .55; st.add(t); put(t, cyl(.0018, h, 6), leaf, 0, h / 2, 0); put(t, geo, i % 3 ? leaf : leaf2, 0, h - .004, 0, tilt * .8).scale.setScalar(.75 + r() * .5); }
  g.scale.setScalar(s); return g;
}

export function globe() {
  const g = new THREE.Group(), t = texture(canvas(512, 256, (c, w, h) => { c.fillStyle = '#5d8c98'; c.fillRect(0, 0, w, h); const r = random(9); c.fillStyle = '#d8c48e'; for (let k = 0; k < 9; k++) { const x = r() * w, y = 50 + r() * 150; for (let i = 0; i < 26; i++) { c.beginPath(); c.arc(x + (r() - .5) * 84, y + (r() - .5) * 64, 5 + r() * 14, 0, 7); c.fill(); } } }));
  put(g, new THREE.SphereGeometry(.065, 40, 28), new THREE.MeshPhysicalMaterial({ map: t, roughness: .4, clearcoat: .4 }), 0, .115, 0, 0, .8, .4); put(g, new THREE.TorusGeometry(.074, .003, 10, 48, 3.5), metal('#b99455'), 0, .115, 0, 0, 0, 2.1); put(g, cyl(.035, .012, 32, .028), std('#6b4426', .5), 0, .006, 0); put(g, cyl(.004, .035, 12), metal('#b99455'), 0, .027, 0);
  return g;
}
