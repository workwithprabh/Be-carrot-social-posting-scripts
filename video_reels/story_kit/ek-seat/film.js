// "Ek Seat": film for Dee Emm Mahindra, Christmas 2026, seen through Papa's eyes. Outside views: the memory of the old car, the showroom on the phone, and the trip.
// t = seconds in the film. v(x) turns seconds in the recorded take into film seconds: the voice starts at .3 s and sound.py adds GAP seconds of silence for the end card.
import LIPS from './lips.js';
import { clamp, ramp, flat, limb, ball } from '../kit.js';
import { film, cam, me, mine, gaze, mix, mix3, wave, V, P2, group, put, quad, DAY, HOME, NIGHT, MORNING } from '../look.js';
import { papa, mummy } from '../do-tiffin/world.js';
import { RED, kid, dadi, advisor, LETTER, OLD, FAMILY, DIAL, paper, phone, bag, suv, hatch, inside, street, hills, living, doorway, bedroom, cabin, rear, showroom } from './world.js';
const GAP = 2.2, v = x => x + .3 + (x > 58.2 ? GAP : 0), END = 65.8;
const lips = t => { const i = Math.max(0, (t - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.1 < .13;
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };

/* ---------- Papa's hands and what he holds ---------- */
const hands = mine({ sleeve: '#4a6fa5', cuff: '#5f86bd', skin: '#bd8556' });
const NEW = paper(me, LETTER, .4), LAST = paper(me, OLD, .4), SIX = paper(me, FAMILY, .42), FONE = phone(me, DIAL), props = [NEW, LAST, SIX, FONE];
const use = (o, show) => { props.forEach(p => p.visible = p === show); hands(o); };
const show = (t, m, { down = 0, y = .13, r } = {}) => { use({ l: [.19, y - .2, .02], r: r || [-.19, y - .2, .02], thumb: [.05, .04, .03], at: [.004 * wave(t * 1.3), -.75 * down + .004 * wave(t * 1.9), 0] }, m); place(m, [0, y, 0], [-.05, 0, .012 * wave(t * 1.1)]); };
const grab = (a, b) => { const at = p => cam.worldToLocal(V(...p)).sub(V(0, .03, -.5 / Math.tan(cam.fov * Math.PI / 360))).toArray(); use({ l: at(a), r: at(b), thumb: [.05, .02, .03] }); }; // his hands on something in the room

/* ---------- the family. Each room has its own copies ---------- */
const kabir = g => kid(g, { top: '#3a8f8a' }), didi = (g, n) => kid(g, { top: ['#d98032', '#c0608a'][n], girl: ['#ffc527', '#7fe0a0'][n] });
const PAPA = { top: '#4a6fa5' };

/* ---------- the letter ---------- */
const L = living(), lk = kabir(L);
function letter(t) { // he reads it, laughs, and looks up. Kabir isn't laughing
  show(t, NEW, { down: on(t, 5.6, 6.3) + .016 * wave(t * 30) * on(t, 5.3, 5.4) * (1 - on(t, 6.3, 6.7)) });
  lk.pose({ at: [0, 0, -.95], look: [0, .75], brow: mix(.4, .9, on(t, 5.9, 6.4)), mood: t > v(5.9) ? undefined : 'smile', shut: wink(t), head: [-.16, .04 * wave(t * .9), 0], l: [.13, .98, .27], r: [-.13, .98, .27] });
}
const LK = living(), ck = kabir(LK);
function notForMe(t) { // close on Kabir, Papa's hand on his shoulder
  const says = said(t, 20.8, 23.1), no = on(t, 19.6, 20.2);
  ck.pose({ at: [0, 0, -.8], look: [.35 * wave(t * 2.2) * no * (1 - on(t, 21, 21.3)), mix(.6, .35, no)], brow: mix(.5, 1, no), talk: says, mood: says > .05 ? undefined : no > .5 ? 'sad' : 'smile', shut: wink(t, 1), head: [-.1, .24 * wave(t * 7) * on(t, 19.7, 20) * (1 - on(t, 20.8, 21.2)), .05 * no], l: [.13, .98, .27], r: [-.13, .98, .27] });
  const pat = on(t, 16.9, 17.5) * (1 - on(t, 19.5, 20.1)); grab([.5, .3, -.4], mix3([-.5, .5, -.2], ck.near(-.24, 1.3 + .015 * Math.max(0, wave(t * 9)), .1), pat));
}

/* ---------- Dadi at the door: May, Diwali, now ---------- */
const DOOR = doorway(), od = [undefined, '#c2415a', '#7a5a68'].map(shawl => dadi(DOOR, { shawl }));
function door(t) {
  const n = t < v(12.75) ? 0 : t < v(14.5) ? 1 : 2, says = said(t, 13.3, 16.3), rub = on(t, 14.6, 15.1), d = od[n]; DOOR.season(n); od.forEach(o => o.g.visible = o === d); use({ l: [.24, -.75, 0], r: [-.24, -.75, 0] });
  d.pose({ at: [0, 0, -.72], look: [.1 * wave(t), mix(.1, -.35, rub)], brow: .6, talk: says, mood: says > .05 ? undefined : 'smile', shut: wink(t, n), head: [.05 + .12 * rub, 0, .05], lean: .16 * rub, l: [.27, .8, .14], r: n < 2 ? [-.33 + .05 * wave(t * 9), 1.36, .22] : mix3([-.33, 1.2, .22], [-.13, .66, .26], rub) });
}

/* ---------- night: the bag, last year's letter ---------- */
const B = bedroom(), bd = dadi(B, { glasses: false }), BAG = bag(B);
bd.g.children.forEach(m => m.visible = m === bd.head); // the rest of her is under the blanket
bd.head.children.filter(m => m.material.color.getHexString() === 'fbfbf4').forEach(m => m.visible = false); for (const s of [-1, 1]) limb(bd.head, [s * .035, .005, .176], [s * .105, .015, .16], .007, '#3a2a22'); // closed eyes
const asleep = t => { bd.g.visible = true; bd.g.position.set(.78, .86, -.86); bd.g.rotation.set(0, 0, P2); bd.look(0, 0); bd.brow(.1); bd.shut(true); bd.mood('smile'); bd.head.rotation.set(.05, .1, .12 + .012 * wave(t * 1.8)); };
function find(t) { // medicine on the table, something under the bed
  asleep(t); const pull = on(t, 26.7, 27.9), open = on(t, 28.35, 28.8), z = mix(-1.0, .02, pull), reach = on(t, 26.2, 26.7); place(BAG, [.1, 0, z]); BAG.open(open);
  if (t > v(26.1)) { const top = mix(.2, .36, open), far = mix(.18, -.32, open) + z; grab([.1 + .2, top - .5 * (1 - reach), Math.max(far, z - .1)], [.1 - .2, top - .5 * (1 - reach), Math.max(far, z - .1)]); } else use({ l: [.24, -.8, 0], r: mix3([-.24, -.8, 0], [-.12, -.3, 0], on(t, 23.6, 24.1) * (1 - on(t, 25.6, 26))) });
}
function old(t) { // December 2025
  asleep(t); place(BAG, [.1, 0, .02]); BAG.open(1); OLD.redraw(on(t, 31.75, 32.5)); show(t, LAST, { down: mix(1, 0, on(t, 29.5, 30.3)) + 1.3 * on(t, 34.55, 35.1) });
}

/* ---------- why she hid it: five seats, six people ---------- */
const ST = street(), h5 = hatch(ST), hp = [papa(h5, PAPA), mummy(h5), didi(h5, 0), kabir(h5), didi(h5, 1)], hd = dadi(ST); h5.rotation.y = 1.0;
function five(t) { // they drive off, she waves
  h5.position.set(.35 + .7 * on(t, 37.6, 41), .01 * wave(t * 13), -.4 + .4 * on(t, 37.6, 41));
  inside(h5, false, [[hp[0], -.34, .12, 0, { look: [.6, 0], shut: wink(t) }], [hp[1], .34, .12, 0, { look: [.5, 0], shut: wink(t, 1) }], [hp[2], -.42, -.72, 1, { shut: wink(t, 2) }], [hp[3], .42, -.72, 1, { yaw: .9, look: [.5, 0], mood: 'sad', brow: 1, shut: wink(t, 1) }], [hp[4], 0, -.76, 1, { shut: wink(t) }]]);
  hd.pose({ at: [-1.05, .02, 1.5], yaw: .35, look: [.5, 0], brow: 1, mood: 'smile', shut: wink(t, 2), head: [0, .2, .06], l: [.33 + .05 * wave(t * 8), 1.38, .2], r: [-.2, .86, .24] });
}

/* ---------- the phone call ---------- */
const N = living(); N.when(9, true);
function dial(t) { use({ l: [.16, -.13, -.02], r: [-.16, -.13, -.02], thumb: [.05, .05, .06], at: [0, -.6 * (1 - on(t, 39.75, 40.1)), 0] }, FONE); place(FONE, [0, .13, 0], [-.06, 0, .01 * wave(t * 40)]); FONE.scale.setScalar(1.75); }
const S = showroom(), car = suv(S), ad = advisor(S), ph = phone(S); car.position.set(-.5, 0, -.75); car.rotation.y = .62;
function call(t) {
  const says = said(t, 42.4, 44); ad.pose({ at: [1.28, 0, 1.0], yaw: -.22, look: [-.2, .05], brow: .5 + .3 * on(t, 42.4), talk: says, mood: says > .05 ? undefined : 'smile', shut: wink(t), head: [0, -.05, -.06], r: [-.25, 1.53, .1], l: [.24, 1.06 + .1 * on(t, 42.4, 42.8), .3] });
  place(ph, ad.near(-.205, 1.6, .07), [0, ad.g.rotation.y + P2, .12]);
}
const SPOT = [[-.1, 0], [.02, 0], [.14, .02], [-.1, -.13], [.02, -.13], [.14, -.13]].map(([x, y]) => [x + .05, y - .045, .07]); // Dadi is counted last
function count(t) {
  const x = t - v(44.35), step = clamp(x / .42, 0, 4.99), n = t > v(46.4) ? 6 : t < v(44.35) ? 0 : Math.floor(step) + 1, i = Math.floor(step), last = on(t, 46.1, 46.4), a = mix3(SPOT[i], SPOT[Math.min(4, i + 1)], ramp(step % 1, .6, 1)); FAMILY.redraw(n);
  show(t, SIX); hands({ r: [-.2, -.08, .02], l: mix3(mix3([.25, -.4, .07], a, on(t, 44.0, 44.35)), SPOT[5], last), thumb: [.055, .055, .03] });
}

/* ---------- 25 December ---------- */
const G = street(), g7 = suv(G, '#c4202f', true), gp = [dadi(g7, { shawl: '#c2415a' }), mummy(G), kabir(G), didi(G, 0), didi(G, 1)]; g7.position.set(.1, 0, -.9); g7.rotation.y = 1.05;
const sitDadi = p => { p.skirt.visible = p.hem.visible = false; };
sitDadi(gp[0]);
function six(t) { // everybody else is still outside
  inside(g7, true, [[gp[0], .4, -.62, 0, { yaw: .3, brow: .9, look: [.2, .1], shut: wink(t) }]]); use({ l: [.24, -.75, 0], r: [-.24, -.75, 0] });
  const run = on(t, 47.2, 48.6); [[gp[1], -1.35, .5, .3], [gp[2], -.35, .95, 0], [gp[3], .35, 1.0, 1], [gp[4], 1.0, .95, 2]].forEach(([p, x, z, k]) => p.pose({ at: [mix(x - .9, x, run), .05 * Math.abs(wave(t * 9 + k)) * (1 - run), z], yaw: mix(P2, Math.PI - .3 * x, run), step: .5 * wave(t * 9 + k) * (1 - run), look: [0, .3], brow: .9, mood: 'smile', shut: wink(t, k) }));
}
const C = cabin(), cd = dadi(C, { shawl: '#c2415a' }), ckb = kabir(C), cdi = didi(C, 0), lap = bag(C); sitDadi(cd); limb(cd.g, [.2, 1.37, .1], [.04, 1.12, .28], .02, '#23252b'); limb(cd.g, [.04, 1.12, .28], [-.17, .84, .28], .02, '#23252b'); lap.scale.setScalar(.62);
function first(t) { // Dadi, belted in, before anybody else. Nobody asks about the knee
  use({ l: [.24, -.8, 0], r: [-.24, -.8, 0] }); const knee = on(t, 52.9, 53.3), away = knee * (1 - on(t, 54.7, 55.1));
  cd.pose({ sit: 1, at: [0, .06, -.06], look: [.75 * away, mix(.1, .5, away)], brow: mix(.6, 1.1, away), mood: 'smile', shut: wink(t), head: [-.05 * away, .16 * away, .05 + .03 * wave(t * 2)], l: [.17, .98, .42], r: [-.17, .98, .42] });
  place(lap, cd.near(0, .8, .32)); lap.scale.setScalar(.62); const grin = { sit: 1, brow: .8, mood: 'smile', l: [.13, 1.0, .3], r: [-.13, 1.0, .3] }; ckb.pose({ ...grin, at: [.6, .3, -.02], look: [-.7, .2 - .5 * away], shut: wink(t, 1), head: [0, -.45, 0] }); cdi.pose({ ...grin, at: [-.6, .3, -.02], look: [.7, .2 - .5 * away], shut: wink(t, 2), head: [0, .45, 0] });
}
const M = hills(), m7 = suv(M, '#c4202f', true), mp = [papa(m7, PAPA), mummy(m7), kabir(m7), dadi(m7, { shawl: '#c2415a' }), didi(m7, 0), didi(m7, 1)]; m7.position.set(0, 0, 0); m7.rotation.y = P2; sitDadi(mp[3]);
function drive(t) {
  M.go((t - v(55)) * 6); m7.position.y = .012 * wave(t * 11); const side = (k, o) => ({ yaw: .75, look: [.3, .1], brow: .8, shut: wink(t, k), l: [.15, .9, .3], r: [-.15, .9, .3], ...o });
  inside(m7, true, [[mp[0], -.36, .42, 0, { shut: wink(t, 1) }], [mp[1], .36, .42, 0, side(2)], [mp[2], .4, -.62, 1, side(0)], [mp[3], .4, -.62 - .62, 0, side(1)], [mp[4], -.4, -.62, 1, { shut: wink(t, 2) }], [mp[5], -.4, -1.3, 1, { shut: wink(t) }]]);
}
const Z = rear(), tape = paper(Z, OLD, .42); place(tape, [-.02, .93, .02], [-.03, 0, -.04]); for (const s of [-1, 1]) quad(Z, .13, .05, null, [-.02 + s * .19, 1.17, .034], { rot: [0, 0, -s * .7] }).material = flat('#f4dc8a');
const zd = dadi(Z, { shawl: '#c2415a' }), zk = kabir(Z), zb = didi(Z, 0); sitDadi(zd);
function wish(t) { OLD.redraw(1); zd.pose({ sit: 1, at: [-.02, .16, -.3], yaw: Math.PI, look: [0, 0] , head: [0, .1 * wave(t), 0]}); zk.pose({ sit: 1, at: [.62, .5, -.3], yaw: Math.PI, look: [0, 0], head: [0, .3, 0] }); zb.pose({ sit: 1, at: [-.66, .5, -.3], yaw: Math.PI, look: [0, 0], head: [0, -.3, 0] }); }

/* ---------- shots, words, cards ---------- */
const DAWN = [1.05, 1.04, 1.02, '#ffd29a', 2, 1.6], CLEAR = [1.08, 1.04, 1.02, '#fff0d6', 2.1, 1.8], LAMP = [.95, 1.05, 1.02, '#ffd08a', 1.7, 1.35], c = (...a) => a;
const SHOTS = [
  [0, L, letter, gaze(v, [[-.3, 0, 1.4, .55, 0, 1.1, -.9, 50], [4.9, 0, 1.4, .5, 0, 1.1, -.9, 46], [5.6, 0, 1.4, .5, -.05, .98, -.9, 48], [6.7, 0, 1.4, .42, -.05, 1.0, -.9, 46], [7.6, .16, 1.5, .5, .26, 1.66, -1.6, 48], [9.0, .18, 1.52, .3, .27, 1.7, -1.6, 44], [9.8, 0, 1.4, .42, -.05, .98, -.9, 46], [11.3, 0, 1.4, .25, -.03, 1.0, -.9, 44]]), 0, HOME],
  [v(11.2), DOOR, door, c(0, 1.55, 2.0, 0, 1.3, -.8, 47), c(0, 1.55, 1.8, 0, 1.28, -.8, 46), DAY],
  [v(16.34), LK, notForMe, gaze(v, [[16.3, 0, 1.36, .5, -.03, .98, -.8, 50], [19.7, 0, 1.36, .4, -.03, 1.0, -.8, 48], [21, 0, 1.33, .15, 0, 1.02, -.8, 46], [23.2, 0, 1.33, .0, 0, 1.03, -.8, 44]]), 0, HOME],
  [v(23.2), B, find, gaze(v, [[23.1, .35, 1.6, 1.5, .5, .75, -.7, 58], [24.3, .8, 1.5, 1.1, 1.25, .68, -.6, 48], [25.4, .5, 1.45, 1.15, .7, .55, -.6, 54], [26.4, .1, 1.15, 1.25, .1, .22, -.3, 56], [27.9, .1, 1.2, 1.05, .1, .2, -.05, 54], [29.4, .1, 1.2, .82, .1, .2, -.03, 50]]), 0, LAMP],
  [v(29.24), B, old, gaze(v, [[29.2, .1, 1.2, .82, .1, .2, -.03, 50], [30.2, .1, 1.24, .95, .05, .55, -.4, 50], [34.4, .1, 1.24, .92, .05, .55, -.4, 47], [35.1, -.25, 1.3, .55, -.72, .72, -.9, 50], [36.5, -.3, 1.28, .4, -.76, .72, -.9, 46]]), 0, LAMP],
  [v(36.3), ST, five, c(0, 2.1, 9.2, 0, 1.35, -.5, 42), c(0, 2.0, 8.6, 0, 1.35, -.5, 42), DAWN],
  [v(39.75), N, dial, c(0, 1.45, .6, .1, 1.3, -1.6, 50), c(0, 1.45, .5, .1, 1.3, -1.6, 48), HOME],
  [v(40.9), S, call, c(.05, 1.75, 10.2, .05, 1.95, -1, 46), c(.0, 1.72, 9.4, .0, 1.95, -1, 46), DAY],
  [v(44.05), N, count, c(0, 1.45, .6, .1, 1.3, -1.6, 48), c(0, 1.45, .5, .1, 1.3, -1.6, 45), HOME],
  [v(47.1), G, six, c(.1, 2.0, 9.8, .1, 1.4, -.8, 44), c(.15, 1.9, 8.8, .15, 1.4, -.8, 44), DAWN],
  [v(50.0), C, first, gaze(v, [[50, 0, 1.42, 2.5, 0, 1.15, -.1, 52], [52, 0, 1.42, 2.3, 0, 1.17, -.1, 50], [54, 0, 1.42, 2.0, 0, 1.2, -.1, 48], [55.6, 0, 1.42, 1.85, 0, 1.22, -.1, 47]]), 0, DAWN],
  [v(55.55), M, drive, c(-.2, 2.1, 10.8, 0, 3.2, 0, 44), c(.2, 2.0, 10.2, 0, 3.2, 0, 44), CLEAR],
  [v(58.4), Z, wish, c(0, 1.42, 1.95, 0, 1.0, -.4, 48), c(0, 1.42, 2.3, 0, .86, -.4, 48), DAWN],
];
const SUBS = [
  [0, 2.86, 'Har bachcha Santa se<br><b>khilona</b> maangta hai.'], [2.9, 5.25, 'Kabir ne ek <b>SEAT</b> maangi.'], [5.35, 6.6, 'Papa <b>hanse.</b>'], [6.76, 9.06, '25 December ko<br><b>family trip</b> thi.'], [9.14, 11.1, '<b>Khidki wali</b> seat<br>chahiye hogi.'],
  [11.2, 13.25, 'Dadi ne <b>hamesha ki tarah</b> kaha,'], [13.36, 14.45, '"<b>Tum log jao.</b>'], [14.6, 16.25, 'Mere <b>ghutne</b> mein dard hai."'],
  [16.34, 19.5, 'Papa bole,<br>"<b>Khidki wali</b> seat teri."'], [19.7, 20.8, 'Kabir bola,'], [20.9, 23.15, '"Par woh <b>mere liye</b><br>nahi hai."'],
  [23.22, 25.7, 'Raat ko Papa Dadi ki <b>dawai</b><br>dhoondhne gaye.'], [25.94, 28.0, 'Palang ke neeche<br>ek <b>bag</b> mila.'], [28.42, 29.2, '<b>Packed.</b>'], [29.24, 31.3, 'Andar <b>Kabir ki chitthi</b> thi.'], [31.84, 32.9, '<b>Pichhle saal</b> ki.'],
  [34.6, 36.2, 'Dadi ne <b>chhupa di</b> thi.'], [36.38, 37.9, 'Taaki Papa ko<br><b>bura na lage</b>'], [37.95, 39.75, 'ki gaadi mein sirf<br><b>paanch seat</b> hain.'],
  [39.85, 42.45, 'Papa ne <b>Dee Emm Mahindra</b><br>phone kiya.'], [42.55, 44.05, '"Family mein<br><b>kitne log</b> hain?"'], [44.2, 46.3, 'Is baar Papa ne<br><b>sahi gina.</b>'], [46.4, 47.1, '<b>"Chhe."</b>'],
  [47.2, 48.6, '<b>25 December.</b>'], [48.76, 50, 'Subah <b>6 baje.</b>'], [50.1, 52.65, 'Gaadi mein <b>sabse pehle</b><br>Dadi baithi thi.'], [52.78, 55.4, '<b>Ghutne</b> ka kisi ne<br>nahi poocha.'], [55.74, 58.15, 'Is Christmas, <b>sabko saath</b><br>le jaana.'],
].map(([a, b, s]) => [a ? v(a) : 0, v(b), s]);
const logo = '<img src="ek-seat/mark.png" style="width:180px"><br><img src="ek-seat/word.png" style="width:500px;margin:14px 0 6px">', $ = q => document.querySelector(q);
document.head.insertAdjacentHTML('beforeend', `<style>#sub{color:#fff}#sub b{color:#fff;background:${RED};-webkit-text-stroke:0;padding:0 .16em .04em;border-radius:.14em;white-space:nowrap}
#card{background:#0b0b0d;top:244px;padding:36px 40px 40px}#card h1{white-space:nowrap;font:400 84px/1.15 Anton;margin:0 0 6px}#card h2{background:${RED};color:#fff;font:400 84px/1.15 Anton;margin-top:24px}#card h3{font:800 58px Jakarta}#card small{display:block;margin-top:20px;font:700 30px Jakarta;color:#b9bdc6}
#wish{position:absolute;inset:0;text-align:center}#wish h1{position:absolute;top:1300px;width:1080px;white-space:nowrap;font:400 122px/1.2 Anton;color:#fff;-webkit-text-stroke:20px ${RED};paint-order:stroke fill}#wish div{position:absolute;top:1475px;left:250px;width:580px;background:#0b0b0d;border-radius:36px;padding:22px 0 18px}</style>`);
$('#card').innerHTML = '<h1>SCORPIO-N | XUV 7XO</h1><p>6 aur 7 seater SUVs</p><h2>Comment SEAT</h2><h3>95995 58379</h3><small>Cartoon car. Asli gaadi alag dikhti hai.</small>'; document.body.insertAdjacentHTML('beforeend', `<div id="wish"><h1>MERRY CHRISTMAS!</h1><div>${logo}</div></div>`);
film({ shots: SHOTS, subs: SUBS, rooms: [L, LK, DOOR, B, ST, N, S, G, C, M, Z], end: END, card: [v(56.5), v(58.4)], lens: .24 });
const draw = window.render; window.render = t => { draw(t); const k = ramp(t, v(59.85), v(60.2)); $('#wish').style.opacity = k; $('#wish').style.transform = `translateY(${60 * (1 - k)}px)`; }; // the wish, while the voice says it
