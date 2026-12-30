// "Kuch reh gaya" (M R Hyundai, New Year 2027): Papa, his daughter, the adviser, the old car and the showroom.
// The showroom follows the client's own reels ("MR hyundai Nov reel 1", "Dec Reel-5" in Drive): grey front, coral canopy, slate outside, cream walls, white curved desk. The old car is nobody's real model; the new one is the cartoon Creta.
import { THREE, HAIR, toon, flat, add, box, ball, cyl, limb, paint } from '../kit.js';
import { P2, set, group, quad, put } from '../look.js';
import { curls, hatch, seat, jak, say } from '../ek-seat/world.js';
import { creta, key, BLUE, SKY } from '../roz-paanch-baje/world.js';
import { sky, bulbs, bunting, house, clock } from '../newyear.js';
export { creta, key, BLUE, SKY, house }; export const CORAL = '#e8705c', MAROON = '#8e2440';
const LOGO = new Image(); LOGO.src = 'kuch-reh-gaya/logo.png'; await LOGO.decode();
const SIGN = col => paint(1800, 420, c => { const w = LOGO.width; c.drawImage(LOGO, 215, 0, 412, 232, 90, 70, 497, 280); c.drawImage(LOGO, 0, 340, w, 97, 660, 143, 1060, 122); c.globalCompositeOperation = 'source-in'; c.fillStyle = col; c.fillRect(0, 0, 1800, 420); }); // emblem and name side by side, as on the board

/* ---------- people ---------- */
export const papa = g => { // sixty, grey hair and moustache, bottle-green cardigan. p.specs('head' | 'eyes')
  const h = '#8f8c92', p = put(g, { skin: '#c4905f', top: '#2f5f4a', legs: '#6a6152', hair: h, moustache: true, shoe: '#4a382c' }), K = '#1d1c22'; curls(p, h, [[-.12, .19, .02, .07], [.12, .19, .02, .07], [0, .225, -.06, .1]]); limb(p.g, [0, 1.24, .17], [0, .84, .19], .013, '#1f4032'); for (const s of [-1, 1]) limb(p.g, [s * .1, 1.34, .1], [0, 1.18, .185], .026, '#f3ead6'); for (const y of [.95, 1.08]) ball(p.g, .016, '#f3d79a', [.03, y, .2]);
  const e = group(p.head); for (const s of [-1, 1]) { add(e, new THREE.TorusGeometry(.078, .011, 10, 32), K, [s * .083, 0, 0]); add(e, new THREE.CircleGeometry(.072, 28), flat('#dff1f7', { transparent: true, opacity: .35 }), [s * .083, 0, 0], { noInk: true }); limb(e, [s * .16, 0, -.01], [s * .185, -.01, -.15], .008, K); } box(e, [.03, .012, .012], K, [0, .015, 0]);
  p.specs = w => { if (w === 'eyes') { e.position.set(0, .025, .19); e.rotation.set(0, 0, 0); } else { e.position.set(0, .262, .13); e.rotation.set(-.72, 0, .05); } }; p.specs('head'); return p;
};
export const beti = g => { // late twenties, peach kurta, a long plait over the shoulder
  const h = '#2a1c1e', p = put(g, { skin: '#cf9a70', top: '#f0906e', legs: '#efe6d4', hair: h, shoe: '#7a5a48' }); curls(p, h, [[-.1, .22, .03, .08], [.03, .25, .03, .09], [.12, .2, .01, .07]]); for (let i = 0; i < 8; i++) ball(p.g, .062 - i * .003, h, [.17 + .02 * Math.sin(i), 1.5 - i * .075, .02 + Math.min(.19, i * .06)], { id: HAIR }); ball(p.g, .032, '#ffc527', [.18, .925, .2]);
  p.skirt = add(p.g, new THREE.CylinderGeometry(.18, .27, .42, 24), '#f0906e', [0, .74, 0], { scale: [1, 1, .85] }); cyl(p.g, .272, .275, .04, '#ffffff', [0, .55, 0], { scale: [1, 1, .85] }); for (const s of [-1, 1]) ball(p.head, .017, '#ffc527', [s * .185, -.07, .03]); return p;
};
export const adviser = g => { // white shirt, navy waistcoat, coral tie
  const h = '#1d1a1c', p = put(g, { skin: '#b07a4c', top: '#f4f4f1', legs: '#26324a', hair: h, shoe: '#1c1a1a' }); curls(p, h, [[-.09, .24, .03, .08], [.03, .275, .02, .09], [.12, .235, -.01, .08]]); add(p.g, new THREE.CapsuleGeometry(.222, .26, 8, 24), BLUE, [0, .965, 0], { scale: [1, 1, .8] }); for (const s of [-1, 1]) limb(p.g, [s * .14, 1.31, .06], [s * .05, 1.12, .175], .035, BLUE); limb(p.g, [0, 1.29, .14], [0, 1.08, .19], .024, CORAL); quad(p.g, .13, .07, paint(260, 140, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 260, 140); c.drawImage(LOGO, 215, 0, 412, 232, 45, 22, 170, 96); }), [.1, 1.0, .19], { rot: [0, .3, 0] }); return p;
};

/* ---------- the old car: seats inside, and a back door that opens. o.door(0..1) ---------- */
export function oldcar(g) {
  const c = hatch(g, MAROON); for (const [x, z] of [[-.34, -.1], [.34, -.1], [-.34, -.95], [.34, -.95]]) seat(c, x, z).position.y = .02; const d = group(c); d.position.set(.76, 0, .42); box(d, [.05, .5, .86], MAROON, [0, .72, -.43]); box(d, [.03, .04, .16], '#23252b', [.035, .86, -.7]); limb(d, [0, .97, -.03], [-.09, 1.68, -.12], .03, MAROON); limb(d, [0, .97, -.83], [-.09, 1.68, -.8], .03, MAROON); limb(d, [-.09, 1.68, -.12], [-.09, 1.68, -.8], .03, MAROON); d.visible = false; c.door = k => { d.visible = k > 0; d.rotation.y = -1.15 * k; }; return c;
}
export const ring = g => { // the old key ring: a worn leather tag, stitched, with a small smile scratched on it years ago
  const r = group(g); add(r, new THREE.TorusGeometry(.03, .005, 8, 24), '#c9ced6', [0, .02, 0]); const m = box(r, [.085, .12, .014], '#9a5a30', [0, -.065, 0]); quad(m, .083, .118, paint(340, 480, c => { c.fillStyle = '#a5632f'; c.fillRect(0, 0, 340, 480); c.strokeStyle = '#f0d9a8'; c.lineWidth = 9; c.setLineDash([26, 18]); c.strokeRect(24, 24, 292, 432); c.setLineDash([]); c.strokeStyle = '#5b3015'; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.arc(170, 245, 78, .35, 2.79); c.stroke(); for (const x of [128, 212]) { c.beginPath(); c.arc(x, 195, 5, 0, 7); c.stroke(); } }), [0, 0, .008]); return r;
};

/* ---------- the showroom from the road, an hour before closing ---------- */
const plant = (g, x, z, k = 1) => { const p = group(g); p.position.set(x, 0, z); p.scale.setScalar(k); cyl(p, .18, .14, .38, '#ffffff', [0, .19, 0]); for (let i = 0; i < 12; i++) { const a = i * 2.4, r = .2 + (i % 3) * .1; limb(p, [0, .38, 0], [r * Math.cos(a), .78 + (i % 4) * .1, r * Math.sin(a)], .026, ['#4f9a4a', '#3a7f43', '#6fb054'][i % 3]); } };
export function front() {
  const g = set(), F = -2.9, grey = '#b9bcbf'; sky(g, [[0, '#131c40'], [.6, '#3d3f78'], [.85, '#c0787a']]); box(g, [40, .1, 40], '#7d8287', [0, -.05, 0]); for (let i = -9; i < 10; i++) { box(g, [.02, .006, 14], '#686d72', [i * .8, .003, 2], { noInk: true }); box(g, [14, .006, .02], '#686d72', [0, .003, i * .8], { noInk: true }); } // slate slabs
  box(g, [8.4, .14, 4.4], '#d9d6cf', [0, .02, F - 2]); box(g, [8.4, 3.2, .1], '#efe3d0', [0, 1.6, F - 4]); box(g, [8.4, .1, 4], '#f4f2ee', [0, 3.2, F - 2]); for (const x of [-2.4, -.8, .8, 2.4]) box(g, [.9, .03, .3], flat('#fffaf0'), [x, 3.13, F - 1.4], { noInk: true });
  box(g, [8.6, 1.5, 4.4], grey, [0, 4.35, F - 1.9]); for (const x of [-2.86, 0, 2.86]) box(g, [.02, 1.5, .02], '#9da1a5', [x, 4.35, F + .31], { noInk: true }); quad(g, 3.5, .817, SIGN('#ffffff'), [0, 4.36, F + .34]);
  const can = box(g, [6.6, .07, 1.5], toon(CORAL), [0, 3.42, F + .95], { rot: [.16, 0, 0] }); for (const x of [-2.6, -1.3, 0, 1.3, 2.6]) limb(g, [x, 3.3, F + 1.62], [x, 3.95, F + .32], .018, '#d5dae0'); box(g, [6.6, .12, .05], '#c9503e', [0, 3.29, F + 1.69]); can.userData.id = .47; // the coral canopy on steel rods
  for (const s of [-1, 1]) box(g, [.5, 3.6, .5], grey, [s * 3.6, 1.8, F]); for (const x of [-2.45, 2.45]) { add(g, new THREE.PlaneGeometry(1.9, 3.1), flat('#a9cfe0', { transparent: true, opacity: .22 }), [x, 1.6, F + .02], { noInk: true }); } for (const x of [-3.35, -1.5, 1.5, 3.35]) box(g, [.06, 3.15, .07], '#8d9399', [x, 1.6, F]); box(g, [3.0, .5, .08], '#dfe3e6', [0, 2.92, F]); quad(g, 1.75, .408, SIGN(BLUE), [0, 2.92, F + .05]);
  bulbs(g, -3.2, 3.2, 3.16, F + 1.74, ['#ffe9a8', CORAL, '#ffffff']); bunting(g, 'HAPPY NEW YEAR', 2.9, [0, 2.62, F + .5], [BLUE, SKY, '#ffffff', CORAL], '#ffd24a');
  const a = creta(g, '#c8202c', true); a.position.set(-2.4, .08, F - 2.2); a.rotation.y = .6; const b = creta(g, '#f3f5f7', true); b.position.set(2.4, .08, F - 2.2); b.rotation.y = -.6; plant(g, -1.75, F + .7, .95); plant(g, 1.75, F + .7, .95); return g;
}
export function floor() { // inside: the white curved desk, the arches painting, black mats
  const g = set(), z = -3.6; box(g, [14, .1, 12], '#ddd8ce', [0, -.05, 0]); for (let i = -6; i < 7; i++) { box(g, [.012, .006, 12], '#c8c2b5', [i * 1.0, .003, 0], { noInk: true }); box(g, [14, .006, .012], '#c8c2b5', [0, .003, i * 1.0], { noInk: true }); } box(g, [14, 5, .1], '#f3e8d8', [0, 2.5, z]); box(g, [14, .1, 12], '#faf7f2', [0, 4.7, 0]); for (const x of [-1.8, 0, 1.8]) box(g, [1.0, .04, .3], flat('#fffaf0'), [x, 4.64, -1.4], { noInk: true });
  box(g, [2.9, 1.0, .08], '#ffffff', [0, 3.1, z + .08]); quad(g, 2.7, .63, SIGN(BLUE), [0, 3.1, z + .13]); bulbs(g, -1.5, 1.5, 3.82, z + .12, ['#ffe9a8', CORAL, '#ffffff']);
  g.clock = clock(g, [1.95, 3.15, z + .09], .3, BLUE); box(g, [1.0, .72, .05], '#4a2f22', [-2.1, 3.1, z + .08]); quad(g, .92, .64, paint(920, 640, c => { c.fillStyle = '#6b3a26'; c.fillRect(0, 0, 920, 640); for (let i = 0; i < 4; i++) { const w = 860 - i * 210, x = 460 - w / 2; c.fillStyle = ['#8d4c30', '#b0663d', '#d08a52', '#f3d9a4'][i]; c.beginPath(); c.moveTo(x, 640); c.lineTo(x, 300 + i * 20); c.quadraticCurveTo(460, 40 + i * 95, x + w, 300 + i * 20); c.lineTo(x + w, 640); c.fill(); } }), [-2.1, 3.1, z + .11]);
  const d = group(g); d.position.set(0, 0, -1.7); add(d, new THREE.CylinderGeometry(1.25, 1.1, 1.0, 48, 1, false, -1.0, 2.0), toon('#ffffff', { side: THREE.DoubleSide }), [0, .5, -1.0]); add(d, new THREE.CylinderGeometry(1.33, 1.33, .06, 48, 1, false, -1.05, 2.1), toon('#e8e4dc', { side: THREE.DoubleSide }), [0, 1.03, -1.0]); box(d, [1.9, .05, .6], '#e8e4dc', [0, 1.02, -.25]);
  for (const s of [-1, 1]) { box(g, [2.1, .012, 4.6], '#33363b', [s * 2.6, .006, -.6]); const c = creta(g, s < 0 ? '#c8202c' : '#f3f5f7', true); c.position.set(s * 2.75, 0, -.9); c.rotation.y = -s * .5; } plant(g, -1.55, -2.5, 1); plant(g, 1.55, -2.5, 1); return g;
}
