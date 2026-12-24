// "Do Tiffin", the full film, seen through Rohan's eyes. We see him from outside only in the first and the last picture.
// t = seconds in the film. v(x) turns seconds in the recorded take into film seconds:
// the voice starts at .3 s and four silences were added (the audio file with pauses has the same ones).
import LIPS from './lips.js';
import { clamp, ramp, flat, box, ball, limb } from '../kit.js';
import { film, cam, me, mine, gaze, mix, mix3, wave, R, V, P2, group, DAY, DULL, HOME, NIGHT, OFFICE, MORNING } from '../look.js';
import { rohan, papa, mummy, boss, tiffin, note, phone, screens, laptop, ledger, pigeon, park, wetPark, shed, rain, home, office, cv } from './world.js';
const START = .3, v = x => x + START + (x > 58.6 ? .9 : 0) + (x > 60 ? .9 : 0) + (x > 112 ? .4 : 0) + (x > 123.9 ? 1 : 0), END = 131.6;
const lips = t => { const i = Math.max(0, (t - START) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0; // this person speaks from a to b in the take
const only = (all, ...on) => all.forEach(p => { (p.g || p).visible = on.includes(p); });
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const wink = (t, k = 0) => (t + k * 1.3) % 3.1 < .13, on = (t, a, b = a + .5) => ramp(t, v(a), v(b));

/* ---------- his eyes and his hands ---------- */
const eyes = (keys, walk, at = v, pace) => gaze(at, keys, walk, pace);
const hands = mine({ sleeve: '#8fb8e8', cuff: '#a9caf0', skin: '#c98e62' });
const T = tiffin(me), LAP = laptop(me), PHONE = Object.fromEntries(Object.entries({ quiet: screens.QUIET, ad: screens.AD, chat0: screens.CHAT[0], chat1: screens.CHAT[1], chat2: screens.CHAT[2] }).map(([k, s]) => [k, phone(me, s)])), RS = [note(me, 20, .3), note(me, 20, .3)], CASH = group(me), props = [T, LAP, CASH, ...RS, ...Object.values(PHONE)];
const fan = g => { for (let i = 0; i < 5; i++) { const n = note(g, 500, .24); n.position.set(.012 * i, .004 * i, .01 * i); n.rotation.z = -.32 + i * .16; } }; fan(CASH); T.scale.setScalar(.78);
const bare = o => { props.forEach(p => p.visible = false); hands({ l: [.2, -.41, 0], r: [-.2, -.41, 0], ...o }); };
const tif = (t, { at = [0, 0, 0], lid = 0, tilt = 0, roll = 0 } = {}) => { props.forEach(p => p.visible = false); T.visible = true; T.lid(lid); T.position.set(0, -.47, 0); T.rotation.set(tilt, 0, 0); hands({ at: [at[0] + .006 * wave(t * 1.3), at[1] + .004 * wave(t * 1.9), at[2]], roll }); };
const cell = (k, { at = [0, 0, 0], turn = 0, size = 1.75 } = {}) => { props.forEach(p => p.visible = false); PHONE[k].visible = true; PHONE[k].scale.setScalar(size); PHONE[k].position.set(0, .03, 0); PHONE[k].rotation.set(-.08, turn, 0); hands({ l: [.088 * size, -.19, -.02], r: [-.088 * size, -.19, -.02], at, thumb: [.055, .05, .06] }); };
const work = (t, n) => { props.forEach(p => p.visible = false); LAP.visible = true; LAP.show(n); LAP.scale.setScalar(1.08); LAP.position.set(0, -.1 - .22 * on(t, 105, 105.4), -.02); LAP.rotation.set(.3, 0, 0); const k = .012 * wave(t * 19); hands({ l: [.12, -.2 + k, .11], r: [-.12, -.2 - k, .11], thumb: [.05, .0, .05] }); };

/* ---------- the park ---------- */
const spoon = g => { const s = group(g); limb(s, [0, 0, 0], [0, 0, .16], .01, '#cfd6df'); ball(s, .032, '#cfd6df', [0, 0, -.025], { scale: [.8, .3, 1.25] }); return s; };
const P = park(), pr = rohan(P), pp = papa(P), pt = tiffin(P), big = tiffin(P, 1.45), birds = [[-.95, .75], [-.35, 1.05], [.5, .95], [1.0, .6], [.15, 1.4], [-1.35, 1.25]].map(([x, z], i) => { const b = pigeon(P); b.position.set(x, 0, z); b.rotation.y = R(i + 7) * 6; return b; }), eat = [0, 1].map(() => spoon(P)), ring = phone(P, screens.RING), book = ledger(P), pen = limb(P, [0, 0, 0], [.02, .13, -.03], .009, '#2a4fb0'), work2 = [boss(P, '#59637a', '#2a2526'), boss(P, '#7a4b57', '#3a2420', { tie: '#e6ddc8' })], bags = work2.map(() => box(P, [.09, .26, .36], '#3a2f2a', [0, 0, 0])), parkAll = [pr, pp, pt, big, ...eat, ring, book, pen, ...work2, ...bags];
const hold = (p, tf) => place(tf, p.near(0, .87, .33), [0, p.g.rotation.y, 0]), HOLD = { l: [.13, 1.02, .31], r: [-.13, 1.02, .31] };
const peck = t => birds.forEach((b, i) => { b.visible = true; b.peck(Math.max(0, wave(t * 7 + i * 2)) * (wave(t * .9 + i * 1.7) > .1 ? 1 : 0)); });
function alone(t) { // nine o'clock on a bench; then we go into his eyes
  only(parkAll, pr, pt); pt.lid(0); peck(t); const glance = on(t, 3.1, 3.4), front = on(t, 3.6, 4.1);
  pr.pose({ sit: 1, look: [.5 * wave(t * 1.1) * (1 - glance) - .6 * glance * (1 - front), 0], brow: .1 + .8 * glance, shut: wink(t), head: [.02, .3 * wave(t * .8) * (1 - glance) - .35 * glance * (1 - front), 0], ...HOLD }); hold(pr, pt);
}
function bench(t) { // everyone else is walking to an office
  only(parkAll, ...work2, ...bags); peck(t); work2.forEach((p, i) => { const x = 1.55 - (t - v(4.6)) * .95 + i * 1.15; p.pose({ at: [x, .012 * Math.abs(wave(t * 6 + i)), 2.5 + .45 * i], yaw: -P2, step: .5 * wave(t * 6 + i), look: [0, -.2 + .1 * i], shut: wink(t, i) }); place(bags[i], p.near(i ? .33 : -.33, .52, .05), [0, p.g.rotation.y, 0]); });
  tif(t, { at: [0, -.12 * on(t, 6.2, 6.9), 0] });
}
function books(t) { // twenty-five years of accounts, and nobody to do them for
  only(parkAll, pp, book, pen); peck(t); const up = on(t, 77.4, 78.1), n = 1 - up; bare({ l: [.24, -.5, 0], r: [-.24, -.5, 0] });
  pp.pose({ sit: 1, at: [-.3, 0, 0], yaw: .5, look: [mix(.1, .5, up), mix(-.9, 0, up)], brow: mix(-.1, .9, up), mood: up > .5 ? 'sad' : 'smile', shut: wink(t), head: [.22 * n, .1 + .25 * up, 0], l: [.2, 1.0, .33], r: [-.06 + .05 * wave(t * 3) * n, 1.06 + .012 * wave(t * 17) * n, .4] });
  place(book, pp.near(0, 1.0, .4), [-.75, .5, 0]); pen.position.set(...pp.near(-.05 + .05 * wave(t * 3) * n, 1.07 + .012 * wave(t * 17) * n, .45)); pen.visible = true;
}
function study(t) { only(parkAll, pp); peck(t); pp.pose({ sit: 1, at: [-.3, 0, 0], yaw: .75, look: [.4, -.4], brow: .4, mood: 'smile', shut: wink(t), head: [.1, .1, 0], l: [.14, .92, .3], r: [-.14, .92, .3] }); work(t, t > v(82.44) && t < v(100) ? 1 : 0); }
function silent(t) { only(parkAll, pp); peck(t); const s = on(t, 87.2, 87.6); pp.pose({ sit: 1, at: [-.3, 0, 0], yaw: .5, look: [mix(.6, .1, s), -.3 - .5 * s], brow: 1, mood: 'sad', shut: wink(t, 1), head: [.05 + .2 * s, .3 * (1 - s), 0], l: [.14, .92, .3], r: [-.14, .92, .3] }); cell('quiet', { at: [.045, -.12, 0], size: 1.35 }); }
function call(t) { // he stands up to answer, the way he did in his old office
  only(parkAll, pp, ring); peck(t); const see = on(t, 90.2, 90.5), up = on(t, 90.5, 91.1), s = 1 - up, buzz = see * s * .012 * wave(t * 90);
  const e = mix3([.12, 1.06, .34], [.24, 1.52, .1], up); pp.pose({ sit: s, at: [-.3, 0, .02 + .2 * up], yaw: .5 + .25 * up, look: [.2, mix(-.9 * see, .2, up)], brow: .2 + .8 * see, mood: see < .4 ? undefined : up > .2 ? undefined : 'smile', talk: up > .2 ? .35 + .3 * Math.abs(wave(t * 9)) : 0, shut: wink(t), head: [.2 * see * s, .1, 0], l: e, r: [mix(-.14, -.27, up), mix(.92, .73, up), mix(.3, .02, up)] });
  const h = pp.near(e[0] - .03 * s + .02 * up, e[1] + .08, e[2] + .05 * s); place(ring, [h[0] + buzz, h[1], h[2]], [-.35 * s, pp.g.rotation.y + (1.35 + Math.PI) * up, .1]); bare({ l: [.24, -.5 + .1 * up, 0], r: [-.24, -.5 + .1 * up, 0] });
}
function last(t) { // out of his eyes again. Nine o'clock, two people, one tiffin
  only(parkAll, pr, pp, big, ...eat); big.lid(0); peck(t); const us = on(t, 125.7, 126.5);
  pr.pose({ sit: 1, at: [-.33, 0, 0], yaw: .12, look: [.6 * (1 - us), 0], brow: .5, mood: 'smile', shut: wink(t), head: [0, .45 * (1 - us), .04], l: [.12, .95, .36], r: [-.16, 1.05, .34] });
  pp.pose({ sit: 1, at: [.33, 0, 0], yaw: -.12, look: [-.6 * (1 - us), 0], brow: .5, mood: 'smile', shut: wink(t, 1), head: [0, -.45 * (1 - us), -.04], l: [.16, 1.05, .34], r: [-.12, .95, .36] }); place(big, [0, .345, .26], [0, .2, 0]);
  [pr.near(-.16, 1.08, .36), pp.near(.16, 1.08, .36)].forEach((h, i) => place(eat[i], [h[0], h[1] + .13, h[2] + .02], [P2, 0, i ? -.15 : .15]));
}

/* ---------- home. hr is only his legs, for when he looks down ---------- */
const H = home(), hr = rohan(H), hp = papa(H), hm = mummy(H), ht = tiffin(H, 1.45), cash = group(H), spoons = [0, 1].map(() => spoon(H)), drop = ball(H, .022, flat('#8fdcff'), [0, 0, 0], { scale: [.7, .4, .7] }); fan(cash);
const MUD = '#7d5a34', mud = [hr, hp].map(p => p.shoes.map((sh, n) => { const q = group(sh); box(q, [.145, .045, .285], MUD, [0, -.035, 0], { id: .81 }); for (let i = 0; i < 7; i++) ball(q, .03 + .012 * R(i + n * 9), MUD, [.066 * (i % 2 ? 1 : -1), -.02, -.12 + .04 * i], { scale: [.45, .8 + .8 * R(i + 4), 1.5], id: .81 }); for (const [x, z, r] of [[.01, .11, .05], [-.03, .02, .032], [.035, -.06, .036]]) ball(q, r, MUD, [x, .042, z], { scale: [1.2, .3, .9], id: .81 }); return q; }));
const marks = group(H); for (const [x, z, a] of [[.42, -.17, .1], [.64, -.15, -.1], [.38, .2, .15], [.67, .28, -.05]]) { ball(marks, .5, MUD, [x, .004, z + .05], { scale: [.12, .008, .16], noInk: true, rot: [0, a, 0] }); ball(marks, .5, MUD, [x, .004, z - .1], { scale: [.095, .008, .09], noInk: true }); } // what Papa's shoes leave on the floor
hr.g.children.forEach(m => { if (m.isMesh || m === hr.head) m.visible = false; });
const homeAll = [hr, hp, hm, ht, cash, ...spoons, drop, H.table, marks], homeCast = (n, night, ...who) => { only(homeAll, ...who); H.when(n, night); H.plates.visible = n === 0; mud.flat().forEach(q => q.visible = false); };
function lie(t) { // "Papa, job lag gayi."
  homeCast(0, false, hp, hm); const joy = on(t, 15.7, 16.0), hug = on(t, 15.9, 16.6), say = on(t, 14.7, 15.0) * (1 - on(t, 16.2, 16.6)); bare({ l: [.17, -.41 + .1 * say, 0], r: [-.17, -.41 + .1 * say, 0] });
  hp.pose({ at: [mix(.2, .12, hug), 0, mix(-.3, .02, hug)], yaw: -.1, look: [0, .15], brow: .5 + .5 * joy, mood: joy > .3 ? 'smile' : undefined, shut: wink(t), head: [-.04, 0, .06 * wave(t * 6) * joy], l: mix3([.29, .72, .08], [.42, 1.3, .3], joy), r: mix3([-.29, .72, .08], [-.42, 1.3, .3], joy) });
  hm.pose({ at: [-.48, 0, -.7], yaw: .2, look: [.2, .1], brow: .2 + .5 * joy, mood: 'smile', shut: wink(t, 1), l: [.05, 1.12, .27], r: [-.05, 1.12, .27] });
}
const table = z => { H.table.visible = true; H.table.position.set(0, 0, z); H.table.rotation.y = P2; };
function dinner(t) { // Papa asks for the rent and does not look up. After the turn we see it again, from close
  const again = t > v(60), ask = said(t, 18.5, 21.6), peek = again ? on(t, 63.9, 64.2) * (1 - on(t, 64.7, 65)) : 0; homeCast(0, true, hp, hm, H.table); table(.25); bare({ l: [.2, -.42, .02], r: [-.17, -.4, .0] });
  hp.pose({ sit: 1, at: [0, 0, -.62], look: [mix(.55, 0, peek), mix(-.95, .1, peek)], brow: again ? 1 : -.1, talk: again ? 0 : ask, mood: again ? 'sad' : undefined, shut: wink(t), head: [mix(.2, .02, peek), mix(.25, 0, peek), .02], l: [.2, .98, .36], r: [-.1, .98 + .02 * wave(t * 5), .38] });
  hm.pose({ at: [-.62, 0, -.5], yaw: .5, look: [.4, -.4], brow: .6, shut: wink(t, 2), head: [.08, .2, 0], l: [.12, 1.05, .28], r: [-.12, 1.05, .28] });
}
function pocket(t) { // ten days on the wall, forty rupees in the hand
  homeCast(0, false); const up = on(t, 23.5, 24.2); bare({ l: [.13, mix(-.62, -.2, up), .02], r: [-.13, mix(-.62, -.2, up), .02], thumb: [.06, .05, .05] }); RS.forEach((n, i) => { n.visible = true; n.position.set(-.075 + i * .13, mix(-.95, -.09, up) + .02 * i, .02 + i * .012); n.rotation.set(-.15, 0, .16 - i * .3 + .02 * wave(t * 3)); });
}
function shoes(t) { // two pairs of muddy shoes. Only one pair is spoken about
  homeCast(0, false, hr, hp, hm, marks); mud.flat().forEach(q => q.visible = true); const ask = said(t, 28.5, 31), down = on(t, 26.3, 26.7) * (1 - on(t, 28.3, 28.6)), hide = on(t, 27.5, 28.2); bare({ l: [.24, -.5, 0], r: [-.24, -.5, 0] });
  hr.pose({ at: [-.02, -.08, .98], yaw: Math.PI }); hr.shoes.forEach(s => { s.parent.parent.rotation.x = -.5; s.rotation.x = .4; }); // legs come from below, like when you look at your own feet
  hm.pose({ at: [-.32, 0, -.3], yaw: .22, look: [.1, -.9 * down], brow: mix(.5, .8, down), talk: ask, shut: wink(t), head: [.25 * down, 0, 0], l: [.12, 1.02, .34], r: [-.29, .74, .08] });
  const off = on(t, 31.2, 31.6); hp.pose({ at: [.53, 0, -.18 - .42 * hide], yaw: -.15, look: [mix(-.2, .7, off), mix(0, -.5, off)], brow: 1, mood: 'sad', shut: wink(t, 1), head: [.06, .5 * off, 0], l: [.06, 1.02, .3], r: [-.06, 1.02, .3] });
}
function loan(t) { homeCast(1, false); cell(t < v(34.5) ? 'chat0' : t < v(35.05) ? 'chat1' : 'chat2', { at: [0, -.02 - .5 * (1 - on(t, 33.5, 33.9)), 0] }); }
function salary(t) {
  const cryT = t - v(39.2), give = on(t, 35.9, 37.1), c = on(t, 38.85, 39.2), knows = on(t, 40.5, 40.9) * (1 - on(t, 41.4, 41.7)); homeCast(1, false, hm, ...(cryT > 1.4 ? [drop] : []));
  hm.pose({ at: [0, 0, -.35], look: [0, mix(mix(-.7, .1, on(t, 37.7, 38)), -.8, c) + .9 * knows], brow: .4 + .6 * c, mood: c > .4 ? 'sad' : 'smile', shut: wink(t), head: [mix(.12, .2, c) - .2 * knows, 0, 0], r: mix3([-.2, .9, .3], [-.12, 1.07, .42], give), l: mix3([.2, .9, .3], [.12, 1.07, .42], give), cry: cryT > .1 ? cryT * .55 : 0 });
  bare({ l: [mix(.09, .2, on(t, 37.2, 37.8)), mix(-.3, -.46, on(t, 37.2, 37.8)), -.12 * give], r: [mix(-.09, -.2, on(t, 37.2, 37.8)), mix(-.3, -.46, on(t, 37.2, 37.8)), -.12 * give], thumb: [.05, .05, .05] });
  const a = me.localToWorld(V(-.02, -.2, .02)).toArray(), b = hm.near(-.03, 1.13, .46), p = mix3(a, b, give); place(cash, p, [-.45, 0, 0]); drop.position.set(p[0] + .04, p[1] + .04, p[2] + .06);
}
function month(t) { homeCast(1, false); bare({ l: [.24, -.6, 0], r: [-.24, -.6, 0] }); }
function truth(t) { // they are ready to confess. She already has the tiffin ready
  const serve = on(t, 117.4, 118.5), k = on(t, 122.6, 123.1); homeCast(1, true, hp, hm, H.table, ...(serve > .02 ? [ht] : []), ...(k > .02 ? spoons : [])); table(.3); ht.lid(0); bare({ l: [.2, -.44 - .2 * serve, 0], r: [-.2, -.44 - .2 * serve, 0] });
  hp.pose({ at: [-.62, 0, .38], yaw: 1.5, look: [mix(-.2, .5, on(t, 114, 114.4)), -.1], brow: 1, mood: 'sad', shut: wink(t, 1), head: [.05 + .16 * Math.max(0, wave((t - v(113.2)) * 5)) * (t > v(113.2) && t < v(114.4) ? 1 : 0), mix(-.55, .3, on(t, 114, 114.4)), 0], l: [.07, 1.0, .3], r: [-.07, 1.0, .3] });
  hm.pose({ at: [.08, 0, -.72], look: [0, mix(.1, -.8, serve)], brow: .35, mood: t > v(116) ? 'smile' : undefined, shut: wink(t), head: [.16 * serve, 0, 0], r: mix3([-.12, .95, .3], [mix(-.17, -.24, k), .88, .56], serve), l: mix3([.12, .95, .3], [mix(.17, .24, k), .88, .56], serve) });
  place(ht, mix3([.08, .5, -.35], [.08, .648, -.1], serve), [0, .2, 0]); ht.visible = serve > .02; spoons.forEach((s, i) => { place(s, [.08 + (i ? .075 : -.075), mix(.95, .665, k), .16], [0, i ? -.12 : .12, 0]); s.scale.setScalar(1.3); s.visible = k > .02; });
}
const tear = () => salary(v(41.9)); // the same tear again

/* ---------- the interviews ---------- */
const O = office(), bosses = [boss(O, '#59637a', '#2a2526', { glasses: true }), boss(O, '#7a4b57', '#3a2420', { tie: '#e6ddc8' }), boss(O, '#46605a', '#77747a', { moustache: true })], paper = cv(O), offAll = [...bosses, paper];
function no(t) { // three rooms, one word
  const i = t < v(8.75) ? 0 : t < v(10.1) ? 1 : 2, b = bosses[i], asks = said(t, 10.2, 11.45), low = i === 2 ? on(t, 9.95, 10.25) : 0; only(offAll, b, paper); O.desk.position.set(0, 0, .05); bare({ l: [.12, -.37, .02], r: [-.12, -.37, .02] });
  b.pose({ sit: 1, at: [0, 0, -.5], look: [0, mix(-.9, .1, low)], brow: i === 2 ? .7 * low : -.6, talk: asks, mood: i < 2 ? 'sad' : undefined, shut: wink(t, i), head: [.14 * (1 - low), i < 2 ? .16 * wave(t * 9) : 0, 0], r: [-.15, mix(1.0, .94, low), .42], l: [.15, mix(1.0, .94, low), .42] }); place(paper, b.near(0, mix(1.06, .97, low), .46), [mix(-.5, -1.1, low), Math.PI, 0]);
}
function yes(t) { // the same chair, the same word, another answer
  const b = bosses[2], out = on(t, 95.5, 95.9), turn = on(t, 96.7, 97.3), near = on(t, 97.3, 98), down = on(t, 101.2, 101.9), asks = said(t, 94.3, 95.4); only(offAll, b, paper); O.desk.position.set(0, 0, .05);
  b.pose({ sit: 1, lean: .1 * near, at: [0, 0, -.5], look: [0, mix(mix(-.9, .1, on(t, 94, 94.3)), -.35, near) + .4 * on(t, 99.5, 99.8)], brow: .2 + .7 * near, talk: asks, mood: t > v(99.6) ? 'smile' : undefined, shut: wink(t, 1), head: [.1, 0, .05 * near], r: mix3([-.15, .98, .42], [-.24, .92, .46], down), l: mix3([.15, .98, .42], [.24, .92, .46], down) });
  place(paper, mix3(b.near(0, 1.0, .46), [-.02, .665, .1], down), [mix(-.6, -P2, down), mix(Math.PI, 0, down), .08 * down]);
  if (out > .02 && t < v(100.9)) { cell('ad', { at: [.05 * near, mix(-.75, -.04, out) - .3 * near - .6 * on(t, 100.3, 100.9), -.1 * near], turn: Math.PI * turn, size: mix(1.75, 1.35, near) }); } else bare({ l: [.12, -.37, .02], r: [-.12, -.37, .02] });
}

/* ---------- the rain and the shed ---------- */
const W = wetPark(), wetRain = rain(W, 150, 7), S = shed(), sp = papa(S), his = tiffin(S), shedRain = rain(S, 230, 11);
const under = p => Math.abs(p.x) < 1.75 && p.z > -1.45 && p.z < 1.45 && p.y < 2.5, cover = t => on(t, 46.8, 47.4) * (1 - on(t, 50.7, 51.3));
const wet = t => tif(t, { at: [0, .74 * cover(t), .02] });
const away = () => clamp(Math.atan2(.04 - cam.position.x, -cam.position.z), -.95, -.35); // his face stays hidden until he turns
function downpour(t) { wetRain(t); wet(t); }
function run(t) { shedRain(t, under); sp.pose({ sit: 1, at: [.04, 0, 0], look: [0, -.5], head: [.34, away(), 0], ...HOLD }); hold(sp, his); his.lid(0); wet(t); }
function stranger(tf) { // from behind, then he turns
  const t = tf - 51.5; shedRain(tf, under); const turn = ramp(t, 7.85, 8.45), see = ramp(t, 8.25, 8.6), down = ramp(t, 11.3, 12.5), w = steps(tf);
  sp.pose({ sit: 1, at: [.04, 0, 0], yaw: .7 * turn, look: [.25 * see * (1 - down), mix(-.5, .25, see) - .9 * down], brow: .9 * see - .1 * down, head: [mix(.34, -.06, turn) + .26 * down, mix(away(), .66, turn) - .3 * down, .05 * down], mood: see > .4 && !down ? undefined : 'sad', talk: .55 * see, shut: [9.35, 10.9, 13.2].some(b => Math.abs(t - b) < .07), ...HOLD }); hold(sp, his); his.lid(0);
  const slip = t > 8.6 ? Math.exp(-(t - 8.6) * 2.2) : 0; // his own tiffin nearly falls
  tif(tf, { at: [.085 * ramp(t, 8.3, 9) + .012 * w * wave(t * 5.6), -.014 * w * Math.abs(wave(t * 5.6)) - .1 * ramp(t, 8.55, 8.75) * (1 - .7 * ramp(t, 9, 10)) - .1 * ramp(t, 11, 12.2) + .012 * slip * wave(t * 34), 0], roll: .05 * w * wave(t * 5.6) + .16 * slip * wave((t - 8.6) * 15) });
}
const steps = tf => { const t = tf - 51.5; return 1 - ramp(t, 4.4, 5.4) * .8 - ramp(t, 6.8, 7.4) * .2; };
function bhindi(t) { // side by side on the bench
  shedRain(t, under); const a = on(t, 66.9, 67.6), b = on(t, 68.4, 69.0), joy = on(t, 70.8, 71.1) * (1 - on(t, 72, 72.3)), stop = on(t, 72.1, 72.6), ha = joy * Math.abs(wave(t * 13)), at = on(t, 70.6, 71), dn = 1 - at;
  sp.pose({ sit: 1, at: [-.3, 0, 0], yaw: .5, look: [mix(.1, .35, at), mix(-.85, .15, at)], brow: .3 + .5 * joy + .7 * stop, mood: joy > .3 ? 'smile' : 'sad', shut: wink(t) || ha > .9, head: [.24 * dn - .1 * joy * (1 + .4 * ha), .25 * at, .05 * joy * wave(t * 7)], l: mix3([.13, 1.02, .31], [.24, 1.0, .3], a), r: [-.13, 1.02, .31] }); hold(sp, his); his.lid(a);
  tif(t, { at: [.07, .03 * at - .16 * on(t, 72, 72.6) + .008 * ha, 0], lid: b, tilt: .55 * b });
}

const c = (...a) => a, STORM = [.98, 1.06, 1, '#c3d4ff', 1.5, 1.12], WARM = [1.02, 1.06, 1.02, '#fff0dc', 1.35, 1.2], seat = [.72, 1.34, .28];
const SHOTS = [
  [0, P, alone, c(0, 1.05, 3.0, 0, .66, 0, 45), c(0, 1.1, 2.75, 0, .72, 0, 45), MORNING], [v(3.1), P, alone, c(0, 1.1, 2.75, 0, .72, 0, 45), c(0, 1.36, .34, 0, 1.345, 0, 45), MORNING],
  [v(4.62), P, bench, eyes([[4.6, 0, 1.36, .1, .5, 1.12, 3, 74], [5.6, 0, 1.36, .1, .1, 1.25, 3, 72], [6.1, 0, 1.36, .1, 0, 1.2, 3, 70], [7.2, 0, 1.34, .12, 0, .72, 1.5, 66]]), 0, MORNING, DAY],
  [v(7.25), O, no, eyes([[7.2, 0, 1.36, 1.1, 0, 1.1, -.5, 60], [8.75, 0, 1.36, 1.05, 0, 1.12, -.5, 58]]), 0, OFFICE], [v(8.75), O, no, eyes([[8.7, 0, 1.36, 1.1, 0, 1.1, -.5, 60], [10.1, 0, 1.36, 1.05, 0, 1.12, -.5, 58]]), 0, OFFICE], [v(10.1), O, no, eyes([[10.1, 0, 1.36, 1.05, 0, 1.12, -.5, 58], [10.6, 0, 1.36, .95, 0, 1.18, -.5, 52], [11.5, 0, 1.36, .72, 0, 1.25, -.5, 48]]), 0, OFFICE],
  [v(11.49), H, lie, eyes([[11.4, 0, 1.58, 1.55, -.05, 1.25, -.4, 60], [14.8, 0, 1.6, 1.25, .02, 1.36, -.4, 58], [16.9, 0, 1.6, 1.15, .08, 1.4, -.2, 58]]), 0, HOME],
  [v(16.86), H, dinner, eyes([[16.8, .02, 1.34, 1.45, -.08, 1.0, -.5, 62], [18.6, .02, 1.34, 1.35, 0, 1.05, -.6, 58], [21.7, .02, 1.34, 1.1, 0, 1.1, -.6, 52]]), 0, NIGHT],
  [v(21.65), H, pocket, eyes([[21.6, .1, 1.6, .7, .18, 1.72, -1.6, 50], [23.1, .12, 1.6, .2, .2, 1.8, -1.6, 48]]), 0, HOME], [v(23.18), H, pocket, eyes([[23.1, .1, 1.6, .5, .1, 1.0, -.6, 60], [26.1, .1, 1.58, .5, .1, .9, -.5, 54]]), 0, HOME],
  [v(26.1), H, shoes, eyes([[26, 0, 1.6, 1.0, -.2, 1.25, -.3, 60], [26.7, 0, 1.6, .98, -.1, 1.0, -.3, 60], [27.2, 0, 1.6, .92, .14, .0, .12, 60], [28.2, 0, 1.6, .92, .22, .0, .08, 58], [28.8, 0, 1.6, .98, -.28, 1.35, -.3, 56], [31, 0, 1.6, .9, -.28, 1.4, -.3, 52], [31.6, 0, 1.6, .95, .4, 1.3, -.6, 56], [32.4, 0, 1.6, .95, .42, 1.3, -.6, 54]]), 0, HOME],
  [v(32.3), H, month, eyes([[32.3, .14, 1.6, .3, .2, 1.76, -1.6, 48], [33.8, .14, 1.6, .1, .2, 1.8, -1.6, 46]]), 0, HOME], [v(33.5), H, loan, eyes([[33.4, .3, 1.55, 1.0, .4, 1.1, -1.6, 62], [35.6, .3, 1.55, 1.0, .4, 1.1, -1.6, 60]]), 0, HOME],
  [v(35.56), H, salary, eyes([[35.5, 0, 1.6, 1.05, 0, 1.22, -.3, 62], [37.6, 0, 1.6, .95, 0, 1.26, -.3, 60], [39.2, 0, 1.6, .85, 0, 1.38, -.3, 54], [41.3, 0, 1.6, .72, 0, 1.42, -.3, 50], [42.0, 0, 1.62, .74, 0, 1.1, .07, 52], [43.2, 0, 1.62, .7, 0, 1.06, .08, 50]]), 0, HOME],
  [v(43.18), H, month, eyes([[43.1, .1, 1.6, .5, .18, 1.72, -1.6, 50], [45.6, .15, 1.62, -.5, .2, 1.88, -1.6, 46]]), 0, HOME, DULL],
  [v(45.58), W, downpour, eyes([[45.5, 0, 1.36, .1, 0, 1.2, 3, 70], [46.3, 0, 1.36, .1, 0, 1.75, 3, 72], [47.2, 0, 1.36, .1, .4, 1.4, 3, 74], [47.7, 0, 1.6, .5, .9, 1.3, 3, 76]]), 0, STORM],
  [v(47.64), S, run, eyes([[47.4, 4.5, 1.6, -.7, 0, 1.1, -.2, 78], [49.2, 2.6, 1.6, -2.0, 0, 1.15, 0, 78], [50.3, 1.6, 1.57, -2.85, -.02, 1.2, .05, 76], [51.2, 1, 1.55, -3.2, -.05, 1.2, .1, 74]], () => 2.4, v, 10), 0, STORM],
  [51.5, S, stranger, eyes([[0, 1, 1.55, -3.2, -.05, 1.2, .1, 74], [2.1, .72, 1.55, -2.1, 0, 1.12, 0, 72], [3, .62, 1.55, -1.65, .02, 1.02, 0, 68], [4.3, .78, 1.66, -.98, .1, .84, .2, 66], [5.2, .86, 1.62, -.96, .1, .92, .16, 66], [7, 1.04, 1.56, -.95, .06, 1.12, .06, 64], [8.5, 1.42, 1.5, .1, .06, 1.12, .12, 62], [10.4, 1.36, 1.46, .36, .08, 1.12, .14, 57], [14.1, 1.2, 1.42, .44, .1, 1.08, .16, 53]], steps, x => x + 51.5), 0, STORM, WARM],
  [v(63.18), H, dinner, eyes([[63.1, .02, 1.34, .85, 0, 1.12, -.6, 50], [65.7, .02, 1.34, .6, 0, 1.18, -.6, 46]]), 0, NIGHT, DULL],
  [v(65.66), S, bhindi, eyes([[65.6, ...seat, -.2, 1.12, .1, 62], [66.7, ...seat, -.15, 1.0, .25, 62], [68, ...seat, -.1, .9, .3, 60], [69.2, ...seat, 0, .86, .4, 60], [70.6, ...seat, -.02, .88, .4, 58], [71.2, ...seat, -.22, 1.15, .1, 58], [72.2, ...seat, -.24, 1.18, .1, 56], [73.2, ...seat, -.24, 1.18, .1, 52], [75, ...seat, -.24, 1.2, .1, 46]]), 0, STORM, WARM],
  [v(75), P, books, eyes([[75, ...seat, -.2, 1.05, .15, 62], [77.4, ...seat, -.2, 1.08, .15, 58], [78.2, ...seat, .1, 1.1, 1.2, 60], [79.6, ...seat, .4, 1.0, 2.2, 62]]), 0, DAY], [v(79.56), P, study, eyes([[79.5, ...seat, .3, 1.2, 2, 64], [82.4, ...seat, .3, 1.18, 2, 60], [85.9, ...seat, .3, 1.18, 2, 56]]), 0, DAY], [v(85.9), P, silent, eyes([[85.9, ...seat, .1, 1.12, .9, 64], [88.1, ...seat, -.05, 1.12, .6, 60]]), 0, DULL],
  [v(88.12), P, call, eyes([[88.1, ...seat, -.2, 1.12, .15, 62], [90.3, ...seat, -.2, 1.08, .2, 58], [91.2, .74, 1.36, .5, -.2, 1.42, .2, 62], [91.7, .74, 1.36, .5, -.2, 1.45, .2, 62]]), 0, MORNING],
  [v(91.64), O, yes, eyes([[91.6, 0, 1.36, 1.1, 0, 1.12, -.5, 60], [94, 0, 1.36, 1.0, 0, 1.14, -.5, 56], [95.4, 0, 1.36, .85, 0, 1.2, -.5, 52], [96, 0, 1.36, 1.0, 0, 1.14, -.5, 58], [97.6, 0, 1.36, 1.0, 0, 1.14, -.5, 58], [100.2, 0, 1.36, .95, 0, 1.15, -.5, 57], [101.4, 0, 1.38, 1.1, 0, .98, -.4, 62], [102.6, 0, 1.38, 1.08, 0, .98, -.4, 61]]), 0, OFFICE, HOME],
  [v(102.6), P, study, eyes([[102.6, ...seat, .1, 1.24, 1.2, 66], [112, ...seat, .05, 1.24, 1.1, 64]]), 0, DAY],
  [v(112.15), H, truth, eyes([[112.1, .22, 1.58, 1.35, -.45, 1.28, .35, 62], [113.9, .22, 1.58, 1.3, -.4, 1.3, .3, 60], [114.7, .15, 1.58, 1.2, 0, 1.22, -.7, 60], [117.4, .12, 1.58, 1.1, .06, 1.26, -.7, 54], [118.8, .1, 1.58, 1.0, .08, 1.14, -.4, 60], [120.2, .1, 1.56, .85, .08, .88, -.1, 54], [122.4, .1, 1.55, .8, .08, .82, -.09, 54], [123.2, .1, 1.58, .82, .08, .72, -.04, 56]]), 0, NIGHT, HOME],
  [v(123.95) - .75, H, tear, eyes([[123.1, 0, 1.62, .66, 0, 1.42, -.2, 50], [125.4, 0, 1.62, .55, 0, 1.45, -.25, 46]]), 0, HOME],
  [v(125.45), P, last, c(0, 1.2, 2.25, 0, .95, 0, 46), c(0, 1.05, 3.0, 0, .66, 0, 45), MORNING],
];
const SUBS = [
  [0, 3.05, 'Rohan roz subah nau baje<br><b>office</b> jaata tha.'], [3.1, 5.1, 'Bas ek problem thi.'], [5.15, 7.2, 'Uska koi <b>office</b><br>hi nahi tha.'], [7.28, 10.1, 'Har interview ek hi sawaal pe<br>khatam hota tha.'], [10.12, 11.45, '<b>"Experience?"</b>'], [11.49, 14.88, 'Toh teen mahine pehle usne<br>ghar pe <b>jhooth</b> bol diya.'], [14.9, 16.84, '"Papa, <b>job lag gayi.</b>"'],
  [16.88, 18.48, 'Phir ek raat Papa bole,'], [18.5, 21.6, '"Pehli taareekh ko ghar ka<br><b>kiraya</b> tu de dega na?"'], [21.7, 23.16, '<b>Das din</b> baaki the.'], [23.2, 26.08, 'Aur Rohan ki jeb mein<br>sirf <b>₹40.</b>'], [26.16, 28.48, 'Agli subah Mummy ne<br>uske <b>joote</b> dekhe.'], [28.52, 30.96, '"Tere office mein itni <b>mitti</b><br>kahan se aati hai?"'], [31.04, 32.25, 'Rohan chup.'],
  [32.32, 33.72, 'Pehli taareekh aayi.'], [33.76, 35.56, 'Rohan ne dost se<br><b>udhaar</b> liya,'], [35.6, 37.76, 'aur paise Mummy ke<br>haath mein rakh diye.'], [37.78, 39, '<b>"Meri salary."</b>'], [39.04, 40.48, 'Mummy <b>ro padi.</b>'], [40.56, 43.16, 'Rohan ko laga,<br><b>khushi ke aansu</b> hain.'], [43.2, 44.6, 'Ek mahina bach gaya.'], [44.64, 45.56, 'Par <b>agla?</b>'],
  [45.6, 47.6, 'Agle din zor ki<br><b>baarish</b> hui.'], [47.64, 50.28, 'Rohan bhaagkar park ke<br>doosre kone mein gaya,'], [50.32, 51.4, 'shed ke neeche.'], [51.44, 53.24, 'Wahan koi <b>pehle se</b><br>baitha tha.'], [53.28, 54.52, 'Press ki hui shirt.'], [54.56, 55.76, 'Haath mein <b>tiffin.</b>'], [55.84, 58.2, 'Rohan ko laga, koi<br>uske jaisa hi hoga.'], [59.1, 59.9, '<b>Papa.</b>'],
  [60.24, 63.16, 'Papa ki naukri <b>paanch<br>mahine</b> pehle ja chuki thi.'], [63.2, 65.6, 'Isliye <b>kiraya</b><br>Rohan se maanga tha.'], [65.68, 66.76, 'Dono chup.'], [66.8, 68.24, 'Papa ne tiffin khola.'], [68.32, 69.39, 'Rohan ne bhi khola.'], [70.04, 71.45, 'Dono mein <b>bhindi</b> thi.'], [71.52, 73.2, 'Ab sawaal ek hi tha.'], [73.28, 74.97, 'Mummy ko <b>kaun batayega?</b>'],
  [75.04, 77.88, 'Papa ko <b>pachees saal</b> ka<br>hisaab-kitaab aata tha.'], [77.92, 79.56, 'Bas <b>customer</b> nahi the.'], [79.6, 82.4, 'Toh Rohan ne <b>digital<br>marketing</b> seekhni shuru ki.'], [82.48, 85.88, '<b>AI</b> ki madad se, Papa ke<br>kaam ka pehla ad banaya.'], [85.92, 88.12, 'Pehla hafta,<br><b>koi call nahi.</b>'], [88.16, 90.19, 'Phir ek subah,<br>usi bench pe,'], [90.21, 91.6, 'Papa ka <b>phone baja.</b>'],
  [91.68, 94.27, 'Agle interview mein sawaal<br>wahi purana tha.'], [94.29, 95.4, '<b>"Experience?"</b>'], [95.44, 97.84, 'Is baar Rohan ne<br><b>phone</b> aage kar diya.'], [97.88, 99.47, '"Yeh mera <b>pehla<br>customer</b> hai.'], [99.49, 100.37, 'Mere <b>Papa.</b>"'], [100.4, 102.57, 'Interviewer ne<br><b>CV</b> neeche rakh di.'], [102.64, 103.9, '<b>Experience nahi hai?</b>'], [103.92, 105.15, '<b>Kaam karke dikhao.</b>'],
  [112.24, 114.35, 'Us shaam dono ne<br><b>himmat</b> ki.'], [114.37, 115.9, '"Humein kuch <b>batana</b> hai."'], [115.92, 117.48, 'Mummy ne kuch nahi kaha.'], [117.52, 120.08, 'Bas agle din ka <b>tiffin</b><br>saamne rakh diya.'], [120.16, 121.7, 'Do nahi, <b>ek.</b>'], [121.72, 122.56, '<b>Bada wala.</b>'], [122.64, 123.85, '<b>Do chammach</b> ke saath.'], [124.24, 126.6, 'Unhe <b>pehle din</b> se<br>sab pata tha.'],
].map(([a, b, s]) => [v(a), v(b), s]);
film({ shots: SHOTS, subs: SUBS, rooms: [P, H, O, W, S], end: END, card: [v(105.2), v(112)], lens: .42 });
window.v = v;
