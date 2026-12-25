// The room: architecture, furniture, light, and the camera's path through it.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makePerson } from './person.js';
import * as P from './props.js';
import { wood, plaster, weave, skyline, texture, canvas, label, drawSheet, marks, random } from './textures.js';
import portrait from '../assets/portrait.jpg';

const { put, box, cyl, std, metal, gloss } = P, V = (x, y, z) => new THREE.Vector3(x, y, z), flat = Math.PI / 2;
const { lerp, clamp } = THREE.MathUtils, ease = t => t * t * (3 - 2 * t);

export async function createRoom(host, { skills, onPick, still }) {
  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.AgXToneMapping; renderer.toneMappingExposure = 1.18;
  host.append(renderer.domElement);
  const face = new Image(); face.src = portrait; await face.decode();

  const scene = new THREE.Scene(); scene.background = new THREE.Color('#152a2b');
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .3;
  const camera = new THREE.PerspectiveCamera(34, 1, .05, 30);

  // ---------- surfaces
  const teak = std('#ffffff', .46, { map: wood([122, 88, 58], [186, 146, 104], { repeat: [.5, .5] }) });
  const teakDark = std('#d8cdc2', .5, { map: teak.map });
  const wallMat = std('#2c5657', .93, { bumpMap: plaster([3, 2]), bumpScale: 1.1 });
  const floorMat = new THREE.MeshPhysicalMaterial({ map: wood([118, 86, 58], [178, 138, 98], { planks: 9, repeat: [6, 9], size: 1024 }), roughness: .48, clearcoat: .25, clearcoatRoughness: .4 });
  const white = std('#e9ebe5', .7), black = std('#181b1c', .5);

  // ---------- architecture
  const floor = put(scene, new THREE.PlaneGeometry(14, 14), floorMat, 0, 0, 0, -flat); floor.castShadow = false;
  put(scene, new THREE.BoxGeometry(6.4, 2.8, .12), wallMat, -.4, 1.4, -2.06);
  put(scene, new THREE.BoxGeometry(.12, 2.8, 8), wallMat, -3.46, 1.4, 1.9);
  const ceil = put(scene, new THREE.PlaneGeometry(6.4, 8), std('#dfe5e0', .95), -.4, 2.8, 1.9, flat); ceil.castShadow = false; // seen only from below
  const W = { x: 2.66, z0: -1.5, z1: .55, y0: .95, y1: 2.35 };
  for (const [y, h, z, d] of [[W.y0 / 2, W.y0, 1.9, 8], [(W.y1 + 2.8) / 2, 2.8 - W.y1, 1.9, 8], [1.65, 1.4, (-2.1 + W.z0) / 2, W.z0 + 2.1], [1.65, 1.4, (W.z1 + 5.9) / 2, 5.9 - W.z1]]) put(scene, new THREE.BoxGeometry(.12, h, d), wallMat, W.x, y, z);
  put(scene, new THREE.BoxGeometry(6, .09, .02), white, -.4, .045, -1.99); put(scene, new THREE.BoxGeometry(.02, .09, 8), white, -3.39, .045, 1.9);
  const cz = (W.z0 + W.z1) / 2, wz = W.z1 - W.z0, cy = (W.y0 + W.y1) / 2;
  for (const y of [W.y0, W.y1]) put(scene, box(.15, .05, wz + .1), teak, W.x, y, cz);
  for (let i = 0; i < 4; i++) put(scene, box(.1, 1.4, i % 3 ? .035 : .055), teak, W.x, cy, W.z0 + wz * i / 3);
  put(scene, box(.06, .03, wz), teak, W.x, 1.95, cz); put(scene, box(.26, .03, wz + .2), teak, W.x - .12, W.y0 - .02, cz);
  const sky = put(scene, new THREE.PlaneGeometry(9, 5), new THREE.MeshBasicMaterial({ map: skyline(), toneMapped: false }), 5.4, 1.75, -.9, 0, -flat); sky.castShadow = false;
  const rug = put(scene, box(2.7, .014, 1.9, .006), std('#c9bda4', 1, { bumpMap: weave([40, 30]), bumpScale: 1.5 }), .55, .007, -.35); rug.castShadow = false;
  put(scene, box(2.5, .0152, 1.7, .006), std('#a4462f', 1, { bumpMap: weave([40, 30]), bumpScale: 1.5 }), .55, .0075, -.35).castShadow = false;
  put(scene, box(2.38, .0165, 1.58, .006), std('#c9bda4', 1, { bumpMap: weave([40, 30]), bumpScale: 1.5 }), .55, .008, -.35).castShadow = false;

  // ---------- light
  scene.add(new THREE.HemisphereLight('#cfe4ea', '#7a5335', .12));
  // Sunlight is a far lamp aimed at the window, so it can only enter there
  const pane = V(W.x, cy, cz), sun = new THREE.SpotLight('#ffd09a', 5.4, 0, .175, .15, 0); sun.position.copy(V(5.5, 2.1, 3.6).normalize().multiplyScalar(9).add(pane)); sun.target.position.copy(pane); scene.add(sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 3; sun.shadow.bias = -.0002; sun.shadow.normalBias = .012; sun.shadow.camera.near = 5; sun.shadow.camera.far = 16;
  const skyFill = new THREE.PointLight('#e6ecf2', 3.4, 6, 1.7); skyFill.position.set(1.9, 1.9, .5); scene.add(skyFill);
  const front = new THREE.DirectionalLight('#d4e6ec', .22); front.position.set(-1, 2.4, 4); scene.add(front);
  const spot = new THREE.SpotLight('#ffeedb', 0, 4.5, .62, .8, 1.5); spot.position.set(-1.7, 2.6, 1.5); scene.add(spot, spot.target);
  spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.radius = 5; spot.shadow.bias = -.0006; spot.shadow.normalBias = .01;

  // ---------- desk
  const desk = new THREE.Group(); scene.add(desk);
  const top = put(desk, box(.86, .038, 2.4, .008), teak.clone(), 1.29, .721, -.5); top.material.map = wood([128, 88, 56], [192, 148, 104], { repeat: [.6, .6], size: 1024 });
  for (const z of [-1.6, .6]) { for (const x of [.95, 1.62]) put(desk, box(.045, .7, .045, .006), black, x, .35, z); put(desk, box(.7, .035, .035, .006), black, 1.285, .68, z); }
  put(desk, box(.52, .5, .4, .008), white, 1.36, .4, -1.38); for (let i = 0; i < 3; i++) { put(desk, box(.008, .145, .37, .003), std('#d8dcd4', .6), 1.098, .24 + i * .158, -1.38); put(desk, box(.012, .008, .12, .003), black, 1.092, .29 + i * .158, -1.38); }
  // monitor
  const screenTex = label(1440, 830, '#0f1c1d', drawCode);
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex }); screenMat.color.setScalar(.92);
  const mon = new THREE.Group(); mon.position.set(1.46, 1.12, -.7); mon.rotation.y = -flat; desk.add(mon);
  put(mon, box(.735, .43, .022, .009, 4), black, 0, 0, -.012); put(mon, new THREE.PlaneGeometry(.712, .405), screenMat, 0, .002, .0003).castShadow = false;
  put(mon, box(.05, .3, .02, .006), metal('#3b4142', .4), 0, -.22, -.05); put(mon, box(.24, .012, .18, .005), metal('#3b4142', .4), 0, -.374, -.03);
  const glow = new THREE.PointLight('#bfe3e0', .35, 1.4, 2); glow.position.set(1.2, 1.1, -.7); scene.add(glow);
  // keyboard, mouse, mug, board, lamp
  const kb = new THREE.Group(); kb.position.set(1.05, .741, -.7); kb.rotation.y = -flat; desk.add(kb); put(kb, box(.37, .014, .13, .006), std('#d9ddd6', .5), 0, .007, 0);
  const keys = new THREE.InstancedMesh(box(.0185, .009, .0185, .003, 2), std('#f4f5f0', .55), 75), m = new THREE.Matrix4(); for (let i = 0; i < 75; i++) { m.setPosition(-.169 + (i % 15) * .0241, .017, -.048 + Math.floor(i / 15) * .0241); keys.setMatrixAt(i, m); keys.setColorAt(i, new THREE.Color(i === 14 ? '#f5b32e' : i % 15 === 0 || i % 15 > 12 ? '#8fb0aa' : '#f4f5f0')); } keys.castShadow = true; kb.add(keys);
  const mouse = put(desk, new THREE.SphereGeometry(.03, 28, 18), std('#eceee8', .4), 1.08, .75, -.42); mouse.scale.set(1.75, .62, 1);
  const mug = new THREE.Group(); mug.position.set(1.33, .74, -1.02); desk.add(mug); put(mug, new THREE.LatheGeometry([[0, 0], [.036, 0], [.04, .006], [.041, .092], [.037, .092], [.036, .01], [0, .01]].map(p => new THREE.Vector2(...p)), 40), gloss('#b5472f')); put(mug, new THREE.CircleGeometry(.0365, 32), std('#2b160c', .15), 0, .078, 0, -flat); put(mug, new THREE.TorusGeometry(.024, .006, 12, 28, 3.3), gloss('#b5472f'), 0, .046, .04, 0, -flat, -flat - .08);
  const board = P.chipBoard(); board.scale.setScalar(.62); board.position.set(1.52, .74, -.1); board.rotation.y = -1.25; desk.add(board);
  const lamp = new THREE.Group(); lamp.position.set(1.55, .74, -1.42); desk.add(lamp); put(lamp, cyl(.07, .016, 40), black, 0, .008, 0); put(lamp, cyl(.006, .36, 14), black, -.03, .19, .02, .1, 0, .16); put(lamp, cyl(.005, .3, 14), black, -.14, .44, .09, .5, 0, 1.0); put(lamp, cyl(.062, .085, 40, .026), gloss('#f5b32e'), -.265, .505, .16, .25, 0, -.25); const bulb = put(lamp, new THREE.SphereGeometry(.024, 20, 14), new THREE.MeshBasicMaterial({ color: '#fff0cc' }), -.275, .468, .15); bulb.castShadow = false; const lampLight = new THREE.PointLight('#ffc987', .55, 1.8, 2); lampLight.position.set(1.27, 1.14, -1.24); scene.add(lampLight);
  // the sheet he points at
  const sheetCanvas = document.createElement('canvas'); sheetCanvas.width = 900; sheetCanvas.height = 1120; const sheetTex = texture(sheetCanvas), S = { x0: .885, x1: 1.465, z0: -.235, z1: .487 };
  put(desk, box(S.x1 - S.x0, .0024, S.z1 - S.z0, .001), white, (S.x0 + S.x1) / 2, .7415, (S.z0 + S.z1) / 2);
  const sheet = put(desk, new THREE.PlaneGeometry(S.x1 - S.x0, S.z1 - S.z0), std('#ffffff', .95, { map: sheetTex }), (S.x0 + S.x1) / 2, .7429, (S.z0 + S.z1) / 2, -flat); sheet.castShadow = false;
  sheet.material.color.setRGB(1.42, 1.32, 1.14); // keeps the paper warm and readable in window light
  for (const [x, z] of [[S.x1 - .035, S.z0 + .03], [S.x0 + .035, S.z1 - .03]]) put(desk, cyl(.012, .008, 24), metal('#c9a558'), x, .747, z);
  put(desk, cyl(.032, .09, 32), std('#d9ddd6', .7), 1.585, .785, .28); for (let i = 0; i < 6; i++) put(desk, cyl(.0038, .16, 8), std(['#f5b32e', '#c22a1c', '#2c7f86', '#3a45c9', '#222', '#e8e8e0'][i], .4), 1.585 + Math.cos(i) * .014, .85, .28 + Math.sin(i) * .014, Math.sin(i) * .16, 0, -Math.cos(i) * .16);

  // ---------- chair and person share one sliding base
  const seat = new THREE.Group(); seat.position.set(.62, 0, -.7); seat.rotation.y = flat; scene.add(seat);
  const cloth = std('#33393a', .95, { bumpMap: weave([14, 14]) });
  put(seat, box(.48, .075, .47, .035, 5), cloth, 0, .435, .02); put(seat, cyl(.026, .28, 20), metal('#8d9494'), 0, .27, 0);
  for (let i = 0; i < 5; i++) { const a = i * 1.2566 + .3; const l = put(seat, box(.3, .028, .036, .01), black, Math.cos(a) * .15, .115, -Math.sin(a) * .15, 0, a); l.rotation.z = -.08; put(seat, cyl(.028, .03, 20), black, Math.cos(a) * .295, .03, -Math.sin(a) * .295, flat, 0, a); }
  put(seat, box(.42, .46, .045, .03, 6), cloth, 0, .8, -.2, -.1); put(seat, box(.05, .34, .03, .01), black, 0, .56, -.222, -.1);
  const person = makePerson(); seat.add(person.root);

  // ---------- shelves on the left wall; local +x runs along the wall, +z comes into the room
  const lib = new THREE.Group(); lib.position.set(-3.4, 0, 0); lib.rotation.y = flat; scene.add(lib);
  const levels = [.1, .5, .88, 1.26, 1.64, 2.02], units = [-1.55, -.3, .95], picks = {}, r = random(31);
  for (const u of units) {
    for (const s of [-1, 1]) put(lib, box(.028, 2.06, .33, .004), teakDark, u + s * .6, 1.03, .165);
    for (const y of levels) put(lib, box(1.175, .024, .32, .004), teak, u, y - .012, .165);
    put(lib, new THREE.BoxGeometry(1.18, 1.95, .008), std('#41706e', .9), u, 1.05, .006);
  }
  const tones = ['#2b4f52', '#a4462f', '#d8d3c2', '#c08b2d', '#3b4a63', '#6d7d5c', '#7b5140', '#e3e1d6', '#49343c'];
  const fillBooks = (x0, x1, y, seed) => { const q = random(seed); let x = x0; while (x < x1 - .05) { const w = .018 + q() * .03, h = .19 + q() * .1, d = .16 + q() * .06; const b = P.book(w, h, d, tones[Math.floor(q() * tones.length)], '#fff', '', ''); b.position.set(x + w / 2, y, .3 - d / 2 - q() * .02 - .02); if (q() > .92) { b.rotation.z = -.12; x += .02; } lib.add(b); x += w + .0015; } };
  const add = (id, obj, x, y, z, opts = {}) => { const h = new THREE.Group(); h.position.set(x, y, z); if (opts.ry) h.rotation.y = opts.ry; h.add(obj); lib.add(h); obj.traverse(o => { o.userData.pick = id; }); picks[id] = { holder: h, obj, home: h.position.clone(), ry: opts.ry || 0, pull: opts.pull ?? .07, lift: opts.lift || 0, spin: opts.spin, t: 0 }; };
  // unit 1: the systems that keep a business's records
  let [a, b, c] = units;
  add('manufacturing', P.book(.105, .33, .25, '#12514a', '#f4f7f3', 'Manufacturing ERP', '', { mark: marks.gear }), a - .32, 1.26, .165, { pull: .085 });
  add('documents', P.documentBinder(), a - .18, 1.26, .165, { pull: .085 });
  add('access', P.book(.085, .322, .24, '#b5472f', '#fff6e6', 'Access & licences', '', { mark: marks.key }), a - .055, 1.26, .165, { pull: .085 });
  fillBooks(a + .01, a + .33, 1.26, 5); const pl = P.plant(3, .9); pl.position.set(a + .45, 1.26, .17); lib.add(pl);
  add('mobile', P.phone(), a - .22, .88, .2, { pull: .05 }); add('calls', P.deskPhone(), a + .14, .88, .19, { pull: .05 });
  fillBooks(a - .57, a - .1, 1.64, 8); fillBooks(a + .2, a + .56, 1.64, 11); fillBooks(a - .57, a + .3, .5, 14); fillBooks(a - .5, a + .5, .1, 17);
  // unit 2: the bus and its route
  const route = new THREE.Group(); route.position.set(b, 1.26, 0); lib.add(route);
  const road = put(route, box(1.14, .006, .15, .002), std('#3a3f40', .95), 0, .003, .215); road.castShadow = false; for (let i = 0; i < 15; i++) put(route, box(.04, .001, .005, .0004), std('#f3efdf', .8), -.53 + i * .076, .0066, .215).castShadow = false;
  put(route, box(1.14, .008, .125, .002), std('#6f8a57', 1), 0, .004, .075).castShadow = false;
  const stops = ['Quotation', 'Trip', 'Fleet', 'Invoice', 'Payment'], stopX = i => -.44 + i * .22;
  stops.forEach((s, i) => { const p = P.signpost(s); p.scale.setScalar(1.22); p.position.set(stopX(i), .006, .1); p.traverse(o => { o.userData.pick = 'stop:' + i; }); route.add(p); });
  for (let i = 0; i < 9; i++) { const t = new THREE.Group(); t.position.set(-.53 + i * .132, .008, .045 + (i % 2) * .012); put(t, cyl(.003, .05, 8), std('#6b4a2e'), 0, .025, 0); const k = put(t, new THREE.IcosahedronGeometry(.027 + r() * .011, 3), std(i % 2 ? '#47703f' : '#5d8547', .9), 0, .066, 0); k.scale.y = 1.25; route.add(t); }
  const bus = P.bus(); bus.position.set(stopX(0), .006, .222); bus.traverse(o => { o.userData.pick = 'travels'; }); route.add(bus);
  const gl = P.globe(); gl.position.set(b + .33, 1.64, .17); gl.scale.setScalar(1.3); lib.add(gl); fillBooks(b - .56, b + .05, 1.64, 23); fillBooks(b - .05, b + .55, .88, 29); const pl2 = P.plant(8, .8); pl2.position.set(b - .35, .88, .17); lib.add(pl2); fillBooks(b - .56, b + .4, .5, 37); fillBooks(b - .4, b + .5, .1, 41);
  // unit 3: things built
  add('bhudha', P.raceCar(), c - .32, 1.64, .19, { ry: -.35, spin: true, pull: .06 }); add('emg', P.robotArm(), c + .3, 1.64, .17, { spin: false, pull: .05 });
  add('verilog', P.chipBoard(), c - .4, 1.26, .17, { pull: .06 }); add('water', P.waterRobot(), c - .04, 1.26, .18, { ry: -.4, spin: true, pull: .05 }); add('pickweb', P.templateCards(), c + .38, 1.26, .17, { pull: .05 });
  add('naturals', P.bottle(), c - .33, .88, .19, { pull: .05 }); add('indicator', P.scooter(), c + .02, .88, .19, { ry: -.35, spin: true, pull: .05 }); const pl3 = P.plant(5, .85); pl3.position.set(c + .4, .88, .17); lib.add(pl3);
  fillBooks(c - .56, c + .3, .5, 53); fillBooks(c - .3, c + .55, .1, 59);
  const floorPlant = P.floorPlant(); floorPlant.position.set(2.1, 0, -1.55); scene.add(floorPlant);

  // ---------- pinboard and ID card on the back wall
  const pin = new THREE.Group(); pin.position.set(-2.32, 1.5, -1.995); scene.add(pin);
  put(pin, box(1.0, .78, .022, .004), teak, 0, 0, .011); put(pin, box(.95, .73, .024, .002), std('#a97b4f', 1, { bumpMap: plaster([2, 2]), bumpScale: 2.5 }), 0, 0, .012);
  const note = (x, y, w, h, rot, bg, draw) => { const n = put(pin, new THREE.PlaneGeometry(w, h, 1, 1), std('#ffffff', .9, { map: label(Math.round(w * 2600), Math.round(h * 2600), bg, draw) }), x, y, .0262, 0, 0, rot); put(pin, new THREE.SphereGeometry(.0075, 18, 12), gloss('#c22a1c'), x, y + h / 2 - .014, .031); return n; };
  const write = (c, px, x, y, lines, color = '#1c3231', f = 'Kalam') => { c.fillStyle = color; c.font = `${px}px ${f}`; lines.forEach((t, i) => c.fillText(t, x, y + i * px * 1.32)); };
  note(-.31, .17, .25, .18, .04, '#f3f1e6', c => write(c, 54, 40, 150, ['B.E. Electronics &', 'Communication', 'CE Chengannur, 2024']));
  note(-.32, -.14, .2, .2, -.05, '#ffd767', c => write(c, 52, 36, 140, ['Water robot:', 'student project', 'lead, EPICs', 'IEEE']));
  note(.32, .19, .22, .15, -.04, '#d5e6df', c => write(c, 52, 36, 130, ['NSS Volunteer', 'Secretary', '2022 to 2023']));
  note(.33, -.13, .2, .24, .03, '#f3f1e6', c => write(c, 50, 34, 130, ['Learned:', 'IoT', 'Machine learning', 'Java, Spring Boot', 'Digital circuits']));
  const swing = new THREE.Group(); swing.position.set(0, .3, .05); pin.add(swing); put(pin, cyl(.008, .05, 18), metal('#c9a558'), 0, .3, .04, flat);
  const ribbon = std('#12514a', .8, { side: 2 }); for (const s of [-1, 1]) { const q = put(swing, new THREE.PlaneGeometry(.013, .172), ribbon, s * .017, -.082, s * .001, 0, 0, s * -.16); q.castShadow = true; }
  put(swing, box(.02, .026, .007, .002), metal(), 0, -.176, 0); const flip = new THREE.Group(); flip.position.set(0, -.285, 0); swing.add(flip);
  put(flip, box(.145, .205, .0045, .002, 4), new THREE.MeshPhysicalMaterial({ color: '#f4f6f3', roughness: .25, clearcoat: 1 }), 0, 0, 0); put(flip, box(.034, .007, .0052, .002), black, 0, .092, 0);
  const cardFace = (tex, back) => { const q = put(flip, new THREE.PlaneGeometry(.139, .199), new THREE.MeshPhysicalMaterial({ map: tex, roughness: .32, clearcoat: .7, clearcoatRoughness: .2 }), 0, 0, back ? -.0024 : .0024, 0, back ? Math.PI : 0); q.castShadow = false; };
  cardFace(label(834, 1194, '#f6f8f5', (c, w, h) => {
    c.fillStyle = '#12514a'; c.fillRect(0, 0, w, 236); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '700 62px "Anek Latin"'; c.fillText('EDAC Multitech Pvt Ltd', w / 2, 150); c.font = '500 34px "Anek Latin"'; c.fillText('Bengaluru', w / 2, 200);
    c.save(); c.beginPath(); c.roundRect(w / 2 - 190, 280, 380, 443, 26); c.clip(); c.drawImage(face, w / 2 - 190, 280, 380, 443); c.restore();
    c.fillStyle = '#122423'; c.font = '700 92px "Anek Latin"'; c.fillText('Adithyan M', w / 2, 830); c.fillStyle = '#12514a'; c.font = '600 46px "Anek Latin"'; c.fillText('Engineer, Application Development', w / 2, 896);
    c.fillStyle = '#ffcf4d'; c.beginPath(); c.roundRect(130, 958, w - 260, 122, 20); c.fill(); c.fillStyle = '#122423'; c.font = '650 54px "Anek Latin"'; c.fillText('Nov 2024 to present', w / 2, 1037);
  }));
  cardFace(label(834, 1194, '#12514a', (c, w) => { c.fillStyle = '#ffcf4d'; c.font = '700 66px "Anek Latin"'; c.fillText('What I do here', 70, 200); c.fillStyle = '#f4f7f3'; c.font = '500 46px "Anek Latin"'; ['ERP systems, end to end', 'Desktop, web and mobile apps', 'Software for hardware', 'UI and prototypes in Figma', 'Hosting and deployment', 'Quotes, costing and plans', 'Client talks to delivery'].forEach((t, i) => { c.fillText(t, 70, 320 + i * 104); c.fillRect(70, 352 + i * 104, w - 140, 2); }); }), true);
  flip.traverse(o => { o.userData.pick = 'card'; });

  function drawCode(c, w, h) {
    c.fillStyle = '#0a1415'; c.fillRect(0, 0, 250, h); c.fillRect(0, 0, w, 54); c.font = '500 24px "Anek Latin"'; c.fillStyle = '#8fb0aa';
    ['src', '  Trips.jsx', '  Fleet.jsx', '  Invoice.jsx', '  payroll.js', '  roles.js', 'server', '  routes.js', '  db.js'].forEach((t, i) => { c.fillStyle = i === 1 ? '#ffcf4d' : '#8fb0aa'; c.fillText(t.trim(), 28 + (t[0] === ' ' ? 24 : 0), 104 + i * 42); }); c.fillStyle = '#e8f0ec'; c.fillText('Trips.jsx', 280, 37);
    const code = ['export function Trips({ user }) {', '  const trips = useTrips(user.branch)', '  const can = useAccess(user.role)', '', '  return (', '    <Board title="Today on the road">', '      {trips.map(trip => (', '        <Trip key={trip.id} {...trip}', '          driver={trip.driver}', '          due={trip.total - trip.paid}', '          onInvoice={can.bill && bill} />', '      ))}', '    </Board>', '  )', '}'];
    c.font = '27px Consolas, Menlo, monospace'; code.forEach((t, i) => { const y = 112 + i * 45; c.fillStyle = '#41605e'; c.fillText(String(i + 1).padStart(2), 278, y); let x = 340; for (const part of t.split(/(\b(?:export|function|const|return)\b|"[^"]*"|<\/?[A-Z]\w*|[{}()=>.]+)/)) { c.fillStyle = /^(export|function|const|return)$/.test(part) ? '#ff9b7a' : part[0] === '"' ? '#ffcf4d' : part[0] === '<' ? '#7fd6c2' : /^[{}()=>.]+$/.test(part) ? '#7c9995' : '#e2ece8'; c.fillText(part, x, y); x += c.measureText(part).width; } });
  }

  // ---------- merge everything that never moves, so the whole room is a few dozen draws
  scene.updateMatrixWorld(true);
  const moving = new Set([seat, swing, bus, keys, board, ...Object.values(picks).map(q => q.holder)]);
  function mergeInside(root, skip) {
    const sets = new Map(), inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
    (function walk(o) { for (const k of o.children) { if (skip.has(k)) continue; walk(k); if (k.isMesh && !k.isInstancedMesh && !k.children.length && k !== sheet && !Array.isArray(k.material)) { const m = k.material, key = [m.map || m.bumpMap || m.emissiveMap ? m.uuid : [m.type, m.color?.getHex(), m.roughness, m.metalness, m.clearcoat, m.side, m.emissive?.getHex(), m.emissiveIntensity].join(), k.castShadow, k.receiveShadow, k.userData.pick || ''].join('|'); (sets.get(key) || sets.set(key, []).get(key)).push(k); } } })(root);
    for (const list of sets.values()) { if (list.length < 2) continue;
      const geo = mergeGeometries(list.map(k => { let g = k.geometry.index ? k.geometry.toNonIndexed() : k.geometry.clone(); for (const n in g.attributes) if (!['position', 'normal', 'uv'].includes(n)) g.deleteAttribute(n); g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, k.matrixWorld)); return g; }));
      const m = new THREE.Mesh(geo, list[0].material); m.castShadow = list[0].castShadow; m.receiveShadow = list[0].receiveShadow; m.userData.pick = list[0].userData.pick; list.forEach(k => k.removeFromParent()); root.add(m); }
  }
  mergeInside(scene, moving);
  for (const id in picks) { const { holder, obj } = picks[id]; if (id !== 'emg' && id !== 'indicator') { holder.updateMatrixWorld(true); mergeInside(obj, new Set()); }
    // a generous, unseen box makes small things easy to click
    holder.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(obj), size3 = bb.getSize(V()), mid = holder.worldToLocal(bb.getCenter(V()));
    const hitBox = new THREE.Mesh(new THREE.BoxGeometry(size3.z + .02, size3.y + .03, size3.x), new THREE.MeshBasicMaterial()); hitBox.rotation.y = -(picks[id].ry); hitBox.position.copy(mid); hitBox.visible = false; hitBox.userData.pick = id; holder.add(hitBox); }

  // ---------- rendering: multisampled scene, then soft contact shadows and film tone
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }); target.depthTexture = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType);
  const aoTarget = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; const quadScene = new THREE.Scene(), quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); quadScene.add(quad);
  const vs = 'varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const aoMat = new THREE.ShaderMaterial({ vertexShader: vs, depthTest: false, uniforms: { d: { value: target.depthTexture }, P: { value: new THREE.Matrix4() }, I: { value: new THREE.Matrix4() }, px: { value: new THREE.Vector2() } }, fragmentShader: `
    varying vec2 u; uniform sampler2D d; uniform mat4 P,I; uniform vec2 px;
    vec3 at(vec2 p){vec4 q=I*vec4(vec3(p,texture2D(d,p).r)*2.-1.,1.);return q.xyz/q.w;}
    void main(){ vec3 p=at(u); if(p.z<-20.){gl_FragColor=vec4(1.);return;}
      vec3 r=at(u+vec2(px.x,0.))-p,l=p-at(u-vec2(px.x,0.)),t=at(u+vec2(0.,px.y))-p,b=p-at(u-vec2(0.,px.y));
      vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
      float a=6.2831*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))),o=0.,R=clamp(-p.z*.075,.025,.17);
      for(int i=0;i<12;i++){float k=(float(i)+.5)/12.,g=a+float(i)*2.39996; vec2 s=u+vec2(cos(g),sin(g))*sqrt(k)*R*vec2(P[0][0],P[1][1])*.5/-p.z; vec3 v=at(s)-p; float q=length(v); o+=max(0.,dot(n,v)/(q+1e-4)-.12)*smoothstep(R*1.6,R*.4,q);}
      gl_FragColor=vec4(vec3(clamp(1.-o/12.*1.9,0.,1.)),1.); }` });
  const coc = 'uniform sampler2D d; uniform vec4 lens; float coc(vec2 p){ float z=lens.z*lens.w/(lens.w-texture2D(d,p).r*(lens.w-lens.z)); return clamp(lens.y*abs(1./lens.x-1./z),0.,1.); }'; // lens: focus, aperture, near, far
  const outMat = new THREE.ShaderMaterial({ vertexShader: vs, depthTest: false, uniforms: { c: { value: target.texture }, a: { value: aoTarget.texture }, px: { value: new THREE.Vector2() }, on: { value: 1 } }, fragmentShader: `
    varying vec2 u; uniform sampler2D c,a,blur,glow; uniform vec2 px,full; uniform float on,t; ${coc}
    void main(){ vec3 col=texture2D(c,u).rgb; if(on>.5) col=mix(col,texture2D(blur,u).rgb,smoothstep(.06,.24,coc(u))); float o=0.; for(int x=-2;x<2;x++)for(int y=-2;y<2;y++)o+=texture2D(a,u+(vec2(x,y)+.5)*px).r;
      col*=mix(vec3(1.),mix(vec3(.10,.09,.10),vec3(1.),o/16.),on); if(on>.5) col+=texture2D(glow,u).rgb*.22; vec2 v=u-.5; col*=1.-dot(v,v)*.55;
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      // print grade: a little contrast and colour back, then fine grain
      vec3 g=gl_FragColor.rgb; float y=dot(g,vec3(.2126,.7152,.0722)); g=mix(vec3(y),g,1.13); g=mix(g,g*g*(3.-2.*g),.42);
      float n=fract(sin(dot(gl_FragCoord.xy+t,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor.rgb=g+n*.022;
    }` });
  // Lens: a half-size pass for out-of-focus areas and a quarter-size glow around bright spots
  const half = { type: THREE.HalfFloatType, depthBuffer: false }, lensTarget = new THREE.WebGLRenderTarget(1, 1, half), glowA = new THREE.WebGLRenderTarget(1, 1, half), glowB = new THREE.WebGLRenderTarget(1, 1, half);
  const lens = { value: new THREE.Vector4(2, 0, .05, 30) }, full = { value: new THREE.Vector2() }, depth = { value: target.depthTexture }, colour = { value: target.texture };
  const lensMat = new THREE.ShaderMaterial({ vertexShader: vs, depthTest: false, uniforms: { c: colour, d: depth, lens, full }, fragmentShader: `
    varying vec2 u; uniform sampler2D c; uniform vec2 full; ${coc}
    void main(){ float R=.011*full.y, me=coc(u), a=6.2831*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))); vec3 s=min(texture2D(c,u).rgb,vec3(8.)); float t=1.;
      for(int i=0;i<28;i++){ float r=sqrt((float(i)+.5)/28.), g=a+float(i)*2.39996; vec2 p=u+vec2(cos(g),sin(g))*r*R*me/full; float w=smoothstep(r*me-.12,r*me+.02,coc(p)); s+=min(texture2D(c,p).rgb,vec3(8.))*w; t+=w; }
      gl_FragColor=vec4(s/t,1.); }` });
  const glowMat = new THREE.ShaderMaterial({ vertexShader: vs, depthTest: false, uniforms: { c: { value: null }, dir: { value: new THREE.Vector2() }, cut: { value: 0 } }, fragmentShader: `
    varying vec2 u; uniform sampler2D c; uniform vec2 dir; uniform float cut;
    void main(){ vec3 s=vec3(0.); float t=0.; for(int i=-7;i<=7;i++){ float w=exp(-float(i*i)/22.); vec3 q=min(texture2D(c,u+dir*float(i)).rgb,vec3(6.)); s+=max(q-cut,0.)*w; t+=w; } gl_FragColor=vec4(s/t,1.); }` });
  Object.assign(outMat.uniforms, { c: colour, d: depth, lens, full, blur: { value: lensTarget.texture }, glow: { value: glowB.texture }, t: { value: 0 } });
  const pass = (mat, to) => { quad.material = mat; renderer.setRenderTarget(to); renderer.render(quadScene, quadCam); };
  let level = matchMedia('(pointer: coarse)').matches ? 1 : 0, vw = 1, vh = 1;
  function size() {
    vw = host.clientWidth || 1; vh = host.clientHeight || 1; const dpr = Math.min(devicePixelRatio || 1, [2, 1.5, 1][level]);
    renderer.setPixelRatio(dpr); renderer.setSize(vw, vh, false); const w = Math.max(1, Math.floor(vw * dpr)), h = Math.max(1, Math.floor(vh * dpr));
    target.setSize(w, h); aoTarget.setSize(Math.ceil(w / 2), Math.ceil(h / 2)); aoMat.uniforms.px.value.set(1 / w, 1 / h); outMat.uniforms.px.value.set(2 / w, 2 / h); full.value.set(w, h); lensTarget.setSize(Math.ceil(w / 2), Math.ceil(h / 2)); for (const g of [glowA, glowB]) g.setSize(Math.ceil(w / 4), Math.ceil(h / 4)); camera.aspect = vw / vh; dirty = true;
  }

  // ---------- camera path. side: which part of the window the text leaves free
  const path = [
    { t: V(1.0, .99, -.7), d: V(-.1, .12, 1), fit: [1.62, 1.36], side: 1 },
    { t: V(1.17, .76, .1), d: V(0, 1, .42), fit: [.72, .8], side: 1 },
    { t: V(-3.2, 1.22, 1.55), d: V(1, .07, -.06), fit: [1.12, .86], side: 1 },
    { t: V(-3.2, 1.36, .3), d: V(1, .1, 0), fit: [1.2, .5], side: 1 },
    { t: V(-3.2, 1.36, -.95), d: V(1, .05, .04), fit: [1.14, 1.0], side: 1 },
    { t: V(-2.32, 1.53, -1.94), d: V(.05, .0, 1), fit: [.24, .37], side: -1 },
    { t: V(1.455, 1.12, -.7), d: V(-1, 0, 0), fit: [.5, .33], side: 0, fill: true }
  ];
  const tan = Math.tan(THREE.MathUtils.degToRad(17)), pt = V(), pd = V(), focus = V();
  function frame(s) { // distance and offset that fit a stop beside (wide) or above (narrow) its text
    const wide = vw >= 860, rw = s.side && wide ? .56 : 1, rh = s.side && !wide ? .43 : 1;
    let dist = Math.max(s.fit[1] / (2 * tan * rh * .92), s.fit[0] / (2 * tan * camera.aspect * rw * .94)); if (s.fill) dist = Math.min(.36 / (2 * tan), .66 / (2 * tan * camera.aspect));
    return { dist, ox: s.side && wide ? s.side * .21 : 0, oy: s.side && !wide ? .22 : 0 };
  }

  // ---------- state
  const S0 = { p: 0, goal: 0, skill: 0, tz: 0, bus: 0, pick: 'manufacturing', pickC: 'bhudha', flipped: 0 }, mouseN = new THREE.Vector2(0, 0), tipT = V(), lookT = V(), camLook = V();
  const born = performance.now() / 1000; let drawn = 0, tick = 0, settled = false, before = 0, dirty = true, swingA = .22, swingV = 0, flipT = 0, last = performance.now(), slow = 0, frames = 0, seatZ = -.7, visible = true, hover = null, booted = false;
  function paintSheet() { drawSheet(sheetCanvas.getContext('2d'), 900, 1120, skills, S0.skill); sheetTex.needsUpdate = true; dirty = true; }
  paintSheet(); size(); new ResizeObserver(size).observe(host);

  function step(now) {
    const dt = Math.min((now - last) / 1000, .1), time = now / 1000; last = now;
    const k = still ? 1 : 1 - Math.exp(-dt * 5.5); S0.p += (S0.goal - S0.p) * k; if (Math.abs(S0.goal - S0.p) < 1e-4) S0.p = S0.goal;
    const i = Math.min(path.length - 2, Math.floor(S0.p)), f = S0.p - i, A = path[i], B = path[i + 1], e = ease(f), fa = frame(A), fb = frame(B);
    pt.lerpVectors(A.t, B.t, e); pd.copy(A.d).normalize().lerp(camLook.copy(B.d).normalize(), e); if (pd.lengthSq() < .01) pd.z = 1; pd.normalize();
    // nudge toward whatever is selected
    const sel = near(2) > 0 ? S0.pick : near(4) > 0 ? S0.pickC : null, amt = Math.max(near(2), near(4)); if (picks[sel]) { picks[sel].holder.getWorldPosition(focus); pt.z = lerp(pt.z, focus.z, .16 * amt); pt.y = lerp(pt.y, focus.y + .1, .16 * amt); }
    const dist = lerp(fa.dist, fb.dist, e); camera.position.copy(pt).addScaledVector(pd, dist);
    if (!still) { const q = Math.min(dist, 2) * .035 * (1 - near(6)) * (1 - near(1) * .9); const right = camLook.set(pd.z, 0, -pd.x); camera.position.addScaledVector(right, mouseN.x * q); camera.position.y += mouseN.y * q * .6; }
    camera.lookAt(pt); const ox = lerp(fa.ox, fb.ox, e), oy = lerp(fa.oy, fb.oy, e); camera.setViewOffset(vw, vh, -ox * vw, oy * vh, vw, vh); camera.updateMatrixWorld();

    // person: types, looks up at you, rolls over to point at the sheet, then clears the way to the screen
    const pointing = near(1), row = (S.z1 - S.z0) / skills.length, rz = S.z0 + row * (S0.skill + .5) - .004; S0.tz += (rz - S0.tz) * (still ? 1 : 1 - Math.exp(-dt * 7)); tipT.set(S.x0 + .118, .746, S0.tz);
    const wantZ = S0.p > 5 ? -1.42 : lerp(-.7, clamp(S0.tz - .36, -.7, 0), pointing); seatZ += (wantZ - seatZ) * (still ? 1 : 1 - Math.exp(-dt * 4)); seat.position.z = seatZ;
    const cycle = (time - born) % 12, greet = S0.p < .5 && (cycle < 5.5 || hover === 'person'); if (pointing > .3) lookT.copy(tipT); else if (greet || still) lookT.copy(camera.position); else lookT.set(1.45, 1.1, seatZ + mouseN.x * .1);
    person.root.position.set(0, 0, 0); seat.updateMatrixWorld(); person.update(time, dt, { point: pointing > .25 ? 1 : 0, target: seat.worldToLocal(tipT.clone()), lookAt: seat.worldToLocal(lookT.clone()), still });

    // shelf objects
    for (const id in picks) { const q = picks[id], on = id === sel && amt > .2 ? 1 : 0; q.t += (on - q.t) * (still ? 1 : 1 - Math.exp(-dt * 7)); q.holder.position.z = q.home.z + (q.pull + (hover === id ? .012 : 0)) * q.t + (hover === id && !on ? .018 : 0); q.holder.rotation.y = q.ry + (q.spin && !still ? Math.sin(time * .7) * .45 * q.t : 0); if (q.pull === .085) q.holder.rotation.x = q.t * .06; }
    const arm = picks.emg.obj.userData; if (!still) { const q = picks.emg.t; arm.turn.rotation.y = Math.sin(time * .8) * .8 * q; arm.joints[0].rotation.z = .42 + Math.sin(time * 1.1) * .22 * q; arm.joints[1].rotation.z = -1.35 + Math.sin(time * 1.4 + 1) * .3 * q; }
    picks.indicator.obj.userData.blink.emissiveIntensity = !still && Math.sin(time * 7) > 0 && time % 6 < 3.6 ? 3 : 0;
    const bx = stopX(S0.bus) + .0, dx = bx - bus.position.x, mv = still ? dx : clamp(dx * dt * 3.2, -.42 * dt, .42 * dt); bus.position.x += mv; for (const w of bus.userData.wheels) w.rotation.z -= mv / .023; bus.rotation.z = still ? 0 : clamp(-dx * .02, -.012, .012); bus.position.y = .006 + (Math.abs(dx) > .004 && !still ? Math.abs(Math.sin(time * 26)) * .0008 : 0);
    screenMat.color.setScalar(.92 - near(6) * .6);
    const shelfGlow = Math.max(near(2), near(3), near(4), near(5) * .8); spot.intensity = 10 * shelfGlow; spot.position.set(near(5) > .5 ? -1.9 : -1.75, 2.7, near(5) > .5 ? -.55 : pt.z + .35); spot.target.position.copy(pt); tick ^= 1; spot.shadow.autoUpdate = sun.shadow.autoUpdate = false; if (shelfGlow > .01 && (tick || still)) spot.shadow.needsUpdate = true;
    if (!booted || still || (!tick && (S0.p < 1.9 || S0.p > 5.2))) sun.shadow.needsUpdate = true;

    // ID card pendulum
    if (still) { swingA = 0; flipT = S0.flipped; } else { swingV += (-swingA * 26 - swingV * .7) * dt + Math.sin(time * .9) * .0016; swingA += swingV * dt; flipT += (S0.flipped - flipT) * (1 - Math.exp(-dt * 6)); } swing.rotation.z = swingA * .5; swing.rotation.x = -Math.abs(swingA) * .1; flip.rotation.y = flipT * Math.PI + swingA * .5; flip.position.z = Math.sin(flipT * Math.PI) * .05 + .004;

    renderer.setRenderTarget(target); renderer.render(scene, camera); drawn = renderer.info.render.calls;
    const ao = level < 2; outMat.uniforms.on.value = ao ? 1 : 0; if (ao) { aoMat.uniforms.P.value.copy(camera.projectionMatrix); aoMat.uniforms.I.value.copy(camera.projectionMatrixInverse); quad.material = aoMat; renderer.setRenderTarget(aoTarget); renderer.render(quadScene, quadCam); }
    if (ao) { // focus on the subject; pages with small print stay sharp
      lens.value.x = dist; lens.value.y = near(0) * 1.1 + (near(2) + near(3) + near(4)) * .9 + near(5) * .5 + near(1) * .12; pass(lensMat, lensTarget);
      const gu = glowMat.uniforms; gu.c.value = target.texture; gu.cut.value = 1.1; gu.dir.value.set(4 / full.value.x, 0); pass(glowMat, glowA); gu.c.value = glowA.texture; gu.cut.value = 0; gu.dir.value.set(0, 4 / full.value.y); pass(glowMat, glowB);
    }
    outMat.uniforms.t.value = still ? 0 : (time * 60 | 0) % 97; pass(outMat, null);
    // lower quality only while that really makes frames faster (some screens are capped at 30)
    if (!settled && !still && ++frames > 40) { slow += dt; if (frames === 130) { const each = slow / 90; if (before && each > before * .88) { level--; settled = true; size(); } else if (each > .024 && level < 2) { before = each; level++; size(); } else settled = true; if (settled) before = each; frames = slow = 0; } }
    if (!booted) { booted = true; host.classList.add('is-ready'); }
    dirty = false;
  }
  function near(n) { return clamp(1 - Math.abs(S0.p - n) * 2, 0, 1); }
  function loop(now) { if (visible && !document.hidden && (!still || dirty || S0.p !== S0.goal)) step(now); else last = now; requestAnimationFrame(loop); }
  // Light the room with itself: photograph it from the desk, twice, so light bounces off its own walls and floor
  { const cube = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType }), eye = new THREE.CubeCamera(.05, 30, cube); eye.position.set(.95, 1.2, -.35); scene.add(eye); seat.visible = false; sky.material.color.setScalar(7);
    for (let i = 0; i < 2; i++) { eye.update(renderer, scene); scene.environment = pm.fromCubemap(cube.texture).texture; scene.environmentIntensity = 1; }
    sky.material.color.setScalar(1.5); seat.visible = true; eye.removeFromParent(); cube.dispose(); pm.dispose(); }
  await renderer.compileAsync(scene, camera); requestAnimationFrame(loop);

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hit(x, y) { ndc.set(x / vw * 2 - 1, 1 - y / vh * 2); ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(scene.children, true)[0]; if (!h) return null; if (h.object.userData.pick) return h.object.userData.pick; if (h.object === sheet && h.uv) return 'skill:' + Math.min(skills.length - 1, Math.floor((1 - h.uv.y) * skills.length)); let o = h.object; while (o) { if (o === seat) return 'person'; o = o.parent; } return null; }
  let lastHover = 0;
  return {
    go(p) { S0.goal = p; }, jump(p) { S0.goal = S0.p = p; dirty = true; },
    skill(i) { S0.skill = i; paintSheet(); }, busStop(i) { S0.bus = i; dirty = true; },
    pick(id) { if (['bhudha', 'emg', 'verilog', 'water', 'pickweb', 'naturals', 'indicator'].includes(id)) S0.pickC = id; else S0.pick = id; dirty = true; },
    flipCard() { S0.flipped ^= 1; swingV += .9; dirty = true; }, nudge() { swingV += 1.1; },
    pointer(x, y) { mouseN.set(x / vw * 2 - 1, 1 - y / vh * 2); const now = performance.now(); if (now - lastHover > 70) { lastHover = now; hover = hit(x, y); } return hover; }, leave() { hover = null; },
    click(x, y) { const id = hit(x, y); if (id) onPick(id); return id; }, setStill(v) { still = v; dirty = true; },
 stats: () => ({ level, settled, before, drawn, p: S0.p })
  };
}
