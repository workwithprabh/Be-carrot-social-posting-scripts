// "Roz Paanch Baje" (Dee Emm Hyundai, Christmas 2026): people, the showroom and the car.
// The user asked for the real look on 24 Dec 2026: the showroom follows the photos on deeemmhyundai.com, the car is a cartoon Creta drawn from the gallery on hyundai.com/in.
import { THREE, HAIR, toon, flat, add, box, ball, cyl, limb, paint } from '../kit.js';
import { P2, set, group, quad, put } from '../look.js';
import { curls, pine, slab, seat, jak, say } from '../ek-seat/world.js';
const LOGO = new Image(); LOGO.src = 'roz-paanch-baje/logo.png'; await LOGO.decode();
export const BLUE = '#002C5F', SKY = '#00AAD2';
const tinted = (() => { const c = document.createElement('canvas'); c.width = 1252; c.height = 236; const x = c.getContext('2d'); return col => { x.globalCompositeOperation = 'copy'; x.drawImage(LOGO, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, 1252, 236); return c; }; })();
const mark = (c, x, y, k, col) => c.drawImage(tinted(col), 0, 0, 457, 236, x, y, 457 * k, 236 * k); // the H, cut from the dealer's own logo
const BRAND = paint(1450, 210, c => { mark(c, 0, 0, .89, '#fff'); c.drawImage(tinted('#fff'), 556, 132, 696, 104, 470, 32, 977, 146); }), NAME = paint(1160, 160, c => { c.font = '700 124px Jakarta'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText('Dee Emm Hyundai', 580, 120); });
const RIM = paint(400, 400, c => { c.fillStyle = '#25272c'; c.beginPath(); c.arc(200, 200, 200, 0, 7); c.fill(); c.translate(200, 200); for (let i = 0; i < 5; i++) { c.rotate(Math.PI * .4); c.fillStyle = '#d5d9df'; c.beginPath(); c.moveTo(-22, 20); c.lineTo(-62, 190); c.lineTo(-12, 197); c.lineTo(26, 60); c.lineTo(70, 178); c.lineTo(98, 164); c.lineTo(24, 10); c.fill(); } c.strokeStyle = '#d5d9df'; c.lineWidth = 12; c.beginPath(); c.arc(0, 0, 193, 0, 7); c.stroke(); c.fillStyle = '#eceff3'; c.beginPath(); c.arc(0, 0, 32, 0, 7); c.fill(); });
const GRILLE = paint(1300, 440, c => { c.fillStyle = '#15171b'; c.fillRect(0, 0, 1300, 440); c.fillStyle = '#434954'; for (const y of [50, 140, 230, 320]) c.fillRect(0, y, 1300, 22); for (let i = 0; i < 7; i++) c.fillRect(100 + i * 180, 0, 18, 440); });

/* ---------- people ---------- */
export const sharma = (g, young) => { // retired: grey hair and moustache, glasses, mustard sweater over a white shirt; young: forty years ago
  const h = young ? '#2a2224' : '#9a979e', p = put(g, { skin: '#c08a5c', top: '#f4f1ea', legs: '#5b5f6b', hair: h, moustache: true, glasses: true, shoe: '#4a382c' }), knit = '#d39a2e';
  curls(p, h, [[-.11, .21, .02, .075], [.11, .21, .02, .075], [0, .24, -.06, .1]]);
  add(p.g, new THREE.CapsuleGeometry(.224, .33, 8, 24), knit, [0, .995, 0], { scale: [1, 1, .81] }); for (const s of [-1, 1]) limb(p.g, [s * .008, 1.215, .172], [s * .08, 1.345, .1], .017, '#ffffff'); return p;
};
export const wife = (g, young) => { // teal kurta, cream dupatta, silver-streaked bun, small earrings
  const h = young ? '#231b1d' : '#4b444b', shawl = toon('#f1dcae'), p = put(g, { skin: '#cf9a70', top: '#1f7f86', legs: '#efe6d4', hair: h, shoe: '#7a5a48' });
  curls(p, h, [[-.08, .23, .02, .085], [.08, .23, .02, .085], [0, .25, -.06, .1]]); ball(p.head, .1, h, [0, .05, -.26]); if (!young) ball(p.head, .06, '#b9b4bb', [.075, .2, .06], { scale: [.5, .7, 1.1], id: HAIR });
  ball(p.head, .014, '#b3261e', [0, .115, .172], { noInk: true }); for (const s of [-1, 1]) ball(p.head, .018, '#ffc527', [s * .185, -.07, .03]);
  p.skirt = add(p.g, new THREE.CylinderGeometry(.18, .28, .5, 24), '#1f7f86', [0, .73, 0], { scale: [1, 1, .85] }); for (const [a, b] of [[[.15, 1.35, .07], [.05, 1.14, .205]], [[.05, 1.14, .205], [-.21, .8, .235]], [[.15, 1.35, .07], [.17, .86, -.21]]]) limb(p.g, a, b, .045, shawl).userData.id = .63; return p;
};
export const neha = g => { // the adviser: navy blazer, white shirt, ponytail, blue lanyard and a name badge
  const h = '#231b1d', p = put(g, { skin: '#c98f63', top: BLUE, legs: '#2b3040', hair: h, shoe: '#1c1a1a' });
  curls(p, h, [[-.1, .22, .04, .08], [.03, .26, .04, .095], [.12, .21, .02, .07]]); ball(p.head, .07, h, [0, .17, -.24]); limb(p.head, [0, .15, -.28], [0, -.16, -.3], .062, h); ball(p.head, .032, SKY, [0, .16, -.255]);
  for (const s of [-1, 1]) { limb(p.g, [s * .02, 1.22, .168], [s * .08, 1.335, .105], .02, '#ffffff'); limb(p.g, [s * .1, 1.36, .08], [0, 1.08, .19], .009, SKY); ball(p.head, .013, '#e8edf2', [s * .185, -.07, .03]); }
  quad(p.g, .15, .085, paint(300, 170, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 300, 170); c.fillStyle = SKY; c.fillRect(0, 0, 300, 34); say(c, 'Neha', 150, 125, jak(84), BLUE); }), [0, 1.04, .2]); return p;
};

export const staff = g => { // Neha's colleague: sky-blue shirt, navy tie
  const p = put(g, { skin: '#b97f52', top: '#a9d3ea', legs: '#2b3040', hair: '#1d1a1c', shoe: '#1c1a1a' }); curls(p, '#1d1a1c', [[-.09, .25, 0, .09], [.05, .28, 0, .1], [.12, .23, -.03, .08]]); limb(p.g, [0, 1.3, .14], [0, .98, .165], .026, BLUE); return p;
};
export const buyer = g => { const p = put(g, { skin: '#cf9d74', top: '#7a8f5a', legs: '#4a4f5c', hair: '#5a3a28', shoe: '#5d4634' }); curls(p, '#5a3a28', [[-.1, .23, .03, .08], [.02, .27, .03, .09], [.12, .22, 0, .07]]); return p; };
export const santa = g => { // red suit, white beard, hat with a pompom
  const red = '#c4202f', white = '#fdfaf4', p = put(g, { skin: '#d8a27c', top: red, legs: red, hair: white, shoe: '#1c1a1a' }), id = { id: .71 };
  add(p.g, new THREE.CapsuleGeometry(.27, .24, 8, 28), red, [0, .97, .02], { scale: [1, 1, .9] }); cyl(p.g, .275, .275, .075, '#1c1a1a', [0, .9, .02], { scale: [1, 1, .92] }); box(p.g, [.11, .1, .03], '#ffc527', [0, .9, .27]); limb(p.g, [0, 1.3, .15], [0, .97, .27], .032, white); add(p.g, new THREE.TorusGeometry(.225, .045, 10, 32), white, [0, .74, .01], { rot: [P2, 0, 0] });
  for (const [x, y, z, r] of [[0, -.21, .09, .105], [-.09, -.17, .075, .085], [.09, -.17, .075, .085], [-.15, -.1, .035, .06], [.15, -.1, .035, .06], [0, -.29, .085, .07]]) ball(p.head, r, white, [x, y, z], id); for (const s of [-1, 1]) ball(p.head, .04, white, [s * .042, -.062, .168], { scale: [1.35, .62, .7], id: .72, rot: [0, 0, s * -.35] });
  const hat = group(p.head); hat.position.set(0, .15, -.03); hat.rotation.set(-.12, 0, -.1); add(hat, new THREE.TorusGeometry(.172, .042, 10, 36), white, [0, .0, 0], { rot: [P2, 0, 0] }); add(hat, new THREE.ConeGeometry(.172, .27, 28), red, [0, .13, 0]); limb(hat, [0, .24, 0], [.15, .22, .02], .042, red); ball(hat, .05, white, [.19, .18, .03]); return p;
};
export const gift = (g, w, h, col, tie, pos, yaw = 0) => { const b = group(g); b.position.set(...pos); b.rotation.y = yaw; box(b, [w, h, w], col, [0, h / 2, 0]); box(b, [w * .2, h + .012, w + .012], tie, [0, h / 2, 0]); box(b, [w + .012, h + .012, w * .2], tie, [0, h / 2, 0]); for (const s of [-1, 1]) add(b, new THREE.TorusGeometry(w * .16, w * .045, 8, 20), tie, [s * w * .15, h + w * .1, 0], { rot: [0, 0, s * .4], scale: [1, .75, 1] }); return b; };
export const bigTree = (g, x, z, k) => { // four tiers, baubles, a star, and gifts under it
  const t = group(g); t.position.set(x, 0, z); t.scale.setScalar(k); cyl(t, .07, .09, .3, '#7a5637', [0, .15, 0]); const tier = [[.62, .56, .62], [.52, .92, .6], [.4, 1.27, .56], [.27, 1.6, .5]]; tier.forEach(([r, y, h]) => add(t, new THREE.ConeGeometry(r, h, 28), '#2f7a4c', [0, y, 0]));
  tier.forEach(([r, y, h], i) => { const n = 9 - i * 2; for (let j = 0; j < n; j++) { const a = j / n * 6.283 + i * .4; ball(t, .043, flat(['#ffc527', '#ff5a4a', '#fff8e6', SKY][(j + i) % 4]), [r * .93 * Math.cos(a), y - h * .42, r * .93 * Math.sin(a)], { noInk: true }); } });
  const star = new THREE.Shape([...Array(10)].map((_, i) => { const a = i * Math.PI / 5, r = i % 2 ? .065 : .15; return new THREE.Vector2(r * Math.sin(a), r * Math.cos(a)); })); add(t, new THREE.ExtrudeGeometry(star, { depth: .03, bevelEnabled: false }), flat('#ffc527'), [0, 1.94, -.015]);
  gift(t, .26, .22, '#ffffff', SKY, [.3, 0, .55], .3); gift(t, .2, .28, '#c4202f', '#ffc527', [-.12, 0, .66], -.2); gift(t, .22, .16, BLUE, '#ffffff', [-.45, 0, .5], .5); return t;
};

/* ---------- the Creta: right-hand drive. Facing +z; driver at x -.38, passenger at x .38. Open windows let us look in; `closed` puts dark glass in ---------- */
const DARK = '#1d1f24', SILVER = '#c3c8cf', arch = (z, y = .38, r = .47) => [...Array(13)].map((_, i) => { const a = Math.PI * (1 - i / 12); return [z + r * Math.cos(a), y + r * Math.sin(a)]; });
const plate = (c, w, h) => { const r = 14; c.fillStyle = '#f4f5f7'; c.beginPath(); c.roundRect(0, 0, w, h, r); c.fill(); c.lineWidth = 8; c.strokeStyle = '#23252b'; c.stroke(); say(c, 'CRETA', w / 2, h * .73, jak(h * .62), '#17181c'); };
const badge = (g, w, pos, rot) => quad(g, w, w * .52, paint(456, 236, c => mark(c, 0, 0, 1, '#eef1f5')), pos, { rot });
export function creta(g, color = '#c8202c', closed) {
  const c = group(g), body = toon(color), glass = '#28323f', W = .9;
  for (const s of [-1, 1]) {
    const d = group(c); d.position.x = s * (W - .08); slab(d, [[-2.12, .46], ...arch(-1.38), ...arch(1.4), [2.12, .46], [2.14, .98], [1.98, 1.06], [.92, 1.1], [-2.06, 1.1], [-2.18, .95]], .16, body); // the side, with wheel arches
    for (const z of [-1.38, 1.4]) {
      add(c, new THREE.TorusGeometry(.485, .05, 8, 28, Math.PI), DARK, [s * (W - .005), .38, z], { rot: [0, P2, 0], scale: [1, 1, .9] }); cyl(c, .38, .38, .24, '#17181b', [s * (W - .1), .38, z], { rot: [0, 0, P2] });
      add(c, new THREE.CircleGeometry(.29, 40), flat('#fff', { map: RIM }), [s * (W + .024), .38, z], { rot: [0, s * P2, 0], noInk: true });
    }
    box(c, [.07, .16, 1.86], DARK, [s * (W - .03), .4, .01]); box(c, [.03, .05, 1.8], SILVER, [s * (W + .01), .4, .01]); // sill
    for (const z of [-1.0, -.3, .86]) box(c, [.01, z < -.9 ? .2 : .5, .012], '#5e0f16', [s * (W + .002), z < -.9 ? .97 : .8, z], { noInk: true }); for (const z of [-.86, -.12]) box(c, [.03, .035, .19], SILVER, [s * (W + .012), .95, z]);
    box(c, [.2, .14, .1], body, [s * 1.03, 1.2, .66]); box(c, [.2, .04, .11], DARK, [s * 1.03, 1.12, .66]);
    const up = group(c); up.position.set(s * (W - .11), 1.08, 0); up.rotation.z = s * .13; // the cabin leans in
    const side = (pts, col, w = .06) => slab(up, pts, w, col);
    side([[.88, 0], [.98, 0], [.2, .78], [.1, .78]], body); side([[-.36, 0], [-.24, 0], [-.26, .78], [-.36, .78]], DARK, .05); side([[-1.42, 0], [-1.28, 0], [-1.12, .76], [-1.2, .76]], DARK, .05);
    side([[-1.24, .77], [-1.56, .72], [-1.98, .12], [-1.96, 0], [-1.68, 0], [-1.44, .5]], SILVER, .08); // the silver pillar
    limb(up, [.02, .86, -1.5], [.02, .87, .06], .022, SILVER); for (const z of [-1.5, .06]) limb(up, [.02, .8, z + (z < 0 ? -.08 : .1)], [.02, .86, z], .022, SILVER);
    if (closed) for (const w of [[[-1.32, 0], [-1.18, .76], [-.36, .78], [-.36, 0]], [[-.24, 0], [-.26, .78], [.1, .78], [.88, 0]]]) slab(up, w, .02, glass);
  }
  const mid = 2 * W - .3; slab(c, [[.9, .46], [.94, 1.1], [1.98, 1.07], [2.13, .98], [2.13, .46]], mid, body); slab(c, [[-2.1, .46], [-2.18, .95], [-2.08, 1.1], [-1.76, 1.1], [-1.76, .46]], mid, body); box(c, [mid, .12, 3.9], DARK, [0, .42, 0]);
  slab(c, [[-1.66, 1.84], [-1.6, 1.89], [.06, 1.9], [.16, 1.84]], 1.46, body); box(c, [1.3, .04, .16], body, [0, 1.87, -1.72], { rot: [.12, 0, 0] }); // roof and spoiler
  if (closed) { slab(c, [[.12, 1.84], [.9, 1.1], [.84, 1.1], [.06, 1.84]], 1.4, glass); slab(c, [[-1.62, 1.84], [-2.02, 1.12], [-1.98, 1.12], [-1.58, 1.84]], 1.36, glass); }
  // the face: light bar, square lamps, dark grille, silver bumper
  const f = 2.17; box(c, [1.32, .46, .06], DARK, [0, .75, f]); quad(c, 1.3, .44, GRILLE, [0, .75, f + .034]); box(c, [1.56, .035, .07], flat('#ffffff'), [0, .985, f]); badge(c, .24, [0, .83, f + .05]);
  for (const s of [-1, 1]) { box(c, [.3, .1, .08], flat('#fdfeff'), [s * .66, .95, f + .005]); for (const k of [0, 1, 2]) box(c, [.012, .1, .09], '#3a3f49', [s * (.6 + k * .07), .95, f + .008], { noInk: true }); box(c, [.25, .3, .08], DARK, [s * .755, .69, f]); box(c, [.17, .2, .09], flat('#fff6da'), [s * .75, .72, f + .008]); }
  box(c, [1.76, .2, .1], DARK, [0, .46, f - .01]); box(c, [1.0, .12, .05], '#2c2f36', [0, .47, f + .04]); add(c, new THREE.ExtrudeGeometry(new THREE.Shape([[-.82, .56], [-.62, .56], [-.52, .4], [.52, .4], [.62, .56], [.82, .56], [.7, .29], [-.7, .29]].map(a => new THREE.Vector2(...a))), { depth: .1, bevelEnabled: false }), SILVER, [0, 0, f - .02]);
  const p = box(c, [.52, .13, .02], '#f4f5f7', [0, .62, f + .1]); quad(p, .52, .13, paint(520, 130, x => plate(x, 520, 130)), [0, 0, .012]);
  // the back: red light bar, plate, silver bumper
  const b = -2.2; box(c, [1.6, .06, .06], flat('#ff3b30'), [0, .98, b]); for (const s of [-1, 1]) box(c, [.26, .13, .07], '#b3161f', [s * .72, .95, b]); badge(c, .22, [0, .87, b - .02], [0, Math.PI, 0]); const q = box(c, [.52, .13, .02], '#f4f5f7', [0, .73, b - .02]); quad(q, .52, .13, paint(520, 130, x => plate(x, 520, 130)), [0, 0, -.012], { rot: [0, Math.PI, 0] }); box(c, [1.76, .2, .1], DARK, [0, .46, b + .02]); box(c, [1.2, .1, .13], SILVER, [0, .4, b]);
  // inside
  box(c, [1.5, .14, .34], '#2b2e37', [0, 1.05, .74]); box(c, [.34, .1, .03], '#101216', [.03, 1.15, .66], { rot: [-.2, 0, 0] }); for (const s of [-1, 1]) limb(c, [s * .5, 1.1, 1.0], [s * .42, 1.075, 1.96], .012, body); for (const x of [-.38, .38]) seat(c, x, -.3).position.y = .16; for (const x of [-.4, .4]) seat(c, x, -1.2).position.y = .16;
  const w = group(c); w.position.set(-.38, 1.13, .46); w.rotation.x = -.42; add(w, new THREE.TorusGeometry(.17, .02, 10, 32), DARK, [0, 0, 0]); for (const a of [0, 2.1, 4.2]) limb(w, [0, 0, 0], [.16 * Math.sin(a), -.16 * Math.cos(a), 0], .014, DARK); ball(w, .045, '#33363f', [0, 0, 0], { scale: [1, 1, .6] }); c.wheel = w; return c;
}
export function oldie(g, color = '#efe3c8') { // the family car of forty years ago: boxy, round lamps, chrome, luggage on the roof. Nobody's real model, no badge. Same seats and wheel places as the Creta
  const c = group(g), body = toon(color), W = .84;
  for (const s of [-1, 1]) {
    const d = group(c); d.position.x = s * (W - .08); slab(d, [[-1.95, .42], ...arch(-1.25, .33, .42), ...arch(1.3, .33, .42), [1.95, .42], [1.98, .92], [1.0, 1.06], [-1.9, 1.06], [-2.0, .95]], .16, body);
    for (const z of [-1.25, 1.3]) { cyl(c, .33, .33, .2, '#17181b', [s * (W - .1), .33, z], { rot: [0, 0, P2] }); cyl(c, .2, .2, .22, SILVER, [s * (W - .1), .33, z], { rot: [0, 0, P2] }); cyl(c, .07, .07, .24, '#8d939c', [s * (W - .1), .33, z], { rot: [0, 0, P2] }); }
    box(c, [.03, .04, 3.7], SILVER, [s * (W + .008), .86, 0]); for (const z of [-.95, -.22, .86]) box(c, [.01, .5, .012], '#8b7d5e', [s * (W + .002), .74, z], { noInk: true }); for (const z of [-.78, -.04]) box(c, [.03, .035, .17], SILVER, [s * (W + .012), .97, z]);
    const up = group(c); up.position.set(s * (W - .1), 1.05, 0); up.rotation.z = s * .07; for (const w of [[[.86, 0], [.95, 0], [.42, .86], [.34, .86]], [[-.32, 0], [-.23, 0], [-.23, .86], [-.31, .86]], [[-1.62, 0], [-1.45, 0], [-1.22, .86], [-1.34, .86]]]) slab(up, w, .055, body);
    ball(c, .06, SILVER, [s * (W + .1), 1.18, .72], { scale: [1.2, 1, .6] }); limb(c, [s * (W - .02), 1.08, .72], [s * (W + .08), 1.16, .72], .012, SILVER);
  }
  const mid = 2 * W - .3; slab(c, [[.95, .42], [.98, 1.06], [1.96, .93], [1.98, .42]], mid, body); slab(c, [[-1.95, .42], [-2.0, .95], [-1.9, 1.06], [-1.6, 1.06], [-1.6, .42]], mid, body); box(c, [mid, .12, 3.6], DARK, [0, .4, 0]); slab(c, [[-1.4, 1.89], [-1.34, 1.95], [.36, 1.96], [.44, 1.89]], 1.5, body);
  const f = 2.0; box(c, [1.0, .2, .06], DARK, [0, .74, f]); for (const y of [.68, .74, .8]) box(c, [1.0, .018, .08], SILVER, [0, y, f]); for (const s of [-1, 1]) { cyl(c, .125, .125, .07, SILVER, [s * .64, .74, f], { rot: [P2, 0, 0] }); cyl(c, .1, .1, .09, flat('#fff6da'), [s * .64, .74, f], { rot: [P2, 0, 0] }); box(c, [.05, .16, .12], SILVER, [s * .42, .46, f + .06]); } box(c, [1.72, .1, .1], SILVER, [0, .46, f + .02]);
  box(c, [1.4, .14, .34], '#5b4636', [0, 1.02, .74]); for (const s of [-1, 1]) limb(c, [s * .45, 1.08, 1.0], [s * .38, 1.06, 1.1], .01, DARK); for (const x of [-.38, .38]) seat(c, x, -.3).position.y = .12;
  const w = group(c); w.position.set(-.38, 1.13, .46); w.rotation.x = -.42; add(w, new THREE.TorusGeometry(.18, .015, 10, 32), DARK, [0, 0, 0]); limb(w, [-.17, 0, 0], [.17, 0, 0], .012, SILVER); ball(w, .04, SILVER, [0, 0, 0], { scale: [1, 1, .6] });
  for (const x of [-.6, .6]) limb(c, [x, 2.04, -1.15], [x, 2.04, .15], .018, SILVER); for (const z of [-1.1, -.5, .1]) { limb(c, [-.6, 2.04, z], [.6, 2.04, z], .014, SILVER); for (const s of [-1, 1]) limb(c, [s * .6, 1.95, z], [s * .6, 2.04, z], .014, SILVER); }
  box(c, [.72, .24, .5], '#8a4b2f', [-.14, 2.18, -.3]); for (const x of [-.36, .08]) box(c, [.05, .25, .52], '#5e301c', [x, 2.18, -.3]); limb(c, [.42, 2.15, -.55], [.42, 2.15, -.05], .1, '#3f7f86'); return c;
}
export const belt = (p, s = 1) => { const b = [limb(p.g, [s * .19, 1.36, .06], [s * .07, 1.17, .2], .022, '#2b2e37'), limb(p.g, [s * .07, 1.17, .2], [-s * .17, .82, .225], .022, '#2b2e37'), limb(p.g, [-s * .22, .84, .16], [s * .22, .84, .16], .022, '#2b2e37')]; b.forEach(m => m.userData.id = .66); return on => b.forEach(m => m.visible = on); }; // over the shoulder next to the window

/* ---------- things ---------- */
export const cup = g => { const c = group(g); cyl(c, .042, .032, .09, '#ffffff', [0, 0, 0]); cyl(c, .037, .037, .004, '#b5763f', [0, .046, 0], { noInk: true }); cyl(c, .0405, .0375, .025, SKY, [0, .005, 0]); return c; }; // chai in a paper cup
export const key = g => { const k = group(g); add(k, new THREE.CapsuleGeometry(.026, .045, 8, 16), '#1f222a', [0, 0, 0], { scale: [1, 1, .55] }); for (const y of [.018, -.012]) ball(k, .008, '#8f97a3', [0, y, .014], { noInk: true, scale: [1.4, 1, .5] }); add(k, new THREE.TorusGeometry(.02, .004, 8, 24), '#c9ced6', [0, .062, 0]); box(k, [.03, .05, .006], SKY, [.012, .105, 0], { rot: [0, 0, -.3] }); return k; };

export const licence = g => { const m = box(g, [.3, .19, .008], '#eaf4f8', [0, 0, 0]); quad(m, .296, .186, paint(740, 465, c => { c.fillStyle = '#eaf4f8'; c.fillRect(0, 0, 740, 465); c.fillStyle = BLUE; c.fillRect(0, 0, 740, 104); say(c, 'DRIVING LICENCE', 370, 76, jak(66), '#fff'); c.fillStyle = '#fff'; c.fillRect(40, 140, 220, 280); c.fillStyle = '#4b444b'; c.beginPath(); c.arc(150, 250, 74, 0, 7); c.fill(); c.fillStyle = '#cf9a70'; c.beginPath(); c.ellipse(150, 268, 54, 64, 0, 0, 7); c.fill(); c.fillStyle = '#1f7f86'; c.beginPath(); c.ellipse(150, 420, 92, 74, 0, Math.PI, 0); c.fill(); c.fillStyle = '#17181c'; for (const x of [130, 170]) { c.beginPath(); c.arc(x, 262, 8, 0, 7); c.fill(); } say(c, 'Mrs. Sharma', 300, 215, jak(62), '#17181c', 'left'); c.fillStyle = '#aebfca'; for (const [y, w] of [[262, 380], [312, 300], [362, 340]]) c.fillRect(300, y, w, 22); }), [0, 0, .006]); return m; };
export const day = (g, n, w = .5) => { const m = box(g, [w, w * 1.16, .02], '#ffffff', [0, 0, 0]); quad(m, w * .98, w * 1.14, paint(500, 580, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 500, 580); c.fillStyle = BLUE; c.fillRect(0, 0, 500, 140); say(c, 'DEC', 250, 102, jak(92), '#fff'); say(c, n, 250, 440, jak(300), '#17181c'); }), [0, 0, .012]); return m; };

/* ---------- the showroom: bronze board and entrance, tall glass, a white desk, plants in white pots ---------- */
const BRONZE = '#5d4a40', lights = (g, x0, x1, y, z) => { for (let i = 0, n = Math.round((x1 - x0) / .3); i <= n; i++) ball(g, .042, flat(['#ffe9a8', SKY, '#ffffff'][i % 3]), [x0 + i * .3, y - .1 * Math.abs(Math.sin(i * .785)), z], { noInk: true }); };
const waves = (c, w, h) => { c.fillStyle = BRONZE; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,240,225,.1)'; c.lineWidth = 3; for (let i = 0; i < 7; i++) { c.beginPath(); for (let x = 0; x <= w; x += 20) c.lineTo(x, h * (i + .5) / 7 + h * .13 * Math.sin(x / 150 + i * 1.7)); c.stroke(); } };
const plant = (g, x, z, k = 1) => { const p = group(g); p.position.set(x, 0, z); p.scale.setScalar(k); cyl(p, .17, .13, .4, '#ffffff', [0, .2, 0]); for (let i = 0; i < 11; i++) { const a = i * 2.4, r = .16 + (i % 3) * .09; limb(p, [0, .4, 0], [r * Math.cos(a), .85 + (i % 4) * .12, r * Math.sin(a)], .028, ['#3f8f4f', '#2f7a42', '#57a35d'][i % 3]); } };
const downlights = (g, y, xs, zs) => { for (const x of xs) for (const z of zs) cyl(g, .07, .07, .02, flat('#fffaf0'), [x, y, z], { noInk: true }); };
const doors = (g, F) => { g.doors = [-1, 1].map(s => { const d = group(g); d.position.set(s * .98, 0, F); for (const y of [.06, 2.62]) box(d, [.94, .07, .05], '#a9b2b8', [-s * .47, y, 0]); box(d, [.03, 1.1, .06], '#eef1f3', [-s * .86, 1.25, .05]); add(d, new THREE.PlaneGeometry(.94, 2.56), flat('#bfe6ea', { transparent: true, opacity: .32 }), [-s * .47, 1.34, .01], { noInk: true }); return d; }); g.open = k => g.doors.forEach((d, i) => d.rotation.y = (i ? -1 : 1) * 1.4 * k); };
export function floor() { // inside: the bronze logo wall, the desk, the clock and the Creta he likes. g.clock(hours)
  const g = set(), z = -4.2; box(g, [14, .1, 14], '#e4e2de', [0, -.05, 0]); for (let i = -6; i < 7; i++) { box(g, [.012, .006, 14], '#cfccc6', [i * 1.1, .003, 0], { noInk: true }); box(g, [14, .006, .012], '#cfccc6', [0, .003, i * 1.1], { noInk: true }); }
  box(g, [14, 5, .1], '#f1efeb', [0, 2.5, z]); box(g, [14, .1, 14], '#f7f6f3', [0, 4.8, 0]); for (const s of [-1, 1]) { box(g, [.1, 5, 14], '#f1efeb', [s * 6, 2.5, 0]); for (const u of [-2.4, 0, 2.4]) box(g, [.12, 3.2, 2.1], flat('#bfe0ee'), [s * 5.98, 1.75, u]); } downlights(g, 4.74, [-2.4, -1.2, 0, 1.2, 2.4], [-3.2, -2.2, -1.2, -.2, .8]);
  box(g, [3.7, 3.5, .16], BRONZE, [0, 1.75, z + .12]); quad(g, 3.66, 3.46, paint(1098, 1038, waves), [0, 1.75, z + .21]).material.transparent = false; /* or it can be drawn after the logo and hide it */ quad(g, 2.9, .42, BRAND, [0, 3.0, z + .22]); quad(g, 2.2, .3, NAME, [0, 2.52, z + .22]); lights(g, -1.8, 1.8, 3.6, z + .24);
  box(g, [2.0, 1.0, .6], '#ffffff', [0, .5, z + 1.0]); box(g, [2.06, .06, .66], '#e9e6e0', [0, 1.02, z + 1.0]);
  const k = group(g); k.position.set(0, 4.1, z + .1); cyl(k, .33, .33, .06, BRONZE, [0, 0, 0], { rot: [P2, 0, 0] }); cyl(k, .285, .285, .07, '#ffffff', [0, 0, 0], { rot: [P2, 0, 0] }); for (let i = 0; i < 12; i++) box(k, [.018, i % 3 ? .035 : .06, .01], '#2b2523', [.235 * Math.sin(i * Math.PI / 6), .235 * Math.cos(i * Math.PI / 6), .04], { rot: [0, 0, -i * Math.PI / 6], noInk: true });
  const hand = (l, w, c) => { const h = group(k); box(h, [w, l, .01], c, [0, l / 2 - .02, .05], { noInk: true }); return h; }, hh = hand(.16, .03, '#2b2523'), mm = hand(.23, .02, SKY); g.clock = h => { hh.rotation.z = -h * Math.PI / 6; mm.rotation.z = -(h % 1) * 2 * Math.PI; }; g.clock(5);
  pine(g, -2.2, -3.0, 1.15, true); plant(g, 1.75, -3.5, 1.1); plant(g, 2.3, -3.3, .9); const b = creta(g, '#f3f5f7', true); b.position.set(3.3, 0, -1.9); b.rotation.y = -.7; const a = creta(g, '#6f7681', true); a.position.set(-3.7, 0, -1.2); a.rotation.y = .7; return g;
}
export function front() { // the showroom from the road. g.open(0..1)
  const g = set(), F = -2.9, frame = '#dcdad6', steel = '#a9b2b8'; box(g, [40, .1, 40], '#cbbfb2', [0, -.05, 0]); for (let i = -9; i < 10; i++) { box(g, [.012, .006, 12], '#b5a899', [i * .55, .003, 1], { noInk: true }); box(g, [12, .006, .012], '#b5a899', [0, .003, i * .55], { noInk: true }); }
  add(g, new THREE.PlaneGeometry(40, 30), flat('#fff', { map: paint(16, 512, c => { const q = c.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, '#4f9fe0'); q.addColorStop(.75, '#bfe2f5'); c.fillStyle = q; c.fillRect(0, 0, 16, 512); }) }), [0, 8, -16], { noInk: true });
  box(g, [6.6, .12, 4.6], '#26272b', [0, .0, F - 2]); box(g, [6.6, 3.4, .1], '#efe6d6', [0, 1.7, F - 4]); box(g, [6.6, .1, 4.4], '#f4f1ea', [0, 3.32, F - 2.1]); downlights(g, 3.26, [-2.6, -1.6, -.6, .6, 1.6, 2.6], [F - .8, F - 1.8, F - 2.8]);
  box(g, [6.8, .34, 4.6], frame, [0, 3.5, F - 2]); box(g, [6.9, .98, .5], BRONZE, [0, 4.15, F + .15]); quad(g, 6.86, .94, paint(2058, 282, waves), [0, 4.15, F + .405]).material.transparent = false; quad(g, 2.9, .42, BRAND, [-1.12, 4.18, F + .42]); quad(g, 1.75, .24, NAME, [1.5, 4.14, F + .42]);
  for (const x of [-3.2, 3.2]) box(g, [.3, 3.4, .4], frame, [x, 1.7, F]); for (const x of [-2.12, 2.12]) { add(g, new THREE.PlaneGeometry(1.9, 3.3), flat('#a9dbe2', { transparent: true, opacity: .25 }), [x, 1.66, F + .02], { noInk: true }); for (const u of [-.32, .32]) box(g, [.02, 3.3, .03], steel, [x + u, 1.66, F + .03]); box(g, [1.9, .02, .03], steel, [x, 2.35, F + .03]); }
  for (const s of [-1, 1]) box(g, [.24, 2.7, .55], BRONZE, [s * 1.12, 1.35, F + .12]); box(g, [2.48, .5, .55], BRONZE, [0, 2.95, F + .12]); quad(g, 1.9, .275, BRAND, [0, 2.95, F + .405]); // the bronze entrance
  box(g, [2.3, 2.5, .1], BRONZE, [0, 1.3, F - 3.4]); box(g, [1.5, .85, .5], '#ffffff', [0, .48, F - 2.8]);
  doors(g, F);
  lights(g, -3.2, 3.2, 3.6, F + .45); const l = creta(g, '#f3f5f7', true); l.position.set(-2.3, .06, F - 2.2); l.rotation.y = .55; const r = creta(g, '#6f7681', true); r.position.set(2.4, .06, F - 2.2); r.rotation.y = -.55;
  plant(g, -1.62, F + .75, 1.05); plant(g, 1.62, F + .75, 1.05); bigTree(g, -2.3, F + 1.05, 1.25); pine(g, 2.5, F + .9, 1.1, true); return g;
}
export function entry() { // the same glass door from inside, with the morning behind it. g.open(0..1)
  const g = set(), F = -1.6; box(g, [14, .1, 9], '#e4e2de', [0, -.05, 2.8]); for (let i = -6; i < 7; i++) box(g, [.012, .006, 9], '#cfccc6', [i * 1.1, .003, 2.8], { noInk: true }); box(g, [40, .1, 14], '#cbbfb2', [0, -.08, -8.6]); box(g, [40, .1, 5], '#8f949c', [0, -.07, -9]);
  add(g, new THREE.PlaneGeometry(40, 24), flat('#fff', { map: paint(16, 512, c => { const q = c.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, '#6fb4ea'); q.addColorStop(.7, '#fff0cf'); c.fillStyle = q; c.fillRect(0, 0, 16, 512); }) }), [0, 6, -15], { noInk: true }); for (const [x, k] of [[-3.4, 1.3], [-1.5, 1], [1.2, 1.15], [3.3, 1.4]]) { cyl(g, .1, .12, 1.4, '#7a5637', [x, .7, -12]); ball(g, k, '#6fae6a', [x, 1.9, -12]); }
  for (const x of [-4.1, 4.1]) { add(g, new THREE.PlaneGeometry(5.6, 3.3), flat('#cdeaf0', { transparent: true, opacity: .25 }), [x, 1.66, F], { noInk: true }); for (const u of [-1.4, 0, 1.4]) box(g, [.03, 3.3, .04], '#a9b2b8', [x + u, 1.66, F]); }
  for (const s of [-1, 1]) box(g, [.24, 2.7, .5], BRONZE, [s * 1.12, 1.35, F + .1]); box(g, [2.48, .5, .5], BRONZE, [0, 2.95, F + .1]); quad(g, 1.9, .275, BRAND, [0, 2.95, F + .36]); box(g, [14, 1.6, .3], '#f1efeb', [0, 4.0, F]); lights(g, -3, 3, 3.62, F + .4); doors(g, F);
  plant(g, -1.75, F + .75, 1.15); pine(g, 1.95, F + .9, 1.2, true); return g;
}
