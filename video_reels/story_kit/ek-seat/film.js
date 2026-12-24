// "Ek Seat": film for Dee Emm Mahindra, Christmas 2026, the dealer version (client, 24 Dec): Kabir writes to Dee Emm Mahindra. Mostly seen through Papa's eyes; the first picture is through Kabir's.
// t = seconds in the film. v(x) turns seconds in the recorded take into film seconds: the voice starts at .3 s and sound.py adds GAP seconds of silence for the end card.
import LIPS from './lips.js';
import { clamp, ramp, flat, limb, ball } from '../kit.js';
import { film, cam, me, mine, gaze, mix, mix3, wave, V, P2, group, put, quad, DAY, HOME, NIGHT, MORNING } from '../look.js';
import { papa, mummy } from '../do-tiffin/world.js';
import { RED, kid, dadi, advisor, LETTER, OLD, FAMILY, paper, bag, suv, hatch, inside, street, hills, doorway, bedroom, rear, showroom, floor } from './world.js';
const GAP = 3, v = x => x + .3 + (x > 54.6 ? GAP : 0), END = 63.2;
const lips = t => { const i = Math.max(0, (t - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.1 < .13;
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };

/* ---------- Papa's hands and what he holds ---------- */
const pair = o => { const n = me.children.length, f = mine(o), parts = me.children.slice(n); return { parts, f }; }, dadHands = pair({ sleeve: '#4a6fa5', cuff: '#5f86bd', skin: '#bd8556' }), boyHands = pair({ sleeve: '#3a8f8a', cuff: '#f3ead6', skin: '#c98e62' });
const hands = (o, who = dadHands) => { for (const h of [dadHands, boyHands]) h.parts.forEach(p => p.visible = h === who); who.f(o); };
const NEW = paper(me, LETTER, .4), LAST = paper(me, OLD, .4), SIX = paper(me, FAMILY, .42), props = [NEW, LAST, SIX];
const use = (o, show, who) => { props.forEach(p => p.visible = p === show); hands(o, who); };
const show = (t, m, { down = 0, y = .13, who } = {}) => { use({ l: [.19, y - .2, .02], r: [-.19, y - .2, .02], thumb: [.05, .04, .03], at: [.004 * wave(t * 1.3), -.75 * down + .004 * wave(t * 1.9), 0] }, m, who); place(m, [0, y, 0], [-.05, 0, .012 * wave(t * 1.1)]); };
const grab = (a, b) => { const at = p => cam.worldToLocal(V(...p)).sub(V(0, .03, -.5 / Math.tan(cam.fov * Math.PI / 360))).toArray(); use({ l: at(a), r: at(b), thumb: [.05, .02, .03] }); }; // his hands on something in the room

/* ---------- the family. Each room has its own copies ---------- */
const kabir = g => kid(g, { top: '#3a8f8a' }), didi = (g, n) => kid(g, { top: ['#d98032', '#c0608a'][n], girl: ['#ffc527', '#7fe0a0'][n] });
const PAPA = { top: '#4a6fa5' };

/* ---------- the showroom: a letter for Dee Emm Mahindra ---------- */
const S = showroom(), car = suv(S); car.position.set(-.5, 0, -.75); car.rotation.y = .62;
function letter(t) { car.visible = true; photoCar.visible = false; crowd.forEach(p => p.g.visible = false); show(t, NEW, { down: on(t, 2.55, 3.15), who: boyHands }); } // Kabir's own hands; behind the letter, the showroom
const F = floor(), fa = advisor(F), fk = kabir(F), fn = paper(F, LETTER, .3);
function ask(t) { // Papa says five. Kabir looks up at him
  const says = said(t, 8.6, 10.5), five = on(t, 11.3, 11.7); fn.visible = false; use({ l: [.24, -.8, 0], r: [-.24, -.8, 0] });
  fa.pose({ at: [-.18, 0, -1.0], yaw: .08, look: [mix(0, .1, five), mix(.05, 0, five)], brow: .5 + .3 * on(t, 8.6), talk: says, mood: says > .05 ? undefined : 'smile', shut: wink(t), head: [.02, 0, .05 * wave(t * 1.4)], l: [mix(.27, .2, on(t, 8.5, 8.9)), mix(.8, 1.12, on(t, 8.5, 8.9)), .3], r: [-.2, 1.0, .28] });
  fk.pose({ at: [.42, 0, -.62], yaw: -.15, look: [-.25 * (1 - five), mix(.3, .75, five)], brow: mix(.3, 1, five), mood: five > .4 ? 'sad' : 'smile', shut: wink(t, 1), head: [-.12 - .06 * five, 0, 0], l: [.13, .96, .27], r: [-.13, .96, .27] });
}
function give(t) { // the letter goes to the adviser, and Papa doesn't notice
  const k = on(t, 13.0, 13.9), read = on(t, 14.2, 14.7); use({ l: [.24, -.8, 0], r: [-.24, -.8, 0] });
  fk.pose({ at: [.4, 0, -.7], yaw: -1.0, look: [0, .7], brow: .7, mood: 'smile', shut: wink(t, 1), head: [-.2, 0, 0], l: [mix(.13, .1, k), mix(.96, 1.16, k), mix(.27, .42, k)], r: [mix(-.13, -.1, k), mix(.96, 1.16, k), mix(.27, .42, k)] });
  fa.pose({ at: [-.35, 0, -.95], yaw: .62, lean: .16 * k, look: [.1, mix(-.5, -.7, read)], brow: mix(.4, 1, read), mood: 'smile', shut: wink(t), head: [.22, 0, .06 * read], l: mix3([.27, .8, .12], [.13, 1.02, .42], k), r: mix3([-.27, .8, .12], [-.13, 1.02, .42], k) });
  const a = fk.near(0, 1.22, .5), b = fa.near(0, 1.12, .46); place(fn, mix3(a, b, on(t, 13.9, 14.3)), [-.35, mix(.2, .35, read), 0]);
}

/* ---------- Dadi at the door: May, Diwali, now ---------- */
const DOOR = doorway(), od = [undefined, '#c2415a', '#7a5a68'].map(shawl => dadi(DOOR, { shawl }));
function door(t) {
  const n = t < v(17.0) ? 0 : t < v(18.85) ? 1 : 2, says = said(t, 17.9, 20.6), rub = on(t, 18.95, 19.4), d = od[n]; DOOR.season(n); od.forEach(o => o.g.visible = o === d); use({ l: [.24, -.75, 0], r: [-.24, -.75, 0] });
  d.pose({ at: [0, 0, -.72], look: [.1 * wave(t), mix(.1, -.35, rub)], brow: .6, talk: says, mood: says > .05 ? undefined : 'smile', shut: wink(t, n), head: [.05 + .12 * rub, 0, .05], lean: .16 * rub, l: [.27, .8, .14], r: n < 2 ? [-.33 + .05 * wave(t * 9), 1.36, .22] : mix3([-.33, 1.2, .22], [-.13, .66, .26], rub) });
}

/* ---------- night: the bag, last year's letter ---------- */
const B = bedroom(), bd = dadi(B, { glasses: false }), BAG = bag(B);
bd.g.children.forEach(m => m.visible = m === bd.head); // the rest of her is under the blanket
bd.head.children.filter(m => m.material.color.getHexString() === 'fbfbf4').forEach(m => m.visible = false); for (const s of [-1, 1]) limb(bd.head, [s * .035, .005, .176], [s * .105, .015, .16], .007, '#3a2a22'); // closed eyes
const asleep = t => { bd.g.visible = true; bd.g.position.set(.78, .86, -.86); bd.g.rotation.set(0, 0, P2); bd.look(0, 0); bd.brow(.1); bd.shut(true); bd.mood('smile'); bd.head.rotation.set(.05, .1, .12 + .012 * wave(t * 1.8)); };
function find(t) { // medicine on the table, something under the bed
  asleep(t); const pull = on(t, 23.1, 24.1), open = on(t, 24.62, 25.05), z = mix(-1.0, .02, pull), reach = on(t, 22.7, 23.1); place(BAG, [.1, 0, z]); BAG.open(open);
  if (t > v(22.65)) { const top = mix(.2, .36, open), far = mix(.18, -.32, open) + z; grab([.1 + .2, top - .5 * (1 - reach), Math.max(far, z - .1)], [.1 - .2, top - .5 * (1 - reach), Math.max(far, z - .1)]); } else use({ l: [.24, -.8, 0], r: mix3([-.24, -.8, 0], [-.12, -.3, 0], on(t, 20.8, 21.2) * (1 - on(t, 22.2, 22.6))) });
}
function old(t) { // December 2025
  asleep(t); place(BAG, [.1, 0, .02]); BAG.open(1); OLD.redraw(on(t, 28.1, 28.8)); show(t, LAST, { down: mix(1, 0, on(t, 25.6, 26.3)) + 1.3 * on(t, 30.15, 30.6) });
}

/* ---------- why she hid it: five seats, six people ---------- */
const ST = street(), h5 = hatch(ST), hp = [papa(h5, PAPA), mummy(h5), didi(h5, 0), kabir(h5), didi(h5, 1)], hd = dadi(ST); h5.rotation.y = 1.0;
function five(t) { // they drive off, she waves
  h5.position.set(.35 + .7 * on(t, 33.2, 36.6), .01 * wave(t * 13), -.4 + .4 * on(t, 33.2, 36.6));
  inside(h5, false, [[hp[0], -.34, .12, 0, { look: [.6, 0], shut: wink(t) }], [hp[1], .34, .12, 0, { look: [.5, 0], shut: wink(t, 1) }], [hp[2], -.42, -.72, 1, { shut: wink(t, 2) }], [hp[3], .42, -.72, 1, { yaw: .9, look: [.5, 0], mood: 'sad', brow: 1, shut: wink(t, 1) }], [hp[4], 0, -.76, 1, { shut: wink(t) }]]);
  hd.pose({ at: [-1.05, .02, 1.5], yaw: .35, look: [.5, 0], brow: 1, mood: 'smile', shut: wink(t, 2), head: [0, .2, .06], l: [.33 + .05 * wave(t * 8), 1.38, .2], r: [-.2, .86, .24] });
}

/* ---------- the whole family at the showroom ---------- */
const photoCar = suv(S, '#c4202f', true), PD = dadi(S, { shawl: '#c2415a' }), PP = papa(S, PAPA), PM = mummy(S), PK = kabir(S), P0 = didi(S, 0), P1 = didi(S, 1), PA = advisor(S), crowd = [PD, PP, PM, PK, P0, P1, PA]; photoCar.position.set(-.2, 0, -.9); photoCar.rotation.y = .75;
const stand = (p, x, z, yaw, o) => p.pose({ at: [x, 0, z], yaw, brow: .7, mood: 'smile', look: [0, .1], ...o });
const inCar = (x, y, z) => { photoCar.updateWorldMatrix(true, false); return photoCar.localToWorld(V(x, y, z)).toArray(); };
function arrive(t) { // Papa sees the adviser help Dadi in first, by the side door
  car.visible = false; photoCar.visible = true; crowd.forEach(p => p.g.visible = false); use({ l: [.24, -.8, 0], r: [-.24, -.8, 0] }); const walk = on(t, 36.4, 39.3), going = Math.min(1, 4 * walk * (1 - walk)), getIn = on(t, 40.2, 41.0), sits = t > v(41.0), wave1 = on(t, 41.2, 41.6);
  const a = mix3([-.1, 0, 1.7], inCar(-1.2, 0, -.05), walk), d = mix3(a, inCar(-1.0, 0, -.2), getIn);
  PD.skirt.visible = PD.hem.visible = !sits; PD.shoes.forEach(s => s.parent.parent.visible = !sits);
  if (sits) PD.pose({ sit: 1, at: inCar(-.4, .16 - .1 * (1 - ramp(t, v(41.0), v(41.25))), -.3), yaw: photoCar.rotation.y - .75, look: [.2, 0], brow: 1, mood: 'smile', shut: wink(t), head: [0, 0, .06 * wave1], l: [.17, .98, .4], r: mix3([-.17, .98, .4], [-.32, 1.42 + .03 * wave(t * 9), .25], wave1) });
  else stand(PD, d[0], d[2], mix(-2.5, -1.2, on(t, 39.0, 39.6)) - 1.2 * getIn, { step: .28 * wave(t * 8) * going, shut: wink(t), l: [.25, .82, .14], r: [-.27, .8, .14] });
  const p = inCar(-1.35, 0, -.85), help = on(t, 39.2, 39.8) * (1 - on(t, 41, 41.4)); stand(PA, p[0], p[2], .7, { lean: .1 * help, look: [.2, 0], shut: wink(t, 1), l: mix3([.27, .8, .14], [.34, 1.12, .34], help), r: [-.2, 1.0, .26] });
  [[PK, .2, 1.9, 0], [P0, .65, 1.75, 1], [P1, 1.1, 1.6, 2], [PM, 1.5, 1.0, 3]].forEach(([p, x, z, k]) => stand(p, mix(x + .8, x, walk), z, mix(-P2, -2.45, on(t, 38.8, 39.4)), { step: .45 * wave(t * 9 + k) * going, shut: wink(t, k) }));
}
function photo(t) { // 25 December: the first photo with everybody in it
  car.visible = false; photoCar.visible = true; use({ l: [.24, -.8, 0], r: [-.24, -.8, 0] }); me.visible = false; crowd.forEach(p => p.g.visible = false); [PD.skirt, PD.hem].forEach(m => m.visible = true); PD.shoes.forEach(s => s.parent.parent.visible = true);
  const j = on(t, 49.5, 50.6), run = Math.min(1, 4 * j * (1 - j)), back = on(t, 50.5, 50.95), cheer = on(t, 50.8, 51.1), up = { r: mix3([-.27, .8, .14], [-.36, 1.5, .16], cheer), l: mix3([.27, .8, .14], [.36, 1.5, .16], cheer) };
  stand(PP, -1.05, 1.0, .12, { shut: wink(t), look: [.6 * j * (1 - cheer), 0] }); stand(PM, 1.0, 1.0, -.12, { shut: wink(t, 1), look: [-.6 * j * (1 - cheer), 0] }); stand(P0, -.62, 1.55, .08, { shut: wink(t, 2), ...up }); stand(P1, .62, 1.55, -.08, { shut: wink(t), ...up });
  stand(PD, mix(3.1, .08, j), mix(2.2, 1.25, back), mix(-P2, 0, Math.max(0, 2 * j - 1)), { step: .3 * wave(t * 11) * run, brow: 1, shut: wink(t, 2), head: [0, 0, .06 * cheer], r: mix3([-.27, .8, .2], [-.1, .95, .3], j), l: [.24, .84, .2] });
  stand(PK, mix(2.7, -.26, j), mix(2.5, 1.8, back), mix(-P2, 0, Math.max(0, 2 * j - 1)), { step: .5 * wave(t * 11) * run, shut: wink(t, 1), ...(j > .9 ? up : { l: [.27, .8, .14], r: [-.27, .8, .14] }) });
}
const SPOT = [[-.1, 0], [.02, 0], [.14, .02], [-.1, -.13], [.02, -.13], [.14, -.13]].map(([x, y]) => [x + .05, y - .045, .07]); // Dadi is counted last
function count(t) {
  fa.g.visible = fk.g.visible = fn.visible = false; const x = t - v(42.3), step = clamp(x / .36, 0, 4.99), n = t > v(44.28) ? 6 : t < v(42.3) ? 0 : Math.floor(step) + 1, i = Math.floor(step), last = on(t, 44.0, 44.28), a = mix3(SPOT[i], SPOT[Math.min(4, i + 1)], ramp(step % 1, .6, 1)); FAMILY.redraw(n);
  show(t, SIX); hands({ r: [-.2, -.08, .02], l: mix3(mix3([.25, -.4, .07], a, on(t, 41.95, 42.3)), SPOT[5], last), thumb: [.055, .055, .03] });
}

/* ---------- the trip ---------- */
const sitDadi = p => { p.skirt.visible = p.hem.visible = false; };
const M = hills(), m7 = suv(M, '#c4202f', true), mp = [papa(m7, PAPA), mummy(m7), kabir(m7), dadi(m7, { shawl: '#c2415a' }), didi(m7, 0), didi(m7, 1)]; m7.position.set(0, 0, 0); m7.rotation.y = P2; sitDadi(mp[3]);
function drive(t) {
  M.go((t - v(51)) * 6); m7.position.y = .012 * wave(t * 11); const side = (k, o) => ({ yaw: .75, look: [.3, .1], brow: .8, shut: wink(t, k), l: [.15, .9, .3], r: [-.15, .9, .3], ...o });
  inside(m7, true, [[mp[0], -.36, .42, 0, { shut: wink(t, 1) }], [mp[1], .36, .42, 0, side(2)], [mp[2], .4, -.62, 1, side(0)], [mp[3], .4, -.62 - .62, 0, side(1)], [mp[4], -.4, -.62, 1, { shut: wink(t, 2) }], [mp[5], -.4, -1.3, 1, { shut: wink(t) }]]);
}
const Z = rear(), tape = paper(Z, OLD, .42); place(tape, [-.02, .93, .02], [-.03, 0, -.04]); for (const s of [-1, 1]) quad(Z, .13, .05, null, [-.02 + s * .19, 1.17, .034], { rot: [0, 0, -s * .7] }).material = flat('#f4dc8a');
const zd = dadi(Z, { shawl: '#c2415a' }), zk = kabir(Z), zb = didi(Z, 0); sitDadi(zd);
function wish(t) { OLD.redraw(1); zd.pose({ sit: 1, at: [-.02, .16, -.3], yaw: Math.PI, look: [0, 0] , head: [0, .1 * wave(t), 0]}); zk.pose({ sit: 1, at: [.62, .5, -.3], yaw: Math.PI, look: [0, 0], head: [0, .3, 0] }); zb.pose({ sit: 1, at: [-.66, .5, -.3], yaw: Math.PI, look: [0, 0], head: [0, -.3, 0] }); }

/* ---------- shots, words, cards ---------- */
const OFFICE2 = [1.04, 1.04, 1.02, '#fff3e0', 1.7, 1.8], DAWN = [1.05, 1.04, 1.02, '#ffd29a', 2, 1.6], CLEAR = [1.08, 1.04, 1.02, '#fff0d6', 2.1, 1.8], LAMP = [.95, 1.05, 1.02, '#ffd08a', 1.7, 1.35], c = (...a) => a;
const SHOTS = [
  [0, S, letter, gaze(v, [[-.3, 0, 1.25, 9.2, 0, 1.95, -1, 50], [2.4, 0, 1.25, 9.0, 0, 1.95, -1, 48], [3.4, 0, 1.3, 9.0, 0, 2.35, -1, 47], [5.3, 0, 1.3, 8.8, 0, 2.45, -1, 45]]), 0, DAY],
  [v(5.26), F, ask, gaze(v, [[5.2, 0, 1.6, 2.6, 0, 1.6, -1, 58], [8.4, 0, 1.6, 2.1, 0, 1.55, -1, 54], [10.6, 0, 1.58, 2.0, 0, 1.52, -1, 54], [11.4, .15, 1.45, 1.1, .4, 1.0, -.7, 48], [12.6, .2, 1.42, .95, .42, 1.02, -.7, 46]]), 0, OFFICE2],
  [v(12.38), F, give, c(.05, 1.5, 2.6, .02, .9, -.8, 50), c(.02, 1.5, 2.2, 0, .92, -.8, 49), OFFICE2],
  [v(15.26), DOOR, door, c(0, 1.55, 2.0, 0, 1.3, -.8, 47), c(0, 1.55, 1.8, 0, 1.28, -.8, 46), DAY],
  [v(20.62), B, find, gaze(v, [[20.5, .5, 1.6, 1.5, .7, .75, -.7, 58], [21.3, .8, 1.5, 1.1, 1.25, .68, -.6, 48], [22.0, .7, 1.45, 1.1, 1.0, .6, -.6, 50], [22.8, .1, 1.15, 1.25, .1, .22, -.3, 56], [24.2, .1, 1.2, 1.05, .1, .2, -.05, 54], [25.5, .1, 1.2, .82, .1, .2, -.03, 50]]), 0, LAMP],
  [v(25.48), B, old, gaze(v, [[25.4, .1, 1.2, .82, .1, .2, -.03, 50], [26.2, .1, 1.24, .95, .05, .55, -.4, 50], [30.0, .1, 1.24, .92, .05, .55, -.4, 47], [30.7, -.25, 1.3, .55, -.72, .72, -.9, 50], [32.3, -.3, 1.28, .4, -.76, .72, -.9, 46]]), 0, LAMP],
  [v(32.15), ST, five, c(0, 2.1, 9.2, 0, 1.35, -.5, 42), c(0, 2.0, 8.6, 0, 1.35, -.5, 42), DAWN],
  [v(36.36), S, arrive, c(0, 1.75, 10.0, 0, 1.1, -1, 46), c(0, 1.7, 9.3, 0, 1.15, -1, 46), DAY],
  [v(42.0), F, count, c(0, 1.6, 2.4, 0, 1.75, -1.6, 48), c(0, 1.6, 2.2, 0, 1.75, -1.6, 45), OFFICE2],
  [v(44.75), S, photo, c(0, 1.6, 10.0, 0, 1.05, -1, 46), c(0, 1.6, 9.4, 0, 1.05, -1, 46), DAY],
  [v(52.0), M, drive, c(-.2, 2.1, 10.8, 0, 3.2, 0, 44), c(.2, 2.0, 10.2, 0, 3.2, 0, 44), CLEAR],
  [v(54.65), Z, wish, c(0, 1.42, 1.95, 0, 1.0, -.4, 48), c(0, 1.42, 2.3, 0, .86, -.4, 48), DAWN],
];
const SUBS = [
  [0, 2.38, 'Har bachcha <b>Santa</b> ko<br>chitthi likhta hai.'], [2.42, 5.2, 'Kabir ne<br><b>Dee Emm Mahindra</b><br>ko likhi.'], [5.26, 7.45, 'Papa <b>nayi gaadi</b><br>dekhne aaye the.'], [7.52, 8.65, 'Advisor ne poocha,'], [8.7, 10.5, '"Family mein<br><b>kitne log</b> hain?"'], [10.54, 11.22, 'Papa bole,'], [11.24, 12.3, '<b>"Paanch."</b>'],
  [12.38, 15.2, 'Kabir ne chupchaap <b>chitthi</b><br>advisor ko de di.'], [15.26, 17.8, 'Ghar pe Dadi ne<br><b>hamesha ki tarah</b> kaha,'], [17.88, 18.95, '"<b>Tum log jao.</b>'], [19, 20.55, 'Mere <b>ghutne</b> mein dard hai."'],
  [20.62, 22.0, 'Raat ko <b>Papa</b> ko'], [22.02, 24.5, 'Dadi ke palang ke neeche<br>ek <b>bag</b> mila.'], [24.6, 25.4, '<b>Packed.</b>'], [25.48, 27.7, 'Andar Kabir ki<br><b>ek aur chitthi</b> thi.'], [28.12, 29.6, '<b>Pichhle saal</b> ki.'],
  [30.26, 31.9, 'Dadi ne <b>chhupa di</b> thi.'], [32.2, 33.72, 'Taaki Papa ko<br><b>bura na lage</b>'], [33.76, 36.3, 'ki gaadi mein sirf<br><b>paanch seat</b> hain.'],
  [36.36, 39.15, 'Phir poori family<br><b>Dee Emm Mahindra</b><br>pahunchi.'], [39.22, 42.0, 'Advisor ne <b>sabse pehle</b><br>Dadi ko bithaya.'], [42.04, 44.2, 'Aur is baar Papa ne<br><b>sahi gina.</b>'], [44.28, 44.75, '<b>"Chhe."</b>'],
  [44.84, 46.45, '<b>25 December.</b>'], [46.48, 49.4, 'Showroom ke bahar nayi<br>gaadi ki <b>pehli photo.</b>'], [49.48, 51.95, 'Is baar photo mein<br><b>Dadi bhi thi.</b>'], [52, 54.55, 'Is Christmas, <b>sabko saath</b><br>le jaana.'],
].map(([a, b, s]) => [a ? v(a) : 0, v(b), s]);
const logo = '<img src="ek-seat/mark.png" style="width:180px"><br><img src="ek-seat/word.png" style="width:500px;margin:14px 0 6px">', $ = q => document.querySelector(q);
document.head.insertAdjacentHTML('beforeend', `<style>#sub{color:#fff}#sub b{color:#fff;background:${RED};-webkit-text-stroke:0;padding:0 .16em .04em;border-radius:.14em;white-space:nowrap}
#card{background:#0b0b0d;top:244px;padding:36px 40px 40px}#card h1{white-space:nowrap;font:400 84px/1.15 Anton;margin:0 0 6px}#card h2{background:${RED};color:#fff;font:400 84px/1.15 Anton;margin-top:24px}#card h3{font:800 58px Jakarta}#card small{display:block;margin-top:20px;font:700 30px Jakarta;color:#b9bdc6}
#shot{position:absolute;inset:0;pointer-events:none}#shot i{position:absolute;inset:0;background:#fff}#shot u{position:absolute;inset:34px;border:16px solid #fff;border-radius:26px}#wish{position:absolute;inset:0;text-align:center}#wish h1{position:absolute;top:1300px;width:1080px;white-space:nowrap;font:400 122px/1.2 Anton;color:#fff;-webkit-text-stroke:20px ${RED};paint-order:stroke fill}#wish div{position:absolute;top:1475px;left:250px;width:580px;background:#0b0b0d;border-radius:36px;padding:22px 0 18px}</style>`);
$('#card').innerHTML = '<h1>SCORPIO-N | XUV 7XO</h1><p>6 aur 7 seater SUVs</p><h2 style="font-size:72px;white-space:nowrap">Test drive book kijiye</h2><h3>95995 58379</h3><p>Gurgaon mein 6 showrooms</p><small>Cartoon car. Asli gaadi alag dikhti hai.</small>'; document.body.insertAdjacentHTML('beforeend', `<div id="shot"><u></u><i></i></div><div id="wish"><h1>MERRY CHRISTMAS!</h1><div>${logo}</div></div>`);
film({ shots: SHOTS, subs: SUBS, rooms: [S, F, DOOR, B, ST, M, Z], end: END, card: [v(52.7), v(54.61)], lens: .24 });
const draw = window.render; window.render = t => { draw(t); const k = ramp(t, v(56.15), v(56.5)), snap = t - v(51.15); $('#shot u').style.opacity = snap > 0 && t < v(52) ? 1 : 0; $('#shot i').style.opacity = snap > 0 ? clamp(.9 - snap * 3) : 0; $('#wish').style.opacity = k; $('#wish').style.transform = `translateY(${60 * (1 - k)}px)`; }; // the wish, while the voice says it
