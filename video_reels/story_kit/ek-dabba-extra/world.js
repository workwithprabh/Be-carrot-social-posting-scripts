// "Ek Dabba Extra" (Mahindra Arav, Christmas 2026): people, the service centre, the SUV and the boxes.
// The building and the workshop follow the client's own reels ("Arav Mahindra Nov Reel 5" and "Nov Reel 6" in Drive); the board carries the dealer's own logo. The SUV is a cartoon: no badge, no model name, no plate.
import { THREE, HAIR, toon, flat, add, box, ball, cyl, limb, paint } from '../kit.js';
import { P2, set, group, quad, put } from '../look.js';
import { RED, INK, curls, kid, pine, suv, seat, jak, pen, say } from '../ek-seat/world.js';
import { gift, santa, belt } from '../roz-paanch-baje/world.js';
export { gift, santa, belt, pine, suv, kid };
const LOGO = new Image(); LOGO.src = 'ek-dabba-extra/logo.png'; await LOGO.decode();
const lights = (g, x0, x1, y, z) => { for (let i = 0, n = Math.round((x1 - x0) / .3); i <= n; i++) ball(g, .042, flat(['#ffe9a8', '#ff5a4a', '#ffffff'][i % 3]), [x0 + i * .3, y - .1 * Math.abs(Math.sin(i * .785)), z], { noInk: true }); };
export const CAR = '#33557f';

/* ---------- people ---------- */
export const raju = g => { // mid thirties, short beard, maroon jacket over a grey tee
  const h = '#1f1a1b', p = put(g, { skin: '#b97f52', top: '#7d2a3a', legs: '#3c4456', hair: h, shoe: '#e8e6e0' }), n = p.head.children.length; curls(p, h, [[-.1, .23, .03, .08], [.02, .265, .03, .09], [.12, .22, .01, .075], [-.03, .28, -.07, .1]]); const top = p.head.children.slice(n), hat = cap(p.head); hat.position.set(0, .17, -.04); hat.rotation.set(-.16, 0, -.1); hat.scale.setScalar(1.1); p.cap = on => { hat.visible = on; top.forEach(m => m.visible = !on); }; p.cap(false);
  for (let i = 0; i < 9; i++) { const a = -1.25 + i * .3125; ball(p.head, .046, h, [.142 * Math.sin(a), -.125 - .045 * Math.cos(a), .105 * Math.cos(a) + .012], { id: HAIR }); } for (const s of [-1, 1]) ball(p.head, .024, h, [s * .034, -.058, .17], { scale: [1.5, .55, .6], id: HAIR }); // beard and moustache
  limb(p.g, [0, 1.3, .13], [0, .84, .19], .03, '#c9ced6'); for (const s of [-1, 1]) limb(p.g, [s * .035, 1.31, .13], [s * .04, .84, .185], .014, '#5e1d2a'); return p;
};
export const guddi = g => { const p = kid(g, { top: '#f0b429', girl: '#e31837' }); add(p.g, new THREE.CylinderGeometry(.2, .34, .5, 24), '#f0b429', [0, .7, 0], { scale: [1, 1, .85] }); cyl(p.g, .34, .345, .04, '#ffffff', [0, .46, 0], { scale: [1, 1, .85] }); return p; };
export const advisor = g => { // black polo with a red collar and a badge, like the workshop team
  const p = put(g, { skin: '#cf9d74', top: '#25262b', legs: '#4a4f5c', hair: '#2b2022', shoe: '#17181c' }); curls(p, '#2b2022', [[-.1, .23, .03, .075], [.0, .27, .02, .085], [.11, .24, -.01, .075]]);
  for (const s of [-1, 1]) { limb(p.g, [s * .02, 1.25, .165], [s * .09, 1.335, .1], .022, RED); limb(p.g, [s * .21, 1.24, .1], [s * .2, .84, .13], .012, RED); }
  quad(p.g, .15, .075, paint(300, 150, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 300, 150); c.fillStyle = RED; c.fillRect(0, 0, 300, 28); say(c, 'Aman', 150, 116, jak(84), INK); }), [.08, 1.1, .2], { rot: [-.05, .2, 0] }); return p;
};

/* ---------- things ---------- */
const TAG = paint(300, 180, (c, w, h, s = 0) => { c.fillStyle = '#fffdf4'; c.fillRect(0, 0, 300, 180); c.strokeStyle = '#d6c9ad'; c.lineWidth = 6; c.strokeRect(8, 8, 284, 164); if (s) { c.save(); c.beginPath(); c.rect(0, 0, 45 + 215 * s, 180); c.clip(); say(c, 'Raju', 150, 122, pen(120), RED); c.restore(); } else { c.fillStyle = '#c9bfa8'; c.fillRect(50, 118, 200, 7); } });
export { TAG };
export const extra = g => { const b = gift(g, .4, .3, '#b98d5e', RED, [0, 0, 0]), t = box(b, [.2, .12, .008], '#fffdf4', [.02, .15, .215], { rot: [-.06, 0, -.06] }); quad(t, .196, .117, TAG, [0, 0, .006]); return b; }; // brown paper, red ribbon, an empty name tag
export const DRAWING = paint(850, 640, c => { // Guddi's drawing: the SUV, and Santa at the wheel is Papa
  c.fillStyle = '#fffdf4'; c.fillRect(0, 0, 850, 640); const L = (col, w = 12) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; };
  c.fillStyle = CAR; c.beginPath(); c.roundRect(120, 330, 610, 150, 30); c.fill(); L(CAR, 20); c.strokeRect(210, 190, 390, 145); for (const x of [250, 600]) { c.fillStyle = INK; c.beginPath(); c.arc(x, 490, 62, 0, 7); c.fill(); c.fillStyle = '#c9ced6'; c.beginPath(); c.arc(x, 490, 26, 0, 7); c.fill(); }
  c.fillStyle = '#b97f52'; c.beginPath(); c.arc(480, 265, 52, 0, 7); c.fill(); c.fillStyle = INK; for (const x of [462, 500]) { c.beginPath(); c.arc(x, 258, 7, 0, 7); c.fill(); } L(INK, 7); c.beginPath(); c.arc(481, 268, 24, .3, 2.8); c.stroke(); L(INK, 15); c.beginPath(); c.arc(480, 268, 50, .15, 2.99); c.stroke(); c.fillStyle = RED; c.beginPath(); c.moveTo(424, 226); c.lineTo(538, 226); c.lineTo(560, 118); c.fill(); L('#e9e2d2', 22); c.beginPath(); c.moveTo(424, 228); c.lineTo(538, 228); c.stroke(); c.fillStyle = '#e9e2d2'; c.beginPath(); c.arc(562, 116, 20, 0, 7); c.fill();
  for (const [x, col] of [[245, '#ffc527'], [310, '#2f8a86'], [375, RED]]) { c.fillStyle = col; c.fillRect(x, 282, 52, 48); } say(c, 'Mere Santa', 300, 108, pen(120), RED); L('#2f8a86', 8); c.beginPath(); c.moveTo(70, 556); c.lineTo(780, 556); c.stroke(); say(c, 'Guddi', 660, 622, pen(74), '#2a4fb0');
});
export const cap = g => { const h = group(g), white = '#fdfaf4'; add(h, new THREE.TorusGeometry(.172, .042, 10, 36), white, [0, 0, 0], { rot: [P2, 0, 0] }); add(h, new THREE.ConeGeometry(.172, .27, 28), RED, [0, .13, 0]); limb(h, [0, .24, 0], [.15, .22, .02], .042, RED); ball(h, .05, white, [.19, .18, .03]); return h; };

/* ---------- the service centre from the road ---------- */
const board = (g, w, y, z) => { box(g, [w, .82, .3], '#17181c', [0, y, z]); quad(g, 2.1, .675, LOGO_TEX, [0, y + .02, z + .16]); for (const [a, b] of [[[-w / 2, -.3], [-1.35, -.3]], [[-1.35, -.3], [-1.2, -.4]], [[-1.2, -.4], [1.2, -.4]], [[1.2, -.4], [1.35, -.3]], [[1.35, -.3], [w / 2, -.3]]]) limb(g, [a[0], y + a[1], z + .16], [b[0], y + b[1], z + .16], .016, flat(RED)); };
const LOGO_TEX = paint(1200, 386, c => c.drawImage(LOGO, 0, 0));
export function front() {
  const g = set(), F = -2.9, grey = '#767c86'; box(g, [40, .1, 40], '#aeb0b3', [0, -.05, 0]); for (let i = -10; i < 11; i++) { box(g, [.014, .006, 14], '#97999d', [i * .5, .003, 1.5], { noInk: true }); box(g, [12, .006, .014], '#97999d', [0, .003, i * .5], { noInk: true }); } // paving
  add(g, new THREE.PlaneGeometry(40, 30), flat('#fff', { map: paint(16, 512, c => { const q = c.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, '#5fa6dc'); q.addColorStop(.75, '#d3e9f3'); c.fillStyle = q; c.fillRect(0, 0, 16, 512); }) }), [0, 8, -16], { noInk: true });
  box(g, [7.6, 3.5, 3], grey, [0, 4.55, F - 1.4]); for (let i = -3; i < 4; i++) box(g, [.018, 3.5, .02], '#5f656e', [i * 1.02, 4.55, F + .11], { noInk: true }); for (let j = 0; j < 4; j++) box(g, [7.6, .018, .02], '#5f656e', [0, 3.6 + j * .82, F + .11], { noInk: true }); // the tiled front
  board(g, 6.4, 3.62, F + .25); lights(g, -3.2, 3.2, 3.12, F + .35);
  box(g, [7.6, .12, 4], '#cfd2d5', [0, .0, F - 1.9]); box(g, [7.6, 2.9, .1], '#8b8279', [0, 1.45, F - 3.6]); box(g, [7.6, .1, 3.6], '#2c2e33', [0, 2.86, F - 1.9]); for (const x of [-2.2, 0, 2.2]) box(g, [1.5, .03, .8], flat('#fffaf0'), [x, 2.8, F - 1.6], { noInk: true }); // light panels
  for (const s of [-1, 1]) box(g, [.4, 2.9, .5], grey, [s * 3.6, 1.45, F]); for (const x of [-2.55, -.85, .85, 2.55]) { add(g, new THREE.PlaneGeometry(1.66, 2.76), flat('#a9c8d2', { transparent: true, opacity: .26 }), [x, 1.42, F + .02], { noInk: true }); for (const u of [-.85, .85]) box(g, [.05, 2.8, .06], '#2c2e33', [x + u, 1.42, F]); }
  const a = suv(g, '#f0f1f3'); a.position.set(-2.1, .06, F - 1.9); a.rotation.y = .7; const b = suv(g, '#8d2430'); b.position.set(2.2, .06, F - 1.9); b.rotation.y = -.7; pine(g, -2.65, F + .95, 1.25, true); pine(g, 2.65, F + .95, 1.25, true); return g;
}

/* ---------- the workshop: red lifts with yellow arms, grey floor with a yellow line ---------- */
export function bay() {
  const g = set(), z = -3.6, deck = '#3f454d'; box(g, [14, .1, 10], '#8d9399', [0, -.05, 0]); for (const x of [-1.75, 1.75]) box(g, [.09, .006, 9], '#f2c200', [x, .004, 0], { noInk: true }); box(g, [14, 5, .1], '#d6dadd', [0, 2.5, z]); box(g, [14, 1.1, .12], '#a9afb5', [0, .55, z]); box(g, [14, .1, 10], deck, [0, 4.6, 0]);
  for (const y of [-2.6, -1, .6]) { box(g, [14, .3, .14], '#59616b', [0, 4.35, y]); for (const x of [-1.3, 1.3]) box(g, [1.6, .05, .14], flat('#ffffff'), [x, 4.16, y], { noInk: true }); }
  box(g, [2.9, 1.0, .1], '#17181c', [0, 3.2, z + .08]); quad(g, 2.4, .772, LOGO_TEX, [0, 3.22, z + .14]); lights(g, -1.5, 1.5, 3.85, z + .16);
  for (const s of [-1, 1]) { box(g, [.26, 3.3, .34], RED, [s * 1.42, 1.65, -1.35]); box(g, [.1, 3.1, .36], '#8f1022', [s * 1.32, 1.6, -1.35], { noInk: true }); box(g, [.5, .06, .7], '#2c2e33', [s * 1.42, .03, -1.35]); limb(g, [s * 1.3, .16, -1.3], [s * .75, .16, -.6], .045, '#f2c200'); limb(g, [s * 1.3, .16, -1.4], [s * .75, .16, -2.1], .045, '#f2c200'); }
  const t = group(g); t.position.set(2.45, 0, -2.6); box(t, [.8, .95, .45], RED, [0, .55, 0]); for (let i = 0; i < 4; i++) box(t, [.7, .02, .03], '#fbd5da', [0, .3 + i * .2, .235], { noInk: true }); pine(g, -2.5, -2.7, 1.15, true); return g;
}

/* ---------- the open boot, seen from behind: forty gifts ---------- */
export function boot() {
  const g = set(), body = toon(CAR), dark = '#2b2e37'; box(g, [40, .1, 40], '#6d7480', [0, -.05, 0]); add(g, new THREE.PlaneGeometry(40, 24), flat('#fff', { map: paint(16, 512, c => { const q = c.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, '#22345f'); q.addColorStop(.6, '#c77b6a'); q.addColorStop(1, '#ffc48a'); c.fillStyle = q; c.fillRect(0, 0, 16, 512); }) }), [0, 5, -12], { noInk: true });
  box(g, [1.6, .06, 2.6], dark, [0, .7, -1.6]); for (const s of [-1, 1]) { box(g, [.07, .6, 2.6], dark, [s * .8, 1.0, -1.6]); box(g, [.2, .82, .5], body, [s * .86, .9, -.45]); limb(g, [s * .86, 1.3, -.42], [s * .74, 2.02, -.75], .055, body); box(g, [.13, .4, .05], flat('#d1202f'), [s * .87, 1.02, -.19]); limb(g, [s * .84, 1.3, -1.6], [s * .74, 2.02, -1.6], .04, body); cyl(g, .38, .38, .24, '#17181b', [s * .8, .38, -1.2], { rot: [0, 0, P2] }); }
  box(g, [1.9, .34, .22], body, [0, .55, -.3]); box(g, [1.94, .16, .26], '#23252b', [0, .37, -.28]); box(g, [1.52, .08, 2.6], body, [0, 2.06, -1.9]); const lid = group(g); lid.position.set(0, 2.08, -.7); lid.rotation.x = -.32; box(lid, [1.56, .07, 1.05], body, [0, 0, .52]); box(lid, [1.44, .02, .95], flat('#4a6d9c'), [0, -.04, .5], { noInk: true }); box(lid, [1.2, .02, .5], flat('#8fa9c9'), [0, -.052, .3]); for (const x of [-.42, .42]) seat(g, x, -2.3).position.y = .45;
  const cols = [[RED, '#fff8e6'], ['#2f8a86', '#ffc527'], ['#fff8e6', RED], ['#ffc527', '#2f8a86'], ['#4a6fa5', '#fff8e6']]; g.gifts = []; // the ones in front are given away first: g.gifts[0]
  for (const [z, rows] of [[-.72, [4, 4, 3]], [-1.12, [4, 4, 4]], [-1.52, [4, 4, 4]], [-1.9, [3, 2]]]) rows.forEach((n, r) => { for (let i = 0; i < n; i++) { const [c, t] = cols[(i * 2 + r * 3 + g.gifts.length) % 5]; g.gifts.push(gift(g, .3 + .03 * ((i + r) % 2), .24, c, t, [(i - (n - 1) / 2) * .37, .74 + r * .27, z], .12 * Math.sin(i * 7 + r * 3 + z))); } });
  lights(g, -.7, .7, 1.98, -.62); return g;
}

/* ---------- the colony in the evening: flats with lit windows and paper stars ---------- */
const star = (g, r, x, y, z, col = '#ffc527') => add(g, new THREE.ExtrudeGeometry(new THREE.Shape([...Array(10)].map((_, i) => { const a = i * Math.PI / 5, q = i % 2 ? r * .45 : r; return new THREE.Vector2(q * Math.sin(a), q * Math.cos(a)); })), { depth: .03, bevelEnabled: false }), flat(col), [x, y, z]);
const sky = (g, stops, z = -13) => add(g, new THREE.PlaneGeometry(70, 26), flat('#fff', { map: paint(16, 512, c => { const q = c.createLinearGradient(0, 0, 0, 512); stops.forEach(([a, col]) => q.addColorStop(a, col)); c.fillStyle = q; c.fillRect(0, 0, 16, 512); }) }), [0, 7, z], { noInk: true });
export function colony() {
  const g = set(); sky(g, [[0, '#16234a'], [.55, '#4a4f86'], [.8, '#e08d78']]); box(g, [40, .1, 14], '#60656f', [0, -.05, 1]); box(g, [40, .14, 1.6], '#b9b2a8', [0, .07, -2.6]); for (let i = -12; i < 13; i++) box(g, [.9, .008, .1], '#e9e4d8', [i * 1.6, .006, 1.9], { noInk: true });
  ['#d9b48f', '#a9bfb0', '#d99f8c', '#b7b3cf', '#e0c795'].flatMap((col, i) => [[col, i - 5], [col, i], [col, i + 5]]).filter(([, i]) => i > -5 && i < 6).forEach(([col, i]) => { const x = i * 3.05, h = 5.2 + (Math.abs(i) % 3) * .7; box(g, [2.85, h, 2], col, [x, h / 2, -5]); box(g, [2.95, .14, 2.1], '#f2ede2', [x, h, -5]); box(g, [.75, 1.65, .06], ['#8a5a3c', '#3f6673', '#7d2a3a'][Math.abs(i) % 3], [x - .7, .95, -3.97]);
    for (const [u, y] of [[.6, 1.35], [-.65, 2.9], [.6, 2.9], [-.65, 4.4], [.6, 4.4]]) { box(g, [.8, .74, .05], '#f6f1e4', [x + u, y, -3.98]); box(g, [.68, .62, .06], flat((i + y * 10 + u * 5) % 3 < .9 ? '#4c5a80' : '#ffdf9a'), [x + u, y, -3.97]); } star(g, .2, x + .1, 3.72, -3.9); lights(g, x - 1.3, x + 1.3, 2.35, -3.9); });
  return g;
}
export const drive = (car, p, side, z, y = .04, o = {}) => p.pose({ sit: 1, at: [side * .38, y, z], mood: 'smile', brow: .5, look: [0, .05], ...(side < 0 && z > -.4 ? { l: [.15, 1.17, .44], r: [-.15, 1.17, .44] } : { l: [.12, .9, .4], r: [-.12, .9, .4] }), ...o }).shoes.forEach(s => s.parent.parent.visible = false); // driver on the right-hand side; legs would show under the car
export const fit = c => { for (const [x, z] of [[-.38, -.32], [.38, -.32], [-.38, -1.2], [.38, -1.2]]) { const s = seat(c, x, z); s.position.y = .08; } box(c, [1.45, .12, .3], '#2b2e37', [0, 1.02, .62]); const w = group(c); w.position.set(-.38, 1.05, .42); w.rotation.x = -.42; add(w, new THREE.TorusGeometry(.16, .02, 10, 32), '#1d1f24', [0, 0, 0]); return c; }; // seats, dashboard and wheel

/* ---------- a front door. d.house(0|1) ---------- */
export function door() {
  const g = set(), looks = [['#e2c39a', '#7d2a3a', '12'], ['#a9c4bd', '#8a5a3c', '27']].map(([wall, leaf, n], i) => { const h = group(g); for (const s of [-1, 1]) box(h, [2, 3.6, .14], wall, [s * 1.62, 1.8, -.9], { id: .5 }); box(h, [1.3, 1.4, .14], wall, [0, 2.9, -.9], { id: .5 }); for (const s of [-1, 1]) box(h, [.1, 2.24, .2], '#f2ede2', [s * .65, 1.1, -.87]); box(h, [1.4, .1, .22], '#f2ede2', [0, 2.23, -.87]);
    const d = group(h); d.position.set(-.6, 0, -.95); d.rotation.y = 1.9; box(d, [1.18, 2.16, .06], leaf, [.59, 1.09, 0]); box(h, [3, 3, .1], flat(i ? '#ffe3ad' : '#ffd79a'), [0, 1.5, -3]); box(h, [3, .1, 2.2], '#b5795a', [0, -.045, -1.9]); pine(h, .42, -2.5, .95, true); box(h, [.26, .2, .03], '#17181c', [.98, 1.72, -.82]); quad(h, .24, .18, paint(240, 180, c => say(c, n, 120, 130, jak(120), '#fff')), [.98, 1.72, -.8]); star(h, .2, -1.05, 1.95, -.82); lights(h, -.65, .65, 2.45, -.8); return h; });
  box(g, [8, .1, 5], '#9b8f86', [0, -.06, 1.4]); box(g, [1.3, .02, .5], '#8e2f45', [0, 0, -.35]); g.house = n => looks.forEach((h, i) => h.visible = i === n); return g;
}

/* ---------- Raju's home. h.day(true|false) ---------- */
export function room() {
  const g = set(), wall = '#e9cfae'; box(g, [6, 3.4, .1], wall, [0, 1.7, -1.8]); box(g, [6, .1, 6], '#a9694c', [0, -.05, .6]); for (let i = -6; i < 7; i++) box(g, [.012, .006, 6], '#925a41', [i * .45, .003, .6], { noInk: true }); box(g, [6, .12, .06], '#8a5a3c', [0, .06, -1.72]);
  box(g, [1.1, 1.0, .06], '#f6f1e4', [-.72, 1.95, -1.73]); const win = box(g, [.96, .86, .07], flat('#24344f'), [-.72, 1.95, -1.725]); box(g, [.03, .86, .09], '#f6f1e4', [-.72, 1.95, -1.72]); for (const s of [-1, 1]) box(g, [.24, 1.25, .05], '#3f7f86', [-.72 + s * .64, 1.9, -1.66]); 
  star(g, .17, -.72, 2.72, -1.7); lights(g, -1.4, 1.4, 3.0, -1.7); pine(g, 1.02, -1.15, 1.15, true); box(g, [.5, .4, .04], '#6d4630', [.28, 2.1, -1.73]); quad(g, .42, .32, paint(420, 320, c => { c.fillStyle = '#cfe0e6'; c.fillRect(0, 0, 420, 320); for (const [x, y, k, t] of [[150, 150, 1, '#7d2a3a'], [275, 205, .72, '#f0b429']]) { c.fillStyle = t; c.beginPath(); c.ellipse(x, y + 170 * k, 92 * k, 110 * k, 0, 0, 7); c.fill(); c.fillStyle = '#c08a5c'; c.beginPath(); c.arc(x, y, 58 * k, 0, 7); c.fill(); c.fillStyle = '#1f1a1b'; c.beginPath(); c.arc(x, y - 10 * k, 61 * k, Math.PI, 0); c.fill(); } }), [.28, 2.1, -1.7]);
  g.table = group(g); box(g.table, [1.5, .06, .8], '#8a5a3c', [0, .62, 0]); for (const x of [-.66, .66]) for (const z of [-.3, .3]) box(g.table, [.07, .6, .07], '#754a31', [x, .3, z]); g.table.position.set(0, 0, 1.0);
  g.crayons = group(g); [[-.18, RED, .5], [.05, '#2f8a86', -.4], [.2, '#ffc527', 1.1]].forEach(([x, col, a]) => limb(g.crayons, [x, .668, 1.22], [x + .1 * Math.cos(a), .668, 1.22 + .1 * Math.sin(a)], .013, col));
  g.day = on => win.material.color.set(on ? '#cfeaf5' : '#1d2a4a'); return g;
}
export const crate = g => { // the extra box, open: b.lid lifts off
  const b = group(g), w = .5, h = .32, col = '#b98d5e'; box(b, [w, .02, w], '#7d5a38', [0, .01, 0]); for (const s of [-1, 1]) { box(b, [.02, h, w], col, [s * w / 2, h / 2, 0]); box(b, [w, h, .02], col, [0, h / 2, s * w / 2]); } box(b, [.1, h + .004, .03], RED, [0, h / 2, w / 2]); for (const s of [-1, 1]) box(b, [.03, h + .004, .1], RED, [s * w / 2, h / 2, 0]); for (let i = 0; i < 14; i++) limb(b, [-.2 + .4 * (i % 5) / 4, .05, -.18 + .36 * (i % 3) / 2], [-.14 + .3 * (i % 4) / 3, .12, -.15 + .3 * (i % 5) / 4], .012, '#fff3c9');
  b.lid = group(b); box(b.lid, [w + .04, .06, w + .04], col, [0, 0, 0]); box(b.lid, [.1, .065, w + .045], RED, [0, 0, 0]); box(b.lid, [w + .045, .065, .1], RED, [0, 0, 0]); for (const s of [-1, 1]) add(b.lid, new THREE.TorusGeometry(.075, .02, 8, 20), RED, [s * .07, .075, 0], { rot: [0, 0, s * .4], scale: [1, .75, 1] }); return b;
};

/* ---------- the gift shop ---------- */
export function shop() {
  const g = set(), cols = [[RED, '#fff8e6'], ['#2f8a86', '#ffc527'], ['#ffc527', RED], ['#4a6fa5', '#fff8e6'], ['#fff8e6', RED]]; box(g, [6, 4, .1], '#efe0c4', [0, 2, -2]); box(g, [6, .1, 6], '#a08672', [0, -.05, .5]);
  for (const y of [1.15, 1.72, 2.28]) { box(g, [2.8, .05, .4], '#8a5a3c', [0, y, -1.75]); for (let i = 0; i < 7; i++) { const [a, b] = cols[(i * 2 + Math.round(y * 5)) % 5]; gift(g, .26 + .04 * (i % 2), .22 + .06 * (i % 3), a, b, [-1.15 + i * .385, y + .025, -1.72], .1 * Math.sin(i * 5 + y)); } }
  box(g, [2.2, .5, .08], '#7d2a3a', [0, 2.94, -1.9]); quad(g, 2.1, .46, paint(840, 184, c => say(c, 'GIFT SHOP', 420, 140, '400 132px Anton', '#fff')), [0, 2.94, -1.84]); lights(g, -1.35, 1.35, 3.3, -1.8);
  box(g, [3.2, 1.0, .6], '#9a6338', [0, .5, .2]); box(g, [3.3, .06, .7], '#c98f5a', [0, 1.02, .2]); const t = group(g); t.position.set(-.55, 1.05, .15); cyl(t, .05, .05, .24, RED, [0, .12, 0]); cyl(t, .05, .05, .24, '#ffc527', [.12, .12, .02]); return g;
}
export const seller = g => { const h = '#8f8d92', p = put(g, { skin: '#c08a5c', top: '#3f7f6d', legs: '#5b5f6b', hair: h, moustache: true, shoe: '#4a382c' }); curls(p, h, [[-.1, .21, .02, .075], [.1, .21, .02, .075]]); for (const s of [-1, 1]) limb(p.g, [s * .02, 1.22, .168], [s * .08, 1.335, .105], .02, '#fff8e6'); limb(p.g, [-.07, 1.34, .13], [-.1, .95, .2], .014, '#ffc527'); limb(p.g, [.07, 1.34, .13], [.1, .95, .2], .014, '#ffc527'); return p; }; // a tape measure round his neck

/* ---------- the driver's view: windscreen, clock and Guddi's drawing. d.at('road'|'bay'), d.time('7:20') ---------- */
const CLOCK = paint(560, 320, (c, w, h, s = '7:20', half = 'PM') => { c.fillStyle = '#0e1016'; c.fillRect(0, 0, 560, 320); say(c, s, 225, 205, jak(s.length > 4 ? 150 : 176), '#fff'); say(c, half, 488, 205, jak(56), '#ff6a5a'); c.fillStyle = RED; c.fillRect(40, 262, 480, 10); });
export function dash() {
  const g = set(), dark = '#2b2e37', out = paint(1200, 1200, (c, w, h, bay) => {
    if (bay) { c.fillStyle = '#d6dadd'; c.fillRect(0, 0, w, h); c.fillStyle = '#a9afb5'; c.fillRect(0, 760, w, 440); c.fillStyle = '#3f454d'; c.fillRect(0, 0, w, 150); c.fillStyle = '#fff'; c.fillRect(150, 70, 330, 34); c.fillRect(700, 70, 330, 34); c.fillStyle = RED; c.fillRect(70, 230, 90, 800); c.fillRect(1010, 230, 90, 800); return; }
    const q = c.createLinearGradient(0, 0, 0, 800); q.addColorStop(0, '#16234a'); q.addColorStop(.7, '#5a5689'); q.addColorStop(1, '#e08d78'); c.fillStyle = q; c.fillRect(0, 0, w, h); ['#8d6f62', '#6d7f86', '#94685f', '#77749a'].forEach((col, i) => { for (const s of [0, 1]) { const x = s ? 1200 - i * 110 - 230 + i * 20 : i * 110 - 30, t = 190 + i * 90, ww = 230 - i * 40; c.fillStyle = col; c.fillRect(x, t, ww, 800 - t); for (let y = t + 50; y < 700; y += 120 - i * 15) for (let u = 0; u < 2; u++) { c.fillStyle = (y + u * 7 + i) % 5 < 1 ? '#4c5a80' : '#ffdf9a'; c.fillRect(x + 35 + u * (ww * .42), y, 50 - i * 8, 56 - i * 8); } } });
    c.fillStyle = '#4b505a'; c.beginPath(); c.moveTo(520, 760); c.lineTo(680, 760); c.lineTo(1300, 1200); c.lineTo(-100, 1200); c.fill(); for (let i = 0; i < 26; i++) { c.fillStyle = ['#ffe9a8', '#ff5a4a', '#fff'][i % 3]; c.beginPath(); c.arc(30 + i * 46, 330 + 60 * Math.abs(Math.sin(i * .6)), 9, 0, 7); c.fill(); }
  });
  add(g, new THREE.PlaneGeometry(6, 6), flat('#fff', { map: out }), [-.25, 1.6, -5], { noInk: true }); box(g, [1.9, .1, 1.3], toon(CAR), [-.25, .86, -1.65], { rot: [.05, 0, 0] }); // the bonnet
  box(g, [2.4, .16, 1.2], '#d9d4ca', [-.25, 2.02, -.35]); for (const s of [-1, 1]) limb(g, [-.25 + s * .98, .95, -1.0], [-.25 + s * .72, 2.0, -.75], .06, dark); box(g, [.3, .1, .03], '#17181c', [.14, 1.82, -.7]);
  box(g, [2.4, .5, .5], dark, [-.25, .76, -.75]); add(g, new THREE.CylinderGeometry(.07, .07, 2.4, 20), '#3b3f4b', [-.25, 1.0, -.52], { rot: [0, 0, P2] }); box(g, [2.4, .02, .3], '#c9ced6', [-.25, .84, -.5]);
  box(g, [.41, .25, .03], '#0e1016', [-.02, 1.19, -.62], { rot: [-.08, 0, 0] }); quad(g, .385, .22, CLOCK, [-.02, 1.19, -.602], { rot: [-.08, 0, 0] }); g.pic = box(g, [.4, .302, .008], '#fffdf4', [-.46, 1.215, -.64], { rot: [-.12, .1, .03] }); quad(g.pic, .392, .295, DRAWING, [0, 0, .006]); g.torn = [-1, 1].map(s => add(g, new THREE.CylinderGeometry(.045, .045, .004, 3), '#fffdf4', [-.46 + s * .165, 1.342, -.645], { rot: [P2, s * .5, 0] })); [-1, 1].map(s => box(g, [.075, .028, .004], '#9fd6d2', [-.46 + s * .17, 1.36, -.632], { rot: [-.12, .1, s * .7], noInk: true })); /* tape and torn corners stay when the drawing is gone: a small clue */
  const w = group(g); w.position.set(.12, .82, -.28); w.rotation.x = -.5; add(w, new THREE.TorusGeometry(.2, .022, 12, 36), '#17181c', [0, 0, 0]); for (const a of [0, 2.1, 4.2]) limb(w, [0, 0, 0], [.19 * Math.sin(a), -.19 * Math.cos(a), 0], .016, '#17181c'); ball(w, .055, '#33363f', [0, 0, 0], { scale: [1, 1, .6] });
  let was; g.at = (place, time) => { if (was === place + time) return; was = place + time; out.redraw(place === 'bay'); CLOCK.redraw(...time.split(' ')); g.pic.visible = place === 'bay'; g.torn.forEach(m => m.visible = !g.pic.visible); }; return g;
}
