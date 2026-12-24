// "Roz Paanch Baje" (Dee Emm Hyundai, Christmas 2026): people, the showroom and the car. The car is a made-up cartoon car: no logo, model name or number plate.
import { THREE, HAIR, toon, flat, add, box, ball, cyl, limb, paint } from '../kit.js';
import { P2, set, group, quad, put } from '../look.js';
import { curls, pine, slab, pane, trim, seat, DARK, jak, say } from '../ek-seat/world.js';
const LOGO = new Image(); LOGO.src = 'roz-paanch-baje/logo.png'; await LOGO.decode();
export const BLUE = '#002C5F', SKY = '#00AAD2';

/* ---------- people ---------- */
export const sharma = g => { // retired: grey hair and moustache, glasses, mustard sweater over a white shirt
  const h = '#9a979e', p = put(g, { skin: '#c08a5c', top: '#f4f1ea', legs: '#5b5f6b', hair: h, moustache: true, glasses: true, shoe: '#4a382c' }), knit = '#d39a2e';
  curls(p, h, [[-.11, .21, .02, .075], [.11, .21, .02, .075], [0, .24, -.06, .1]]);
  add(p.g, new THREE.CapsuleGeometry(.224, .33, 8, 24), knit, [0, .995, 0], { scale: [1, 1, .81] }); for (const s of [-1, 1]) limb(p.g, [s * .008, 1.215, .172], [s * .08, 1.345, .1], .017, '#ffffff'); return p;
};
export const wife = g => { // teal kurta, cream shawl, silver-streaked bun, small earrings
  const h = '#4b444b', p = put(g, { skin: '#cf9a70', top: '#1f7f86', legs: '#efe6d4', hair: h, shoe: '#7a5a48' });
  curls(p, h, [[-.08, .23, .02, .085], [.08, .23, .02, .085], [0, .25, -.06, .1]]); ball(p.head, .1, h, [0, .05, -.26]); ball(p.head, .06, '#b9b4bb', [.075, .2, .06], { scale: [.5, .7, 1.1], id: HAIR });
  ball(p.head, .014, '#b3261e', [0, .115, .172], { noInk: true }); for (const s of [-1, 1]) ball(p.head, .018, '#ffc527', [s * .185, -.07, .03]);
  p.skirt = add(p.g, new THREE.CylinderGeometry(.18, .28, .5, 24), '#1f7f86', [0, .73, 0], { scale: [1, 1, .85] }); limb(p.g, [.15, 1.35, .07], [.05, 1.14, .205], .045, '#f1dcae'); limb(p.g, [.05, 1.14, .205], [-.21, .8, .235], .045, '#f1dcae'); limb(p.g, [.15, 1.35, .07], [.17, .86, -.21], .045, '#f1dcae'); return p;
};
export const neha = g => { // the adviser: navy blazer, white shirt, ponytail, blue lanyard and a name badge
  const h = '#231b1d', p = put(g, { skin: '#c98f63', top: BLUE, legs: '#2b3040', hair: h, shoe: '#1c1a1a' });
  curls(p, h, [[-.1, .22, .04, .08], [.03, .26, .04, .095], [.12, .21, .02, .07]]); ball(p.head, .07, h, [0, .17, -.24]); limb(p.head, [0, .15, -.28], [0, -.16, -.3], .062, h); ball(p.head, .032, SKY, [0, .16, -.255]);
  for (const s of [-1, 1]) { limb(p.g, [s * .02, 1.22, .168], [s * .08, 1.335, .105], .02, '#ffffff'); limb(p.g, [s * .1, 1.36, .08], [0, 1.08, .19], .009, SKY); ball(p.head, .013, '#e8edf2', [s * .185, -.07, .03]); }
  quad(p.g, .15, .085, paint(300, 170, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 300, 170); c.fillStyle = SKY; c.fillRect(0, 0, 300, 34); say(c, 'Neha', 150, 125, jak(84), BLUE); }), [0, 1.04, .2]); return p;
};

/* ---------- the car: 3.9 m, right-hand drive, open inside so that we can look in. Facing +z; driver at x -.38, passenger at x .38 ---------- */
export function hero(g, color = '#1c9fc4') {
  const c = group(g), body = toon(color), side = [[-1.9, .46], [-1.95, .98], [.8, 1.0], [.8, .46]];
  for (const s of [-1, 1]) { const d = group(c); d.position.x = s * .81; slab(d, side, .12, body); box(c, [.2, .13, .1], body, [s * .98, 1.1, .6]); limb(c, [s * .62, 1.88, -1.5], [s * .62, 1.9, .02], .02, '#c9ced6'); for (const [a, b] of [[-1.86, -1.68], [-.62, -.58], [.86, .2]]) limb(c, [s * .76, .98, a], [s * .7, 1.79, b], .036, body); }
  slab(c, [[.76, .46], [.76, 1.0], [.86, 1.01], [1.72, .94], [1.92, .78], [1.92, .46]], 1.72, body); slab(c, [[-1.9, .46], [-1.95, .98], [-1.6, .98], [-1.6, .46]], 1.72, body); slab(c, [[-1.97, .32], [-1.97, .52], [1.97, .52], [1.97, .32]], 1.76, DARK);
  slab(c, [[-1.72, 1.78], [-1.68, 1.84], [.14, 1.86], [.24, 1.8]], 1.5, body); box(c, [1.5, .12, .34], '#33363f', [0, .98, .66]); // roof, dashboard
  for (const x of [-.38, .38]) seat(c, x, -.3).position.y = .1; for (const x of [-.4, .4]) seat(c, x, -1.2).position.y = .1;
  const w = group(c); w.position.set(-.38, 1.06, .44); w.rotation.x = -.42; add(w, new THREE.TorusGeometry(.17, .02, 10, 32), '#1a1b1f', [0, 0, 0]); for (const a of [0, 2.1, 4.2]) limb(w, [0, 0, 0], [.16 * Math.sin(a), -.16 * Math.cos(a), 0], .014, '#1a1b1f'); ball(w, .045, '#33363f', [0, 0, 0], { scale: [1, 1, .6] }); c.wheel = w;
  trim(c, { w: 1.72, wheels: [-1.24, 1.24], r: .35, doors: [], belt: .99, front: 1.95, back: -1.97, lamp: .8, seam: '#0f5f78' }); box(c, [1.0, .08, .05], '#c9ced6', [0, .42, 2.0]);
  for (const s of [-1, 1]) { for (const z of [-1.52, -.56, .7]) box(c, [.012, z < -1 ? .16 : .46, .014], '#0f5f78', [s * .866, z < -1 ? .88 : .73, z], { noInk: true }); for (const z of [-1.34, -.38]) box(c, [.03, .035, .17], DARK, [s * .875, .9, z]); } return c;
}
export const belt = (p, s = 1) => { const b = [limb(p.g, [s * .19, 1.36, .06], [s * .07, 1.17, .2], .022, '#2b2e37'), limb(p.g, [s * .07, 1.17, .2], [-s * .17, .82, .225], .022, '#2b2e37'), limb(p.g, [-s * .22, .84, .16], [s * .22, .84, .16], .022, '#2b2e37')]; return on => b.forEach(m => m.visible = on); }; // over the shoulder next to the window
export const parked = (g, color) => { const c = hero(g, color); for (const s of [-1, 1]) pane(c, [[-1.76, .98], [-1.62, 1.76], [.16, 1.78], [.8, .98]], s * .74); add(c, new THREE.BoxGeometry(1.4, .98, .02), toon('#2b3a4a'), [0, 1.4, .52], { rot: [-.68, 0, 0] }); return c; };

/* ---------- things ---------- */
export const cup = g => { const c = group(g); cyl(c, .042, .032, .09, '#ffffff', [0, 0, 0]); cyl(c, .037, .037, .004, '#b5763f', [0, .046, 0], { noInk: true }); cyl(c, .0405, .0375, .025, SKY, [0, .005, 0]); return c; }; // chai in a paper cup
export const key = g => { const k = group(g); add(k, new THREE.CapsuleGeometry(.026, .045, 8, 16), '#1f222a', [0, 0, 0], { scale: [1, 1, .55] }); for (const y of [.018, -.012]) ball(k, .008, '#8f97a3', [0, y, .014], { noInk: true, scale: [1.4, 1, .5] }); add(k, new THREE.TorusGeometry(.02, .004, 8, 24), '#c9ced6', [0, .062, 0]); box(k, [.03, .05, .006], SKY, [.012, .105, 0], { rot: [0, 0, -.3] }); return k; };

/* ---------- the showroom ---------- */
const lights = (g, x0, x1, y, z) => { for (let i = 0, n = Math.round((x1 - x0) / .3); i <= n; i++) ball(g, .045, flat(['#fff3c4', SKY, '#ffffff'][i % 3]), [x0 + i * .3, y - .1 * Math.abs(Math.sin(i * .785)), z], { noInk: true }); };
const logo = (g, w, pos) => quad(g, w, w * 236 / 1252, paint(1252, 236, c => c.drawImage(LOGO, 0, 0)), pos);
export function floor() { // inside: the logo wall, the clock, the car he likes. g.clock(hours)
  const g = set(), z = -3.6; box(g, [12, .1, 12], '#dfe5ea', [0, -.05, 0]); for (let i = -5; i < 6; i++) { box(g, [.012, .006, 12], '#c4ccd4', [i * 1.1, .003, 0], { noInk: true }); box(g, [12, .006, .012], '#c4ccd4', [0, .003, i * 1.1], { noInk: true }); }
  box(g, [12, 5, .1], '#e6ecf1', [0, 2.5, z]); box(g, [12, .5, .14], BLUE, [0, .25, z]); box(g, [12, .05, .15], SKY, [0, .52, z]); box(g, [12, .1, 12], '#fbfbf9', [0, 5.0, 0]); for (const x of [-1.7, 1.7]) box(g, [.12, .04, 5], flat('#ffffff'), [x, 4.94, -1], { noInk: true });
  box(g, [3.1, .98, .1], '#ffffff', [0, 2.92, z + .1]); logo(g, 2.6, [0, 2.92, z + .16]); lights(g, -1.7, 1.7, 3.56, z + .17);
  const k = group(g); k.position.set(0, 4.05, z + .1); cyl(k, .36, .36, .06, BLUE, [0, 0, 0], { rot: [P2, 0, 0] }); cyl(k, .31, .31, .07, '#ffffff', [0, 0, 0], { rot: [P2, 0, 0] }); for (let i = 0; i < 12; i++) box(k, [.018, i % 3 ? .035 : .06, .01], BLUE, [.26 * Math.sin(i * Math.PI / 6), .26 * Math.cos(i * Math.PI / 6), .04], { rot: [0, 0, -i * Math.PI / 6], noInk: true });
  const hand = (l, w, c) => { const h = group(k); box(h, [w, l, .01], c, [0, l / 2 - .02, .05], { noInk: true }); return h; }, hh = hand(.17, .03, BLUE), mm = hand(.25, .02, SKY); g.clock = h => { hh.rotation.z = -h * Math.PI / 6; mm.rotation.z = -(h % 1) * 2 * Math.PI; }; g.clock(5);
  pine(g, -1.75, -2.9, 1.15, true); const b = parked(g, '#f3f5f7'); b.position.set(3.0, 0, -1.9); b.rotation.y = -.7; const a = parked(g, '#8d97a5'); a.position.set(-3.4, 0, -1.2); a.rotation.y = .7; return g;
}
export function front() { // the showroom from the road
  const g = set(), wall = '#eef1f4', F = -2.9; box(g, [40, .1, 40], '#c9c6c0', [0, -.05, 0]); box(g, [40, 30, .1], flat('#a9d8f0'), [0, 8, -16], { noInk: true }); for (const [x, w, h] of [[-5.3, 2.8, 4.2], [5.4, 3, 5]]) box(g, [w, h, 2], '#d5cbbd', [x, h / 2, F - 2]);
  box(g, [6.6, .12, 4.4], '#d5dbe1', [0, .06, F - 2]); box(g, [6.6, 3.2, .1], '#f3efe2', [0, 1.6, F - 4]); box(g, [6.9, 1.35, 4.4], wall, [0, 3.65, F - 2]); box(g, [6.95, .07, .5], SKY, [0, 2.98, F + .15]); box(g, [7.0, .12, 4.5], BLUE, [0, 4.36, F - 2]); logo(g, 3.5, [0, 3.66, F + .23]);
  for (const x of [-3.25, -1.05, 1.05, 3.25]) box(g, [.22, 3, .3], wall, [x, 1.5, F]); for (const x of [-2.15, 2.15]) { add(g, new THREE.PlaneGeometry(1.98, 2.9), flat('#bfe4ee', { transparent: true, opacity: .22 }), [x, 1.5, F + .02], { noInk: true }); box(g, [1.98, .04, .05], '#9aa3ad', [x, 2.4, F]); }
  g.doors = [-1, 1].map(s => { const d = group(g); d.position.set(s * .94, 0, F); box(d, [.05, 2.4, .05], '#6b7480', [-s * .9, 1.2, 0]); box(d, [.05, 2.4, .05], '#6b7480', [0, 1.2, 0]); for (const y of [.05, 2.38]) box(d, [.92, .06, .05], '#6b7480', [-s * .45, y, 0]); box(d, [.03, .5, .06], '#c9ced6', [-s * .8, 1.15, .05]); add(d, new THREE.PlaneGeometry(.86, 2.3), flat('#cfeaf2', { transparent: true, opacity: .3 }), [-s * .45, 1.2, .01], { noInk: true }); return d; }); g.open = k => g.doors.forEach((d, i) => d.rotation.y = (i ? -1 : 1) * 1.35 * k);
  for (const x of [-2, 0, 2]) for (const z of [-1, -2.4]) box(g, [1.2, .04, .14], flat('#ffffff'), [x, 2.9, F + z], { noInk: true }); lights(g, -3.3, 3.3, 2.86, F + .4); const c = parked(g, '#f3f5f7'); c.position.set(-2.1, .1, F - 2.4); c.rotation.y = .7;
  pine(g, -1.55, F + .8, 1, true); pine(g, 1.6, F + .8, 1.1, true); return g;
}
