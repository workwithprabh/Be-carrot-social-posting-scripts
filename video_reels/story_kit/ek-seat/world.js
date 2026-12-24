// "Ek Seat" (Dee Emm Mahindra, Christmas 2026): people, places and cars. Both cars are made-up cartoon cars: no logo, model name or number plate.
import { THREE, HAIR, toon, flat, add, box, ball, cyl, limb, paint } from '../kit.js';
import { P2, R, set, group, quad, put } from '../look.js';
import { home } from '../do-tiffin/world.js';
const load = async (name, file) => document.fonts.add(await new FontFace(name, `url(node_modules/@fontsource/${file})`).load());
await Promise.all([load('Anton', 'anton/files/anton-latin-400-normal.woff2'), load('Gochi', 'gochi-hand/files/gochi-hand-latin-400-normal.woff2')]);
const picture = async f => { const i = new Image(); i.src = 'ek-seat/' + f; await i.decode(); return i; }, [MARK, WORD] = await Promise.all(['mark.png', 'word.png'].map(picture)); // cut from the dealer's own logo
export const RED = '#e31837', INK = '#17181c';
const jak = n => `800 ${n}px Jakarta`, pen = n => `${n}px Gochi`;
const say = (c, s, x, y, font, color = INK, align = 'center') => { c.font = font; c.fillStyle = color; c.textAlign = align; c.fillText(s, x, y); };

/* ---------- people ---------- */
const curls = (p, hair, list) => list.forEach(([x, y, z, r]) => ball(p.head, r, hair, [x, y, z], { id: HAIR }));
export const kid = (g, { top, hair = '#1f1a1b', girl, skin = '#c98e62' }) => { // about 1.15 m tall
  const p = put(g, { skin, top, legs: '#4a5168', hair, shoe: '#e8e6e0', eyes: 1.42 }); p.g.scale.setScalar(.7);
  curls(p, hair, [[-.1, .23, .03, .075], [0, .265, .04, .085], [.1, .235, .02, .072], [0, .28, -.07, .1]]);
  if (girl) for (const s of [-1, 1]) { ball(p.head, .075, hair, [s * .21, .06, -.06], { scale: [.8, 1.5, .8], id: HAIR }); ball(p.head, .028, girl, [s * .19, .14, -.05]); }
  else limb(p.g, [-.13, 1.27, .13], [.13, 1.27, .13], .03, '#f3ead6'); return p;
};
export const dadi = (g, { shawl, glasses = true } = {}) => { // lavender saree, white hair in a bun
  const hair = '#e4e2e6', saree = '#b7a4d6', edge = '#6f5796', p = put(g, { skin: '#cf9f78', top: '#8d76b5', legs: saree, hair, glasses, shoe: '#7a5a48' });
  curls(p, hair, [[-.08, .23, .02, .085], [.08, .23, .02, .085], [0, .25, -.06, .1]]); ball(p.head, .1, hair, [0, .1, -.27]); ball(p.head, .014, '#b3261e', [0, .115, .172], { noInk: true });
  p.skirt = add(p.g, new THREE.CylinderGeometry(.19, .3, .72, 24), saree, [0, .46, 0], { scale: [1, 1, .85] }); p.hem = cyl(p.g, .302, .305, .05, edge, [0, .12, 0], { scale: [1, 1, .85] });
  if (!shawl) { limb(p.g, [.17, 1.33, .07], [-.17, .86, .19], .06, saree); limb(p.g, [.19, 1.33, -.04], [.17, .8, -.2], .06, saree); limb(p.g, [.12, 1.33, .13], [-.2, .92, .2], .013, edge); }
  else { const id = { id: .63 }, m = toon(shawl); for (const s of [-1, 1]) { limb(p.g, [s * .2, 1.3, .02], [s * .03, 1.06, .185], .062, m).userData.id = id.id; limb(p.g, [s * .2, 1.3, .02], [s * .25, 1.16, .02], .088, m).userData.id = id.id; } limb(p.g, [-.2, 1.28, -.07], [.2, 1.28, -.07], .1, m).userData.id = id.id; ball(p.g, .035, '#ffc527', [0, 1.05, .25]); } // held with a pin
  p.lines = [-1, 1].map(s => limb(p.head, [s * .125, -.075, .13], [s * .1, -.13, .125], .004, '#a87450')); return p;
};
export const advisor = g => {
  const p = put(g, { skin: '#c08a5c', top: '#2a3140', legs: '#3f434d', hair: '#1d1a1c', shoe: '#1c1a1a' }); curls(p, '#1d1a1c', [[-.09, .25, 0, .09], [.05, .28, 0, .1], [.12, .23, -.03, .08]]);
  for (const s of [-1, 1]) { limb(p.g, [s * .02, 1.27, .165], [s * .085, 1.335, .105], .02, '#3d4760'); limb(p.g, [s * .1, 1.36, .08], [0, 1.08, .19], .009, RED); } box(p.g, [.1, .13, .01], '#fffdf6', [0, 1.02, .195]); return p;
};

/* ---------- Kabir's letters and his drawing ---------- */
const sheet = (paper, draw) => paint(800, 1000, (c, w, h, s) => { c.fillStyle = paper; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(70,120,190,.28)'; for (let y = 150; y < h; y += 100) c.fillRect(0, y, w, 4); c.fillStyle = 'rgba(227,24,55,.4)'; c.fillRect(82, 0, 4, h); draw(c, s); });
const under = (c, x0, x1, y) => { c.strokeStyle = RED; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo((x0 + x1) / 2, y - 16, x1, y + 5); c.stroke(); };
const hat = (c, x, y) => { c.fillStyle = RED; c.beginPath(); c.moveTo(x - 62, y); c.quadraticCurveTo(x - 20, y - 130, x + 78, y - 70); c.quadraticCurveTo(x + 34, y - 60, x + 62, y); c.fill(); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; for (const a of [[x - 78, y - 14, 156, 34, 17], [x + 62, y - 88, 36, 36, 18]]) { c.beginPath(); c.roundRect(...a); c.fill(); c.stroke(); } };
export const LETTER = sheet('#fffdf4', c => { hat(c, 655, 170); say(c, 'Dear Santa,', 120, 235, pen(118), INK, 'left'); say(c, 'mujhe ek', 120, 420, pen(128), INK, 'left'); say(c, 'SEAT', 425, 660, pen(290), RED); under(c, 190, 660, 712); say(c, 'chahiye.', 425, 835, pen(128)); say(c, 'Kabir', 700, 950, pen(84), '#2a4fb0', 'right'); });
export const OLD = sheet('#ecd9ae', (c, s = 0) => { say(c, 'December 2025', 740, 100, pen(78), '#2a4fb0', 'right'); if (s > 0) { c.strokeStyle = RED; c.lineWidth = 9; c.beginPath(); c.ellipse(500, 76, 292, 68, -.03, -2, -2 + 6.4 * s); c.stroke(); } say(c, 'Dear Santa,', 120, 270, pen(118), INK, 'left'); say(c, 'DADI', 425, 520, pen(250), RED); under(c, 200, 650, 562); say(c, 'ke liye ek', 425, 690, pen(122)); say(c, 'SEAT', 425, 850, pen(170)); say(c, 'Kabir', 700, 955, pen(84), '#2a4fb0', 'right'); });
export const FAMILY = sheet('#fffdf4', (c, n = 0) => { // six stick people; n of them are counted
  say(c, 'Meri family', 425, 125, pen(112), '#2a4fb0');
  [[190, 480, 1, 'Papa', '#4a6fa5'], [425, 480, .94, 'Mummy', '#2f8a86'], [660, 480, .72, 'Kabir', '#3a8f8a'], [190, 830, .72, 'Didi', '#d98032'], [425, 830, .72, 'Didi', '#c0608a'], [660, 830, .8, 'Dadi', '#8d76b5']].forEach(([x, y, k, name, col], i) => {
    c.save(); c.translate(x, y); c.scale(k, k); c.strokeStyle = col; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.arc(0, -140, 44, 0, 7); c.moveTo(0, -96); c.lineTo(0, 10); c.lineTo(-38, 92); c.moveTo(0, 10); c.lineTo(38, 92); c.moveTo(-58, -20); c.lineTo(0, -62); c.lineTo(58, -20); c.stroke(); c.fillStyle = INK; for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 15, -148, 6, 0, 7); c.fill(); } c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(0, -138, 19, .3, 2.8); c.stroke(); c.restore(); say(c, name, x, y + 128 * k + 18, pen(56));
    if (n > i) { const q = i === 5; c.fillStyle = q ? RED : INK; c.beginPath(); c.arc(x + 82, y - 205 * k, q ? 58 : 40, 0, 7); c.fill(); say(c, String(i + 1), x + 82, y - 205 * k + (q ? 30 : 20), jak(q ? 84 : 56), '#fff'); } });
});
export const paper = (p, tex, w = .37) => { const m = box(p, [w, w * 1.25, .006], '#fffdf4', [0, 0, 0]); quad(m, w * .985, w * 1.235, tex, [0, 0, .004]); return m; };

/* ---------- things ---------- */
export const phone = (g, tex) => { const m = box(g, [.16, .31, .018], '#16181f', [0, 0, 0]); if (tex) quad(m, .145, .29, tex, [0, 0, .011]); return m; };
export const DIAL = paint(580, 1160, c => { c.fillStyle = '#17181c'; c.fillRect(0, 0, 580, 1160); c.drawImage(MARK, 165, 180, 250, 134); say(c, 'Dee Emm', 290, 430, jak(82), '#fff'); say(c, 'Mahindra', 290, 520, jak(82), '#fff'); say(c, 'Calling...', 290, 610, jak(46), '#b9bdc6'); c.fillStyle = RED; c.beginPath(); c.arc(290, 940, 92, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(235, 926, 110, 30, 15); c.fill(); });
export const bag = g => { // Dadi's bag. b.open(0..1)
  const b = group(g), c = '#a4577a'; box(b, [.58, .02, .34], c, [0, .02, 0]); for (const [x, z, w, d] of [[0, .17, .6, .02], [0, -.17, .6, .02], [.29, 0, .02, .34], [-.29, 0, .02, .34]]) box(b, [w, .28, d], c, [x, .15, z], { id: .44 }); for (const x of [-.2, .2]) box(b, [.05, .285, .37], '#7a3c58', [x, .157, 0]);
  const inside = group(b); box(inside, [.24, .1, .28], '#4f8f8a', [-.15, .24, 0], { rot: [0, .05, .04] }); box(inside, [.2, .1, .26], '#e8dcc4', [.08, .23, -.01]); cyl(inside, .045, .045, .26, '#c9ced6', [.23, .25, -.03], { rot: [P2 - .1, 0, 0] }); for (const s of [0, 1]) box(inside, [.07, .03, .2], '#7a5a48', [.04 + s * .09, .3, .02], { rot: [0, .12, 0] });
  const lid = group(b); lid.position.set(0, .29, -.18); box(lid, [.62, .03, .38], c, [0, .015, .18]); box(lid, [.56, .012, .012], '#e8dcc4', [0, .035, .18]); add(lid, new THREE.TorusGeometry(.1, .014, 8, 20, Math.PI), '#7a3c58', [0, .03, .18]);
  b.open = k => { lid.rotation.x = -1.9 * k; inside.visible = k > .03; }; b.open(0); return b;
};
export const suitcase = (g, x, z, c, h = .6) => { const s = group(g); s.position.set(x, 0, z); box(s, [.4, h, .22], c, [0, h / 2 + .04, 0]); for (const y of [.3, .7]) box(s, [.41, .02, .23], INK, [0, h * y + .04, 0]); limb(s, [-.07, h + .12, 0], [.07, h + .12, 0], .012, INK); return s; };
const pine = (g, x, z, k = 1, lit) => { const t = group(g); t.position.set(x, 0, z); t.scale.setScalar(k); cyl(t, .06, .08, .3, '#7a5637', [0, .15, 0]); for (let i = 0; i < 3; i++) add(t, new THREE.ConeGeometry(.52 - i * .13, .62, 24), '#2f7a4c', [0, .55 + i * .36, 0]);
  if (lit) { for (let i = 0; i < 14; i++) { const a = i * 2.4, h = .36 + (i % 7) * .15, r = .5 - (h - .3) * .33; ball(t, .042, flat(['#ffc527', '#ff5a4a', '#fff8e6'][i % 3]), [r * Math.cos(a), h, r * Math.sin(a)], { noInk: true }); } ball(t, .08, flat('#ffc527'), [0, 1.62, 0]); } return t; };
const bulbs = (g, x0, x1, y, z) => { for (let i = 0, n = Math.round((x1 - x0) / .3); i <= n; i++) ball(g, .05, flat(['#ffc527', '#ff5a4a', '#7fe0a0', '#fff8e6'][i % 4]), [x0 + i * .3, y - .1 * Math.abs(Math.sin(i * .785)), z], { noInk: true }); };

/* ---------- cars. Facing +z; people sit inside when `clear` is on ---------- */
const slab = (p, pts, w, mat) => { // a side outline [z, y] pulled across the width, with soft edges
  const b = .05, geo = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([z, h]) => new THREE.Vector2(z, h))), { depth: w - 2 * b, bevelThickness: b, bevelSize: b, bevelSegments: 4 });
  geo.translate(0, 0, -(w - 2 * b) / 2); return add(p, geo, mat, [0, 0, 0], { rot: [0, -P2, 0] });
};
const pane = (p, pts, x) => add(p, new THREE.ShapeGeometry(new THREE.Shape(pts.map(([z, h]) => new THREE.Vector2(z, h)))), toon('#2b3a4a', { side: THREE.DoubleSide }), [x, 0, 0], { rot: [0, -P2, 0] });
const DARK = '#23252b';
function trim(c, { w, wheels, r, doors, belt, front, back, lamp }) { // wheels, doors, lights
  for (const s of [-1, 1]) {
    for (const z of doors) { box(c, [.012, .5, .014], '#55202a', [s * (w / 2 + .006), belt - .28, z], { noInk: true }); box(c, [.03, .035, .17], DARK, [s * (w / 2 + .015), belt - .1, z - .14]); }
    for (const z of wheels) { const o = { rot: [0, 0, P2] }, x = w / 2; cyl(c, r * 1.2, r * 1.2, .05, DARK, [s * (x - .01), r * 1.2, z], o); cyl(c, r, r, .2, '#1a1b1f', [s * (x - .05), r, z], o); cyl(c, r * .62, r * .62, .03, '#c9ced6', [s * (x + .06), r, z], o); cyl(c, r * .19, r * .19, .04, '#6b7078', [s * (x + .065), r, z], o); }
    box(c, [.36, .15, .06], flat('#fff6dc'), [s * (w / 2 - .26), lamp, front]); box(c, [.13, .3, .06], '#8e1420', [s * (w / 2 - .13), lamp + .08, back]);
  }
  box(c, [w * .44, .17, .05], DARK, [0, lamp, front + .01]); box(c, [w * .4, .03, .06], '#c9ced6', [0, lamp, front + .02]);
}
export function suv(g, color = '#c4202f', clear) { // 4.3 m, three rows
  const c = group(g), body = toon(color); slab(c, [[-2.05, .5], [-2.08, 1.08], [.95, 1.14], [1.92, 1.04], [2.06, .86], [2.06, .5]], 1.76, body); slab(c, [[-2.1, .36], [-2.1, .56], [2.1, .56], [2.1, .36]], 1.8, DARK);
  if (clear) { slab(c, [[-1.9, 1.76], [-1.88, 1.8], [.2, 1.84], [.26, 1.78]], 1.56, body); for (const s of [-1, 1]) for (const [a, b] of [[-1.98, -1.88], [-1.2, -1.18], [-.38, -.36], [.9, .24]]) limb(c, [s * .74, 1.12, a], [s * .74, 1.78, b], .04, body); }
  else { slab(c, [[-2.0, 1.1], [-1.88, 1.7], [.2, 1.74], [.92, 1.12]], 1.56, body);
    for (const s of [-1, 1]) for (const w of [[[-1.86, 1.2], [-1.78, 1.6], [-1.2, 1.62], [-1.2, 1.2]], [[-1.1, 1.2], [-1.1, 1.62], [-.42, 1.64], [-.42, 1.2]], [[-.32, 1.2], [-.32, 1.64], [.14, 1.64], [.66, 1.2]]]) pane(c, w, s * .792);
    add(c, new THREE.BoxGeometry(1.36, .78, .02), toon('#2b3a4a'), [0, 1.45, .63], { rot: [-.876, 0, 0] }); }
  const top = clear ? 1.88 : 1.78; for (const s of [-1, 1]) { limb(c, [s * .66, top, -1.7], [s * .66, top + .02, .05], .022, '#c9ced6'); box(c, [.2, .13, .1], body, [s * .99, 1.2, .62]); }
  trim(c, { w: 1.76, wheels: [-1.36, 1.32], r: .37, doors: [-.37, .72], belt: 1.12, front: 2.09, back: -2.11, lamp: .9 }); box(c, [1.1, .09, .05], '#c9ced6', [0, .46, 2.15]); return c;
}
export function hatch(g, color = '#8fa7b8') { // the old family car: 3.4 m, five seats
  const c = group(g), body = toon(color); slab(c, [[-1.62, .42], [-1.68, .95], [.75, 1.0], [1.58, .88], [1.68, .72], [1.68, .42]], 1.5, body); slab(c, [[-1.7, .3], [-1.7, .44], [1.7, .44], [1.7, .3]], 1.52, DARK); slab(c, [[-1.42, 1.52], [-1.38, 1.56], [.0, 1.58], [.06, 1.54]], 1.3, body);
  for (const s of [-1, 1]) for (const [a, b] of [[-1.58, -1.4], [-.5, -.48], [.72, .04]]) limb(c, [s * .62, .98, a], [s * .62, 1.54, b], .035, body);
  trim(c, { w: 1.5, wheels: [-1.05, 1.02], r: .3, doors: [-.5, .5], belt: .98, front: 1.7, back: -1.7, lamp: .74 }); return c;
}
export const inside = (c, big, people) => people.forEach(([p, x, z, small, o = {}]) => p.pose({ sit: 1, at: [x, (big ? .16 : -.02) + (small ? .4 : 0), z], mood: 'smile', look: [0, .1], brow: .5, l: [.15, .9, .45], r: [-.15, .9, .45], ...o }).shoes.forEach(s => s.parent.parent.visible = false)); // legs would show under the car

/* ---------- outdoors: a street at home, and the road to the hills ---------- */
export function street() {
  const g = set(); g.sky = add(g, new THREE.PlaneGeometry(40, 24), flat('#fff', { map: paint(16, 512, c => { const q = c.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, '#7fa8d6'); q.addColorStop(.6, '#ffd9ae'); q.addColorStop(1, '#ffc48a'); c.fillStyle = q; c.fillRect(0, 0, 16, 512); }) }), [0, 7, -9], { noInk: true });
  box(g, [30, .1, 30], '#8f949c', [0, -.05, 0]); box(g, [30, .14, 1.4], '#c9c0b3', [0, .07, -2.9]);
  [['#e3c9a8', 2.6, 3.6, '#8a5a3c'], ['#cfdccb', 2.5, 4.3, '#5a6f8a'], ['#e6b8a2', 2.7, 3.3, '#6d4630'], ['#d9d3e3', 2.5, 4.6, '#8a5a3c']].forEach(([col, w, h, door], i) => { const x = -4.1 + i * 2.72; box(g, [w, h, 2], col, [x, h / 2, -4.8]); box(g, [w + .12, .12, 2.1], '#f2ede2', [x, h, -4.8]); box(g, [.7, 1.5, .06], door, [x - .55, .85, -3.78]); for (const [u, y] of [[.6, 1.3], [-.55, 2.5], [.6, 2.5]]) { box(g, [.72, .66, .05], '#f6f1e4', [x + u, y, -3.79]); box(g, [.6, .54, .06], flat('#ffe2a0'), [x + u, y, -3.78]); } });
  bulbs(g, -4.6, 4.6, 3.15, -3.65); return g;
}
export function hills() {
  const g = set(); add(g, new THREE.PlaneGeometry(60, 30), flat('#a9d8f0'), [0, 9, -16], { noInk: true }); ball(g, 1, flat('#fff1c4'), [2.6, 7.6, -15], { noInk: true });
  for (const [x, h, z, col] of [[-5, 7.5, -14, '#8fb0c9'], [.5, 9, -14.5, '#9dbbd0'], [5.5, 7, -14, '#86a9c4']]) { add(g, new THREE.ConeGeometry(4.6, h, 5), col, [x, h / 2 - .4, z], { rot: [0, .5 * x, 0] }); add(g, new THREE.ConeGeometry(1.28, h * .27, 5), '#fbfdff', [x, h * .87 - .39, z + .02], { rot: [0, .5 * x, 0] }); }
  box(g, [60, .1, 30], '#7fb26c', [0, -.08, -4]); box(g, [60, .1, 3.4], '#74787f', [0, -.04, 0]); g.dash = [...Array(9)].map((_, i) => box(g, [.9, .012, .1], '#fff8e6', [i * 2 - 8, .016, 1.0], { noInk: true })); g.trees = [...Array(12)].map((_, i) => pine(g, 0, -2.6 - 1.7 * R(i + 3), 1.1 + .7 * R(i))); g.go = s => { g.dash.forEach((d, i) => d.position.x = 9 - ((i * 2 + s) % 18)); g.trees.forEach((t, i) => t.position.x = 10 - ((i * 1.7 + s) % 20.4)); }; return g;
}

/* ---------- the house ---------- */
const PHOTO = paint(530, 410, c => { c.fillStyle = '#cfe0e6'; c.fillRect(0, 0, 530, 410); for (const [x, y, k, t, h] of [[95, 170, 1, '#4a6fa5', '#56535a'], [262, 175, .95, '#2f8a86', '#2b2022'], [60, 285, .68, '#d98032', '#1f1a1b'], [178, 280, .68, '#3a8f8a', '#1f1a1b'], [320, 285, .68, '#c0608a', '#1f1a1b'], [533, 180, .95, '#8d76b5', '#e4e2e6']]) { c.fillStyle = t; c.beginPath(); c.ellipse(x, y + 170 * k, 88 * k, 108 * k, 0, 0, 7); c.fill(); c.fillStyle = '#c98e62'; c.beginPath(); c.arc(x, y, 55 * k, 0, 7); c.fill(); c.fillStyle = h; c.beginPath(); c.arc(x, y - 10 * k, 58 * k, Math.PI, 0); c.fill(); } }); // Dadi is cut off at the edge
export const month = (m, d, note) => paint(400, 480, c => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, 400, 480); c.fillStyle = RED; c.fillRect(0, 0, 400, 112); say(c, m, 200, 82, jak(68), '#fff'); say(c, d, 200, note ? 310 : 350, jak(note ? 210 : 230)); if (note) say(c, note, 200, 420, pen(74), '#2a4fb0'); });
export function living() { // the kit's home with this family's photo and calendar
  const g = home(); g.when(9, false); g.table.visible = false; quad(g, .53, .41, PHOTO, [1.25, 1.9, -1.6]); quad(g, .44, .53, month('DEC', '25', 'Family trip'), [.28, 1.85, -1.635]); pine(g, -.55, -1.25, .92, true); return g;
}
export function doorway() { // the same door in May, at Diwali and now: g.season(0, 1, 2)
  const g = set(), wall = '#efd9b8'; for (const s of [-1, 1]) box(g, [1.6, 3, .12], wall, [s * 1.28, 1.5, -.9], { id: .5 }); box(g, [.96, .9, .12], wall, [0, 2.55, -.9], { id: .5 }); for (const s of [-1, 1]) box(g, [.09, 2.14, .18], '#8a5a3c', [s * .5, 1.05, -.88]); box(g, [1.12, .1, .2], '#8a5a3c', [0, 2.1, -.88]);
  box(g, [4, .1, 5], '#b5795a', [0, -.05, 0]); box(g, [4, 3, .1], '#c99f7c', [0, 1.5, -2.4]); g.day = box(g, [.5, .7, .03], flat('#cfeaf5'), [.1, 1.75, -2.33]);
  const cal = [['MAY', '20'], ['NOV', '8'], ['DEC', '24']].map(a => quad(g, .3, .36, month(...a), [.74, 1.62, -.83])), lights = group(g), cases = group(g); bulbs(lights, -.6, .6, 2.25, -.76); suitcase(cases, -.62, -.42, '#4a6fa5', .62); suitcase(cases, .66, -.45, '#d98032', .48);
  g.season = n => { cal.forEach((q, i) => q.visible = i === n); lights.visible = n === 1; cases.visible = true; g.day.material.color.set(['#dff4ff', '#1d2a4a', '#c5d6e4'][n]); }; return g;
}
export function bedroom() {
  const g = set(); box(g, [5, 3, .1], '#8fa3bf', [0, 1.5, -1.6]); for (const s of [-1, 1]) box(g, [.1, 3, 5], '#8296b4', [s * 1.9, 1.5, 0]); box(g, [5, .1, 6], '#8a6450', [0, -.05, 0]);
  box(g, [.8, .9, .06], '#f6f1e4', [.35, 1.95, -1.54]); box(g, [.68, .78, .07], flat('#1d2a4a'), [.35, 1.95, -1.535]); box(g, [.03, .78, .09], '#f6f1e4', [.35, 1.95, -1.52]); ball(g, .07, flat('#fff3c9'), [.5, 2.12, -1.5], { noInk: true, scale: [1, 1, .1] });
  const wood = '#6d4630'; box(g, [2.3, .1, 1.0], wood, [0, .44, -.95]); box(g, [.08, 1.0, 1.0], wood, [-1.17, .55, -.95]); for (const x of [-1.05, 1.05]) for (const z of [-.5, -1.4]) box(g, [.08, .42, .08], wood, [x, .21, z]);
  box(g, [2.2, .12, .96], '#efe9dc', [0, .54, -.95]); add(g, new THREE.CapsuleGeometry(.13, .4, 8, 20), '#fbfaf4', [-.88, .64, -.93], { rot: [P2, 0, 0], scale: [1.6, 1, .55] }); add(g, new THREE.CapsuleGeometry(.24, 1.25, 8, 24), '#c77f8c', [.25, .68, -.93], { rot: [0, 0, P2], scale: [1, 1, 1.45] }); box(g, [1.72, .24, .05], '#c77f8c', [.27, .55, -.45]);
  const t = group(g); t.position.set(1.42, 0, -.7); box(t, [.5, .62, .5], '#7d5238', [0, .31, 0]); for (const y of [.2, .45]) { box(t, [.42, .2, .02], '#8e6044', [0, y, .255]); ball(t, .02, '#d9c08a', [0, y, .275]); } cyl(t, .04, .035, .12, '#cfe3ea', [-.16, .68, -.02]); cyl(t, .07, .09, .03, '#d9c08a', [.14, .635, -.1]); limb(t, [.14, .64, -.1], [.14, .86, -.1], .012, '#d9c08a'); cyl(t, .08, .14, .16, flat('#ffe6a8'), [.14, .93, -.1]);
  const strip = box(t, [.2, .008, .09], '#cfd6df', [0, .632, .13], { rot: [0, .2, 0] }); for (let i = 0; i < 8; i++) ball(strip, .017, '#e98a7a', [-.072 + (i % 4) * .048, .008, i < 4 ? -.02 : .02], { scale: [1, .6, 1] }); return g;
}

/* ---------- inside the new SUV ---------- */
const seat = (g, x, z, yaw = 0) => { const s = group(g); s.position.set(x, 0, z); s.rotation.y = yaw; const c = '#54596a'; add(s, new THREE.CapsuleGeometry(.12, .62, 8, 20), c, [0, .86, 0], { scale: [2.35, 1, .7] }); box(s, [.52, .16, .5], c, [0, .42, .26]); add(s, new THREE.CapsuleGeometry(.075, .16, 8, 16), c, [0, 1.42, -.01], { rot: [0, 0, P2], scale: [1.2, 1, .8] }); for (const k of [-1, 1]) limb(s, [k * .07, 1.26, 0], [k * .07, 1.38, 0], .012, '#c9ced6'); return s; };
export function cabin() { // looking back at Dadi's seat
  const g = set(), trimc = '#3b3f4b'; add(g, new THREE.PlaneGeometry(9, 6), flat('#fff', { map: paint(16, 256, c => { const q = c.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, '#8fb2dc'); q.addColorStop(.75, '#ffd3a1'); q.addColorStop(1, '#ffbf85'); c.fillStyle = q; c.fillRect(0, 0, 16, 256); }) }), [0, 1.6, -2.4], { noInk: true });
  box(g, [2.4, .14, 3], '#d9d4ca', [0, 2.0, -.2]); box(g, [2.4, .95, .1], trimc, [0, .5, -.75]); for (const s of [-1, 1]) { box(g, [.08, .98, 3], trimc, [s * .88, .5, 0]); limb(g, [s * .86, .98, -.75], [s * .8, 1.95, -.55], .05, '#c4202f'); limb(g, [s * .88, .98, .5], [s * .84, 1.95, .45], .05, '#c4202f'); }
  box(g, [2.4, .1, 5], '#2c2f38', [0, -.05, 1]); seat(g, 0, -.24); seat(g, .62, -.24); seat(g, -.62, -.24); return g;
}
export function rear() { // from the boot: the back of Dadi's seat, and the hills through the windscreen
  const g = set(); add(g, new THREE.PlaneGeometry(9, 9), flat('#fff', { map: paint(900, 900, c => { const q = c.createLinearGradient(0, 0, 0, 620); q.addColorStop(0, '#8fc6ea'); q.addColorStop(1, '#ffe3b8'); c.fillStyle = q; c.fillRect(0, 0, 900, 900); c.fillStyle = '#fff1c4'; c.beginPath(); c.arc(560, 385, 46, 0, 7); c.fill(); for (const [x, y, w, col] of [[250, 330, 260, '#8fb0c9'], [650, 370, 230, '#86a9c4'], [440, 430, 210, '#7fa58f']]) { c.fillStyle = col; c.beginPath(); c.moveTo(x - w, 640); c.lineTo(x, y); c.lineTo(x + w, 640); c.fill(); if (col !== '#7fa58f') { c.fillStyle = '#fbfdff'; c.beginPath(); c.moveTo(x - w * .2, y + 62); c.lineTo(x, y); c.lineTo(x + w * .2, y + 62); c.fill(); } } c.fillStyle = '#7fb26c'; c.fillRect(0, 600, 900, 300); c.fillStyle = '#74787f'; c.beginPath(); c.moveTo(438, 600); c.lineTo(462, 600); c.lineTo(640, 900); c.lineTo(260, 900); c.fill(); }) }), [0, 1.0, -6], { noInk: true });
  box(g, [2.4, .14, 3.6], '#d9d4ca', [0, 2.02, -1.2]); for (const s of [-1, 1]) { box(g, [.08, 1.05, 4], '#3b3f4b', [s * .92, .5, -1.2]); for (const z of [.3, -1.0, -2.2]) limb(g, [s * .9, 1, z], [s * .84, 1.96, z], .05, '#3b3f4b'); } box(g, [1.9, 1.0, .1], '#3b3f4b', [0, .5, -2.6]);
  box(g, [2.4, .1, 6], '#2c2f38', [0, -.05, .4]); seat(g, -.4, -1.7); seat(g, .4, -1.7); seat(g, -.02, -.12); seat(g, .62, -.12); seat(g, -.66, -.12); return g;
}

/* ---------- the showroom, drawn after the photos on deeemmmahindra.com ---------- */
const SIGN = paint(2048, 330, c => { c.fillStyle = '#26282e'; c.fillRect(0, 0, 2048, 330); c.strokeStyle = RED; c.lineWidth = 14; c.beginPath(); c.moveTo(0, 312); c.lineTo(600, 312); c.lineTo(680, 270); c.lineTo(2048, 270); c.stroke(); c.drawImage(MARK, 315, 62, 335, 180); c.drawImage(WORD, 712, 122, 1000, 54); });
export function showroom() {
  const g = set(), wall = '#e9ebee', F = -2.9;
  box(g, [40, .1, 40], '#c9bfb2', [0, -.05, 0]); box(g, [40, 30, .1], flat('#9fd0ee'), [0, 8, -16], { noInk: true });
  for (const [x, w, h] of [[-5.2, 2.8, 4.4], [5.3, 3, 5.2]]) box(g, [w, h, 2], '#d9c3a5', [x, h / 2, F - 2]);
  box(g, [6.4, .12, 4.4], '#d5d8dd', [0, .06, F - 2]); box(g, [6.4, 3.2, .1], '#f4e6c8', [0, 1.6, F - 4]); box(g, [5.2, 1.25, 4], wall, [0, 4.4, F - 2.2]); for (const x of [-1.7, 0, 1.7]) box(g, [1.3, .75, .06], '#7fb3c4', [x, 4.42, F - .2]); box(g, [5.4, .12, 4.2], '#26282e', [0, 5.05, F - 2.2]);
  box(g, [6.9, 1.1, .5], '#26282e', [0, 3.3, F + .1]); quad(g, 6.7, 1.08, SIGN, [0, 3.3, F + .36]);
  for (const x of [-3.05, -1.02, 1.02, 3.05]) box(g, [.3, 2.8, .3], wall, [x, 1.4, F]);
  for (const x of [-2.03, 0, 2.03]) { add(g, new THREE.PlaneGeometry(1.74, 2.7), flat('#bfe4ee', { transparent: true, opacity: .22 }), [x, 1.42, F + .02], { noInk: true }); box(g, [1.74, .05, .05], '#8b9099', [x, 2.35, F]); }
  for (const x of [-2, 0, 2]) for (const z of [-1, -2.4]) box(g, [1.2, .04, .14], flat('#fff7da'), [x, 2.86, F + z], { noInk: true }); bulbs(g, -3.3, 3.3, 2.68, F + .4);
  box(g, [1.5, .95, .6], '#fffdf6', [1.95, .55, F - 2.6]); box(g, [1.5, .1, .64], RED, [1.95, 1.06, F - 2.6]); const other = suv(g, '#eef0f3'); other.position.set(-1.3, .1, F - 2.3); other.rotation.y = .9; // a desk and one more car inside
  quad(g, 1.66, .3, paint(1000, 180, c => { c.lineWidth = 14; c.strokeStyle = RED; c.textAlign = 'center'; c.font = jak(112); c.strokeText('Merry Christmas', 500, 125); say(c, 'Merry Christmas', 500, 125, jak(112), '#fff'); }), [0, 2.14, F + .2]);
  pine(g, -2.1, F + .9, 1, true); pine(g, 2.2, F + .9, 1.15, true); return g;
}
