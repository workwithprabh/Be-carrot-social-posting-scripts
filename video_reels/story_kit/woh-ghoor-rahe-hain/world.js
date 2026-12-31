// "Woh uncle ghoor rahe hain" (Dee Emm Hyundai, New Year 2027): a night jam in Gurgaon, the Vermas and Vikas, the service adviser. The Creta comes from "Roz Paanch Baje"; the other cars are nobody's real model.
import { THREE, toon, flat, add, box, ball, cyl, limb, paint } from '../kit.js';
import { P2, R, set, group, quad, put, mix } from '../look.js';
import { curls, kid, dadi as gran, suv, hatch, slab, jak, say, INK } from '../ek-seat/world.js';
import { BLUE, SKY, creta, belt } from '../roz-paanch-baje/world.js';
import { sky, rockets } from '../newyear.js';
export { BLUE, SKY, belt }; export const SKIN = '#b87d50';

/* ---------- people: all new ---------- */
export const papa = g => { // Verma ji: rust blazer over a cream shirt, side parting, stubble
  const h = '#2a2224', p = put(g, { skin: '#c99365', top: '#b5502f', legs: '#3a3f4c', hair: h, shoe: '#2b2622' }); curls(p, h, [[-.12, .2, .04, .065], [-.02, .235, .05, .085], [.09, .24, .03, .09], [0, .25, -.07, .1]]);
  for (const s of [-1, 1]) { limb(p.g, [s * .015, 1.2, .172], [s * .075, 1.345, .105], .026, '#fbf1dc'); limb(p.g, [s * .03, 1.12, .18], [s * .115, 1.33, .1], .02, '#8f3b20'); } ball(p.head, .02, '#8d8a90', [-.165, .04, .03], { scale: [.5, 1.6, 1.2] }); return p;
};
export const dadi = g => { const p = gran(g, { shawl: '#f0c24a', saree: '#3f8f6b', edge: '#f0c24a', top: '#2f6b50' }); return p; };
export const pihu = g => { const p = kid(g, { top: '#e8589a', girl: SKY, skin: '#d09b70' }); p.hat = add(p.head, new THREE.ConeGeometry(.13, .32, 20), '#ffc527', [0, .42, -.02], { rot: [-.06, 0, .1] }); ball(p.head, .04, '#ffffff', [-.02, .59, -.03]); return p; };
const LINE = paint(900, 330, c => { c.fillStyle = BLUE; c.fillRect(0, 0, 900, 330); say(c, 'Dee Emm Hyundai', 450, 128, jak(100), '#fff'); c.fillStyle = SKY; c.beginPath(); c.roundRect(190, 180, 520, 120, 26); c.fill(); say(c, 'SERVICE', 450, 272, jak(92), '#fff'); });
export const vikas = g => { // late twenties, navy service jacket with sky-blue shoulders, short beard
  const h = '#1b181a', p = put(g, { skin: SKIN, top: BLUE, legs: '#39404f', hair: h, shoe: '#1c1a1a' }); curls(p, h, [[-.11, .22, .04, .08], [0, .265, .05, .095], [.11, .23, .02, .08]]);
  for (const s of [-1, 1]) { limb(p.g, [s * .11, 1.335, .02], [s * .22, 1.27, .01], .062, SKY); limb(p.g, [s * .02, 1.27, .165], [s * .085, 1.345, .1], .022, SKY); } limb(p.g, [0, 1.0, .18], [0, .8, .178], .008, '#e8edf2');
  const n = quad(p.g, .34, .125, LINE, [0, 1.09, .212]), b = quad(p.g, .36, .132, LINE, [0, 1.1, -.19], { rot: [0, Math.PI, 0] }); p.sign = on => n.visible = b.visible = on; return p; // off until the story says what his jacket reads
};

/* ---------- cars: lamps can go dark, flicker and flash ---------- */
const HALO = paint(256, 256, c => { const q = c.createRadialGradient(128, 128, 0, 128, 128, 128); q.addColorStop(0, 'rgba(255,253,244,1)'); q.addColorStop(.3, 'rgba(255,250,236,.42)'); q.addColorStop(1, 'rgba(255,250,236,0)'); c.fillStyle = q; c.fillRect(0, 0, 256, 256); });
const DIM = new THREE.Color('#5d6066');
const lit = (car, x, y, z, r = .36) => { // car.lamps(0..1.6)
  const lamps = []; car.traverse(m => { if (m.isMesh && m.material.isMeshBasicMaterial && !m.material.map && m.position.z > z - .15 && m.position.y > .5) { m.material = m.material.clone(); lamps.push([m.material, m.material.color.clone()]); } });
  const halos = [-1, 1].map(s => { const h = quad(car, 1, 1, HALO, [s * x, y, z + .12]); h.material.blending = THREE.AdditiveBlending; h.material.depthWrite = false; return h; });
  car.lamps = k => { lamps.forEach(([m, c]) => m.color.copy(DIM).lerp(c, Math.min(1, k))); halos.forEach(h => { h.scale.setScalar(r * 2 * (.55 + .45 * k)); h.material.opacity = Math.min(1, k * .7); h.visible = k > .02; }); }; car.lamps(1); return car;
};
export const mine4 = (g, color, closed) => { // the Creta, with a bonnet that opens on a battery
  const c = lit(creta(g, color, closed), .72, .82, 2.2), bay = group(c), body = toon(color);
  box(bay, [1.44, .06, 1.08], '#23262d', [0, 1.13, 1.5]); box(bay, [.62, .1, .5], '#4a505c', [-.3, 1.2, 1.42]); box(bay, [.5, .03, .06], '#c3c8cf', [-.3, 1.26, 1.42]); cyl(bay, .07, .07, .06, SKY, [-.52, 1.18, 1.82]); cyl(bay, .055, .055, .06, '#ffc527', [-.1, 1.18, 1.84]);
  const b = c.battery = group(bay); b.position.set(.4, 1.16, 1.5); box(b, [.42, .22, .3], '#2b2e37', [0, .08, 0]); box(b, [.43, .05, .31], '#3f7fc4', [0, .17, 0]); quad(b, .22, .075, paint(300, 100, x => say(x, '12V', 150, 82, jak(86), '#fff')), [0, .1, .152]);
  for (const [s, col] of [[-1, '#22252c'], [1, '#d9342b']]) { cyl(b, .026, .026, .07, '#c3c8cf', [s * .13, .22, .02]); }
  limb(b, [-.13, .25, .02], [-.13, .25, -.1], .024, '#22252c'); limb(b, [-.13, .25, -.1], [-.1, .02, -.3], .02, '#22252c');
  const w = b.wire = group(b); w.position.set(.13, .25, .02); add(w, new THREE.TorusGeometry(.036, .014, 8, 20), '#d9342b', [0, 0, 0], { rot: [P2, 0, 0] }); ball(w, .02, '#d5d9df', [.05, 0, 0]); limb(w, [0, 0, -.03], [.02, .01, -.12], .022, '#d9342b'); limb(w, [.02, .01, -.12], [.05, -.2, -.3], .02, '#d9342b');
  b.loose = k => { w.position.y = .25 + .055 * k; w.rotation.set(0, .25 * k, .35 * k); };
  const lid = group(c); lid.position.set(0, 1.16, .95); slab(lid, [[0, 0], [0, .05], [1.02, .02], [1.1, -.03], [1.08, -.06]], 1.5, body); quad(lid, 1.3, .95, paint(130, 95, x => { x.fillStyle = '#3a3f4a'; x.fillRect(0, 0, 130, 95); x.fillStyle = '#4a505c'; for (const a of [14, 50, 86]) x.fillRect(a, 12, 30, 70); }), [0, -.075, .52], { rot: [P2, 0, 0] });
  const rod = limb(c, [-.6, 1.12, 1.9], [-.6, 1.86, 1.42], .012, '#c3c8cf');
  c.bonnet = k => { lid.visible = bay.visible = k > .01; rod.visible = k > .95; lid.rotation.x = -1.12 * k; }; c.bonnet(0); return c;
};
export const cake = g => { // white and blue, 2027 on top
  const c = group(g); cyl(c, .24, .24, .012, '#d5d9df', [0, 0, 0]); cyl(c, .185, .185, .13, '#fff6ee', [0, .07, 0]); cyl(c, .188, .188, .03, SKY, [0, .03, 0]); for (let i = 0; i < 12; i++) ball(c, .026, i % 2 ? '#ffffff' : '#ff8fb8', [.16 * Math.cos(i * .5236), .145, .16 * Math.sin(i * .5236)]);
  quad(c, .3, .13, paint(420, 180, x => { x.lineJoin = 'round'; x.lineWidth = 26; x.strokeStyle = '#fff'; x.font = jak(150); x.textAlign = 'center'; x.strokeText('2027', 210, 148); say(x, '2027', 210, 148, jak(150), BLUE); }), [0, .225, .04]); for (const s of [-1, 1]) limb(c, [s * .1, .12, .03], [s * .1, .19, .03], .006, '#c3c8cf'); return c;
};
export const spanner = g => { const s = group(g); box(s, [.032, .2, .012], '#d5d9df', [0, 0, 0]); for (const y of [-.12, .12]) { add(s, new THREE.TorusGeometry(.028, .013, 8, 20, 4.7), '#d5d9df', [0, y, 0], { rot: [0, 0, y > 0 ? 2.3 : -.8] }); } return s; };
export const mirror = g => { // his mirror, bigger than a real one, with his eyes in it. m.look(x, y)
  const m = group(g); box(m, [.8, .27, .05], '#1d1f24', [0, 0, 0]); quad(m, .74, .215, paint(740, 215, c => { c.fillStyle = '#c4905f'; c.fillRect(0, 0, 740, 215); c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.moveTo(60, 0); c.lineTo(150, 0); c.lineTo(60, 215); c.lineTo(-30, 215); c.fill(); c.fillStyle = '#1b181a'; for (const s of [-1, 1]) { c.save(); c.translate(370 + s * 120, 38); c.rotate(s * -.12); c.fillRect(-72, -16, 144, 30); c.restore(); } }), [0, 0, .03]);
  const eyes = [-1, 1].map(s => { ball(m, .068, '#fbfbf4', [s * .12, -.015, .04], { scale: [1, 1, .4] }); return ball(m, .029, flat('#15151d'), [s * .12, -.015, .07], { noInk: true, scale: [1, 1, .4] }); }); m.look = (x, y) => eyes.forEach((e, i) => e.position.set((i ? 1 : -1) * .12 + .03 * x, -.015 + .03 * y, .07)); limb(m, [0, .12, 0], [0, .24, .02], .018, '#1d1f24'); return m;
};

/* ---------- the road. g.time('11:40'), g.jam(k) = everyone's lamps, g.fire(i, k) ---------- */
export function road(back) { // back: the same road, looking at the cars' tail lamps
  const g = set(); sky(g, [[0, '#0b1230'], [.5, '#1f2a5c'], [.78, '#4b3f78'], [1, '#7a5577']], -30).scale.set(1.8, 1.4, 1); box(g, [60, .1, 70], '#454a5a', [0, -.05, -8]);
  for (const x of [-4.05, -1.35, 1.35, 4.05]) for (let z = 8; z > -30; z -= 2.6) box(g, [.09, .006, 1.3], '#dfe3ea', [x, .005, z], { noInk: true });
  for (const s of [-1, 1]) { box(g, [.35, .28, 70], '#b9bcc6', [s * 6.2, .14, -8]); box(g, [6, .1, 70], '#5a5f70', [s * 9.4, .04, -8]); }
  const cols = ['#2f3a63', '#3a4472', '#28325a', '#454071']; for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1, w = 3.2 + 1.6 * R(i), h = 7 + 9 * R(i + 20), x = s * (i < 8 ? 9 + 1.2 * (i % 3) : 2.2 + 3.4 * (i % 4 > 1)), z = i < 8 ? -4 - 3.2 * i : -25 - .5 * i; // towers with lit windows
    box(g, [w, h, 3], cols[i % 4], [x, h / 2, z]); quad(g, w * .9, h * .94, paint(200, 420, c => { for (let a = 0; a < 5; a++) for (let b = 0; b < 12; b++) { c.fillStyle = R(i * 70 + a * 13 + b) > .5 ? ['#ffe3a0', '#ffd27a', '#cfe6ff'][(a + b + i) % 3] : 'rgba(10,16,40,.5)'; c.fillRect(8 + a * 39, 10 + b * 34, 26, 20); } }), [x, h / 2, z + 1.52]); if (i < 4) quad(g, 2.8, h * .94, paint(200, 420, c => { for (let a = 0; a < 4; a++) for (let b = 0; b < 12; b++) { c.fillStyle = R(i * 31 + a * 7 + b) > .5 ? '#ffd88a' : 'rgba(10,16,40,.5)'; c.fillRect(14 + a * 48, 10 + b * 34, 28, 20); } }), [x - s * (w / 2 + .1), h / 2, z], { rot: [0, -s * P2, 0] }); }
  for (const s of [-1, 1]) for (const z of [1, -7, -15]) { limb(g, [s * 6.2, .2, z], [s * 6.2, 6.4, z], .06, '#8d93a3'); limb(g, [s * 6.2, 6.4, z], [s * 5, 6.7, z], .045, '#8d93a3'); ball(g, .16, flat('#ffe2a0'), [s * 4.9, 6.62, z], { scale: [1.8, .6, 1], noInk: true }); const h = quad(g, 2, 2, HALO, [s * 4.9, 6.6, z + .1]); h.material.blending = THREE.AdditiveBlending; h.material.depthWrite = false; h.material.opacity = .5; }
  for (const s of [-1, 1]) limb(g, [s * 5.9, 0, -8], [s * 5.9, 6.2, -8], .12, '#9aa0ae'); limb(g, [-5.9, 6.0, -8], [5.9, 6.0, -8], .1, '#9aa0ae'); // the gantry with the clock
  const led = paint(900, 330, (c, w, h, s = '11:40') => { c.fillStyle = '#0c0f16'; c.fillRect(0, 0, 900, 330); say(c, s, 450, 278, jak(300), '#ffc23a'); }); box(g, [4.1, 1.6, .18], '#22262f', [0, 5.6, -7.8]); quad(g, 3.9, 1.43, led, [0, 5.6, -7.69]); let shown; g.time = s => { if (s !== shown) led.redraw(shown = s); };
  const A = [[-3.15, -1.7, suv, '#5b86b8'], [3.15, -.5, hatch, '#d9a441'], [-3.15, -6.4, hatch, '#c25b52'], [0, -5.2, suv, '#7b6aa8'], [3.15, -5.8, suv, '#e6e3dc'], [-3.15, -11, suv, '#8a8f9b'], [0, -10.6, hatch, '#4f9a83'], [3.15, -11, hatch, '#b0506e'], [-3.15, -15.4, hatch, '#d9cfa8'], [0, -15.8, suv, '#46618f'], [3.15, -16.2, suv, '#a35b3d']];
  g.cars = A.map(([x, z, make, col]) => { const c = make(g, col), big = make === suv; if (!big) box(c, [1.2, .66, 1.36], '#28323f', [0, 1.36, -.68], { rot: [0, 0, 0] }); c.position.set(x, 0, z); if (back) c.rotation.y = Math.PI; return lit(c, big ? .66 : .56, big ? .82 : .74, big ? 2.16 : 1.72); }); g.jam = k => g.cars.forEach((c, i) => c.lamps(typeof k === 'function' ? k(i) : k));
  g.fire = rockets(g, [[-2.4, 10.4, -22, 1.9, '#ffc527'], [2.6, 11.2, -22, 2.1, SKY], [.2, 9.4, -22, 1.5, '#ff7aa8']]); g.dark = () => [0, 1, 2].forEach(i => g.fire(i, 0)); g.dark(); return g;
}
export const sit = (p, x, z, o = {}, y = .16) => { if (p.skirt) p.skirt.visible = false; if (p.hem) p.hem.visible = false; p.pose({ sit: 1, at: [x, y, z], mood: 'smile', brow: .5, l: [.12, .95, .4], r: [-.12, .95, .4], ...o }).shoes.forEach(q => q.parent.parent.visible = false); }; // legs would show under the car
export const WHEEL = { l: [.15, 1.33, .44], r: [-.15, 1.33, .44] };
export const slice = g => { const s = group(g); cyl(s, .13, .11, .012, '#ffffff', [0, 0, 0]); for (const [y, h, col] of [[.045, .07, '#fff6ee'], [.09, .02, SKY]]) add(s, new THREE.CylinderGeometry(.13, .13, h, 12, 1, false, -.38, .76), col, [0, y, -.06]); ball(s, .024, '#ff8fb8', [0, .115, .03]); return s; };
export const tunes = g => { // music notes floating out of the car. t.play(time, 0..1)
  const all = [...Array(7)].map((_, i) => quad(g, .3, .36, paint(150, 180, c => { c.strokeStyle = c.fillStyle = ['#ffc527', '#ffffff', SKY, '#ff8fb8'][i % 4]; c.lineWidth = 14; c.beginPath(); c.ellipse(48, 142, 32, 24, -.35, 0, 7); c.fill(); c.beginPath(); c.moveTo(74, 136); c.lineTo(74, 22); c.quadraticCurveTo(92, 62, 126, 66); c.stroke(); }), [0, 0, 0]));
  return { play: (t, k) => all.forEach((n, i) => { const q = (t * .55 + i / 7) % 1, s = i % 2 ? 1 : -1; n.visible = k > 0; n.position.set(s * (.15 + .75 * R(i) + .2 * q), 1.95 + 1.5 * q, .3); n.rotation.z = .3 * Math.sin(t * 5 + i); n.scale.setScalar(k * (.7 + .8 * k * R(i + 5)) * Math.min(1, q * 6)); n.material.opacity = Math.min(1, (1 - q) * 3); }) };
};
