// "Woh uncle ghoor rahe hain": film for Dee Emm Hyundai, New Year 2027. A family in a jam thinks the man ahead is angry; he is the service adviser, and he saw their headlights flicker.
// t = seconds in the film; v(x) turns seconds in the recorded take into film seconds: the voice starts at .3 s and gaps.js lists the pauses. sound.py reads the same list.
import LIPS from './lips.js';
import GAPS from './gaps.js';
import { ramp, clamp, ease } from '../kit.js';
import { film, me, mine, gaze, mix, mix3, wave } from '../look.js';
import { road, mine4, papa, dadi, pihu, vikas, cake, slice, spanner, mirror, tunes, sit, WHEEL, belt, BLUE, SKY, SKIN } from './world.js';
const v = x => GAPS.reduce((s, [at, d]) => s + (x > at ? d : 0), x + .3), take = t => GAPS.reduce((x, [at, d]) => x > at ? Math.max(at, x - d) : x, t - .3), END = v(83.24) + 1.9;
const lips = t => { const i = Math.max(0, take(t) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => t > 1 && (t + k * 1.3) % 3.1 < .13;
const talks = (t, a, b, rest = 'smile') => { const s = said(t, a, b); return { mood: s ? 0 : rest, talk: s }; };
const L = [.29, .72, .08], Rr = [-.29, .72, .08], UP = (t, k = 0) => ({ l: [.32, 1.6 + .05 * wave(t * 9 + k), .1], r: [-.32, 1.6 + .05 * wave(t * 9 + k + 2), .1] });

const N = road(), B = road(true), car = mine4(N, '#f3f5f7'), his = mine4(B, '#3d6ea8'), P = papa(N), D = dadi(N), K = pihu(N), V = vikas(N), W = vikas(B);
const hP = papa(car), hD = dadi(car), hK = pihu(car), hV = vikas(his), ck = cake(N), cC = cake(car), mi = mirror(his), sl = slice(N), mus = tunes(N), sp = spanner(me), hand = mine({ sleeve: BLUE, cuff: SKY, skin: SKIN });
belt(hP, -1); belt(hD, 1); mi.position.set(.08, 1.63, .1); mi.rotation.y = Math.PI; his.position.set(0, 0, -.4); his.rotation.y = Math.PI; ck.scale.setScalar(1.25); cC.scale.setScalar(.95);
const home = N.cars.map(c => c.position.z);
const flick = t => { const q = t % 1.6; return q < .1 || (q > .28 && q < .4) || (q > 1 && q < 1.14) ? .12 : 1; }; // the loose wire; never more than three blinks a second (photosensitive viewers)
const clear = (time, lamps = 1, roll = 0) => {
  N.time(time); N.jam(1); N.dark(); mus.play(0, 0); for (const p of [P, D, K, V, hP, hD, hK]) p.g.visible = false; V.sign(true); ck.visible = cC.visible = sl.visible = false; car.bonnet(0); car.lamps(lamps); car.battery.loose(1); car.position.set(0, 0, 0); car.rotation.set(0, 0, 0);
  N.cars.forEach((c, i) => c.position.z = home[i] + (Math.abs(c.position.x) > 1 ? 1.5 * roll : 0));
};
const family = (t, p = {}, d = {}, k = {}) => { sit(hP, -.38, -.02, { ...WHEEL, shut: wink(t), ...p }); sit(hD, .38, -.02, { l: [.13, 1.12, .36], r: [-.13, 1.12, .36], shut: wink(t, 1), ...d }); cC.visible = true; cC.position.set(.38, 1.03, .4); sit(hK, 0, -.95, { shut: wink(t, 2), ...k }, .5); };
const song = (t, k = 1) => { const b = wave(t * 12.57), s = n => Math.abs(wave(t * 7 + n)); return [{ mood: 0, talk: .7 * s(0), head: [.05 * b, 0, .12 * k * wave(t * 6.28)] }, { mood: 'smile', head: [.04 * b, 0, -.08 * k * wave(t * 6.28)] }, { mood: 0, talk: .8 * s(1), brow: .9, head: [.05 * b, 0, .12 * k * wave(t * 6.28 + 1)], ...UP(t) }]; };

/* ---------- the jam ---------- */
function jam(t) { clear('11:40'); family(t, { look: [.4 * wave(t * .9), .1] }, { look: [-.3, .1] }, { look: [.5 * wave(t * .7 + 1), .1] }); }
function singing(t) { clear('11:40', flick(t)); family(t, ...song(t)); mus.play(t, .7 * on(t, 9.9, 10.5)); }
function staring(t) { B.time('11:40'); W.g.visible = false; mi.visible = hV.g.visible = true; his.lamps(1); sit(hV, -.38, -.02, WHEEL); const k = wave(t * 1.9); mi.look(k > .4 ? .6 : k < -.6 ? -.5 : 0, .15); }
function pointing(t) { clear('11:40', flick(t)); family(t, { look: [0, .1], mood: 'smile' }, { look: [-.5, 0] }, { ...talks(t, 18.45, 20.7, 0), brow: 1, look: [mix(-.6, .1, on(t, 18.9, 19.2)), .1], head: [0, -.3 * (1 - on(t, 18.9, 19.2)), 0], l: mix3([.12, .95, .4], [.12, 1.42, .5], on(t, 19.1, 19.5)) }); mus.play(t, .4); }
function louder(t) { clear('11:40', flick(t)); const k = on(t, 21.7, 22.1), a = song(t, 1 + .8 * k); a[0].l = mix3(WHEEL.l, [.33, 1.2, .5], on(t, 21.2, 21.6) * (1 - on(t, 22.3, 22.7))); family(t, ...a); mus.play(t, .7 + .6 * k); car.position.y = .02 * k * Math.abs(wave(t * 12.57)); }
function moves(t) { clear('11:55', flick(t), ramp(t, v(24.6), v(26.4) + .3)); family(t, { mood: 'smile', brow: .9, look: [.4, .1] }, { look: [.4, .1] }, { brow: 1, look: [-.5, .1] }); }
const TIK = [28.07, 28.84];
function dead(t) { // the start button: tik, tik, nothing
  const e = v(29.43), hit = TIK.reduce((s, x) => s + (t > v(x) ? Math.exp(-(t - v(x)) * 9) : 0), 0), off = ramp(t, e, e + .5), press = on(t, 26.9, 27.3); clear('11:55', t > e ? flick(t) * (1 - off) : 1 - .8 * Math.min(1, hit * 1.5), 1);
  car.position.y = .02 * hit * wave(t * 60); family(t, { mood: off > .5 ? 'sad' : 0, brow: 1, look: [mix(.1, .3, press), mix(.1, -.5, press) + .4 * off], l: mix3(WHEEL.l, [.3, 1.18, .5], press), head: [.12 * press * (1 - off), .15 * press, 0] }, { mood: off > .5 ? 0 : 'smile', look: [-.6, -.1] }, { mood: 0, brow: 1, look: [-.4, 0] });
}
function horn(t) { const beep = [31.75, 32.05, 32.3].some(x => t > v(x) && t < v(x) + .2); clear('11:55', 0, 1); N.jam(i => i === 3 || i === 6 ? beep ? 1.6 : .5 : 1); N.cars[3].position.y = beep ? .03 : 0; family(t, { mood: 'sad', brow: 1, look: [.7 * wave(t * 5), .1], head: [0, .3 * wave(t * 2.5), 0] }, { mood: 0, brow: .8, look: [-.6, 0] }, { mood: 0, brow: 1, l: [.27, 1.62, .05], r: [-.27, 1.62, .05] }); }
function coming(t) { // the man from the car ahead, straight at us
  B.time('11:55'); hV.g.visible = false; his.lamps(1); mi.visible = false; const a = v(32.2), b = v(35.0) + .1, k = clamp((t - a) / (b - a)), w = Math.min(1, 6 * (1 - k)), s = wave((t - a) * 6.6) * w;
  W.sign(false); W.pose({ at: [mix(1.6, 1.4, ease(k)), .02 * Math.abs(s), mix(-1.1, 3.4, k)], yaw: -.04, step: .42 * s, mood: 0, brow: -.9, look: [0, .05], head: [.05, 0, 0], l: [.3, .74, .1 - .22 * s], r: [-.3, .74, .1 + .22 * s], shut: t > b + .55 && t < b + .68 });
}

/* ---------- at the window ---------- */
const AT = { at: [-1.6, 0, .95], yaw: .55 };
function sorry(t) { clear('11:55', 0, 1); V.sign(false); const k = on(t, 38.0, 38.4); family(t, { ...talks(t, 38.15, 40.45, 'sad'), brow: 1, look: [-.8, .2], head: [.06 * wave(t * 7) * k, -.55, 0], l: mix3(WHEEL.l, [.05, 1.26, .36], k), r: mix3(WHEEL.r, [-.05, 1.26, .36], k) }, { mood: 0, brow: .8, look: [-.8, .2], head: [0, -.3, 0] }, { mood: 0, brow: 1, look: [-.8, .2] }); V.pose({ ...AT, mood: 0, brow: mix(-.7, .4, on(t, 39.6, 40.2)), look: [.7, -.1], head: [.05, .25, 0], l: L, r: Rr, shut: wink(t, 1) }); }
function truth(t) { clear('11:55', 0, 1); V.sign(false); family(t, { mood: 0, brow: 1, look: [-.8, .2], head: [0, -.55, 0] }, { mood: 0 }, {}); const p = on(t, 43.2, 43.7); V.pose({ ...AT, yaw: .3, ...talks(t, 41.65, 47), brow: .7, look: [mix(.6, .3, p), -.1], head: [.04 * wave(t * 5), .1, .12 * wave(t * 9) * on(t, 42.4, 42.6) * (1 - on(t, 43.2, 43.4))], l: mix3(L, [.3, 1.05, .42], p), r: Rr, shut: wink(t, 1) }); }
function lampsAre(t) { clear('11:50', t < v(47) ? flick(t) : 1, .0); family(t, {}, {}, {}); } // what he saw in his mirror
function aha(t) { clear('11:55', 0, 1); const a = v(46.98), k = ramp(t, a + .5, a + .85); family(t, { mood: k > .4 ? 'smile' : 0, talk: k > .4 ? 0 : .35, brow: 1, look: [mix(-.6, -.75, k), mix(-.3, .15, k)], head: [mix(0, -.06, k), mix(-.15, -.45, k), .05 * k], shut: false }, { mood: k > .4 ? 'smile' : 0, look: [-.8, 0] }, { mood: 'smile', brow: 1, look: [-.7, 0] }); }
function jacket(t) { clear('11:56', 0, 1); V.pose({ at: [-1.4, 0, 2.35], yaw: .02, mood: 'smile', brow: .8, look: [0, .05], head: [0, 0, .05 * on(t, 49.9, 50.3)], l: L, r: Rr, shut: wink(t) }); family(t, { look: [-.6, 0] }); }

/* ---------- the repair ---------- */
function bonnet(t) { clear('11:57', 0, 1); const k = on(t, 51.3, 52.1), q = mix3([.05, 1.15, .5], [.1, 1.7, .36], k); car.bonnet(Math.max(.02, k)); V.pose({ at: [1.52, 0, 1.85], yaw: -1.35, mood: 'smile', brow: .6, look: [-.2, mix(-.5, -.3, k)], head: [.15, .1, 0], lean: .08, l: mix3(q, [.1, 1.2, .48], on(t, 52.2, 52.6)), r: mix3([-.12, 1.15, .5], [-.12, 1.22, .5], k), shut: wink(t, 1) }); P.pose({ at: [-1.42, 0, 2.1], yaw: .9, mood: 0, brow: 1, look: [.3, -.35], l: [.13, 1.02, .3], r: Rr, shut: wink(t) }); }
function wire(t) { // through his eyes: the loose clamp, then two turns of the spanner
  clear('11:57', 0, 1); car.bonnet(1); const come = on(t, 54.1, 54.7), turn = clamp((t - v(54.8)) / (v(55.85) - v(54.8))), a = .5 * wave(turn * 12.57), loose = 1 - ramp(turn, .1, .95); car.battery.loose(loose * (1 + .35 * wave(t * 9) * (1 - come)));
  hand({ l: mix3([.24, -.3, .02], [.22, -.16, .0], on(t, 52.5, 53)), r: [mix(.26, .1, come) + .02 * a, mix(-.42, -.16, come), .04] }); sp.visible = true; sp.position.set(mix(.27, .115, come), mix(-.3, -.03, come), .115); sp.rotation.z = .22 * a * come;
}
function starts(t) { // 11:58
  const s = v(58.62), k = ramp(t, s, s + .25), shake = k * Math.exp(-Math.max(0, t - s) * 3); clear('11:58', t > s ? Math.min(1.6, 1.5 * k) : 0, 1); car.battery.loose(0); car.position.y = .015 * shake * wave(t * 55); const press = on(t, 57.0, 57.4) * (1 - k);
  family(t, { mood: k > .3 ? 'smile' : 0, brow: 1, look: [.2 * press, mix(.1, -.4, press)], l: mix3(WHEEL.l, [.3, 1.18, .5], press) }, { look: [-.5, .1] }, { mood: 'smile', brow: 1, ...(k > .3 ? UP(t) : {}) });
  V.pose({ at: [-1.5, 0, 1.9], yaw: .35, ...talks(t, 56.2, 57.15), brow: .8, look: [.6 * (1 - k), 0], l: mix3([.3, 1.0, .35], [.3, 1.45, .3], k), r: Rr, shut: wink(t, 1) });
}
function again(t) { clear('11:59', 1, 1); const k = on(t, 60.9, 61.2), f = k > .5 ? 0 : 'smile', n = k * wave((t - v(61)) * 5) * .25; family(t, { mood: f, brow: mix(.6, 1, k), look: [n * 3, .1], head: [0, n, 0] }, { mood: f, look: [-n * 3, .1], head: [0, -n, 0] }, { mood: f, brow: 1 }); V.pose({ at: [-1.5, 0, 1.9], yaw: .2, mood: f, brow: 1, look: [n * 3, .1], head: [0, -n * 1.4, 0], l: L, r: Rr }); }

/* ---------- midnight ---------- */
const COUNT = [[63.8, '10'], [64.62, '9'], [65.44, '8'], [66.29, '7'], [66.62, '6'], [66.95, '5'], [67.28, '4'], [67.61, '3'], [67.94, '2'], [68.24, '1'], [68.36, '12:00']];
const count = t => COUNT.findLast(([x]) => t >= v(x) - .02)?.[1] ?? '11:59';
function idea(t) { clear('11:59', 1, 1); family(t, { mood: 0, look: [.3, .1], head: [0, .2, 0] }, { look: [-.5, 0] }, { mood: 'smile', brow: 1, look: [0, .55], head: [-.12, 0, 0], ...(on(t, 62.7) > .5 ? { l: [.24, 1.6, .2] } : {}) }); }
function counting(t) { clear(count(t), 1, 1); const all = on(t, 66.2, 66.5), pop = Math.max(0, ...COUNT.map(([x]) => t >= v(x) ? Math.exp(-(t - v(x)) * 7) : 0)), s = all * (.3 + .7 * Math.abs(wave(t * 9.5))); N.jam(1 + .5 * pop * all); car.position.y = .015 * pop;
  family(t, { mood: all ? 0 : 'smile', talk: s, brow: .9, look: [0, .3] }, { mood: all ? 0 : 'smile', talk: s * .8, look: [0, .3] }, { mood: 0, talk: Math.max(said(t, 63.75, 66), s), brow: 1, look: [0, .4], l: [.26, 1.58 + .1 * pop, .2], r: [-.26, 1.58 + .1 * pop * all, .2] }); V.pose({ at: [-1.5, 0, 1.9], yaw: .25, mood: all ? 0 : 'smile', talk: s, brow: .9, look: [.2, .3], l: mix3(L, [.32, 1.55 + .1 * pop, .15], all), r: Rr }); }
const party = (t, o = {}) => { P.pose({ at: [-.74, 0, 2.6], yaw: .3, mood: 'smile', brow: .9, look: [.2, .1], r: [-.36, 1.55 + .04 * wave(t * 8), .15], l: L, shut: wink(t), ...o.p }); D.pose({ at: [1.46, 0, 2.55], yaw: -.4, mood: 'smile', brow: .7, look: [-.2, .1], l: [.08, 1.1 + .02 * wave(t * 11), .33], r: [-.08, 1.1 - .02 * wave(t * 11), .33], shut: wink(t, 1), ...o.d }); const j = Math.max(0, wave(t * 7)) * .12; K.pose({ at: [-1.27, j, 3.0], yaw: .3, mood: 'smile', brow: 1, look: [.1, .1], ...UP(t), shut: wink(t, 2), ...o.k }); V.pose({ at: [.9, 0, 2.9], yaw: -.2, mood: 'smile', brow: .7, look: [-.2, .05], r: [-.34, 1.5 + .04 * wave(t * 8 + 1), .16], l: L, shut: wink(t, 1), ...o.v }); };
const boom = t => { const q = t - v(68.36); [[0, 1.5], [.45, 1.7], [.9, 1.4]].forEach(([d, len], i) => { const x = q - d; N.fire(i, x < 0 ? 0 : (x % (len + .5)) / len); }); };
function midnight(t) { const q = t - v(69.9), f = q > 0 ? 1 + .6 * Math.max(0, wave(q * 7.5)) : 1; clear('12:00', q > 0 && wave(q * 7.5) < -.35 ? .15 : f, 1); N.jam(q > 0 && wave(q * 7.5) < -.35 ? .15 : f); ck.visible = true; ck.position.set(0, 1.13, 1.7); boom(t); party(t); }
function cut(t) { clear('12:00', 1, 1); ck.visible = sl.visible = true; ck.position.set(-.05, 1.13, 1.7); boom(t); const a = on(t, 73.5, 74.4), b = on(t, 74.4, 74.8); const h = mix3([.14, 1.18, .42], [.32, 1.2, .5], a);
  party(t, { p: { at: [-.72, 0, 2.65], yaw: 1.15, l: h, r: [-.1, 1.1, .4], look: [.4, -.1] }, k: { at: [-1.25, 0, 3.1], yaw: .7, l: [.05, .74 + .03 * wave(t * 12), .3], r: [-.05, .74 - .03 * wave(t * 12), .3] }, v: { at: [.62, 0, 2.75], yaw: -.85, look: [-.5, mix(-.2, .15, b)], brow: mix(.6, 1, a), head: [.06 * wave(t * 6) * b, 0, .05 * b], r: mix3(Rr, [-.08, 1.16, .44], a), l: mix3(L, [.12, 1.14, .4], a) } });
  sl.position.set(...(b < .5 ? P.near(h[0], h[1] + .08, h[2] + .05) : V.near(0, 1.24, .5))); }
function advice(t) { clear('12:00', 1, 1); boom(t); family(t, { l: [.34, 1.62 + .04 * wave(t * 7), .25], r: WHEEL.r }, { look: [-.2, 0] }, { brow: 1, ...UP(t) }); const k = on(t, 76.2, 76.7); V.pose({ at: [1.22, 0, 2.3], yaw: -.18, mood: 'smile', brow: .8, look: [0, .05], head: [.05 * wave(t * 3), 0, .05], r: mix3(Rr, [-.36, 1.2, .22], k), l: L, shut: wink(t, 1) }); }
function wish(t) { clear('12:00', 1.2, 1); ck.visible = true; ck.position.set(0, 1.13, 1.7); boom(t); party(t); }

/* ---------- shots, words, cards ---------- */
const c = (...a) => a, G = [1.0, 1.08, 1.12, '#cfd6ff', 1.75, 1.6], WARM = [1.08, 1.06, 1.16, '#ffe9cf', 1.9, 1.7], COLD = [.82, 1.1, 1.02, '#b9c8ff', 1.5, 1.4], KID = c(0, 1.78, 3.9, 0, 1.26, -.6, 35), ALL = c(0, 2.1, 9.8, 0, 2.15, 0, 44);
const SHOTS = [
  [0, N, jam, c(1.5, 3.3, 9.4, .1, 1.8, -1, 46), c(.7, 2.8, 8.3, .05, 1.75, -1, 45), G],
  [v(8.0) - .5, N, singing, gaze(v, [[7.5, .5, 1.15, 5.0, .62, .86, 2.2, 36], [9.3, .4, 1.15, 4.9, .55, .88, 2.2, 36], [11.2, .05, 1.9, 5.6, .04, 1.42, 1.2, 40], [11.5, .05, 1.9, 5.5, .04, 1.42, 1.2, 40], [12.5, .4, 1.86, 4.6, .36, 1.42, 1, 32], [13.7, .4, 1.86, 4.4, .36, 1.42, 1, 32]]), 0, G, , .5],
  [v(13.73) - .35, B, staring, c(-.05, 1.8, 6.5, -.05, 1.95, 0, 46), c(-.08, 1.79, 4.0, -.08, 1.62, -.5, 34), G, , .4],
  [v(17.53) - .35, N, pointing, KID, c(0, 1.76, 3.75, 0, 1.26, -.6, 34), G, , .35],
  [v(21.01) - .3, N, louder, c(.05, 2.0, 7.7, .04, 1.3, 1.2, 37), c(.05, 2.0, 7.2, .04, 1.3, 1.2, 37), G, , .35],
  [v(23.37) - .45, N, moves, c(-.4, 2.6, 9.2, -.2, 2.0, -1, 46), c(-.3, 2.5, 8.7, -.2, 1.95, -1, 46), G, , .5],
  [v(26.35) - .35, N, dead, gaze(v, [[26.0, -.18, 1.85, 5.1, -.2, 1.4, 1, 37], [28.8, -.18, 1.85, 4.9, -.2, 1.4, 1, 37], [30.6, 0, 1.75, 6.6, 0, 1.2, 1.4, 40], [31.2, 0, 1.75, 6.8, 0, 1.2, 1.4, 40]]), 0, G, COLD, .35],
  [v(31.17) - .3, N, horn, c(1.1, 2.6, 7.8, .3, 1.85, -1.5, 46), c(.9, 2.5, 7.4, .3, 1.85, -1.5, 46), COLD, , .35],
  [v(32.41) - .35, B, coming, c(.75, 1.75, 7.4, .72, 1.7, 0, 44), c(1.3, 1.68, 6.6, 1.32, 1.42, 2, 40), COLD, , .35],
  [v(36.35) - .35, N, sorry, c(-1.0, 1.85, 6.7, -.93, 1.25, .8, 37), c(-.98, 1.85, 6.3, -.9, 1.27, .8, 37), COLD, , .35],
  [v(40.75) - .3, N, truth, c(-1.25, 1.75, 4.8, -1.32, 1.5, .9, 36), c(-1.25, 1.74, 4.4, -1.32, 1.5, .9, 36), G, , .35],
  [v(43.55) - .2, N, lampsAre, c(-.2, 1.25, 6.2, -.25, 1.05, 2, 40), c(-.45, 1.05, 4.9, -.6, .74, 2.2, 36), G, , .35],
  [v(46.98), N, aha, c(-.35, 1.78, 4.3, -.36, 1.5, 0, 31), c(-.35, 1.78, 4.0, -.36, 1.5, 0, 31), G, , .3],
  [v(47.48) - .3, N, jacket, gaze(v, [[46.9, -1.38, 1.2, 4.55, -1.39, 1.06, 2.35, 28], [48.9, -1.38, 1.2, 4.4, -1.39, 1.06, 2.35, 28], [50.5, -1.37, 1.4, 5.7, -1.39, 1.17, 2.35, 34], [51.2, -1.37, 1.4, 5.7, -1.39, 1.17, 2.35, 34]]), 0, G, , .35],
  [v(50.96) - .3, N, bonnet, c(.05, 2.6, 10.3, .05, 1.75, 1.2, 45), c(.05, 2.55, 9.9, .05, 1.72, 1.2, 45), G, , .35],
  [v(52.56) - .35, N, wire, c(.45, 1.98, 2.58, .42, 1.2, 1.45, 48), c(.45, 1.96, 2.54, .42, 1.2, 1.45, 47), G, , .4],
  [v(56.27) - .4, N, starts, c(-.42, 2.5, 9.0, -.38, 1.95, 1, 46), c(-.42, 2.45, 8.6, -.38, 1.88, 1, 46), G, WARM, .4],
  [v(59.93) - .45, N, again, c(-.42, 2.5, 8.9, -.36, 1.95, 0, 46), c(-.1, 3.4, 10.4, 0, 1.95, -2, 48), WARM, G, .45],
  [v(62.13) - .35, N, idea, KID, c(0, 1.76, 3.75, 0, 1.26, -.6, 34), G, , .4],
  [v(63.83) - .3, N, counting, c(-.4, 2.35, 9.0, -.36, 2.0, 0, 46), c(-.4, 2.3, 8.6, -.36, 2.02, 0, 46), G, , .4],
  [v(68.36) - .1, N, midnight, c(.05, 2.1, 10.9, .05, 1.3, 0, 45), c(.05, 2.2, 11.4, .05, 1.35, 0, 45), WARM, , .25],
  [v(72.14) - .4, N, cut, c(.05, 2.05, 10.6, .05, 1.1, 1.5, 43), c(.05, 2.05, 10.3, .05, 1.1, 1.5, 43), WARM, , .5],
  [v(75.41) - .4, N, advice, c(.7, 2.0, 7.6, .62, 1.2, 1.5, 36), c(.7, 2.0, 7.2, .62, 1.2, 1.5, 36), WARM, , .5],
  [v(78.74) - .35, N, wish, c(.05, 2.1, 10.7, .05, 1.95, 0, 44), c(.05, 2.1, 11.0, .05, 1.95, 0, 44), WARM, , .5],
];
const SUBS = [
  [0, 1.2, '<b>31 December.</b>'], [1.43, 3.1, 'Raat ke <b>11:40.</b>'], [3.42, 5.65, '<b>Verma family</b><br>party ke liye nikli thi.'], [5.86, 7.7, 'Aur <b>jam mein</b><br>phas gayi.'],
  [7.98, 8.95, '<b>Engine</b> band.'], [9.25, 10.25, '<b>Lights</b> on.'], [10.4, 11.55, '<b>Gaane</b> full.'], [11.85, 13.5, '<b>Cake</b> Dadi ki god mein.'],
  [13.7, 15.3, '<b>Aage wali gaadi</b><br>ka aadmi'], [15.3, 17.2, 'baar baar <b>sheeshe mein</b><br>dekh raha tha.'], [17.5, 18.35, '<b>Pihu</b> boli,'], [18.45, 20.85, '<b>"Papa, woh uncle</b><br>humein <b>ghoor rahe hain."</b>'], [21.0, 23.15, 'Papa ne gaane<br>aur <b>tez</b> kar diye.'],
  [23.35, 24.5, '<b>11:55.</b>'], [24.64, 26.1, 'Jam <b>thoda khula.</b>'], [26.32, 27.8, 'Papa ne <b>start</b> dabaya.'], [28.03, 28.7, '<b>Tik.</b>'], [28.8, 29.3, '<b>Tik.</b>'], [29.4, 30.8, 'Gaadi <b>band.</b>'],
  [31.15, 32.2, 'Peeche se <b>horn.</b>'], [32.4, 33.75, 'Aur <b>wahi aadmi,</b>'], [33.75, 35.3, 'seedha <b>unki taraf</b><br>aa raha tha.'], [36.33, 37.95, 'Papa ne <b>sheesha</b><br>neeche kiya.'], [38.15, 40.6, '<b>"Sorry bhaisahab,</b><br>gaane band kar raha hoon."'],
  [40.73, 41.5, 'Woh bola,'], [41.65, 43.45, '<b>"Sir,</b> main aapko nahi,'], [43.5, 45.4, 'aapki <b>headlights</b> ko<br>dekh raha tha.'], [45.5, 47.15, 'Baar baar <b>jhapak</b><br>rahi thi."'],
  [47.45, 48.8, '<b>Jacket</b> pe likha tha:'], [48.85, 50.85, '<b>Dee Emm Hyundai,</b><br>Service.'], [50.94, 52.4, '<b>Vikas</b> ne bonnet khola.'], [52.52, 54.05, '"Battery ka <b>taar</b><br>dheela hai.'], [54.1, 55.15, '<b>Do minute</b> dijiye."'], [55.28, 56.1, '<b>Taar kasa.</b>'], [56.24, 57.22, '<b>"Ab start kijiye."</b>'], [57.35, 58.45, '<b>11:58.</b>'], [58.58, 59.78, '<b>Gaadi start!</b>'],
  [59.9, 60.85, 'Aur <b>jam?</b>'], [60.9, 61.95, '<b>Phir se band.</b>'], [62.1, 63.7, 'Pihu ne <b>ginti</b><br>shuru ki.'], [63.8, 64.6, '<b>"Dus,</b>'], [64.62, 65.42, '<b>nau,</b>'], [65.44, 66.2, '<b>aath..."</b>'], [66.27, 68.22, '<b>Poora jam</b><br>saath ginne laga.'], [68.34, 69.35, '<b>Barah baje,</b>'], [69.37, 71.95, 'sab gaadiyon ki <b>headlights</b><br>ek saath chamki.'],
  [72.12, 73.3, '<b>Cake</b> wahin kata.'], [73.46, 75.25, 'Pehla tukda<br><b>Vikas</b> ko mila.'], [75.4, 76.5, 'Is <b>naye saal,</b>'], [76.5, 78.6, 'gaadi ki <b>service</b><br>time pe karwa lijiye.'], [78.72, 80.55, 'Aur raaste mein,<br><b>hum hain na.</b>'],
].map(([a, b, s]) => [a ? v(a) : 0, v(b), s]);
const $ = q => document.querySelector(q);
document.head.insertAdjacentHTML('beforeend', `<style>#sub{left:50%;top:1330px;transform:translate(-50%,-50%);width:max-content;font:800 56px/1.28 Jakarta;word-spacing:.06em;color:#fff;-webkit-text-stroke:0;background:${BLUE};border:4px solid ${SKY};border-radius:30px;padding:13px 38px 19px}#sub:empty{display:none}#sub b{font-size:inherit;color:#6fe0ff}
#card{background:#fff;color:${BLUE};top:140px;left:40px;width:1000px;padding:36px 36px 30px;border-radius:44px}#card img{width:480px;display:block;margin:0 auto 22px}#card h1{font:800 84px/1.15 Jakarta;margin:0 0 18px;white-space:nowrap;letter-spacing:-.02em}#card h2{background:none;color:${BLUE};border:5px solid ${SKY};border-radius:60px;font:800 84px/1.1 Jakarta;padding:12px 54px 20px}#card p{margin-top:18px;font:700 42px/1.36 Jakarta}#card p b{font-weight:800;font-size:48px}#card p.rsa{font:800 44px/1.3 Jakarta;color:#fff;background:${BLUE};border-radius:24px;padding:14px 10px 18px}#card small{display:block;margin-top:16px;font:700 31px/1.4 Jakarta;color:#5f6b77}
#wish{position:absolute;inset:0;text-align:center;opacity:0}#wish h1{position:absolute;top:1360px;width:1080px;white-space:nowrap;font:800 112px/1.2 Jakarta;letter-spacing:-.03em;color:#fff;-webkit-text-stroke:22px ${BLUE};paint-order:stroke fill}#wish div{position:absolute;top:1515px;left:260px;width:560px;background:#fff;border-radius:36px;padding:34px 0 28px}#wish img{width:440px}</style>`);
$('#card').innerHTML = '<img src="roz-paanch-baje/logo.png"><h1>Service book kijiye</h1><h2>97736 47900</h2><p><b>Service Centres</b><br>Sector 14 &nbsp;|&nbsp; Sector 16<br>Udyog Vihar Phase 2 &nbsp;|&nbsp; Daulatabad</p><p class="rsa">Hyundai Roadside Assistance 24x7*</p><small>*Basic warranty mein free, parts alag. T&amp;C apply.<br>Cartoon car. Asli gaadi alag dikhti hai.</small>'; document.body.insertAdjacentHTML('beforeend', '<div id="wish"><h1>Happy New Year!</h1><div><img src="roz-paanch-baje/logo.png"></div></div>'); await Promise.all([...document.images].map(i => i.decode()));
const OUT = v(82.3) - .35;
film({ shots: SHOTS, subs: SUBS, rooms: [N, B], end: END, card: [v(78.7), OUT + .4], lens: .2 });
const draw = window.render; window.render = t => { draw(t); $('#card').style.opacity *= 1 - ramp(t, OUT, OUT + .35); const k = ramp(t, v(82.38) - .1, v(82.38) + .25); $('#wish').style.opacity = k; $('#wish').style.transform = `translateY(${60 * (1 - k)}px)`; }; window.END = END; window.v = v;
