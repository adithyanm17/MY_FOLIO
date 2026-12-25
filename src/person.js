// The driver at the desk, sculpted in code. Local frame: +z forward, +y up, feet on the floor.
import * as THREE from 'three';
import { smin, smax, ball, egg, rod, sculpt } from './sdf.js';
import { noise } from './textures.js';
import { C, FINGERTIP, glove, makeHelmet, sleeve, suitMaterials, wrapTorso } from './suit.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0), clamp = THREE.MathUtils.clamp, smooth = THREE.MathUtils.smoothstep;

const torsoShape = (x, y, z) => {
  const ax = Math.abs(x);
  let d = egg(x, y, z, 0, .07, .0, .152, .2, .118);
  d = smin(d, egg(x, y, z, 0, .31, .0, .172, .19, .114), .1);
  d = smin(d, rod(ax, y, z, .03, .468, -.02, .152, .432, -.01, .056, .064), .06);
  d = smin(d, egg(ax, y, z, .07, .335, .062, .07, .062, .05), .05); // chest
  d = smax(d, y - .525 + z * .3, .02);
  const belt = Math.exp(-(((y - .031) / .022) ** 2)), waist = (1 - smooth(y, .1, .27)) * (1 - belt), n = noise(x * 13 + 9, y * 15 + z * 8 + 9) - .5;
  return d + belt * .005 + Math.sin(y * 105 + ax * 26 + n * 11) * .005 * waist + n * .016 * (1 - belt) + Math.sin((ax * .8 - y * .6) * 120 + n * 8) * .0022 * smooth(y, .33, .43) * smooth(ax, .07, .13);
};

export function makePerson() {
  const root = new THREE.Group(), torso = new THREE.Group(); torso.position.y = .56; root.add(torso);
  const suit = suitMaterials(), carbon = new THREE.MeshPhysicalMaterial({ color: '#101216', roughness: .38, clearcoat: .8, clearcoatRoughness: .15 });
  const gloves = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .78, sheen: .3, sheenRoughness: .5, sheenColor: new THREE.Color('#5a6fa8') });
  const mesh = (geo, mat, parent) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };

  mesh(wrapTorso(sculpt(torsoShape, [-.25, -.13, -.16], [.25, .55, .16], .0095)), suit.torso, torso);
  // Balaclava, stand-up collar and the head-and-neck restraint over the shoulders
  const neck = mesh(new THREE.CylinderGeometry(.056, .064, .14, 32), new THREE.MeshStandardMaterial({ color: '#17191e', roughness: .9 }), torso); neck.position.set(0, .54, -.018);
  const collar = mesh(new THREE.LatheGeometry([[.078, -.03], [.077, 0], [.072, .03], [.0695, .04], [.066, .04], [.066, .0]].map(p => new THREE.Vector2(...p)), 40), suit.plain, torso); collar.position.set(0, .512, -.02); collar.rotation.x = .2;
  const edge = mesh(new THREE.TorusGeometry(.0695, .0032, 8, 48), new THREE.MeshStandardMaterial({ color: C.red, roughness: .7 }), torso); edge.position.set(0, .551, -.012); edge.rotation.x = Math.PI / 2 + .2;
  mesh(sculpt((x, y, z) => {
    const ax = Math.abs(x), lie = torsoShape(x, y, z), slab = Math.abs(lie - .009) - .0065; // follows the shoulders
    const arm = Math.abs(ax - .098 - Math.max(0, z) * -.12) - .021, back = smax(ax - .1, z + .045, .012);
    let d = smax(slab, smin(smax(arm, z - .082, .02), back, .03), .009);
    return smin(d, smax(Math.abs(z + .092 + (y - .5) * .12) - .008, smax(ax - .075 + (y - .5) * .15, Math.abs(y - .53) - .07, .02), .008), .02);
  }, [-.19, .3, -.17], [.19, .62, .17], .0068), carbon, torso);

  const head = new THREE.Group(); head.position.set(0, .672, .012); torso.add(head); head.add(makeHelmet());

  // Seated legs with the suit's side stripe, and racing boots
  const boots = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .55, clearcoat: .2 });
  for (const s of [-1, 1]) {
    const geo = sculpt((x, y, z) => {
      let d = rod(x, y, z, 0, .53, 0, s * .035, .52, .38, .09, .067); d = smin(d, rod(x, y, z, s * .035, .52, .4, s * .03, .1, .365, .066, .052), .05);
      const n = noise(x * 14 + 30, y * 12 + z * 14 + 30) - .5, knee = Math.exp(-((Math.hypot(y - .49, z - .35) / .1) ** 2)), ankle = 1 - smooth(y, .12, .26), hip = 1 - smooth(z, .06, .2);
      return d + n * .016 + (Math.sin((y - z) * 95 + x * 20 + n * 10) * .0045) * Math.max(knee, hip * .8) + Math.sin(y * 150 + x * 25 + n * 8) * .0038 * ankle;
    }, [-.15, .055, -.12], [.15, .66, .52], .0115);
    const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (() => { const k = smooth(p.getZ(i), 0, .36); return clamp(.5 + (p.getX(i) * s - .034 * k) / (.18 - k * .058), .01, .99); })(), (p.getZ(i) - p.getY(i)) * 3.2);
    mesh(geo, suit.leg, root).position.x = s * .09;
    const boot = mesh(sculpt((x, y, z) => {
      let d = smin(egg(x, y, z, 0, .042, .062, .041, .036, .102), rod(x, y, z, 0, .06, -.02, 0, .15, -.012, .043, .044), .045);
      d = smax(d, .006 - y, .006); return d + Math.sin((y + z * .3) * 300) * .0006 * smooth(y, .05, .08);
    }, [-.07, -.005, -.1], [.07, .16, .19], .0068, (c, x, y, z) => { c.set(y < .017 ? '#e9e9e6' : y < .023 ? C.red : z > .1 ? '#14161b' : C.navy); }), boots, root);
    boot.position.set(s * .12, 0, .36);
  }

  // Arms: two-bone reach from shoulder to wrist
  const A = .285, B = .265, bend = (at, w) => t => .18 * Math.min(1, t * 4) + Math.exp(-(((t - at) / w) ** 2)), line = pts => t => { let i = 1; while (i < pts.length - 1 && t > pts[i][0]) i++; const a = pts[i - 1], b = pts[i]; return THREE.MathUtils.lerp(a[1], b[1], smooth(t, a[0], b[0])); };
  const upperGeo = sleeve(-.052, A + .03, line([[0, .012], [.06, .048], [.17, .066], [.55, .06], [.86, .053], [.95, .044], [1, .012]]), bend(.84, .2));
  const foreGeo = sleeve(-.04, B - .024, line([[0, .012], [.07, .042], [.18, .053], [.45, .05], [.85, .04], [.96, .039], [1, .034]]), bend(.12, .2));
  const typing = glove('type'), pointingHand = glove('point');
  const arms = [-1, 1].map(side => {
    const upper = new THREE.Group(), fore = new THREE.Group(), hand = new THREE.Group(); root.add(upper, fore, hand);
    mesh(upperGeo, suit.upper, upper); mesh(foreGeo, suit.fore, fore);
    const cuff = mesh(new THREE.TorusGeometry(.0355, .0045, 10, 40), suit.plain, fore); cuff.position.y = B - .026; cuff.rotation.x = Math.PI / 2;
    const flat = mesh(typing, gloves, hand), point = side < 0 ? mesh(pointingHand, gloves, hand) : null; flat.scale.x = side; if (point) { point.scale.x = side; point.visible = false; }
    return { side, upper, fore, hand, flat, point };
  });
  const TIP = V(-FINGERTIP.x, FINGERTIP.y, FINGERTIP.z);

  const s = V(), t = V(), pole = V(), d = V(), n = V(), elbow = V(), m4 = new THREE.Matrix4(), bx = V(), bz = V(), out = V();
  // Turn a limb so its printed side faces outward
  const aim = (limb, dir, x, y, z) => { bz.set(x, y, z); bz.addScaledVector(dir, -bz.dot(dir)).normalize(); bx.crossVectors(dir, bz); limb.quaternion.setFromRotationMatrix(m4.makeBasis(bx, dir, bz)); };
  function reach(arm, wrist, dir, up) {
    s.set(arm.side * .172, .425, -.004).applyMatrix4(torso.matrix);
    d.copy(wrist).sub(s); const len = clamp(d.length(), .12, A + B - .004); d.normalize(); t.copy(s).addScaledVector(d, len);
    const a = (A * A - B * B + len * len) / (2 * len), h = Math.sqrt(Math.max(0, A * A - a * a));
    pole.set(arm.side * .55, -1, -.35); n.copy(pole).addScaledVector(d, -pole.dot(d)).normalize();
    elbow.copy(s).addScaledVector(d, a).addScaledVector(n, h);
    arm.upper.position.copy(s); aim(arm.upper, out.copy(elbow).sub(s).normalize(), arm.side, .15, .25);
    arm.fore.position.copy(elbow); aim(arm.fore, out.copy(t).sub(elbow).normalize(), arm.side, .8, 0);
    bz.copy(up).addScaledVector(dir, -up.dot(dir)).normalize(); bx.crossVectors(dir, bz);
    arm.hand.position.copy(t); arm.hand.quaternion.setFromRotationMatrix(m4.makeBasis(bx, dir, bz));
  }

  const state = { point: 0, yaw: 0, pitch: 0 }, w = V(), h = V(), dirT = V(), dirP = V(-.42, -.5, .74).normalize(), up = V(), off = V(), look = V(), inv = new THREE.Matrix4();
  // point: 0 typing, 1 pointing. target and lookAt are in root's parent space.
  function update(time, dt, { point, target, lookAt, still }) {
    const k = still ? 1 : 1 - Math.exp(-dt * 6); state.point += (point - state.point) * k;
    const p = state.point, breathe = still ? 0 : Math.sin(time * 1.5);
    torso.rotation.set(.07 + p * .2 + breathe * .006, -p * .12, p * .05); torso.updateMatrix();
    root.updateMatrixWorld(); inv.copy(root.matrix).invert();
    for (const arm of arms) {
      const i = arm.side, tap = still ? 0 : Math.max(0, Math.sin(time * (i > 0 ? 9.1 : 10.3)) * Math.sin(time * 1.9 + i)) * .011;
      w.set(i * .098 + (still ? 0 : Math.sin(time * 1.3 + i) * .012), .83 + tap, .335); dirT.set(-i * .2, -.16, 1).normalize(); up.copy(UP);
      if (i < 0 && p > .001) {
        h.copy(target).applyMatrix4(inv);
        const dir = off.copy(dirP).normalize();
        bz.copy(UP).addScaledVector(dir, -dir.y).normalize(); bx.crossVectors(dir, bz);
        h.addScaledVector(bx, -TIP.x).addScaledVector(dir, -TIP.y).addScaledVector(bz, -TIP.z);
        w.lerp(h, p); w.y += Math.sin(p * Math.PI) * .12; dirT.lerp(dir, p).normalize();
      }
      if (i > 0 && p > .001) { h.set(.13, .665, .2); w.lerp(h, p); dirT.lerp(off.set(-.1, -.12, 1), p).normalize(); } // rests on the knee
      reach(arm, w, dirT, up);
    }
    arms[0].flat.visible = !(arms[0].point.visible = p > .4);
    look.copy(lookAt).applyMatrix4(inv); look.sub(V(0, 1.27, .08));
    const yaw = clamp(Math.atan2(look.x, look.z), -1.25, 1.25), pitch = clamp(-Math.atan2(look.y, Math.hypot(look.x, look.z)), -.5, .75);
    const q = still ? 1 : 1 - Math.exp(-dt * 4); state.yaw += (yaw - state.yaw) * q; state.pitch += (pitch - state.pitch) * q;
    head.rotation.set(clamp(state.pitch * .7, -.3, .34) - torso.rotation.x, state.yaw * .78, 0, 'YXZ');
  }
  return { root, update };
}
