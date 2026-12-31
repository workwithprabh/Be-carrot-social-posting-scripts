// "Apni gaadi": film for Dee Emm Mahindra, New Year 2027. Papa crossed out his own dream every year for his son; the son writes it into the new diary, in his own hand.
// t = seconds in the film; v(x) turns seconds in the recorded take into film seconds: the voice starts at .3 s and gaps.js lists the pauses. sound.py reads the same list.
import LIPS from './lips.js';
import GAPS from './gaps.js';
import { ramp, clamp, ease } from '../kit.js';
import { film, me, mine, gaze, mix, mix3, wave } from '../look.js';
import { room, papa, beta, yard, YOUNG, showroom, floor, bare, suv, bow, fit, adviser, book, bill, phone, biro, key, shut, CAR, RED, SKIN } from './world.js';
const v = x => GAPS.reduce((s, [at, d]) => s + (x > at ? d : 0), x + .3), take = t => GAPS.reduce((x, [at, d]) => x > at ? Math.max(at, x - d) : x, t - .3), END = v(77.5) + 1.9;
const lips = t => { const i = Math.max(0, take(t) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => t > 1 && (t + k * 1.3) % 3.1 < .13, hop = (t, x, d = .35) => { const q = (t - v(x)) / d; return q > 0 && q < 1 ? Math.sin(q * Math.PI) : 0; };
const talks = (t, a, b, rest = 'smile') => { const s = t > v(a) && t < v(b) ? lips(t) : 0; return { mood: s ? 0 : rest, talk: s }; };
const L = [.29, .72, .08], Rr = [-.29, .72, .08];

const H = room(), P = papa(H), B = beta(H), read = book(H), hk = book(me), nk = book(me, '#35517d');
const Y = yard(), yp = papa(Y, false), yo = papa(Y), kids = YOUNG.map(f => f(Y));
const F = bare(floor(), 1), fb = beta(F), fa = adviser(F), fc = suv(F, CAR); fc.position.set(.1, 0, -.7); fc.rotation.y = .9;
const S = bare(showroom('Happy New Year!'), 2), car = suv(S, CAR), open = fit(suv(S, CAR, true)), sp = papa(S), sb = beta(S), sa = adviser(S), dB = book(S, '#35517d'), k1 = key(S), cp = papa(open), cb = beta(open); S.children.find(m => Math.abs(m.position.y - 2.14) < .001).position.y = 2.5; bow(car); car.rotation.y = .5;
const paper = bill(me), ph = phone(me), pn = biro(me), PH = mine({ sleeve: '#efe6d2', cuff: '#efe6d2', skin: SKIN }), BH = mine({ sleeve: '#e0a336', cuff: '#f3ead6', skin: '#c98e62' });
me.children.forEach(m => m.visible = false); const his = me.children.filter(m => ![hk, nk, paper, ph, pn].includes(m)); // the two pairs of arms: his[0..11] Papa, his[12..23] the son
const eyes = (son, things) => { me.children.forEach(m => m.visible = things.includes(m)); his.forEach((m, i) => m.visible = i < his.length / 2 !== son); };

/* ---------- at home ---------- */
const night = (hour, jan = false) => { H.clock(hour); H.jan.visible = jan; H.cal.visible = !jan; for (const i of [0, 1, 2]) H.fire(i, 0); P.g.visible = B.g.visible = read.visible = false; H.open.visible = true; H.closed.visible = false; };
const boom = t => { const q = t - v(44.6); [[0, 1.5], [.5, 1.7], [1, 1.4]].forEach(([d, n], i) => { const x = q - d; H.fire(i, x < 0 ? 0 : (x % (n + .5)) / n); }); };
const sit = o => P.pose({ at: [0, 0, 0], sit: 1, l: [.18, 1.12, .44], r: [-.18, 1.12, .44], ...o });
const held = (b, y = .1) => { b.visible = true; b.position.set(0, y, 0); b.rotation.set(-.05, 0, 0); b.turn(0); };
function first(t) { night(11.7); H.open.visible = false; eyes(false, [hk]); held(hk); hk.show({ year: '2026', cut: 1 }); PH({ l: [.275, -.2, .02], r: [-.275, -.2, .02] }); }
function tears(t) { night(11.7); const s = on(t, 4.4, 5); sit({ mood: 'sad', brow: .6 + .3 * s, look: [.05 * wave(t), -.65], head: [.2 + .02 * wave(t * 2), .04 * wave(t * .8), 0], cry: s ? .2 + .5 * (t - v(4.4)) : 0, shut: wink(t), r: [-.12 + .05 * wave(t * .9), 1.12, .46] }); }
const FLIP = [[6.0, '2010'], [7.3, '2013'], [8.2, '2016'], [9.1, '2019']], TURN = .45;
const pages = (t, b) => { const i = Math.max(0, FLIP.findLastIndex(([x]) => t >= v(x))), q = (t - v(FLIP[i][0])) / TURN; b.turn(i && q < 1 ? ease(clamp(q)) : 0); return FLIP[i][1]; };
function strike(t, a, b, year, o = {}) { // his pen goes along both lines
  const k = clamp((t - v(a)) / (v(b) - v(a))), h = clamp(k * 2 - (k > .5)), row = k > .5 ? 1 : 0, come = ramp(t, v(a) - .5, v(a) - .05) * (1 - ramp(t, v(b) + .15, v(b) + .6)), x = mix(-.206, .21, h), y = .1 + .082 - row * .106; eyes(false, [hk, pn]); held(hk); hk.show({ year, cut: k, ...o });
  const tip = mix3([.3, -.42, .03], [x, y, .02], come); pn.position.set(...tip); PH({ l: mix3([.275, -.2, .02], [tip[0] + .06, tip[1] + .045, .04], 0), r: [-.275, -.2, .02] }); return tip;
}
const breathe = (t, push = 0) => { me.position.y += .006 * wave(t * 1.7); me.position.z += push; me.rotation.z += .007 * wave(t * 1.1); }; // held in his hands, so never quite still
const writer = tip => PH({ r: [-.275, -.2, .02], l: [tip[0] + .085, tip[1] + .06, .05], thumb: [.05, .03, .03] });
function everyYear(t) { night(11.7); H.open.visible = false; const tip = strike(t, 12.6, 13.5, '2019'); hk.show({ year: pages(t, hk), cut: clamp((t - v(12.6)) / (v(13.5) - v(12.6))) }); writer(t > v(11.9) ? tip : [.275 - .085, -.26, -.03]); pn.visible = t > v(11.9); breathe(t); }
function oneLine(t) { night(11.7); H.open.visible = false; writer(strike(t, 22.65, 23.45, '2021')); }
function reads(t) { night(9.2); H.cal.visible = false; H.open.visible = false; const k = on(t, 24.9, 25.3); B.pose({ at: [0, 0, 1.55], mood: k > .5 ? 0 : 'sad', brow: mix(.8, 1, k), look: [.15 * wave(t * 2.4) * (1 - k), mix(-.6, .1, k)], head: [mix(.2, 0, k), 0, 0], l: [.2, 1.02, .42], r: [-.2, 1.02, .42], cry: k > .3 ? .3 : 0, shut: wink(t) }); read.visible = true; read.scale.setScalar(.42); read.position.set(-.1, 1.12, 2.02); read.rotation.set(-.35, Math.PI, 0); }

/* ---------- what he gave it up for ---------- */
const memory = i => t => {
  Y.year(i); yp.g.visible = yo.g.visible = false; kids.forEach(k => k.g.visible = false); const p = i < 2 ? yp : yo, k = kids[i], j = Math.max(0, wave(t * 7));
  if (!i) { const m = .16 * (t - v(14.7)), x = .05 + m * .52, z = 1.0 + m * .85; Y.bike.position.set(x + .1, 0, z + .16); p.pose({ at: [x - .3, 0, z - .42], yaw: .5, step: .3 * wave(t * 5), mood: 'smile', brow: .9, look: [.4, -.4], head: [.15, .1, 0], l: [.1, .78, .4], r: [-.16, .8, .36] }); k.pose({ at: [x + .01, .16, z], yaw: .55, sit: .8, step: .25 * wave(t * 5), mood: 'smile', brow: 1, look: [0, .1], l: [.24, .8, .44], r: [-.24, .8, .44] }); return; }
  p.pose({ at: [-.42, 0, .9], yaw: .3, mood: 'smile', brow: .7, look: [.6, i < 2 ? -.2 : 0], head: [.05 * wave(t * 4), .3, 0], l: i < 2 ? L : [.42, 1.2, .1], r: i === 1 ? [-.3, 1.58 + .04 * wave(t * 9), .16] : Rr, shut: wink(t) });
  k.pose({ at: [.34, i === 1 ? .07 * j : 0, 1.0], yaw: -.12, mood: 'smile', brow: 1, look: [-.2, i === 1 ? .1 : -.1], l: i === 1 ? [.34, 1.68 + .06 * wave(t * 9), .1] : [.16, .98, .36], r: i === 1 ? Rr : [-.16, .98, .36], shut: wink(t, 1) });
  if (i === 2) { Y.lap.position.set(...k.near(0, 1.0, .42)); Y.lap.rotation.set(0, -.12, 0); } if (i === 3) { Y.fee.position.set(...k.near(0, 1.02, .44)); Y.fee.rotation.set(-.15, -.12, 0); }
};
function neverNo(t) { memory(3)(t); Y.boards[3].visible = false; const n = on(t, 19.9, 20.3); yo.pose({ at: [-.42, 0, .9], yaw: .35, mood: 'smile', brow: .6, look: [mix(.6, .1, on(t, 21.3, 21.8)), 0], head: [.09 * wave(t * 7) * n * (1 - on(t, 21, 21.3)), .15, 0], l: [.42, 1.2, .1], r: Rr, shut: wink(t, 1) }); }

/* ---------- Dee Emm Mahindra ---------- */
const out = () => { car.visible = open.visible = dB.visible = k1.visible = false; for (const p of [sp, sb, sa]) p.g.visible = false; };
function arrives(t) { out(); const k = clamp((t - v(25.45)) / 2), s = wave(t * 6.8); sb.pose({ at: [.1, .015 * Math.abs(s), mix(3.6, 1.7, k)], yaw: Math.PI, step: .42 * s, l: [.3, .74, .1 - .22 * s], r: [-.3, .74, .1 + .22 * s], mood: 0 }); sa.pose({ at: [-.8, 0, -1.5], yaw: .3, mood: 'smile', brow: .8, r: [-.34, 1.55 + .05 * wave(t * 8), .14], l: L }); }
const two = (b, a) => { fb.pose({ at: [-.48, 0, 1.9], yaw: .45, look: [.5, 0], l: L, r: Rr, ...b }); fa.pose({ at: [.48, 0, 1.9], yaw: -.45, look: [-.5, 0], l: L, r: Rr, ...a }); };
function budget(t) { const g = on(t, 33.0, 33.4), h = on(t, 30.5, 30.9), n = on(t, 34.2, 34.5); two({ ...talks(t, 28.45, 29.35, n > .5 ? 'smile' : 0), brow: mix(.9, .7, n), look: [.5, t < v(29.4) ? -.35 : 0], head: [.06 * wave(t * 7) * n, 0, 0], l: mix3(L, [.2, 1.05, .32], on(t, 28.4, 28.7) * (1 - on(t, 29.6, 30))), r: mix3(Rr, [-.2, 1.05, .32], on(t, 28.4, 28.7) * (1 - on(t, 29.6, 30))), shut: wink(t) }, { ...talks(t, 30.5, 34.75), brow: .7, head: [.05 * wave(t * 4), mix(0, .1, g), 0], look: [-.5, 0], l: mix3(L, [.16, 1.08, .34], h), r: mix3(mix3(Rr, [-.16, 1.08, .34], h), [-.42, 1.22, -.02], g), shut: wink(t, 1) }); }
function clean(t) { fb.g.visible = fa.g.visible = false; eyes(true, [paper]); paper.position.set(0, .07, 0); paper.rotation.set(-.05, 0, .01); paper.lines(4 * clamp((t - v(35.0)) / (v(37.1) - v(35.0)))); BH({ l: [.265, -.2, .02], r: [-.265, -.2, .02] }); }
function ask(t) { const y = on(t, 40.15, 40.5); two({ ...talks(t, 38.1, 39.75, y > .5 ? 'smile' : 0), brow: 1, shut: wink(t) }, { ...talks(t, 40.15, 40.75), brow: .8, head: [.13 * wave((t - v(40.15)) * 9) * y * (1 - on(t, 40.9, 41.2)), 0, 0], l: mix3(L, [.06, 1.14, .3], y), shut: wink(t, 1) }); }
function updates(t) { fb.g.visible = fa.g.visible = false; eyes(true, [ph]); ph.position.set(0, .06, 0); ph.rotation.set(-.05, 0, 0); ph.msgs([41.2, 41.9, 42.6, 43.25].reduce((n, x) => n + ramp(t, v(x), v(x) + .22), 0)); BH({ l: [.205, -.25, .0], r: [-.205, -.25, .0] }); }

/* ---------- twelve o'clock ---------- */
const near = o => B.pose({ at: [-.66, 0, .02], yaw: .42, ...o });
function twelve(t) { night(t < v(44.6) ? 11.98 : 12, t > v(44.6)); boom(t); const o = on(t, 46.2, 46.7); H.open.visible = o > .5; H.closed.visible = o <= .5; sit({ mood: 0, brow: .3, look: [0, -.6], head: [.16, 0, 0], l: mix3([.16, 1.13, .44], [.2, 1.13, .44], o), r: mix3([-.05, 1.17, .44], [-.2, 1.13, .44], o), shut: wink(t) }); near({ mood: 'smile', brow: .8, look: [.4, -.3], shut: wink(t, 1) }); }
function already(t) { night(12, true); H.open.visible = false; eyes(false, [nk]); held(nk); nk.show({ year: '2027', by: 'beta' }); PH({ l: [.275, -.2, .02], r: [-.275, -.2, .02] }); breathe(t, .05 * clamp((t - v(47.3)) / 4.3)); }
function mineIs(t) { night(12, true); boom(t); sit({ mood: 0, brow: 1, look: [-.1, -.5], head: [.12, -.1, 0] }); near({ mood: 'smile', brow: 1, look: [mix(.4, .1, on(t, 52, 52.4)), -.1], head: [.03, 0, .05], shut: wink(t) }); }
function penUp(t) { night(12, true); H.open.visible = false; eyes(false, [nk, pn]); held(nk); nk.show({ year: '2027', by: 'beta' }); const k = on(t, 53.5, 54.6), tip = mix3([.3, -.42, .03], [-.17, .175, .035], k); tip[0] += .006 * wave(t * 9) * k; pn.position.set(...tip); writer(tip); }
function stop(t) { // the son's hand comes down on Papa's
  night(12, true); boom(t); const g = on(t, 55.35, 55.8), u = on(t, 56.7, 57.1), r = [-.17, 1.2, .46]; sit({ mood: 0, talk: .12 * u, brow: mix(.2, 1, u), look: [mix(0, -.75, u), mix(-.6, .45, u)], head: [mix(.16, -.05, u), mix(0, -.45, u), 0], r, cry: t > v(57.95) ? .5 * (t - v(57.95)) : 0, shut: wink(t) });
  pn.visible = false; const h = B.pose({ at: [-.66, 0, .02], yaw: .42 }).to(P.near(r[0] - .02, r[1] + .07, r[2] + .02)); near({ ...talks(t, 56.8, 57.75), brow: .8, look: [.55, -.35], head: [.12, .12, .05 * wave(t * 5) * u], l: mix3([.34, .98, .3], h, g), shut: wink(t, 1) });
}

/* ---------- the first of January ---------- */
function morning(t) { out(); car.visible = true; car.position.set(.12, 0, -.95); const j = on(t, 59.0, 59.4); sp.pose({ at: [-.95, 0, 2.5], yaw: 2.95, l: mix3(L, [.12, 1.52, .22], j), r: mix3(Rr, [-.12, 1.52, .22], j), mood: 0 }); sb.pose({ at: [-.28, 0, 2.65], yaw: mix(3.2, 3.9, on(t, 59.4, 59.9)), l: L, r: mix3(Rr, [-.3, 1.3, .32], on(t, 58.2, 58.6)), mood: 'smile', brow: .8, look: [.4, 0], head: [0, .3, 0] }); sa.pose({ at: [1.12, 0, 1.75], yaw: -.45, mood: 'smile', brow: .8, look: [-.3, 0], l: [.34, 1.5 + .04 * wave(t * 8), .14], r: Rr, shut: wink(t) }); }
function keys(t) { // to Papa, not to me
  out(); car.visible = true; car.position.set(-.05, 0, -1.3); const o = on(t, 60.9, 61.3), g = on(t, 62.45, 62.95), show = on(t, 61.7, 62.1), a = mix3([-.2, 1.0, .34], [-.3, 1.2, .42], o);
  sa.pose({ at: [.76, 0, 2.05], yaw: -.55, mood: 'smile', brow: .8, look: [-.55, 0], head: [.05 * wave(t * 5) * g, 0, 0], r: a, l: L, shut: wink(t) }); sb.pose({ at: [-.8, 0, 2.0], yaw: .45, mood: 'smile', brow: .8, look: [.6, 0], head: [-.0, .1, 0], l: mix3(L, [.42, 1.12, .3], show), r: Rr, shut: wink(t, 1) });
  sp.pose({ at: [0, 0, 2.1], yaw: .2, mood: g > .6 ? 'smile' : 0, talk: .25 * (1 - g), brow: 1, look: [.5, mix(-.1, -.5, g)], head: [.12 * g, .2, 0], l: mix3([.2, .98, .3], [.24, 1.12, .42], g), r: mix3([-.16, .98, .3], [.06, 1.06, .42], g), shut: wink(t, 2) }); k1.visible = true; k1.position.set(...mix3(sa.near(a[0], a[1] + .1, a[2] + .05), sp.near(.24, 1.2, .46), g)); k1.rotation.set(0, 0, .2);
}
function silent(t) { out(); car.visible = true; car.position.set(-.05, 0, -1.3); const s = on(t, 64.75, 65.1), q = t - v(63.7); sp.pose({ at: [0, 0, 2.1], yaw: .1, mood: s > .5 || t > v(64.7) ? 'smile' : 0, talk: .06, brow: 1, look: [mix(.3, -.5, s), mix(-.45, .15, s)], head: [mix(.12, 0, s), mix(.05, -.2, s), .03 * wave(t * 2)], cry: q > 0 ? .1 + .45 * q : 0, l: [.16, 1.14, .42], r: [-.1, 1.1, .42], shut: t > v(64.2) && t < v(64.45) }); k1.visible = true; k1.position.set(...sp.near(.16, 1.24, .46)); }
const seats = (p, b) => { out(); open.visible = open.wheel.visible = true; open.position.set(0, 0, 0); open.rotation.y = 0; cp.pose({ sit: 1, at: [-.38, 0, -.28], mood: 'smile', brow: .8, l: [.13, 1.22, .5], r: [-.13, 1.22, .5], ...p }); cb.pose({ sit: 1, at: [.38, 0, -.28], mood: 'smile', brow: .7, l: [.13, 1.1, .4], r: [-.13, 1.1, .4], ...b }); for (const q of [cp, cb]) q.shoes.forEach(s => s.parent.parent.visible = false); };
function opens(t) { const o = on(t, 65.0, 65.5); seats({ look: [0, -.6], head: [.18, 0, 0], l: [.19, 1.18, .46], r: [-.19, 1.18, .46], cry: .2, shut: wink(t) }, { look: [-.6, -.2], head: [0, -.35, 0], shut: wink(t, 1) }); dB.visible = true; dB.scale.setScalar(.4 * mix(.7, 1, o)); dB.position.set(-.48, 1.14, .25); dB.rotation.set(-.4, Math.PI, 0); dB.show({ year: '2027', by: 'beta' }); }
function tick(t) { seats({}, {}); cp.g.visible = cb.g.visible = open.wheel.visible = false; eyes(false, [nk, pn]); held(nk); const a = v(68.5), k = clamp((t - a) / .75); nk.show({ year: '2027', by: 'beta', tick: k }); const Q = [[270, 760], [365, 870], [585, 640]].map(([x, y]) => [(x / 800 - .5) * .5, .1 + (.5 - y / 992) * .62, .03]), p = k < .38 ? mix3(Q[0], Q[1], k / .38) : mix3(Q[1], Q[2], (k - .38) / .62), come = on(t, 67.2, 68.3), go = ramp(t, a + 1.0, a + 1.5), tip = mix3(mix3([.3, -.42, .03], p, come), [.32, -.42, .03], go); pn.position.set(...tip); writer(tip); }
function drives(t) { seats({ look: [.3 * wave(t * .9), .1], brow: .9, mood: 'smile', shut: wink(t) }, { look: [-.5, .1], head: [0, -.25, 0], brow: .8, shut: wink(t, 1), r: [-.13, 1.1, .4] }); open.position.set(0, .008 * wave(t * 13), mix(-.9, .7, ease(clamp((t - v(69.4)) / (v(72.4) - v(69.4)))))); sa.pose({ at: [1.56, 0, .2], yaw: -.25, mood: 'smile', brow: .8, look: [-.4, 0], r: [-.34, 1.55 + .05 * wave(t * 8), .14], l: L, shut: wink(t, 2) }); }
function thanks(t) { // the page with the tick, held up for everyone
  out(); car.visible = true; car.position.set(-.05, 0, -1.2); const w = (k, x = .05) => 1.56 + x * wave(t * 8 + k); sp.pose({ at: [0, 0, 3.45], yaw: 0, mood: 'smile', brow: .9, look: [0, .05], l: [.3, 1.12, .38], r: [-.3, 1.12, .38], shut: wink(t) }); sb.pose({ at: [-.74, 0, 3.2], yaw: .15, mood: 'smile', brow: .8, look: [.1, .05], r: [-.3, w(0), .14], l: L, shut: wink(t, 1) }); sa.pose({ at: [.74, 0, 3.2], yaw: -.15, mood: 'smile', brow: .8, look: [-.1, .05], l: [.3, w(1), .14], r: Rr, shut: wink(t, 2) });
  dB.visible = true; dB.scale.setScalar(.6); dB.position.set(...sp.near(.15, 1.16, .46)); dB.rotation.set(-.08, 0, 0); dB.show({ year: '2027', by: 'beta', tick: 1 });
}

/* ---------- shots, words, cards ---------- */
const c = (...a) => a, NIGHT = [.98, 1.05, 1.0, '#ffd39a', 1.6, 1.35], PAST = [.78, 1.02, 1.06, '#ffe2b0', 1.9, 1.8], DAY = [1.05, 1.04, 1.03, '#fff3df', 1.9, 1.8], WARM = [1.1, 1.05, 1.06, '#ffe3b0', 2.1, 1.8], PAGE = c(0, 1.5, 1.4, 0, .5, -.4, 52), PAGE2 = c(0, 1.5, 1.4, 0, .5, -.4, 50), YARD = c(0, 1.55, 6.3, 0, 1.3, 0, 44), YARD2 = c(0, 1.55, 6.0, 0, 1.3, 0, 44);
const SHOTS = [
  [0, H, first, PAGE, PAGE2, NIGHT],
  [v(1.3), H, tears, c(.05, 1.85, 5.3, .05, 1.35, 0, 44), c(0, 1.72, 3.5, 0, 1.22, 0, 42), NIGHT, , .5],
  [v(5.95), H, everyYear, PAGE, PAGE2, NIGHT, , .4],
  [v(13.95) - .1, Y, memory(0), YARD, YARD2, PAST, , .45],
  [v(15.85), Y, memory(1), YARD, YARD2, PAST, , .3], [v(17.05), Y, memory(2), YARD, YARD2, PAST, , .3], [v(18.12), Y, memory(3), YARD, YARD2, PAST, , .3],
  [v(19.62), Y, neverNo, c(-.05, 1.6, 5.6, -.05, 1.28, 0, 43), c(-.05, 1.6, 5.1, -.05, 1.28, 0, 43), PAST, , .4],
  [v(21.85), H, oneLine, PAGE, PAGE2, NIGHT, , .4],
  [v(23.85) - .1, H, reads, c(0, 1.65, 4.9, 0, 1.3, 0, 44), c(0, 1.62, 4.0, 0, 1.32, 0, 42), NIGHT, , .5],
  [v(25.5), S, arrives, c(0, 1.6, 9.6, 0, 1.35, -1, 46), c(0, 1.6, 9.0, 0, 1.4, -1, 46), DAY, , .4],
  [v(27.45), F, budget, gaze(v, [[27, 0, 1.6, 6.0, 0, 1.3, 0, 45], [29.6, -.05, 1.6, 5.6, 0, 1.3, 0, 45], [31.4, .03, 1.6, 5.35, .03, 1.3, 0, 45], [35, .03, 1.6, 5.2, .03, 1.3, 0, 45]]), , DAY, , .4],
  [v(34.92), F, clean, c(0, 1.5, 2.6, 0, .55, -.5, 51), c(0, 1.5, 2.6, 0, .55, -.5, 50), DAY, , .35],
  [v(37.95), F, ask, c(0, 1.6, 5.6, 0, 1.3, 0, 45), c(0, 1.6, 5.25, 0, 1.3, 0, 45), DAY, , .4],
  [v(41.0), F, updates, c(0, 1.5, 2.6, 0, .55, -.5, 51), c(0, 1.5, 2.6, 0, .55, -.5, 50), DAY, , .35],
  [v(44.15) - .15, H, twelve, c(-.05, 1.95, 5.5, -.05, 1.35, 0, 45), c(-.12, 1.9, 4.8, -.15, 1.1, 0, 45), NIGHT, , .6],
  [v(47.3), H, already, PAGE, PAGE2, NIGHT, , .4],
  [v(51.6), H, mineIs, c(-.28, 1.85, 4.2, -.34, 1.28, 0, 40), c(-.28, 1.85, 3.9, -.35, 1.28, 0, 40), NIGHT, , .4],
  [v(53.05), H, penUp, PAGE, PAGE2, NIGHT, , .4],
  [v(55.2), H, stop, c(-.2, 1.95, 4.3, -.28, 1.04, 0, 43), c(-.22, 1.92, 3.8, -.3, 1.04, 0, 42), NIGHT, , .35],
  [v(58.0) - .2, S, morning, c(0, 3.0, 9.8, 0, 1.45, -1, 45), c(0, 2.7, 8.9, 0, 1.4, -1, 45), WARM, , .7],
  [v(60.4), S, keys, c(0, 1.65, 7.6, 0, 1.15, 0, 44), c(0, 1.65, 7.2, 0, 1.15, 0, 44), WARM, , .4],
  [v(63.35), S, silent, c(0, 1.65, 4.9, -.05, 1.42, 2, 38), c(0, 1.65, 4.4, -.05, 1.44, 2, 36), WARM, , .45],
  [v(64.92), S, opens, c(-.1, 1.95, 4.7, -.08, 1.17, 0, 36), c(-.12, 1.93, 4.4, -.1, 1.17, 0, 36), WARM, , .45],
  [v(66.2), S, tick, c(-.3, 2.35, .9, -.3, 1.3, 2.3, 52), c(-.3, 2.35, .9, -.3, 1.3, 2.3, 50), WARM, , .4],
  [v(69.35), S, drives, c(.12, 1.75, 9.0, .12, 1.3, 0, 45), c(.12, 1.75, 9.0, .12, 1.3, 0, 45), WARM, , .5],
  [v(72.5), S, thanks, c(0, 1.7, 9.25, 0, 1.36, 0, 45), c(0, 1.7, 9.0, 0, 1.36, 0, 45), WARM, , .5],
];
const SUBS = [
  [0, 1.05, '<b>31 December</b>'], [1.25, 2.0, 'ki raat.'], [2.0, 4.25, 'Papa <b>purani diary</b><br>dekh rahe the.'], [4.75, 5.8, 'Aankhein <b>nam</b> thi.'],
  [6.1, 7.0, '<b>Har saal,</b>'], [7.05, 9.45, 'pehle panne pe woh<br><b>ek hi line</b> likhte.'], [9.85, 11.6, '<b>"Is saal, apni gaadi."</b>'], [11.75, 12.45, 'Aur phir,'], [12.5, 13.85, '<b>khud hi</b> kaat dete.'],
  [13.95, 15.75, 'Kyunki mujhe<br><b>cycle</b> chahiye thi.'], [15.95, 17.0, 'Phir <b>school trip.</b>'], [17.15, 18.1, 'Phir <b>laptop.</b>'], [18.2, 19.5, 'Phir <b>college ki fees.</b>'],
  [19.7, 21.6, 'Papa ne kabhi<br><b>mana nahi</b> kiya.'], [21.9, 22.4, 'Bas,'], [22.6, 23.85, '<b>ek line</b> kaat di.'], [23.9, 25.45, 'Jis din maine<br>woh <b>diary padhi,</b>'], [25.6, 27.3, 'main seedha <b>Dee Emm<br>Mahindra</b> gaya.'],
  [27.5, 28.2, 'Maine kaha,'], [28.4, 29.4, '<b>"Budget chhota hai."</b>'], [29.55, 30.4, '<b>Advisor</b> bole,'], [30.5, 32.9, '"Aapke <b>budget</b> aur <b>usage</b><br>ke hisaab se,'], [32.95, 34.85, 'yeh gaadi aapke liye<br><b>sahi rahegi."</b>'], [34.95, 36.1, 'Aur <b>har kharcha,</b>'], [36.15, 37.95, 'kaagaz pe<br><b>saaf likh diya.</b>'],
  [38.0, 39.9, '<b>"Ek January</b><br>ko milegi?"'], [40.1, 40.95, '<b>"Milegi."</b>'], [41.1, 42.25, 'Aur <b>har update,</b>'], [42.3, 44.15, 'mere poochne se<br><b>pehle</b> aaya.'],
  [44.25, 45.5, 'Raat <b>barah baje,</b>'], [45.6, 47.2, 'Papa ne <b>nayi diary</b><br>kholi.'], [47.45, 48.2, 'Pehli line,'], [48.4, 49.6, '<b>pehle se</b> likhi thi.'], [49.8, 51.5, '<b>"Is saal, apni gaadi."</b>'], [51.65, 53.0, '<b>Meri</b> likhawat mein.'],
  [53.1, 55.15, 'Papa ne kaatne ke liye<br><b>pen uthaya.</b>'], [55.25, 56.65, 'Maine <b>haath</b><br>pakad liya.'], [56.7, 58.0, '<b>"Is baar nahi, Papa."</b>'], [58.0, 58.7, '<b>Subah,</b>'], [58.72, 60.35, 'gaadi <b>time pe</b><br>taiyaar thi.'], [60.5, 61.6, 'Advisor ne <b>chaabi</b>'], [61.62, 62.3, 'mujhe nahi,'], [62.45, 63.35, '<b>Papa ko</b> di.'],
  [63.4, 64.75, 'Papa <b>kuch nahi</b> bole.'], [64.9, 66.15, 'Bas <b>diary</b> kholi.'], [66.25, 67.4, 'Aur us line pe,'], [67.6, 68.4, '<b>pehli baar,</b>'], [68.5, 69.35, '<b>tick</b> lagaya.'],
  [69.42, 70.35, '<b>Time pe gaadi.</b>'], [70.45, 71.4, '<b>Saaf baat.</b>'], [71.45, 72.45, '<b>Sachchi salah.</b>'], [72.6, 74.2, 'Thank you,<br><b>Dee Emm Mahindra.</b>'], [74.3, 75.15, 'Naya saal,'], [75.2, 76.3, '<b>nayi shuruaat.</b>'],
].map(([a, b, s]) => [a ? v(a) : 0, v(b), s]);
const $ = q => document.querySelector(q);
document.head.insertAdjacentHTML('beforeend', `<style>#sub{left:50%;top:1345px;transform:translate(-50%,-50%);width:max-content;font:800 56px/1.36 Jakarta;word-spacing:.06em;color:#fff;-webkit-text-stroke:0;background:#0b0b0d;border-radius:26px;padding:14px 36px 20px}#sub:empty{display:none}#sub b{font-size:inherit;color:#fff;background:${RED};padding:0 .16em .05em;border-radius:.14em;-webkit-box-decoration-break:clone}
#card{background:#0b0b0d;top:150px;left:90px;width:900px;padding:34px 40px 36px}#card h2{background:${RED};color:#fff;font:400 84px/1.15 Anton;margin:0;white-space:nowrap}#card h3{font:800 76px/1.2 Jakarta;margin:16px 0 4px}#card small{display:block;margin-top:14px;font:700 30px/1.4 Jakarta;color:#b9bdc6}
#wish{position:absolute;inset:0;text-align:center;opacity:0}#wish h1{position:absolute;top:150px;width:1080px;white-space:nowrap;font:400 126px/1.2 Anton;color:#fff;-webkit-text-stroke:20px ${RED};paint-order:stroke fill}</style>`);
$('#card').innerHTML = '<h2>TEST DRIVE BOOK KIJIYE</h2><h3>95995 58379</h3><p>Gurgaon mein 6 showrooms</p><small>Kahani kaalpanik hai.<br>Cartoon car, asli gaadi alag dikhti hai.</small>'; document.body.insertAdjacentHTML('beforeend', `<div id="wish"><h1>HAPPY NEW YEAR!</h1></div>`);
const OUT = v(76.55) - .35;
film({ shots: SHOTS, subs: SUBS, rooms: [H, Y, F, S], end: END, card: [v(72.6), OUT + .4], lens: .2 });
const draw = window.render; window.render = t => { draw(t); $('#card').style.opacity *= 1 - ramp(t, OUT, OUT + .35); const k = ramp(t, v(76.6) - .05, v(76.6) + .3); $('#wish').style.opacity = k; $('#wish').style.transform = `translateY(${60 * (1 - k)}px)`; }; window.END = END; window.v = v;
