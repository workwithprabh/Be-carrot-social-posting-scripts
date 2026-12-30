// "Barah baje se pehle" (Dee Emm Hyundai, New Year 2027). Neha, the Sharmas, the showroom and the Creta come from "Roz Paanch Baje"; new here: the envelope, the form and the learner's L.
import { toon, add, ball, box, limb, paint, THREE } from '../kit.js';
import { group, put, quad } from '../look.js';
import { curls, jak, pen, say, INK } from '../ek-seat/world.js';
import { BLUE, SKY } from '../roz-paanch-baje/world.js';
export * from '../roz-paanch-baje/world.js';
export const FORM = paint(800, 1040, c => { // no school's name: the form is made up
  c.fillStyle = '#ffffff'; c.fillRect(0, 0, 800, 1040); c.fillStyle = BLUE; c.fillRect(0, 0, 800, 190); say(c, 'DRIVING', 400, 88, jak(86), '#fff'); say(c, 'LESSONS', 400, 168, jak(86), '#fff');
  say(c, 'Naam', 60, 290, jak(54), '#5f6b77', 'left'); c.strokeStyle = SKY; c.lineWidth = 8; c.strokeRect(56, 316, 688, 220); say(c, 'Neha', 400, 492, pen(230), '#2a4fb0');
  say(c, 'Seat', 60, 640, jak(54), '#5f6b77', 'left'); c.fillStyle = SKY; c.fillRect(56, 668, 74, 74); c.strokeStyle = '#fff'; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(72, 706); c.lineTo(90, 725); c.lineTo(116, 686); c.stroke(); say(c, 'Driver seat', 160, 726, jak(68), INK, 'left'); c.fillStyle = '#cfd8e0'; for (const [y, w] of [[820, 688], [876, 600], [932, 650]]) c.fillRect(56, y, w, 20);
});
export const form = (g, w = .34) => { const m = box(g, [w, w * 1.3, .006], '#ffffff', [0, 0, 0]); quad(m, w * .985, w * 1.285, FORM, [0, 0, .004]); return m; };
export const envelope = (g, w = .4) => { // e.open(0..1) lifts the flap
  const e = group(g), h = w * .64, c = '#f0d9a8'; box(e, [w, h, .012], c, [0, 0, 0]); quad(e, w * .98, h * .98, paint(600, 384, x => { x.strokeStyle = '#d3b77c'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 384); x.lineTo(300, 190); x.lineTo(600, 384); x.stroke(); say(x, 'Neha', 300, 340, pen(120), BLUE); }), [0, 0, .008]);
  const f = group(e); f.position.set(0, h / 2, .008); const s = new THREE.Shape([[-w / 2, 0], [w / 2, 0], [0, -h * .56]].map(a => new THREE.Vector2(...a))); add(f, new THREE.ShapeGeometry(s), toon('#e4c88c', { side: THREE.DoubleSide }), [0, 0, 0]); add(f, new THREE.CircleGeometry(w * .06, 24), toon(SKY, { side: THREE.DoubleSide }), [0, -h * .5, .003]); e.open = k => f.rotation.x = -2.9 * k; return e;
};
export const learner = (car, z = 2.3, y = .95, x = .42) => { const m = box(car, [.22, .22, .012], '#ffffff', [x, y, z]); quad(m, .21, .21, paint(200, 200, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 200, 200); say(c, 'L', 104, 168, jak(188), '#e0202c'); }), [0, 0, .008]); return m; };
export const girl = (g, { top, skin = '#d6a37a', hair = '#2a1d1c', tie }) => { const p = put(g, { skin, top, legs: '#3a4052', hair, shoe: '#5b3d30' }); curls(p, hair, [[-.1, .22, .03, .085], [.02, .26, .03, .095], [.12, .21, .01, .075]]); for (const s of [-1, 1]) { limb(p.head, [s * .15, .1, -.08], [s * .175, -.2, -.06], .06, hair); ball(p.head, .016, '#ffc527', [s * .185, -.07, .03]); } if (tie) limb(p.g, [0, 1.3, .14], [0, .98, .165], .026, tie); return p; }; // a customer, and a colleague in the showroom's sky blue
