// "Ek Dabba Extra" (Mahindra Arav, Christmas 2026): people, the service centre, the SUV and the boxes.
// The building and the workshop follow the client's own reels ("Arav Mahindra Nov Reel 5" and "Nov Reel 6" in Drive); the board carries the dealer's own logo. The SUV is a cartoon: no badge, no model name, no plate.
import { THREE, HAIR, toon, flat, add, box, ball, cyl, limb, paint } from '../kit.js';
import { P2, set, group, quad, put } from '../look.js';
import { RED, INK, curls, kid, pine, suv, seat, jak, pen, say } from '../ek-seat/world.js';
import { gift, santa } from '../roz-paanch-baje/world.js';
export { gift, santa, pine, suv };
const LOGO = new Image(); LOGO.src = 'ek-dabba-extra/logo.png'; await LOGO.decode();
const lights = (g, x0, x1, y, z) => { for (let i = 0, n = Math.round((x1 - x0) / .3); i <= n; i++) ball(g, .042, flat(['#ffe9a8', '#ff5a4a', '#ffffff'][i % 3]), [x0 + i * .3, y - .1 * Math.abs(Math.sin(i * .785)), z], { noInk: true }); };
export const CAR = '#33557f';

/* ---------- people ---------- */
export const raju = g => { // mid thirties, short beard, maroon jacket over a grey tee
  const h = '#1f1a1b', p = put(g, { skin: '#b97f52', top: '#7d2a3a', legs: '#3c4456', hair: h, shoe: '#e8e6e0' }); curls(p, h, [[-.1, .23, .03, .08], [.02, .265, .03, .09], [.12, .22, .01, .075], [-.03, .28, -.07, .1]]);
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
const TAG = paint(300, 180, (c, w, h, s = 0) => { c.fillStyle = '#fffdf4'; c.fillRect(0, 0, 300, 180); c.strokeStyle = '#d6c9ad'; c.lineWidth = 6; c.strokeRect(8, 8, 284, 164); if (s) say(c, 'Raju', 150, 122, pen(120), RED); else { c.fillStyle = '#c9bfa8'; c.fillRect(50, 118, 200, 7); } });
export { TAG };
export const extra = g => { const b = gift(g, .4, .3, '#b98d5e', RED, [0, 0, 0]), t = box(b, [.2, .12, .008], '#fffdf4', [.02, .15, .215], { rot: [-.06, 0, -.06] }); quad(t, .196, .117, TAG, [0, 0, .006]); return b; }; // brown paper, red ribbon, an empty name tag
export const DRAWING = paint(850, 640, c => { // Guddi's drawing: the SUV, and Santa at the wheel is Papa
  c.fillStyle = '#fffdf4'; c.fillRect(0, 0, 850, 640); const L = (col, w = 12) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; };
  c.fillStyle = CAR; c.beginPath(); c.roundRect(120, 330, 610, 150, 30); c.fill(); L(CAR, 20); c.strokeRect(210, 190, 390, 145); for (const x of [250, 600]) { c.fillStyle = INK; c.beginPath(); c.arc(x, 490, 62, 0, 7); c.fill(); c.fillStyle = '#c9ced6'; c.beginPath(); c.arc(x, 490, 26, 0, 7); c.fill(); }
  c.fillStyle = '#b97f52'; c.beginPath(); c.arc(480, 265, 52, 0, 7); c.fill(); c.fillStyle = INK; for (const x of [462, 500]) { c.beginPath(); c.arc(x, 258, 7, 0, 7); c.fill(); } L(INK, 7); c.beginPath(); c.arc(481, 268, 24, .3, 2.8); c.stroke(); c.fillStyle = RED; c.beginPath(); c.moveTo(424, 226); c.lineTo(538, 226); c.lineTo(560, 118); c.fill(); L('#e9e2d2', 22); c.beginPath(); c.moveTo(424, 228); c.lineTo(538, 228); c.stroke(); c.fillStyle = '#e9e2d2'; c.beginPath(); c.arc(562, 116, 20, 0, 7); c.fill();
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
  for (const [z, rows] of [[-.72, [4, 4, 3]], [-1.12, [4, 4, 4]], [-1.52, [4, 4, 4]]]) rows.forEach((n, r) => { for (let i = 0; i < n; i++) { const [c, t] = cols[(i * 2 + r * 3 + g.gifts.length) % 5]; g.gifts.push(gift(g, .3 + .03 * ((i + r) % 2), .24, c, t, [(i - (n - 1) / 2) * .37, .74 + r * .27, z], .12 * Math.sin(i * 7 + r * 3 + z))); } });
  lights(g, -.7, .7, 1.98, -.62); return g;
}
