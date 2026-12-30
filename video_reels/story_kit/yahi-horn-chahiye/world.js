// "Yahi horn chahiye" (Mahindra Arav, New Year 2027): Aman and the workshop come from "Ek Dabba Extra"; new here: Kamal, his mother, the two horns, the gate in the fog. The SUV is a cartoon with no badge.
import { THREE, toon, flat, add, box, ball, cyl, limb, paint } from '../kit.js';
import { P2, R, set, group, quad, put } from '../look.js';
import { RED, INK, curls, dadi, suv, jak, say } from '../ek-seat/world.js';
import { sky, clock } from '../newyear.js';
export { RED }; export { advisor, front, bay, fit, drive } from '../ek-dabba-extra/world.js'; export const CAR = '#d5d8db';
export const kamal = g => { // early thirties, stubble, olive jacket and a mustard muffler
  const h = '#201a1a', p = put(g, { skin: '#a9713f', top: '#5f6b3a', legs: '#3f4350', hair: h, shoe: '#5d4634', muffler: '#d9982f' }); curls(p, h, [[-.12, .2, .04, .07], [-.03, .25, .05, .085], [.07, .255, .03, .085], [.14, .19, 0, .065]]);
  for (const s of [-1, 1]) ball(p.head, .026, h, [s * .034, -.06, .17], { scale: [1.6, .5, .6], id: HAIR2 }); limb(p.g, [0, 1.2, .175], [0, .84, .19], .012, '#c9b06a'); for (const s of [-1, 1]) box(p.g, [.1, .11, .02], '#55602f', [s * .1, .95, .185], { rot: [.02, s * .3, 0] }); return p;
};
const HAIR2 = .95;
export const maa = g => { const p = dadi(g, { shawl: '#8a4f7d', glasses: false, saree: '#e6dcc6', edge: '#b3402f', top: '#b3402f' }); return p; }; // she cannot see: her eyes stay shut in every shot
export const horn = (g, old) => { // disc and trumpet on a bracket
  const h = group(g), c = old ? '#8c5a3a' : RED, metal = old ? '#8d8880' : '#d5dae0', d = { rot: [P2, 0, 0] }; cyl(h, .13, .13, .07, c, [0, .16, 0], d); add(h, new THREE.TorusGeometry(.13, .016, 10, 36), metal, [0, .16, .035]); cyl(h, .05, .05, .02, metal, [0, .16, .045], d); for (let i = 1; i < 3; i++) add(h, new THREE.TorusGeometry(.05 + i * .025, .005, 8, 32), old ? '#6e4429' : '#a30f24', [0, .16, .036], { noInk: true });
  const t = group(h); t.position.set(.2, .2, 0); t.rotation.z = -1.2; add(t, new THREE.CylinderGeometry(.105, .04, .17, 32, 1, true), toon(c, { side: THREE.DoubleSide }), [0, 0, 0]); add(t, new THREE.TorusGeometry(.105, .012, 10, 36), metal, [0, .085, 0], { rot: [P2, 0, 0] }); box(h, [.05, .16, .02], metal, [0, .02, -.03]); limb(h, [-.1, .1, -.02], [-.2, .02, .02], .008, old ? '#3a3230' : INK); limb(h, [-.2, .02, .02], [-.26, .02, .08], .008, old ? '#3a3230' : INK);
  if (old) { for (const [x, y] of [[-.06, .22], [.07, .11], [-.03, .08]]) cyl(h, .018, .018, .003, '#5e3821', [x, y, .0], { ...d, noInk: true }); limb(h, [-.05, .29, .0], [.05, .29, .0], .022, '#e8e2d2'); } return h; // tape: it has been mended before
};
export const bench = g => { const b = group(g); box(b, [1.5, .08, .6], '#59616b', [0, .92, 0]); box(b, [1.42, .8, .5], RED, [0, .46, 0]); for (const y of [.3, .58]) box(b, [1.3, .22, .02], '#b8122b', [0, y, .26]); for (const y of [.3, .58]) box(b, [.4, .03, .04], '#d5dae0', [0, y + .05, .28]); limb(b, [-.68, .975, .16], [-.5, .975, .2], .014, '#c9ced6'); limb(b, [.52, .975, .2], [.68, .975, .12], .016, '#ffc527'); return b; };

const mist = (g, z, y, h, o, col = '#c9d3e6') => { const m = add(g, new THREE.PlaneGeometry(26, h), flat(col, { transparent: true, opacity: o, map: paint(16, 256, c => { const q = c.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.45, '#fff'); q.addColorStop(1, '#fff'); c.fillStyle = q; c.fillRect(0, 0, 16, 256); }), depthWrite: false }), [0, y, z], { noInk: true }); return m; };
const glow = (g, r, col, o) => add(g, new THREE.CircleGeometry(r, 40), flat(col, { transparent: true, opacity: o, depthWrite: false, map: paint(256, 256, c => { const q = c.createRadialGradient(128, 128, 4, 128, 128, 128); q.addColorStop(0, '#fff'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.fillRect(0, 0, 256, 256); }) }), [0, 0, 0], { noInk: true });
export const lamps = (car, front = 2.2, y = .9) => [-1, 1].map(s => { const m = glow(car, .85, '#ffe6ac', .85); m.position.set(s * .62, y, front); return m; }); // the headlamps shine through the fog
export function village() { // the gate at midnight. v.gate(0..1) opens it
  const g = set(), z = -.6; sky(g, [[0, '#101a38'], [.6, '#33426b'], [.85, '#6b7796']]); box(g, [40, .1, 40], '#6e6052', [0, -.05, 0]); box(g, [2.6, .02, 40], '#85745f', [0, .005, 0]); for (const [x, y, r] of [[-4.6, 2.6, 1.5], [4.2, 2.9, 1.7], [-2.6, 2.2, 1.0]]) { cyl(g, .12, .18, y, '#4a3a30', [x, y / 2, -9]); ball(g, r, '#3b5a48', [x, y + r * .5, -9]); }
  ball(g, .55, flat('#f5edcf'), [1.7, 6.2, -14], { noInk: true }); for (let i = 0; i < 14; i++) ball(g, .035, flat('#e8ecff'), [-5 + R(i) * 10, 5 + R(i + 30) * 4, -15], { noInk: true });
  for (const s of [-1, 1]) { box(g, [.52, 2.3, .52], '#b5653c', [s * 1.55, 1.15, z]); for (let i = 1; i < 8; i++) box(g, [.53, .014, .53], '#8d4a2a', [s * 1.55, i * .285, z], { noInk: true }); box(g, [.66, .12, .66], '#e2d3b8', [s * 1.55, 2.34, z]); box(g, [4, 1.5, .3], '#d8b98c', [s * 3.8, .75, z]); box(g, [4, .1, .38], '#b5653c', [s * 3.8, 1.54, z]); box(g, [.1, .1, .1], '#3a3032', [s * 1.55, 2.44, z]); ball(g, .13, flat('#ffe2a0'), [s * 1.55, 2.6, z], { noInk: true }); const q = glow(g, .75, '#ffd98a', .6); q.position.set(s * 1.55, 2.6, z + .3); }
  g.leaf = [-1, 1].map(s => { const d = group(g); d.position.set(s * 1.28, 0, z); for (const y of [.18, .95, 1.72]) box(d, [1.2, .06, .05], '#2f6f5a', [-s * .62, y, 0]); for (let i = 0; i < 7; i++) limb(d, [-s * (.08 + i * .18), .16, 0], [-s * (.08 + i * .18), 1.85, 0], .018, '#2f6f5a'); return d; }); g.gate = k => g.leaf.forEach((d, i) => d.rotation.y = (i ? -1 : 1) * 1.45 * k);
  mist(g, -7.5, 2.6, 9, .6); mist(g, -3.4, 1.4, 5.6, .42); mist(g, .3, .7, 3, .24); mist(g, 2.2, .3, 1.8, .26); return g;
}
