// A stylised figure sculpted in code. Local frame: +z forward, +y up, feet on the floor.
import * as THREE from 'three';
import { smin, smax, ball, egg, rod, sculpt } from './sdf.js';
import { random, noise, shirtPrint, weave } from './textures.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0), clamp = THREE.MathUtils.clamp;

const SKIN = '#93694d';
const skull = (x, y, z) => {
  let d = egg(x, y, z, 0, .035, -.012, .077, .086, .095);
  d = smin(d, egg(x, y, z, 0, -.03, .02, .063, .076, .066), .05);
  d = smin(d, ball(x, y, z, 0, -.085, .05, .026), .045);
  return smin(d, ball(Math.abs(x), y, z, .038, -.018, .057, .0285), .03);
};
const face = (x, y, z) => {
  const ax = Math.abs(x);
  let d = skull(x, y, z);
  d = smin(d, rod(ax, y, z, .012, .031, .083, .046, .029, .064, .010), .02);
  d = -smin(-d, ball(ax, y, z, .031, .0095, .1025, .0158), .011);
  d = smin(d, rod(x, y, z, 0, .014, .086, 0, -.021, .105, .0075, .0122), .014);
  d = smin(d, ball(ax, y, z, .0125, -.026, .093, .0088), .01);
  d = smin(d, egg(ax, y, z, .083, -.004, -.006, .011, .029, .019), .012);
  d = smin(d, rod(x, y, z, 0, -.07, -.02, 0, -.2, -.035, .049, .056), .035);
  return smax(d, -egg(x, y + ax * ax * -14, z, 0, -.0665, .09, .0235, .0058, .0165), .004); // open smile
};
const lump = (x, y, z, s) => noise(x * s + 40, y * s + z * s * .73 + 40) - .5;
// Above zero inside the beard: along the jaw, up in front of the ears, clear of the cheeks
const beardLine = (x, y, z) => -(y + .047 - Math.abs(x) * .42 - Math.max(0, .024 - z) * .75);

function makeHead() {
  const g = new THREE.Group();
  const skin = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .5, sheen: .4, sheenRoughness: .5, sheenColor: new THREE.Color('#9a6a4e') });
  const add = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  const rosy = new THREE.Color('#9a5a43'), stubble = new THREE.Color('#3b261b'), mouth = new THREE.Color('#3a1613');
  add(sculpt(face, [-.105, -.21, -.12], [.105, .14, .13], .0052, (c, x, y, z) => {
    c.set(SKIN);
    c.lerp(rosy, .55 * Math.max(0, 1 - Math.hypot(Math.abs(x) - .042, y + .016, z - .072) / .034));
    c.lerp(rosy, .4 * Math.max(0, 1 - Math.hypot(x, y + .024, z - .112) / .016));
    // the beard fades into the skin through a band of stubble
    if (z > -.02 && y > -.115) c.lerp(stubble, .8 * THREE.MathUtils.smoothstep(beardLine(x, y, z), -.007, .008));
    if (egg(x, y + x * x * -14, z, 0, -.0665, .09, .0235, .0058, .0165) < .0012) c.copy(mouth);
  }), skin);

  const hairMat = new THREE.MeshPhysicalMaterial({ color: '#110c09', roughness: .82, sheen: .5, sheenRoughness: .5, sheenColor: new THREE.Color('#46301f') });
  hairMat.envMapIntensity = .6;
  // Loose waves, combed away from a parting, with a few falling on the forehead
  const r = random(23), locks = [], lock = (p, q, m, a, b) => locks.push([...p, ...q, a, a * .9], [...q, ...m, a * .9, b]);
  while (locks.length < 230) {
    const u = r() * 6.283, w = r() * 1.3 - .3, s = Math.sqrt(Math.max(0, 1 - w * w)), n = [Math.cos(u) * s, w, Math.sin(u) * s];
    const at = (n, lift) => { const l = Math.hypot(...n); return [n[0] / l * (.079 + lift), .042 + n[1] / l * (.089 + lift), -.014 + n[2] / l * (.095 + lift)]; };
    const p = at(n, .005 + r() * .006); if (p[2] > .036 && p[1] < .088) continue; if (p[1] < .004 && p[2] > -.04) continue; if (Math.abs(p[0]) > .058 && p[1] < .04 && p[2] > -.02) continue;
    const away = [n[0] + .22, -.28, n[2] + .3], turn = (r() - .5) * 1.1, step = .2 + r() * .14;
    const q = at([n[0] + away[0] * step, n[1] + away[1] * step, n[2] + away[2] * step + turn * .16], .013), m = at([n[0] + away[0] * step * 1.9 + turn * .2, n[1] + away[1] * step * 2, n[2] + away[2] * step * 1.7], .004 + r() * .012);
    if (m[2] > .05 && m[1] < .082) continue;
    lock(p, q, m, .0086 + r() * .0035, .0022);
  }
  // the fringe sweeps sideways along the hairline
  for (let i = 0; i < 15; i++) {
    const x = -.062 + i * .0083 + r() * .005, on = (x, y, lift) => [x, y, -.012 + Math.sqrt(Math.max(.0004, 1 - (x / .08) ** 2 - ((y - .035) / .089) ** 2)) * .099 + lift];
    const y = .112 - Math.abs(x) * .32, drop = .012 + r() * .013, side = .016 + r() * .014;
    lock(on(x, y, .004), on(x + side * .45, y - drop * .35, .01), on(Math.min(x + side, .072), y - drop - .004, .003), .0078, .0018);
  }
  const near = locks.map(k => { const x = (k[0] + k[3]) / 2, y = (k[1] + k[4]) / 2, z = (k[2] + k[5]) / 2; return [x, y, z, Math.hypot(k[0] - x, k[1] - y, k[2] - z) + k[6] + .0045]; });
  // Each 2 cm cube remembers the locks that can reach it
  const cubes = new Map(), nearby = (x, y, z) => {
    const i = Math.floor(x * 50), j = Math.floor(y * 50), k = Math.floor(z * 50), key = (i + 50) * 10000 + (j + 50) * 100 + k + 50; let list = cubes.get(key);
    if (!list) cubes.set(key, list = locks.map((_, q) => q).filter(q => Math.hypot(near[q][0] - (i + .5) / 50, near[q][1] - (j + .5) / 50, near[q][2] - (k + .5) / 50) < near[q][3] + .041));
    return list;
  };
  add(sculpt((x, y, z) => {
    let d = smax(egg(x, y, z, 0, .038, -.016, .083, .093, .099), -(y * .62 - z * .78 + .02), .01);
    for (const i of nearby(x, y, z)) { const n = near[i], a = x - n[0], b = y - n[1], c = z - n[2], reach = Math.max(d, 0) + n[3]; if (a * a + b * b + c * c < reach * reach) { const k = locks[i]; d = smin(d, rod(x, y, z, k[0], k[1], k[2], k[3], k[4], k[5], k[6], k[7]), .0042); } }
    d = smin(d, egg(Math.abs(x), y, z, .0735, .004, .02, .0052, .036, .012), .01); // sideburns meet the beard
    return d + Math.sin((x * 3 + y * 2.2 + lump(x, y, z, 45) * .05) * 260) * .0007 + lump(x, y, z, 210) * .0028;
  }, [-.125, -.07, -.145], [.125, .175, .12], .005), hairMat);
  // Short beard and a fuller moustache
  add(sculpt((x, y, z) => {
    const ax = Math.abs(x);
    let d = smax(skull(x, y, z) - .0026 - lump(x, y, z, 330) * .0046, smax(-beardLine(x, y, z), -(z + .008), .008), .005);
    d = smax(d, -egg(x, y + ax * ax * -14, z, 0, -.068, .098, .0285, .0135, .03), .004);
    const tache = rod(ax, y, z, .003, -.0475, .0945, .0275, -.0535, .081, .0058, .0042) + lump(x, y, z, 330) * .0032;
    return smin(d, tache, .004);
  }, [-.092, -.13, -.03], [.092, .05, .12], .0041), hairMat);

  // Teeth, lips and a relaxed smile
  const teeth = add(new THREE.SphereGeometry(1, 32, 20), new THREE.MeshPhysicalMaterial({ color: '#f3ede2', roughness: .22, clearcoat: .6 })); teeth.position.set(0, -.0632, .0722); teeth.scale.set(.0218, .0062, .0148); teeth.castShadow = false;
  const lip = new THREE.MeshPhysicalMaterial({ color: '#86483d', roughness: .42, sheen: .3 });
  const lipLine = (pts, w) => { const q = new THREE.CatmullRomCurve3(pts), geo = new THREE.TubeGeometry(q, 28, 1, 10), p = geo.attributes.position, c = V(), t = V(); for (let i = 0; i < p.count; i++) { const u = Math.floor(i / 11) / 28; q.getPointAt(u, c); t.fromBufferAttribute(p, i).sub(c).multiplyScalar(w * (.3 + .7 * Math.sin(Math.PI * clamp(u, 0, 1)))).add(c); p.setXYZ(i, t.x, t.y, t.z); } geo.computeVertexNormals(); add(geo, lip).castShadow = false; };
  lipLine([V(-.0245, -.0585, .0785), V(-.013, -.0688, .0858), V(0, -.0722, .0888), V(.013, -.0688, .0858), V(.0245, -.0585, .0785)], .0036);
  lipLine([V(-.0245, -.0575, .0785), V(-.012, -.0575, .0885), V(0, -.0585, .0915), V(.012, -.0575, .0885), V(.0245, -.0575, .0785)], .0024);

  const white = new THREE.MeshPhysicalMaterial({ color: '#efe9df', roughness: .12, clearcoat: 1 }), iris = new THREE.MeshPhysicalMaterial({ color: '#4d2b16', roughness: .1, clearcoat: 1 }), pupil = new THREE.MeshPhysicalMaterial({ color: '#0b0605', roughness: .05, clearcoat: 1 });
  const lidMat = new THREE.MeshStandardMaterial({ color: '#855d43', roughness: .55 });
  const eyes = [], lids = [];
  for (const s of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(s * .031, .0088, .0702); g.add(e);
    e.add(new THREE.Mesh(new THREE.SphereGeometry(.0168, 28, 18), white));
    const i = new THREE.Mesh(new THREE.SphereGeometry(.0102, 24, 16), iris); i.position.z = .0081; i.scale.z = .92; e.add(i); eyes.push(e);
    const o = new THREE.Mesh(new THREE.SphereGeometry(.0056, 20, 14), pupil); o.position.z = .0125; e.add(o);
    const lid = new THREE.Mesh(new THREE.SphereGeometry(.0184, 28, 14, 0, 6.283, 0, 1.42), lidMat); lid.position.copy(e.position); g.add(lid); lids.push(lid);
    // raised lower lid: the eyes smile too
    const low = new THREE.Mesh(new THREE.SphereGeometry(.018, 28, 14, 0, 6.283, Math.PI - 1.14, 1.14), lidMat); low.position.copy(e.position); g.add(low);
    const q = new THREE.CatmullRomCurve3([V(s * .0125, .0335, .0925), V(s * .024, .0385, .091), V(s * .038, .0385, .0825), V(s * .054, .0305, .0645)]), geo = new THREE.TubeGeometry(q, 24, 1, 8), p = geo.attributes.position, c = V(), t = V();
    for (let k = 0; k < p.count; k++) { const u = Math.floor(k / 9) / 24; q.getPointAt(u, c); t.fromBufferAttribute(p, k).sub(c).multiplyScalar(.005 * (1 - u * u * .72) * (.75 + Math.min(u * 4, 1) * .25)).add(c); p.setXYZ(k, t.x, t.y, t.z); } geo.computeVertexNormals(); add(geo, hairMat);
  }
  return { g, eyes, lids };
}

const torsoShape = (x, y, z) => {
  const ax = Math.abs(x);
  let d = egg(x, y, z, 0, .1, .005, .155, .2, .115);
  d = smin(d, egg(x, y, z, 0, .32, .0, .172, .2, .115), .09);
  d = smin(d, rod(ax, y, z, .03, .475, -.02, .155, .435, -.012, .058, .062), .06);
  d = smax(d, y - .52 + z * .3, .02);
  const fold = Math.sin(y * 62 + ax * 30 + noise(x * 14 + 9, y * 9 + 9) * 7) * .0032 * (1 - clamp((y - .12) / .3, 0, 1)) + (noise(x * 22 + 7, y * 16 + 7) - .5) * .008;
  return d + fold;
};

export function makePerson() {
  const root = new THREE.Group(), torso = new THREE.Group(); torso.position.y = .56; root.add(torso);
  const cloth = new THREE.MeshPhysicalMaterial({ map: shirtPrint(), bumpMap: weave([9, 9]), bumpScale: .4, roughness: .85, sheen: .5, sheenRoughness: .6 });
  const skin = new THREE.MeshPhysicalMaterial({ color: SKIN, roughness: .5, sheen: .4, sheenColor: new THREE.Color('#9a6a4e') });
  const denim = new THREE.MeshStandardMaterial({ color: '#27313d', roughness: .92, bumpMap: weave([20, 20]), bumpScale: .5 });
  const mesh = (geo, mat, parent) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };

  mesh(sculpt(torsoShape, [-.25, -.12, -.15], [.25, .55, .15], .011), cloth, torso);
  // Open camp collar
  for (const s of [-1, 1]) {
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(.045 * s, .012, .062 * s, -.028); sh.lineTo(.028 * s, -.092); sh.quadraticCurveTo(.012 * s, -.05, 0, 0);
    const c = mesh(new THREE.ExtrudeGeometry(sh, { depth: .005, bevelSize: .002, bevelThickness: .002, bevelSegments: 2 }), cloth, torso);
    c.position.set(s * .034, .515, .055); c.rotation.set(-.72, s * .35, s * .1);
  }
  const ring = mesh(new THREE.TorusGeometry(.062, .014, 10, 40), cloth, torso); ring.position.set(0, .51, -.028); ring.rotation.x = Math.PI / 2 - .28; ring.scale.z = 1.6;
  const vee = mesh(new THREE.SphereGeometry(.05, 24, 16), skin, torso); vee.position.set(0, .478, .034); vee.scale.set(.8, 1.5, 1); vee.rotation.x = -.32;

  const head = makeHead(); head.g.position.set(0, .672, .016); head.g.scale.setScalar(1.12); torso.add(head.g);

  // Seated legs
  for (const s of [-1, 1]) {
    const leg = sculpt((x, y, z) => { let d = rod(x, y, z, 0, .53, 0, s * .035, .52, .38, .088, .066); d = smin(d, rod(x, y, z, s * .035, .52, .4, s * .03, .12, .36, .064, .048), .05); return d + (noise(y * 30 + 5, z * 30 + x * 20 + 5) - .5) * .009; }, [-.14, .05, -.12], [.14, .66, .52], .014);
    mesh(leg, denim, root).position.x = s * .09;
    const shoe = mesh(sculpt((x, y, z) => smax(smin(egg(x, y, z, 0, .045, .06, .043, .04, .1), ball(x, y, z, 0, .07, -.02, .046), .04), .012 - y, .01), [-.07, 0, -.1], [.07, .13, .19], .009), new THREE.MeshStandardMaterial({ color: '#e6e3da', roughness: .6 }), root);
    shoe.position.set(s * .12, 0, .36);
  }

  // Arms: two-bone reach from shoulder to wrist
  const A = .285, B = .265;
  const handShape = (x, y, z) => {
    let d = egg(x, y, z, 0, .045, 0, .037, .05, .0155);
    for (let i = 0; i < 4; i++) { const fx = -.027 + i * .018, l = [.028, .036, .034, .024][i]; d = smin(d, smin(rod(x, y, z, fx, .08, 0, fx * 1.08, .08 + l, -.008, .0092, .0085), rod(x, y, z, fx * 1.08, .08 + l, -.008, fx * 1.04, .083 + l * 1.45, -.032, .0085, .0068), .006), .009); }
    d = smin(d, rod(x, y, z, .03, .03, -.004, .04, .078, -.026, .0115, .0085), .014);
    return smin(d, rod(x, y, z, 0, -.02, 0, 0, .012, 0, .0245, .026), .02);
  };
  const handGeo = sculpt(handShape, [-.06, -.05, -.06], [.06, .15, .035], .0045);
  const limb = (pts) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 28);
  const arms = [-1, 1].map(side => {
    const upper = new THREE.Group(), fore = new THREE.Group(), hand = new THREE.Group(); root.add(upper, fore, hand);
    mesh(limb([[.001, -.05], [.05, -.035], [.063, 0], [.066, .08], [.07, .165], [.066, .168], [.058, .14]]), cloth, upper);
    mesh(limb([[.045, .06], [.043, .16], [.037, .25], [.036, A], [.026, A + .026], [.001, A + .036]]), skin, upper);
    mesh(limb([[.001, -.034], [.028, -.022], [.038, .01], [.041, .06], [.036, .14], [.027, .22], [.0245, B]]), skin, fore);
    const h = mesh(handGeo, skin, hand); h.scale.x = -side;
    return { side, upper, fore, hand };
  });
  if (arms[1]) { // watch on the left wrist
    const strap = mesh(new THREE.CylinderGeometry(.0305, .0305, .024, 28, 1, true), new THREE.MeshStandardMaterial({ color: '#1a1c1d', roughness: .6, side: 2 }), arms[1].fore); strap.position.y = .225;
    const dial = mesh(new THREE.CylinderGeometry(.017, .017, .008, 28), new THREE.MeshPhysicalMaterial({ color: '#0d1112', metalness: .6, roughness: .2, clearcoat: 1 }), arms[1].fore); dial.position.set(0, .225, .031); dial.rotation.x = Math.PI / 2;
  }
  const pencil = new THREE.Group(); arms[0].hand.add(pencil); pencil.position.set(.012, .075, -.03);
  const wood = mesh(new THREE.CylinderGeometry(.0042, .0042, .15, 6), new THREE.MeshPhysicalMaterial({ color: '#f5b32e', roughness: .35, clearcoat: .6 }), pencil); wood.position.y = .03;
  const tip = mesh(new THREE.ConeGeometry(.0042, .02, 12), new THREE.MeshStandardMaterial({ color: '#2a2320', roughness: .7 }), pencil); tip.position.y = .115;
  const TIP = V(.012, .2, -.03);

  const s = V(), t = V(), pole = V(), d = V(), n = V(), elbow = V(), m4 = new THREE.Matrix4(), bx = V(), bz = V();
  function reach(arm, wrist, dir, up) {
    s.set(arm.side * .175, .43, .0).applyMatrix4(torso.matrix);
    d.copy(wrist).sub(s); const len = clamp(d.length(), .12, A + B - .004); d.normalize(); t.copy(s).addScaledVector(d, len);
    const a = (A * A - B * B + len * len) / (2 * len), h = Math.sqrt(Math.max(0, A * A - a * a));
    pole.set(arm.side * .55, -1, -.35); n.copy(pole).addScaledVector(d, -pole.dot(d)).normalize();
    elbow.copy(s).addScaledVector(d, a).addScaledVector(n, h);
    arm.upper.position.copy(s); arm.upper.quaternion.setFromUnitVectors(UP, d.copy(elbow).sub(s).normalize());
    arm.fore.position.copy(elbow); arm.fore.quaternion.setFromUnitVectors(UP, d.copy(t).sub(elbow).normalize());
    bz.copy(up).addScaledVector(dir, -up.dot(dir)).normalize(); bx.crossVectors(dir, bz);
    arm.hand.position.copy(t); arm.hand.quaternion.setFromRotationMatrix(m4.makeBasis(bx, dir, bz));
  }

  const state = { point: 0, yaw: 0, pitch: 0, blink: 2 }, w = V(), h = V(), dirT = V(), dirP = V(-.42, -.5, .74).normalize(), up = V(), off = V(), look = V(), inv = new THREE.Matrix4();
  // point: 0 typing, 1 pointing. target and lookAt are in root's parent space.
  function update(time, dt, { point, target, lookAt, still }) {
    const k = still ? 1 : 1 - Math.exp(-dt * 6); state.point += (point - state.point) * k;
    const p = state.point, breathe = still ? 0 : Math.sin(time * 1.5);
    torso.rotation.set(.07 + p * .2 + breathe * .006, -p * .12, p * .05); torso.updateMatrix();
    root.updateMatrixWorld(); inv.copy(root.matrix).invert();
    for (const arm of arms) {
      const i = arm.side, tap = still ? 0 : Math.max(0, Math.sin(time * (i > 0 ? 9.1 : 10.3)) * Math.sin(time * 1.9 + i)) * .011;
      w.set(i * .098 + (still ? 0 : Math.sin(time * 1.3 + i) * .012), .803 + tap, .335); dirT.set(-i * .2, -.16, 1).normalize(); up.copy(UP);
      if (i < 0 && p > .001) {
        h.copy(target).applyMatrix4(inv);
        const dir = off.copy(dirP).normalize();
        bz.copy(UP).addScaledVector(dir, -dir.y).normalize(); bx.crossVectors(dir, bz);
        h.addScaledVector(bx, -TIP.x).addScaledVector(dir, -TIP.y).addScaledVector(bz, -TIP.z);
        w.lerp(h, p); w.y += Math.sin(p * Math.PI) * .12; dirT.lerp(dir, p).normalize();
      }
      reach(arm, w, dirT, up);
    }
    pencil.visible = p > .35;
    look.copy(lookAt).applyMatrix4(inv); look.sub(V(0, 1.27, .08));
    const yaw = clamp(Math.atan2(look.x, look.z), -1.25, 1.25), pitch = clamp(-Math.atan2(look.y, Math.hypot(look.x, look.z)), -.5, .75);
    const q = still ? 1 : 1 - Math.exp(-dt * 4); state.yaw += (yaw - state.yaw) * q; state.pitch += (pitch - state.pitch) * q;
    head.g.rotation.set(state.pitch * .8 - torso.rotation.x, state.yaw * .82, 0, 'YXZ');
    for (const e of head.eyes) e.rotation.set(state.pitch * .3, clamp(yaw - state.yaw * .82, -.45, .45), 0);
    state.blink -= dt; if (state.blink < -.13) state.blink = 2 + Math.random() * 3.5;
    const shut = !still && state.blink < 0 ? 1 : 0; for (const l of head.lids) l.rotation.x = shut ? .95 : -.12;
  }
  return { root, update };
}
