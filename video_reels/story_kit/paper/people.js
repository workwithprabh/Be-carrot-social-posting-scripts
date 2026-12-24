// Paper people in profile, facing right. Units: centimetres of a real person; 1 cm = 1 mm in the box.
import * as THREE from 'three';
import { sheet } from './paper.js';
export const CM = .001;
export const curve = (x, p, close = true) => { const n = p.length, g = i => p[close ? (i + n) % n : Math.max(0, Math.min(n - 1, i))]; x.beginPath(); x.moveTo(...p[0]); for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; x.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]); } if (close) x.closePath(); };
// one cut piece: box [x0,y0,x1,y1] in cm, pivot [ax,ay] in cm; it is placed so that the pivot is the mesh origin
export function piece(U, box, pivot, col, draw, o = {}) {
  const [x0, y0, x1, y1] = box, w = x1 - x0, h = y1 - y0, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, wrap = f => f && (x => { x.save(); x.scale(CM, CM); x.translate(-mx, -my); x.fillStyle = x.strokeStyle = f === o.glowDraw ? '#fff' : col; x.lineCap = x.lineJoin = 'round'; f(x); x.restore(); });
  const m = sheet({ U, trans: .04, ppm: 7000, finish: { rim: .28, rimPx: 3, under: .3, underPx: 3 }, ...o, w: w * CM, h: h * CM, ax: (pivot[0] - mx) * CM, ay: (pivot[1] - my) * CM, draw: wrap(draw), glowDraw: wrap(o.glowDraw) });
  m.position.set(0, 0, 0); return m;
}
const at = (parent, m, x, y, z = 0) => { parent.add(m); m.position.set(x * CM, y * CM, z * CM); return m; };
const taper = (x, a, b, ra, rb) => { const t = Math.atan2(b[1] - a[1], b[0] - a[0]); x.beginPath(); x.arc(a[0], a[1], ra, t + Math.PI / 2, t - Math.PI / 2); x.arc(b[0], b[1], rb, t - Math.PI / 2, t + Math.PI / 2); x.closePath(); x.fill(); };
const limb = (U, len, ra, rb, col, o) => piece(U, [-ra - 2, -len - rb - 2, ra + 2, ra + 2], [0, 0], col, x => taper(x, [0, 0], [0, -len], ra, rb), o);

export const TIFFIN = [22, 27]; // width, height without the handle
export function tiffin(U) { // the only thing with colour: a paper lantern shaped like a tiffin
  const [w, h] = TIFFIN, g = new THREE.Group(), body = x => { for (let i = 0; i < 3; i++) { x.beginPath(); x.roundRect(-w / 2, i * 8.4, w, 7.6, 1.6); x.fill(); } x.beginPath(); x.moveTo(-w / 2, 25.4); x.quadraticCurveTo(-w / 2 + 1, 29.5, -4, 30); x.lineTo(4, 30); x.quadraticCurveTo(w / 2 - 1, 29.5, w / 2, 25.4); x.closePath(); x.fill(); };
  const m = piece(U, [-15, -2, 15, 42], [0, 0], '#c98a12', x => { body(x); }, { shadow: false, glow: 1, glowCol: '#ffc000', glowRes: 1, trans: 0, glowDraw: x => { x.fillStyle = '#b8b8b8'; body(x); const gr = x.createRadialGradient(0, 14, 1, 0, 14, 17); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.globalCompositeOperation = 'source-atop'; x.fillStyle = gr; x.fillRect(-15, -2, 30, 44); } });
  const frame = piece(U, [-15, -2, 15, 42], [0, 0], '#2a1c08', x => { x.lineWidth = 1.3; x.beginPath(); x.moveTo(-w / 2 - .6, 0); x.lineTo(-w / 2 - .6, 30); x.quadraticCurveTo(-w / 2, 39, 0, 39); x.quadraticCurveTo(w / 2, 39, w / 2 + .6, 30); x.lineTo(w / 2 + .6, 0); x.stroke(); x.fillRect(-w / 2 - 1, -1.2, w + 2, 1.8); }, { shadow: false });
  g.add(m, frame); frame.position.z = .0006; const l = new THREE.PointLight('#ffbe4a', 0, .42, 1.6); l.position.set(0, .016, .022); g.add(l);
  g.lit = k => { m.material.emissiveIntensity = 1.05 * k; l.intensity = .0125 * k; }; g.lit(1); return g;
}

// faces: skull centre is [0,0]; the front of the face looks to +x
const FACE = { rohan: [[-3, 12], [5, 11.4], [9.2, 7.6], [10, 4.4], [9.3, 2.4], [11.4, -.4], [13.4, -2.7], [12.2, -4], [10, -4.2], [10.9, -5.6], [9.9, -6.6], [10.4, -7.9], [8.9, -9.2], [9.4, -11.3], [7.4, -13], [3.2, -12], [0, -9.4], [-1.2, -15], [-1, -21], [-10, -21], [-9.4, -13], [-10.8, -6], [-11.4, 2], [-8.6, 9]],
  papa: [[-3, 12.2], [5, 11.6], [9.4, 7.8], [10.6, 4.8], [9.5, 2.6], [11.8, -.4], [14.3, -3], [13, -4.6], [10.2, -4.6], [11, -6], [10, -7], [10.4, -8.3], [8.8, -9.4], [9.6, -11.6], [7.6, -13.8], [3, -14.2], [.6, -12], [0, -16], [.4, -21], [-10.4, -21], [-9.8, -13], [-11, -6], [-11.4, 2], [-8.6, 9]] };
function head(U, who, skin) {
  const g = new THREE.Group(), papa = who === 'papa';
  at(g, piece(U, [-16, -23, 18, 18], [0, 0], skin, x => { curve(x, FACE[who]); x.fill(); x.save(); x.globalCompositeOperation = 'destination-out'; x.lineWidth = .7; x.beginPath(); x.arc(-1.6, -1.4, 2.5, -1.2, 2.6); x.stroke(); x.beginPath(); x.moveTo(10.4, papa ? -7 : -6.6); x.lineTo(7.2, papa ? -7.8 : -7.3); x.stroke(); x.restore(); }), 0, 0);
  const eye = at(g, piece(U, [2, -3, 12, 5], [6.6, 1.2], '#f3e6c8', x => { x.beginPath(); x.moveTo(4.1, 1); x.quadraticCurveTo(6.8, 3.6, 9.1, 1.9); x.quadraticCurveTo(8.8, -.6, 6.8, -.7); x.quadraticCurveTo(5, -.4, 4.1, 1); x.fill(); }, { finish: { rim: 0, under: 0, grain: false } }), 6.6, 1.2, .5);
  const pupil = at(g, piece(U, [-2, -2, 2, 2], [0, 0], '#0f0c0a', x => { x.beginPath(); x.ellipse(0, 0, .95, 1.35, 0, 0, 7); x.fill(); }, { finish: { rim: 0, under: 0 }, shadow: false }), 7.9, 1.2, .8);
  const brow = at(g, piece(U, [1, 3, 13, 9], [7, 5.2], papa ? '#8d877c' : '#0d0b0a', x => { curve(x, [[3.2, 5], [6.4, 6.5], [10.3, 5.6], [10.1, 4.5], [6.4, 5.1], [3.3, 4.2]]); x.fill(); }), 7, 5.2, .8);
  if (papa) {
    at(g, piece(U, [-16, -10, 14, 18], [0, 0], '#a39c8f', x => { curve(x, [[7.8, 9.4], [4.4, 14.4], [-3, 15.6], [-10, 12.2], [-13.4, 4.6], [-12.4, -5.6], [-9.6, -9], [-8.4, -5], [-6, -2.4], [-4, 1], [-1.6, 2.6], [-.6, 6], [3.4, 7.8]]); x.fill(); x.globalCompositeOperation = 'destination-out'; x.lineWidth = .35; for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(-2, 1, 8 + i * 1.4, 1.9 + i * .1, 2.9 + i * .06); x.stroke(); } }), 0, 0, .9);
    at(g, piece(U, [3, -10, 18, 0], [0, 0], '#a39c8f', x => { curve(x, [[12.6, -4.4], [13.6, -6], [12.4, -7.4], [9.4, -7.6], [6.2, -9.4], [6.4, -7], [9, -4.6]]); x.fill(); }), 0, 0, 1);
    at(g, piece(U, [-6, -5, 14, 8], [0, 0], '#0d0b0a', x => { x.lineWidth = 1; x.beginPath(); x.ellipse(7, 1.2, 3.7, 4, 0, 0, 7); x.stroke(); x.beginPath(); x.moveTo(3.3, 2); x.lineTo(-2.6, 1.8); x.lineTo(-3.6, 0); x.stroke(); }, { shadow: false }), 0, 0, 1.3);
  } else at(g, piece(U, [-18, -14, 16, 22], [0, 0], '#14100e', x => { curve(x, [[10.4, 6.4], [12.4, 10], [9.8, 12.6], [9.4, 15.8], [5, 16], [2.4, 18.6], [-2, 16.8], [-6, 17.8], [-8.6, 14.4], [-12.6, 13.4], [-12.8, 8.8], [-15.2, 5.4], [-13.2, 1.6], [-14.4, -3], [-11.8, -6], [-11.6, -10], [-8.6, -9.4], [-7.4, -5], [-4.6, -3.4], [-4, 1.6], [-1.4, 3], [-.4, 6.6], [3, 6.2], [5.2, 8.4], [8, 6.6]]); x.fill(); }), 0, 0, .9);
  g.scale.setScalar(1.22); g.face = ({ brow: b = 0, wide = 0, look = 0 }) => { brow.rotation.z = b * .5; brow.position.y = (5.2 + wide * 1.5 + b * .4) * CM; eye.scale.y = 1 + wide * .5; pupil.position.x = (7.7 + look * .5) * CM; pupil.position.y = (1.2 + wide * .15) * CM; }; return g;
}
export function person(U, who, { skin, shirt, trousers }) {
  const g = new THREE.Group(), papa = who === 'papa', shoe = '#0d0b0a', far = { finish: { rim: .12, under: .4 } };
  const leg = (z, o) => { const hip = new THREE.Group(), shin = limb(U, 40, 5.6, 4, trousers, o), foot = piece(U, [-7, -5, 20, 7], [0, 0], shoe, x => { curve(x, [[-5, 4], [4.5, 4], [9, 1], [16, -.6], [17, -3.6], [-5, -3.8]]); x.fill(); }, o); at(hip, limb(U, 40, papa ? 8.6 : 7.4, 5.8, trousers, o), 0, 0); at(hip, shin, 0, -40, -.4); shin.add(foot); foot.position.set(0, -41 * CM, -.0003); at(g, hip, 0, 0, z); return { hip, shin, foot }; };
  const arm = (z, o) => { const up = new THREE.Group(), fore = new THREE.Group(); at(up, limb(U, 25, papa ? 6.4 : 5.6, 4.6, shirt, o), 0, 0); at(fore, limb(U, 21, 4.6, 3.4, shirt, o), 0, 0); at(fore, piece(U, [-6, -9, 6, 4], [0, 0], skin, x => { curve(x, [[-2.6, 1], [-3.4, -4], [-1.6, -7.4], [2.2, -7], [3.6, -3.4], [2.8, 1]]); x.fill(); }, o), 0, -22.5, .3); at(up, fore, 0, -25, .4); at(torso, up, 0, 50, z); return { up, fore }; };
  const torso = new THREE.Group(); at(g, torso, 0, 0, 1.4);
  const legs = [leg(-3, far), leg(papa ? 2.4 : .7)];
  at(torso, piece(U, [-20, -8, 24, 66], [0, 0], shirt, x => { curve(x, papa ? [[-12, -5], [-13.4, 10], [-14.6, 30], [-11.6, 48], [-5, 57], [3, 57.6], [8.4, 53], [13, 40], [17, 22], [16.6, 6], [13, -5]] : [[-9.6, -5], [-9, 12], [-10.6, 32], [-9.6, 48], [-4, 56.6], [3, 57], [7.6, 52], [11, 38], [9.8, 18], [10, -5]]); x.fill(); x.save(); x.globalCompositeOperation = 'source-atop'; x.strokeStyle = 'rgba(0,0,0,.4)'; x.lineWidth = .7; x.beginPath(); x.moveTo(papa ? 5 : 4, 54); x.quadraticCurveTo(papa ? 16 : 10, 30, papa ? 13 : 8, -4); x.stroke(); x.restore(); }), 0, 0);
  if (papa) at(torso, piece(U, [0, 20, 16, 46], [0, 0], shirt, x => { x.fillRect(4, 26, 8, 10); x.fillStyle = '#17130f'; x.fillRect(9, 31, 1.3, 9); }, { finish: { rim: .5, under: .5 } }), 0, 0, .5);
  const neck = new THREE.Group(); at(torso, neck, papa ? -1 : -1, 55, -.5); const hd = head(U, who, skin); at(neck, hd, 5, 19); // the head turns about the base of the neck
  at(torso, piece(U, [-14, 46, 16, 66], [0, 0], shirt, x => { curve(x, [[-7.6, 53], [-6, 61], [1, 58.5], [7.6, 59], [9.4, 53], [4, 50.5]]); x.fill(); }, { finish: { rim: .6, under: .5 } }), 0, 0, .9);
  const arms = [arm(-2.4, far), arm(2.6)]; g.scale.setScalar(1);
  const mats = []; g.traverse(o => o.isMesh && mats.push([o.material.color, o.material.color.clone()]));
  // 0 = a black cut-out, 1 = the real colours of the paper
  g.shade = k => mats.forEach(([c, c0]) => c.copy(c0).multiplyScalar(k));
  return Object.assign(g, { torso, neck, hd, legs, arms, face: hd.face });
}
// a hand reaches [x,y] cm, measured from the hip (two-bone arm)
export function reach(p, i, x, y) {
  const a = 25, b = 25, r = p.torso.rotation.z, sx = -50 * Math.sin(r), sy = 50 * Math.cos(r), dx = x - sx, dy = y - sy, d = Math.min(a + b - .5, Math.hypot(dx, dy)), dir = Math.atan2(dy, dx) + Math.PI / 2, A = Math.acos((d * d + a * a - b * b) / (2 * a * d)), B = Math.acos((a * a + b * b - d * d) / (2 * a * b));
  p.arms[i].up.rotation.z = dir - A - r; p.arms[i].fore.rotation.z = Math.PI - B;
}
