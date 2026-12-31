// "Apni gaadi" (Dee Emm Mahindra, New Year 2027): Papa, his son at five ages, the adviser, the diary and their house. The showroom and the badge-less cartoon SUV come from "Ek Seat".
import { THREE, HAIR, toon, flat, add, box, ball, cyl, limb, paint, clamp } from '../kit.js';
import { P2, set, group, quad, put } from '../look.js';
import { RED, INK, curls, suv, seat, jak, pen, say, showroom, floor } from '../ek-seat/world.js';
import { clock, page, bulbs, sky, rockets } from '../newyear.js';
document.fonts.add(await new FontFace('Kalam', 'url(node_modules/@fontsource/kalam/files/kalam-latin-700-normal.woff2)').load());
export { showroom, floor, suv, seat, RED, INK }; export const CAR = '#1f6f6b', BLUE = '#1f3f8f', SKIN = '#c08a5c';
export const bare = (g, n) => { for (let i = 0; i < n; i++) g.remove(g.children.at(-1)); return g; }; // the last things added to the Ek Seat rooms are the Christmas trees

/* ---------- people ---------- */
export const papa = (g, old = true) => { // cream shirt and a maroon sleeveless sweater, the same one in every year
  const h = old ? '#a8a5a9' : '#2b2324', p = put(g, { skin: SKIN, top: '#efe6d2', legs: '#6b6257', hair: h, glasses: old, moustache: true, shoe: '#4a382c' });
  add(p.g, new THREE.CapsuleGeometry(.222, .27, 8, 24), '#8a2f3c', [0, .985, 0], { scale: [1, 1, .8] }); for (const s of [-1, 1]) limb(p.g, [s * .085, 1.31, .115], [0, 1.15, .183], .017, '#efe6d2');
  curls(p, h, [[-.1, .215, .02, .072], [0, .235, .02, .08], [.1, .215, .02, .072], [0, .24, -.08, .1]]); return p;
};
const HAIR2 = '#1f1a1b', son = (g, k, o, top, extra) => { const p = put(g, { skin: '#c98e62', hair: HAIR2, legs: '#3d465e', shoe: '#e8e6e0', eyes: 1.3 + .12 * (1 - k), top, ...o }); p.g.scale.setScalar(k); curls(p, HAIR2, [[-.09, .22, .05, .08], [.01, .255, .05, .09], [.1, .215, .04, .075], [0, .27, -.06, .1]]); extra?.(p); return p; };
export const beta = g => son(g, 1.02, { eyes: 1.28 }, '#e0a336', p => { for (let i = 0; i < 4; i++) ball(p.g, .011, '#7a4a12', [0, 1.2 - i * .085, .174 + .006 * (i > 0)], { noInk: true }); for (const s of [-1, 1]) limb(p.g, [s * .02, 1.3, .13], [s * .1, 1.34, .08], .026, '#f3ead6'); }); // today: mustard shirt
const bagOn = (p, c) => { box(p.g, [.32, .4, .16], c, [0, 1.06, -.25]); for (const s of [-1, 1]) limb(p.g, [s * .13, 1.28, .13], [s * .15, .95, .175], .022, c); };
export const YOUNG = [
  g => son(g, .64, {}, '#d9483b', p => box(p.g, [.36, .05, .02], '#ffffff', [0, 1.05, .176])),
  g => son(g, .8, { legs: '#54607a' }, '#f6f4ee', p => { bagOn(p, '#2f7fb8'); limb(p.g, [0, 1.27, .16], [0, 1.02, .185], .02, '#b3261e'); }),
  g => son(g, .93, {}, '#4f8f6a'),
  g => son(g, 1.0, {}, '#5b6fb0', p => bagOn(p, '#3b3f4b')),
];
export const adviser = g => { // white shirt, dark waistcoat, red lanyard and a badge
  const h = '#2a2020', p = put(g, { skin: '#cf9a6e', top: '#f7f7f4', legs: '#2b2e37', hair: h, shoe: '#1c1a1a' }); curls(p, h, [[-.1, .21, .03, .07], [-.02, .235, .04, .08], [.08, .225, .03, .085], [0, .24, -.07, .1]]);
  add(p.g, new THREE.CapsuleGeometry(.222, .27, 8, 24), '#2b2e37', [0, .985, 0], { scale: [1, 1, .8] }); for (const s of [-1, 1]) { limb(p.g, [s * .09, 1.34, .09], [0, 1.1, .19], .011, RED); limb(p.g, [s * .1, 1.31, .1], [s * .02, 1.17, .178], .022, '#f7f7f4'); }
  box(p.g, [.1, .13, .012], '#fffdf6', [0, 1.03, .192]); box(p.g, [.1, .035, .014], RED, [0, 1.08, .193]); return p;
};

/* ---------- the diary ---------- */
export const PW = .5, PH = .62; // one page
const line = (c, k, y0) => { if (k <= 0) return; c.strokeStyle = '#20242e'; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); [[70, y0, 735, y0 - 14], [70, y0 + 170, 735, y0 + 150]].forEach(([x0, a, x1, b], i) => { const q = clamp(k * 2 - i); if (q > 0) { c.moveTo(x0, a); c.lineTo(x0 + (x1 - x0) * q, a + (b - a) * q); } }); c.stroke(); };
const leaf = () => paint(800, 992, (c, w, h, o = {}) => {
  const { year = '2026', by = 'papa', cut = 0, tick = 0, paper = '#fbf3dc' } = o; c.fillStyle = paper; c.fillRect(0, 0, w, h); const q = c.createLinearGradient(0, 0, 90, 0); q.addColorStop(0, 'rgba(90,60,20,.28)'); q.addColorStop(1, 'rgba(90,60,20,0)'); c.fillStyle = q; c.fillRect(0, 0, 90, h);
  c.fillStyle = 'rgba(70,120,190,.3)'; for (let y = 250; y < h; y += 85) c.fillRect(30, y, w - 60, 4); c.fillStyle = RED; c.fillRect(30, 132, w - 60, 6);
  say(c, '1 January', 45, 98, jak(58), INK, 'left'); say(c, year, w - 45, 104, jak(82), RED, 'right');
  const mine = by !== 'papa'; if (by) { say(c, 'Is saal,', 400, 400, mine ? pen(176) : '700 158px Kalam', mine ? '#c2257a' : BLUE); say(c, 'apni gaadi.', 400, 570, mine ? pen(160) : '700 146px Kalam', mine ? '#c2257a' : BLUE); }
  line(c, cut, 365); if (tick > 0) { c.strokeStyle = '#1b8f4a'; c.lineWidth = 42; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(270, 760); const a = clamp(tick * 2.6), b = clamp((tick - .38) / .62); c.lineTo(270 + 95 * a, 760 + 110 * a); if (b > 0) c.lineTo(365 + 220 * b, 870 - 230 * b); c.stroke(); }
});
export const book = (g, cover = '#7a2f36') => { // open, facing +z, the right page in the middle. b.show({ year, by, cut, tick })
  const b = group(g), tex = leaf(); box(b, [PW * 2 + .05, PH + .045, .018], cover, [-PW / 2, 0, -.022]); for (const s of [0, 1]) for (let i = 0; i < 3; i++) box(b, [PW, PH, .008], i % 2 ? '#e9dcbb' : '#f7eed6', [-s * PW + (s ? -1 : 1) * i * .004, 0, -.016 + i * .005], { noInk: i > 0 });
  quad(b, PW, PH, tex, [0, 0, .002]); quad(b, PW, PH, paint(400, 496, c => { c.fillStyle = '#f8efd8'; c.fillRect(0, 0, 400, 496); c.fillStyle = 'rgba(70,120,190,.25)'; for (let y = 80; y < 496; y += 42) c.fillRect(20, y, 360, 2); }), [-PW, 0, .002]); limb(b, [-PW / 2, PH / 2, .004], [-PW / 2, -PH / 2, .004], .006, '#c9b58a'); box(b, [.022, .16, .004], RED, [-PW / 2 + .03, -PH / 2 - .06, -.01]);
  const flip = group(b); flip.position.set(-PW / 2, 0, .004); add(flip, new THREE.PlaneGeometry(PW, PH), flat('#f3e8cb', { side: THREE.DoubleSide }), [PW / 2, 0, 0]); b.turn = k => { flip.visible = k > 0 && k < 1; flip.rotation.y = -Math.PI * k; }; b.turn(0);
  let was = ''; b.show = o => { const k = JSON.stringify(o); if (k !== was) { was = k; tex.redraw(o); } }; return b;
};
export const shut = (g, c = '#7a2f36', year) => { const b = group(g); box(b, [.24, .31, .035], c, [0, 0, 0]); box(b, [.22, .295, .025], '#f7eed6', [.012, 0, 0]); if (year) quad(b, .18, .09, paint(200, 100, x => { x.fillStyle = '#f3e3b5'; x.fillRect(0, 0, 200, 100); say(x, year, 100, 74, jak(72), INK); }), [0, .04, .019]); return b; };
export const biro = g => { const p = group(g); limb(p, [0, 0, 0], [.09, .19, .03], .011, '#20242e'); limb(p, [0, 0, 0], [-.014, -.03, -.005], .005, '#c9ced6'); return p; }; // its tip is at the origin
export const key = g => { const k = group(g); box(k, [.055, .1, .025], INK, [0, 0, 0]); add(k, new THREE.TorusGeometry(.03, .007, 8, 20), '#c9ced6', [0, .075, 0]); box(k, [.05, .07, .012], RED, [.03, .135, 0], { rot: [0, 0, -.4] }); return k; };

/* ---------- their room at night. r.clock(hours), r.fire(i, k), r.day(0 | 1) ---------- */
export function room() {
  const g = set(), z = -1.9, H = [-.98, .98]; sky(g, [[0, '#0d1736'], [.6, '#2b2f66'], [1, '#5b4577']], -9); g.fire = rockets(g, [[1.35, 2.75, -6, .95, '#ffc527'], [2.3, 3.7, -6, .8, '#ff6a5a'], [1.7, 2.1, -6, .6, '#7fd8ff']]);
  const wall = '#c9a27c'; box(g, [3.2, 5, .1], wall, [-1.38, 2.5, z], { id: .5 }); box(g, [2, 5, .1], wall, [2.28, 2.5, z], { id: .5 }); box(g, [1.06, 1.55, .1], wall, [.75, .775, z], { id: .5 }); box(g, [1.06, 2.2, .1], wall, [.75, 3.9, z], { id: .5 }); // a window at x .22 to 1.28
  for (const x of [.22, .75, 1.28]) box(g, [.05, 1.28, .12], '#f2ede2', [x, 2.18, z + .02]); for (const y of [1.55, 2.8]) box(g, [1.12, .06, .14], '#f2ede2', [.75, y, z + .02]); for (const s of [-1, 1]) box(g, [.2, 1.42, .06], '#5f8a78', [.75 + s * .6, 2.18, z + .1]);
  box(g, [8, .95, .12], '#a97c58', [0, .475, z + .01]); box(g, [8, .1, 7], '#8d6a50', [0, -.05, .8]);
  g.clock = clock(g, [-.62, 2.62, z + .08], .25); g.cal = page(g, 'DEC', '31', .32, RED); g.cal.position.set(-1.12, 2.5, z + .07); g.jan = page(g, 'JAN', '1', .32, RED); g.jan.position.set(-1.12, 2.5, z + .07);
  box(g, [1.0, .05, .26], '#6d4630', [-.88, 1.62, z + .15]); ['#7a2f36', '#35517d', '#4f6b4a', '#8a5a2c', '#5b4577', '#7a2f36', '#35517d', '#a4577a'].forEach((c, i) => { box(g, [.075, .27 + .02 * (i % 3), .2], c, [-1.26 + i * .087, 1.79, z + .15]); box(g, [.05, .05, .204], '#f3e3b5', [-1.26 + i * .087, 1.84, z + .152], { noInk: true }); }); // his diaries, one for each year
  bulbs(g, -1.5, 1.9, 3.25, z + .1);
  const t = g.table = group(g); t.position.z = .55; box(t, [1.5, .06, .72], '#7d5238', [0, .74, 0]); box(t, [1.4, .1, .03], '#6d4630', [0, .66, .32]); for (const x of [-.66, .66]) for (const u of [-.3, .3]) box(t, [.06, .72, .06], '#6d4630', [x, .36, u]);
  const l = group(t); l.position.set(.55, .77, -.08); cyl(l, .08, .1, .03, '#c9a24a', [0, .015, 0]); limb(l, [0, .02, 0], [0, .32, 0], .012, '#c9a24a'); cyl(l, .07, .14, .16, flat('#ffe6a8'), [0, .38, 0]); cyl(t, .045, .038, .09, '#e9efef', [-.56, .815, .1]); add(t, new THREE.TorusGeometry(.028, .008, 8, 18), '#e9efef', [-.51, .815, .1]); // lamp and a cup of tea
  const flatBook = (o = {}) => { const b = group(t); box(b, [.52, .012, .34], '#7a2f36', [0, .778, .02]); for (const s of [-1, 1]) box(b, [.25, .016, .32], '#f7eed6', [s * .127, .789, .02], { rot: [0, 0, s * .04] }); for (let i = 0; i < 4; i++) box(b, [.17, .002, .008], BLUE, [-.127, .806 - .002 * i, -.05 + i * .045], { noInk: true }); return b; }; g.open = flatBook(); g.closed = group(t); box(g.closed, [.27, .03, .34], '#35517d', [0, .785, .02]); return g;
}

/* ---------- in front of the house: the same place in 2010, 2015, 2020 and 2021. y.year(0..3) ---------- */
export const YEARS = ['2010', '2015', '2020', '2021'];
export function yard() {
  const g = set(), F = -2.4; add(g, new THREE.PlaneGeometry(40, 24), flat('#bfe3f2'), [0, 8, -9], { noInk: true }); box(g, [30, .1, 30], '#cdbfa8', [0, -.05, 0]); box(g, [5.6, 4.6, 2], '#e8cf9f', [0, 2.3, F - 1]); box(g, [5.8, .14, 2.3], '#f2ede2', [0, 4.6, F - 1]); box(g, [5.7, .5, 2.04], '#b5795a', [0, .25, F - 1]);
  box(g, [1.12, 2.3, .08], '#f2ede2', [-1.0, 1.15, F + .02]); box(g, [.96, 2.16, .1], '#3f7f6a', [-1.0, 1.08, F + .03]); for (const y of [.62, 1.55]) box(g, [.66, .62, .12], '#35705d', [-1.0, y, F + .035]); ball(g, .04, '#e3b04b', [-.64, 1.08, F + .11]);
  box(g, [1.3, 1.1, .08], '#f2ede2', [1.1, 1.75, F + .02]); box(g, [1.14, .94, .1], '#57707c', [1.1, 1.75, F + .025]); for (let i = 0; i < 6; i++) limb(g, [.62 + i * .19, 1.28, F + .1], [.62 + i * .19, 2.22, F + .1], .013, '#f2ede2'); box(g, [5.6, .1, .8], '#c98a5a', [0, 2.72, F + .35]);
  const pot = group(g); pot.position.set(1.7, 0, -1.7); cyl(pot, .2, .15, .36, '#b5653c', [0, .18, 0]); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .08 + (i % 3) * .06; limb(pot, [0, .34, 0], [r * Math.cos(a), .62 + (i % 4) * .07, r * Math.sin(a)], .03, ['#3f8f4f', '#57a35d'][i % 2]); }
  const s = g.scooter = group(g); s.position.set(-1.28, 0, -1.25); s.rotation.y = .75; const c = '#6f9fb0'; for (const q of [-.52, .5]) { cyl(s, .2, .2, .1, '#22252c', [0, .2, q], { rot: [0, 0, P2] }); cyl(s, .1, .1, .11, '#c9ced6', [0, .2, q], { rot: [0, 0, P2] }); } box(s, [.3, .08, .5], c, [0, .3, .05]); add(s, new THREE.CapsuleGeometry(.17, .34, 8, 20), c, [0, .5, -.42], { rot: [P2, 0, 0], scale: [1, 1, 1.15] }); box(s, [.34, .62, .05], c, [0, .62, .38], { rot: [-.18, 0, 0] }); box(s, [.24, .09, .62], '#3a2f2c', [0, .73, -.38]); limb(s, [0, .3, .5], [0, 1.02, .3], .04, c); limb(s, [-.27, 1.06, .27], [.27, 1.06, .27], .022, '#22252c'); ball(s, .085, flat('#fff3cf'), [0, .96, .36]); // Papa's old scooter never changes
  const bus = group(g); bus.position.set(.35, 0, -1.55); box(bus, [4.3, 1.5, 1], '#f2b632', [0, 1.12, 0]); box(bus, [4.32, .1, 1.02], INK, [0, .78, 0]); box(bus, [4.2, .1, .96], '#fff6dc', [0, 1.9, 0]); for (let i = 0; i < 5; i++) box(bus, [.62, .52, .02], '#cfe9f2', [-1.6 + i * .8, 1.45, .51]); for (const x of [-1.35, 1.35]) { cyl(bus, .3, .3, .2, '#1a1b1f', [x, .3, .46], { rot: [P2, 0, 0] }); cyl(bus, .16, .16, .22, '#c9ced6', [x, .3, .46], { rot: [P2, 0, 0] }); } box(bus, [2.1, .42, .1], '#fff6dc', [-.3, 2.16, .3]); quad(bus, 2.0, .36, paint(1140, 205, x => say(x, 'SCHOOL TRIP', 570, 156, jak(150), INK)), [-.3, 2.16, .36]);
  const bike = group(g); bike.position.set(.32, 0, 1.15); bike.rotation.y = .55; const wheel = q => { add(bike, new THREE.TorusGeometry(.2, .022, 10, 36), '#22252c', [0, .22, q], { rot: [0, P2, 0] }); for (let i = 0; i < 4; i++) limb(bike, [0, .22 + .19 * Math.sin(i * .785), q + .19 * Math.cos(i * .785)], [0, .22 - .19 * Math.sin(i * .785), q - .19 * Math.cos(i * .785)], .004, '#c9ced6'); }; wheel(-.36); wheel(.38); for (const [a, b] of [[[0, .22, -.36], [0, .46, -.16]], [[0, .46, -.16], [0, .5, .3]], [[0, .22, -.36], [0, .22, 0]], [[0, .22, 0], [0, .5, .3]], [[0, .22, 0], [0, .52, -.18]], [[0, .22, .38], [0, .64, .27]]]) limb(bike, a, b, .02, RED); box(bike, [.12, .04, .18], '#22252c', [0, .53, -.18]); limb(bike, [-.17, .66, .25], [.17, .66, .25], .015, '#22252c'); g.bike = bike;
  const lap = group(g); box(lap, [.36, .015, .25], '#c9ced6', [0, 0, 0]); box(lap, [.36, .25, .012], '#3b3f4b', [0, .12, .13], { rot: [.18, 0, 0] }); quad(lap, .32, .2, paint(320, 200, x => { x.fillStyle = '#c9ced6'; x.fillRect(0, 0, 320, 200); x.fillStyle = '#8f98a8'; x.beginPath(); x.arc(160, 100, 26, 0, 7); x.fill(); }), [0, .121, .138], { rot: [.18, 0, 0] }); g.lap = lap;
  const fee = group(g); box(fee, [.34, .24, .006], '#ffffff', [0, 0, 0]); quad(fee, .335, .235, paint(700, 490, x => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, 700, 490); x.fillStyle = BLUE; x.fillRect(0, 0, 700, 130); say(x, 'COLLEGE FEES', 350, 94, jak(80), '#fff'); x.save(); x.translate(350, 330); x.rotate(-.1); x.strokeStyle = '#1b8f4a'; x.lineWidth = 14; x.strokeRect(-190, -95, 380, 170); say(x, 'PAID', 0, 38, jak(136), '#1b8f4a'); x.restore(); }), [0, 0, .005]); g.fee = fee;
  const boards = YEARS.map(y => { const b = group(g); b.position.set(.05, 3.55, F + .1); box(b, [1.75, .74, .05], '#fffdf6', [0, 0, 0]); quad(b, 1.7, .7, paint(1020, 420, x => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, 1020, 420); say(x, y, 510, 330, jak(340), RED); }), [0, 0, .03]); return b; });
  g.boards = boards; g.year = n => { boards.forEach((b, i) => b.visible = i === n); bus.visible = n === 1; bike.visible = n === 0; lap.visible = n === 2; fee.visible = n === 3; pot.visible = s.visible = n !== 1; }; return g;
}

/* ---------- papers and the phone ---------- */
export const bill = g => { // the whole price, line by line, in writing. No figures: a real one belongs to the client. b.lines(0..4)
  const b = group(g), T = paint(800, 1040, (c, w, h, n = 0) => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, w, h); c.fillStyle = '#26282e'; c.fillRect(0, 0, w, 170); say(c, 'SAAF HISAAB', 400, 118, '400 104px Anton', '#fff'); c.fillStyle = RED; c.fillRect(0, 170, w, 12); ['Gaadi ki keemat', 'Registration', 'Insurance', 'Accessories'].forEach((s, i) => { const y = 320 + i * 165, k = clamp(n - i); c.fillStyle = '#d9d4c6'; c.fillRect(50, y + 48, 700, 4); if (k > 0) { c.save(); c.globalAlpha = k; say(c, s, 50, y, '700 80px Kalam', BLUE, 'left'); c.strokeStyle = '#1b8f4a'; c.lineWidth = 17; c.lineCap = 'round'; c.beginPath(); c.moveTo(672, y - 26); c.lineTo(698, y); c.lineTo(748, y - 58); c.stroke(); c.restore(); } }); });
  box(b, [.5, .65, .008], '#fffdf6', [0, 0, 0]); quad(b, .496, .645, T, [0, 0, .006]); let was = -1; b.lines = n => { if (n !== was) T.redraw(was = n); }; return b;
};
const MSG = [['Booking ho gayi', '26 Dec'], ['Papers taiyaar hain', '28 Dec'], ['Gaadi aa gayi', '30 Dec'], ['1 January, subah 10 baje', 'Aapki gaadi taiyaar rahegi']];
export const phone = g => { // b.msgs(0..4): messages from the adviser
  const b = group(g), T = paint(700, 1300, (c, w, h, n = 0) => { c.fillStyle = '#eef0f3'; c.fillRect(0, 0, w, h); c.fillStyle = '#26282e'; c.fillRect(0, 0, w, 190); c.fillStyle = RED; c.fillRect(0, 190, w, 10); say(c, 'Dee Emm Mahindra', 350, 130, jak(62), '#fff'); MSG.forEach(([a, d], i) => { const k = clamp(n - i); if (k <= 0) return; const y = 245 + i * 210 + 30 * (1 - k), last = i === 3; c.save(); c.globalAlpha = k; c.fillStyle = last ? '#dff5e5' : '#ffffff'; c.beginPath(); c.roundRect(30, y, 640, 182, 34); c.fill(); say(c, a, 62, y + 82, jak(last ? 47 : 56), INK, 'left'); say(c, d, 62, y + 146, jak(38), '#6b7078', 'left'); if (!last) { c.strokeStyle = '#1b8f4a'; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(580, y + 118); c.lineTo(600, y + 138); c.lineTo(638, y + 94); c.stroke(); } c.restore(); }); });
  box(b, [.39, .71, .025], '#1c1d22', [0, 0, 0]); quad(b, .36, .668, T, [0, 0, .014]); let was = -1; b.msgs = n => { if (n !== was) T.redraw(was = n); }; return b;
};

/* ---------- the new car ---------- */
export const bow = (c, k = 1) => { const b = group(c); b.position.set(0, 1.13, 1.38); b.scale.setScalar(k); for (const s of [-1, 1]) { ball(b, .17, RED, [s * .19, .12, 0], { scale: [1.15, .72, .6], rot: [0, 0, s * .35] }); limb(b, [s * .03, .06, .04], [s * .2, -.09, .24], .034, RED); } ball(b, .075, '#c4152c', [0, .11, .05]); return b; };
export const fit = c => { for (const x of [-.38, .38]) seat(c, x, -.32).position.y = .08; box(c, [1.45, .12, .3], '#2b2e37', [0, 1.02, .62]); c.wheel = add(c, new THREE.TorusGeometry(.155, .02, 10, 32), '#22252e', [-.38, 1.03, .4], { rot: [-.35, 0, 0] }); return c; }; // right-hand drive
