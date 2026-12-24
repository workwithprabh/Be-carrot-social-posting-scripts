// "Ek Seat" (Dee Emm Mahindra, Christmas 2026): places, people and the car. The SUV is a made-up cartoon car: no logo, model name or number plate.
import { THREE, toon, flat, add, box, ball, cyl, limb, paint, HAIR } from '../kit.js';
import { P2, set, group, quad, put } from '../look.js';
export const RED = '#e31837', INK = '#17181c';
const font = n => `800 ${n}px Jakarta`;

// side outline [z, y] pulled across the car's width, with soft edges
const slab = (p, pts, w, mat, y = 0) => {
  const s = new THREE.Shape(pts.map(([z, h]) => new THREE.Vector2(z, h))), b = .05, geo = new THREE.ExtrudeGeometry(s, { depth: w - 2 * b, bevelThickness: b, bevelSize: b, bevelSegments: 4, curveSegments: 8 });
  geo.translate(0, y, -(w - 2 * b) / 2); return add(p, geo, mat, [0, 0, 0], { rot: [0, -P2, 0] });
};
const pane = (p, pts, x) => { const s = new THREE.Shape(pts.map(([z, h]) => new THREE.Vector2(z, h))); return add(p, new THREE.ShapeGeometry(s), toon('#2b3a4a', { side: THREE.DoubleSide }), [x, 0, 0], { rot: [0, -P2, 0] }); };
export function suv(g, color = '#c4202f') { // faces +z, 4.3 m long, three side windows for three rows
  const c = group(g), body = toon(color), dark = '#23252b';
  slab(c, [[-2.05, .5], [-2.08, 1.08], [.95, 1.14], [1.92, 1.04], [2.06, .86], [2.06, .5]], 1.76, body);
  slab(c, [[-2.0, 1.1], [-1.88, 1.7], [.2, 1.74], [.92, 1.12]], 1.56, body);
  slab(c, [[-2.1, .36], [-2.1, .56], [2.1, .56], [2.1, .36]], 1.8, dark);
  for (const s of [-1, 1]) {
    for (const w of [[[-1.86, 1.2], [-1.78, 1.6], [-1.2, 1.62], [-1.2, 1.2]], [[-1.1, 1.2], [-1.1, 1.62], [-.42, 1.64], [-.42, 1.2]], [[-.32, 1.2], [-.32, 1.64], [.14, 1.64], [.66, 1.2]]]) pane(c, w, s * .792);
    for (const z of [-.37, .72]) box(c, [.012, .5, .014], '#7d1420', [s * .886, .84, z], { noInk: true });
    for (const z of [-.22, -1.0]) box(c, [.03, .035, .17], dark, [s * .895, 1.03, z]);
    for (const z of [-1.36, 1.32]) { const o = { rot: [0, 0, P2] }; cyl(c, .45, .45, .05, dark, [s * .87, .45, z], o); cyl(c, .37, .37, .2, '#1a1b1f', [s * .83, .37, z], o); cyl(c, .23, .23, .03, '#c9ced6', [s * .94, .37, z], o); cyl(c, .07, .07, .04, '#6b7078', [s * .945, .37, z], o); }
    limb(c, [s * .66, 1.78, -1.7], [s * .66, 1.8, .05], .022, '#c9ced6'); box(c, [.2, .13, .1], body.color.getStyle(), [s * .99, 1.2, .62]);
    box(c, [.36, .15, .06], flat('#fff6dc'), [s * .62, .9, 2.09]); box(c, [.13, .3, .06], '#8e1420', [s * .75, .98, -2.11]);
  }
  const glass = (z0, y0, z1, y1) => { const l = Math.hypot(z1 - z0, y1 - y0); add(c, new THREE.BoxGeometry(1.36, l, .02), toon('#2b3a4a'), [0, (y0 + y1) / 2, (z0 + z1) / 2], { rot: [-Math.atan2(z0 - z1, y1 - y0), 0, 0] }); };
  glass(.93, 1.2, .33, 1.7); box(c, [.78, .17, .05], dark, [0, .9, 2.1]); box(c, [.7, .03, .06], '#c9ced6', [0, .9, 2.11]); box(c, [1.1, .09, .05], '#c9ced6', [0, .46, 2.15]);
  return c;
}

export const advisor = g => {
  const p = put(g, { skin: '#c08a5c', top: '#2a3140', legs: '#3f434d', hair: '#1d1a1c', shoe: '#1c1a1a' }), hair = '#1d1a1c';
  for (const [x, y, z, r] of [[-.09, .25, .0, .09], [.05, .28, 0, .1], [.12, .23, -.03, .08]]) ball(p.head, r, hair, [x, y, z], { id: HAIR });
  for (const s of [-1, 1]) { limb(p.g, [s * .02, 1.27, .165], [s * .085, 1.335, .105], .02, '#3d4760'); limb(p.g, [s * .1, 1.36, .08], [0, 1.08, .19], .009, RED); } box(p.g, [.1, .13, .01], '#fffdf6', [0, 1.02, .195]); return p;
};
export const phone = g => box(g, [.075, .16, .014], '#16181f', [0, 0, 0]);

const SIGN = paint(2048, 330, c => { // dark board, red line and step at the left, like the real showrooms, but only the dealer's name
  c.fillStyle = '#26282e'; c.fillRect(0, 0, 2048, 330); c.strokeStyle = RED; c.lineWidth = 14; c.beginPath(); c.moveTo(0, 312); c.lineTo(350, 312); c.lineTo(430, 262); c.lineTo(2048, 262); c.stroke();
  c.fillStyle = '#fff'; c.font = font(124); c.textAlign = 'center'; c.fillText('DEE EMM MAHINDRA', 1024, 184);
});
const xmas = (g, x, z, k = 1) => { const t = group(g); t.position.set(x, 0, z); t.scale.setScalar(k); cyl(t, .06, .08, .3, '#7a5637', [0, .15, 0]); for (let i = 0; i < 3; i++) add(t, new THREE.ConeGeometry(.52 - i * .13, .62, 24), '#2f7a4c', [0, .55 + i * .36, 0]);
  for (let i = 0; i < 14; i++) { const a = i * 2.4, h = .36 + (i % 7) * .15, r = (.5 - (h - .3) * .33); ball(t, .042, flat(['#ffc527', '#ff5a4a', '#fff8e6'][i % 3]), [r * Math.cos(a), h, r * Math.sin(a)], { noInk: true }); } ball(t, .08, flat('#ffc527'), [0, 1.62, 0]); return t; };
export function showroom() {
  const g = set(), wall = '#e9ebee', F = -2.9; g.lamps = [];
  box(g, [40, .1, 40], '#c9bfb2', [0, -.05, 0]); box(g, [40, 30, .1], flat('#9fd0ee'), [0, 8, -16], { noInk: true });
  for (const [x, w, h] of [[-5.2, 2.8, 4.4], [5.3, 3, 5.2]]) { box(g, [w, h, 2], '#d9c3a5', [x, h / 2, F - 2]); }
  box(g, [6.4, .12, 4.4], '#d5d8dd', [0, .06, F - 2]); box(g, [6.4, 3.2, .1], '#f4e6c8', [0, 1.6, F - 4]); box(g, [5.2, 1.25, 4], '#e9ebee', [0, 4.4, F - 2.2]); for (const x of [-1.7, 0, 1.7]) box(g, [1.3, .75, .06], '#7fb3c4', [x, 4.42, F - .2]); box(g, [5.4, .12, 4.2], '#26282e', [0, 5.05, F - 2.2]);
  box(g, [6.9, 1.1, .5], '#26282e', [0, 3.3, F + .1]); quad(g, 6.7, 1.08, SIGN, [0, 3.3, F + .36]);
  for (const x of [-3.05, -1.02, 1.02, 3.05]) box(g, [.3, 2.8, .3], wall, [x, 1.4, F]);
  for (const x of [-2.03, 0, 2.03]) { add(g, new THREE.PlaneGeometry(1.74, 2.7), flat('#bfe4ee', { transparent: true, opacity: .22 }), [x, 1.42, F + .02], { noInk: true }); box(g, [1.74, .05, .05], '#8b9099', [x, 2.35, F]); }
  for (const x of [-2, 0, 2]) for (const z of [-1, -2.4]) box(g, [1.2, .04, .14], flat('#fff7da'), [x, 2.86, F + z], { noInk: true });
  for (let i = 0; i <= 22; i++) { const x = -3.3 + i * .3, y = 2.68 - .1 * Math.abs(Math.sin(i * .785)); g.lamps.push(ball(g, .05, flat(['#ffc527', '#ff5a4a', '#7fe0a0', '#fff8e6'][i % 4]), [x, y, F + .4], { noInk: true })); }
  box(g, [1.5, .95, .6], '#fffdf6', [1.95, .55, F - 2.6]); box(g, [1.5, .1, .64], RED, [1.95, 1.06, F - 2.6]); const inside = suv(g, '#eef0f3'); inside.position.set(-1.3, .1, F - 2.3); inside.rotation.y = .9; // a desk and one more car inside
  quad(g, 1.66, .3, paint(1000, 180, c => { c.fillStyle = '#fff'; c.textAlign = 'center'; c.lineWidth = 14; c.strokeStyle = RED; c.font = font(112); c.strokeText('Merry Christmas', 500, 125); c.fillText('Merry Christmas', 500, 125); }), [0, 2.14, F + .2]);
  xmas(g, -2.1, F + .9, 1); xmas(g, 2.2, F + .9, 1.15);
  return g;
}
