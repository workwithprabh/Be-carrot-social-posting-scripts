// "Roz Paanch Baje": film for Dee Emm Hyundai, Christmas 2026. An old man sits in the passenger seat of the same Creta every day at five. We see it with Neha, the adviser; when hands are in the picture they are hers.
// t = seconds in the film. v(x) turns seconds in the recorded take into film seconds: the voice starts at .3 s, and gaps.js lists the pauses [second in the take, seconds]. sound.py reads the same list.
import LIPS from './lips.js';
import GAPS from './gaps.js';
import { THREE, add, clamp, ramp, flat } from '../kit.js';
import { film, cam, me, mine, gaze, mix, mix3, wave, V, P2, group } from '../look.js';
import { hills } from '../ek-seat/world.js';
import { phone } from '../do-tiffin/world.js';
import { BLUE, SKY, sharma, wife, neha, staff, buyer, creta, belt, cup, key, licence, day, floor, front, entry, oldie, santa, gift } from './world.js';
const v = x => GAPS.reduce((s, [at, d]) => s + (x > at ? d : 0), x + .3), take = t => GAPS.reduce((x, [at, d]) => x > at ? Math.max(at, x - d) : x, t - .3), END = v(69.2) + 2;
const lips = t => { const i = Math.max(0, take(t) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => t > 1 && (t + k * 1.3) % 3.1 < .13; // nobody blinks on the first picture
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };

/* ---------- Neha's hands ---------- */
const hand = mine({ sleeve: BLUE, cuff: '#ffffff', skin: '#c98f63' }), myCup = cup(me), myKey = key(me); myCup.scale.setScalar(1.7); myKey.scale.setScalar(1.2);
const hold = (m, x, y, up = 0) => { me.visible = true; myCup.visible = m === myCup; myKey.visible = m === myKey; hand({ l: [x + .02, y - .06, .03], r: [-.2, -.9, 0], thumb: [.05, .05, .05] }); if (m) m.position.set(x - .02, y + (m === myKey ? .05 : .02) + up, .06); };

/* ---------- people in a car: legs would show under it ---------- */
const LOW = .12, up = h => [h[0], h[1] + LOW, h[2]]; // seated low enough for the hair to stay under the roof; the hands keep their height
const ride = (p, side, o = {}) => { if (p.skirt) p.skirt.visible = false; const q = { ...(side < 0 ? { l: [.15, 1.17, .44], r: [-.15, 1.17, .44] } : { l: [.13, .88, .4], r: [-.13, .88, .4] }), ...o }; p.pose({ sit: 1, at: [side * .38, .28 - LOW, -.02], mood: 'smile', brow: .5, look: [0, .05], ...q, l: up(q.l), r: up(q.r) }).shoes.forEach(s => s.parent.parent.visible = false); };
const stand = (p, x, z, yaw, o = {}) => p.pose({ at: [x, 0, z], yaw, mood: 'smile', brow: .5, ...o });

/* ---------- the showroom floor ---------- */
const F = floor(), car = creta(F), s = sharma(car), sb = belt(s, 1), w = wife(car), wb = belt(w, -1), n = neha(F), m = staff(F), b = buyer(F), s2 = sharma(F), w2 = wife(F), c1 = cup(F), k1 = key(F), ph = phone(F), card = licence(F), d24 = day(F, '24', .56); car.position.z = -.4;
c1.scale.setScalar(1.35); k1.scale.setScalar(1.4); d24.position.set(-1.15, 4.05, -4.05);
const clear = (hours = 5) => { for (const p of [s, w, n, m, b, s2, w2]) p.g.visible = false; for (const x of [c1, k1, ph, card, d24]) x.visible = false; sb(true); wb(true); F.clock(hours); };
const alone = (t, o = {}) => ride(s, 1, { look: [-.7, .05], head: [0, -.38, .03 * wave(t * 1.3)], shut: wink(t), ...o }); // he looks at the empty driver's seat

function five(t) { clear(); alone(t); }
function sits(t) { clear(); const joy = on(t, 5.3, 5.8) * (1 - on(t, 6.3, 6.7)); alone(t, { shut: joy > .5 || wink(t), head: [-.12 * joy, -.38 * (1 - joy), .03 * wave(t * 1.3)], brow: .5 + .4 * joy }); }
function days(t) { clear(5 + 12 * on(t, 6.95, 8.2)); alone(t); } // the clock goes round and he is there again
function side(t) { clear(); const k = on(t, 10.35, 10.95), pull = Math.min(1, 4 * k * (1 - k)); sb(k > .9); alone(t, { look: k > 0 && k < 1 ? [-.2, -.6] : [-.7, .05], head: [.1 * pull, -.38 + .2 * pull, 0], r: mix3([-.13, .88, .4], mix3([.12, 1.3, .22], [-.17, .86, .27], k), Math.min(1, 6 * k * (1 - k) + (k > 0 && k < 1 ? .2 : 0))) }); }
function gossip(t) { // "Timepass hai." Neha doesn't laugh
  clear(); alone(t); const say = said(t, 13.7, 15.6), nod = on(t, 14.0, 14.4);
  stand(m, 2.0, .35, -.35, { mood: say ? 0 : 'smile', talk: say, look: [-.5, 0], brow: .8, head: [0, -.3, .07 * wave(t * 3) * nod], l: [.26, .8, .16], r: mix3([-.29, .74, .1], [-.2, 1.12, .34], nod) });
  stand(n, 1.32, .1, -.1, { mood: 0, brow: .35, look: [mix(.4, -.8, on(t, 14.9, 15.4)), 0], head: [0, mix(.3, -.45, on(t, 14.9, 15.4)), 0], shut: wink(t, 1), l: [.1, .98, .27], r: [-.1, .96, .28] });
}
function chai(t) { // she brings him chai, and he takes it
  const T = v(18.35), k = ramp(t, T - .75, T); clear(); const see = on(t, 16.15, 16.7), his = [.22, 1.24, .15]; alone(t, { look: [mix(-.7, .2, see), .05], head: [0, mix(-.38, 1.05, see), .04 * wave(t * 2.2)], brow: mix(.4, .9, see), r: mix3([-.13, .88, .4], his, k) });
  if (t < T) hold(myCup, mix(.12, -.04, k), mix(-.24, -.2, k) + .008 * wave(t * 5)); else { const out = ramp(t, T, T + .5); if (out < 1) hold(null, mix(-.04, .2, out), mix(-.2, -.5, out)); else me.visible = false; place(c1, s.near(his[0], his[1] + LOW + .08, his[2] + .05)); }
}
function slowly(t) { // he speaks to the empty seat
  clear(); const say = said(t, 21.68, 23.45), low = on(t, 22.9, 23.8); alone(t, { mood: say ? 0 : low > .5 ? 'sad' : 'smile', talk: say, brow: 1, look: [-.8, -.05], head: [.05 * low, -.55, .02 * wave(t * 1.6)], r: mix3([-.13, .88, .4], [-.28, 1.02, .4], on(t, 21.2, 21.8)) });
}
function silent(t) { clear(); alone(t, { mood: 'sad', brow: 1 }); const k = on(t, 24.3, 24.9); stand(n, 1.36, .12, -.55, { mood: k > .4 ? 'sad' : 0, brow: 1, look: [-.6, -.1 * k], head: [.1 * k, -.35, 0], shut: wink(t, 1), l: [.1, 1.0, .29], r: [-.1, 1.0, .29] }); place(c1, n.near(0, 1.09, .33)); }
function date(t) { clear(); place(d24, [0, 1.72, 1.0], [-.04, 0, .015 * wave(t * 1.6)]); }
function wait(t) { // someone wants the same car; Neha keeps the key
  clear(); const ask = on(t, 27.6, 28.1) * (1 - on(t, 29.4, 29.9)), say = said(t, 30.85, 32.4), up = on(t, 29.9, 30.6), kh = mix3([.12, .95, .28], [.1, 1.13, .33], up);
  stand(b, -.56, 2.35, .75, { mood: 'smile', look: [.5, 0], brow: .7, head: [0, mix(.2, .5, up), .05 * wave(t * 4) * ask], l: mix3([.29, .72, .08], [.62, 1.2, .1], ask), r: [-.29, .72, .08], shut: wink(t) });
  stand(n, .5, 2.2, -.45, { mood: say ? 0 : 'smile', talk: say, brow: .9, look: [-.5, 0], head: [.05 * wave(t * 5) * up, -.25, 0], l: kh, r: mix3([-.29, .72, .08], [-.08, 1.05, .32], up), shut: wink(t, 1) }); place(k1, n.near(kh[0], kh[1] + .07, kh[2] + .06));
}
const nobody = () => { clear(); }; // the first picture again, without him
function missed(t) { clear(); hold(myCup, .12, -.2 - .1 * on(t, 34.9, 35.4) + .006 * wave(t * 5)); } // the chai at the same window
function call(t) { clear(); stand(n, .95, 1.75, -.25, { mood: 'sad', brow: 1, look: [.3 * wave(t * .9), .15], head: [0, .1 * wave(t * .9), -.1], shut: wink(t, 1), l: [.27, 1.47, .1], r: [-.13, 1.02, .3] }); place(ph, n.near(.225, 1.58, .1), [-.12, .75, .16]); place(c1, n.near(-.13, 1.11, .34)); }
function night(t) { const a = v(37.0); clear(5 + 3.5 * ramp(t, a - .1, a + 1.9)); place(c1, [.42, 1.17, .95]); } // the chai goes cold on the bonnet

/* ---------- 25 December: the door ---------- */
const E = entry(), es = sharma(E), ew = wife(E);
function door(t) { // he comes in first, then steps aside
  const k = on(t, 39.35, 40.2), walk = ramp(t, v(39.7), v(41.2)), aside = ramp(t, v(41.5), v(42.3)), come = ramp(t, v(41.9), v(43.0)), go = q => Math.min(1, 5 * q * (1 - q)); E.open(k);
  stand(es, mix(0, -.44, aside), mix(-3.4, .15, walk), mix(0, .25, aside), { step: .42 * wave(t * 9) * go(walk), brow: .8, look: [mix(0, .7, aside), .05], head: [0, .3 * aside, 0], l: mix3([.29, .72, .08], [.36, .98, .24], aside), shut: wink(t) });
  stand(ew, mix(.05, .42, come), mix(-4.2, .1, come), mix(0, -.1, come), { step: .4 * wave(t * 9 + 1) * go(come), brow: .7, shut: wink(t, 1), l: [.12, .96, .27], r: [-.12, .96, .27] }); ew.g.visible = t > v(41.55);
}
const EN = neha(E); // Neha sees who it is
function relief(t) { E.open(1); es.g.visible = ew.g.visible = false; const k = ramp(t, v(43.5) + .35, v(43.5) + .8); EN.g.visible = true; stand(EN, .1, .1, .05, { mood: k > .3 ? 'smile' : 0, brow: 1, look: [0, .1], cry: k > .6 ? .2 + .5 * (t - v(43.5)) : 0, head: [-.05 * k, 0, .08 * k], l: mix3([.29, .72, .08], [.09, 1.16, .27], k), r: mix3([-.29, .72, .08], [-.09, 1.16, .27], k), shut: wink(t, 2) }); }
const noNeha = f => t => { EN.g.visible = false; f(t); };

/* ---------- the key ---------- */
const PASS = v(45.75), GIVE = v(47.75);
function keys(t) { // Neha to Sharma ji, Sharma ji to his wife
  clear(); const reach = ramp(t, PASS - .7, PASS), turn = ramp(t, PASS + .5, PASS + 1.1), give = ramp(t, GIVE - .8, GIVE), take2 = ramp(t, GIVE + .1, GIVE + .7);
  const hs = mix3(mix3([-.2, .8, .16], [.05, 1.14, .42], reach), [.33, 1.1, .26], give), back = ramp(t, GIVE + .2, GIVE + .8), sh = mix3(hs, [.29, .74, .1], back);
  stand(s2, -.4, 2.35, mix(.12, .75, turn), { look: [mix(.2, .8, turn), -.1], brow: .8, head: [.05, .3 * turn, 0], shut: wink(t), l: sh });
  const hw = mix3([-.12, .95, .27], [-.3, 1.08, .28], give), rw = mix3(hw, [-.06, 1.16, .32], take2);
  stand(w2, .42, 2.3, mix(-.15, -.55, turn) + .4 * take2, { look: [mix(-.3, -.8, turn) + .8 * take2, -.1], brow: mix(.4, 1, give), head: [.06, mix(0, -.25, turn) + .25 * take2, 0], shut: wink(t, 1), r: rw, l: mix3([.12, .95, .27], [.06, 1.1, .32], take2) });
  const out = ramp(t, PASS, PASS + .5); myKey.scale.setScalar(mix(1.2, .8, reach)); if (t < PASS) hold(myKey, mix(.1, -.035, reach), mix(-.24, -.115, reach)); else { if (out < 1) hold(null, mix(-.035, .2, out), mix(-.115, -.5, out)); else me.visible = false; const p = t < GIVE ? s2.near(sh[0], sh[1] + .07, sh[2] + .06) : w2.near(rw[0], rw[1] + .07, rw[2] + .06); place(k1, p); }
}
function proud(t) { // "Kal inka licence aaya hai."
  clear(); const say = said(t, 48.7, 50.5), up = on(t, 49.3, 49.9), r = mix3([-.15, .9, .27], [-.17, 1.24, .36], up);
  stand(s2, -.4, 2.35, .35, { mood: say ? 0 : 'smile', talk: say, brow: 1, look: [mix(0, .7, on(t, 49.2, 49.6)), .05], head: [-.05, .15, .03 * wave(t * 3)], l: [.4, 1.02, .12], shut: wink(t) });
  stand(w2, .42, 2.3, -.12, { brow: .9, look: [0, .05], head: [0, 0, .07 * up], r, l: [.1, 1.02, .31], shut: wink(t, 1) }); place(card, w2.near(r[0] - .02, r[1] + .13, r[2] + .06), [0, .05, .05]); place(k1, w2.near(.1, 1.09, .37));
}

/* ---------- forty years at the wheel ---------- */
const H = hills(), sky2 = add(H, new THREE.PlaneGeometry(60, 30), flat('#a9d8f0'), [-20, 9, 0], { rot: [0, P2, 0], noInk: true }), old = oldie(H), os1 = sharma(old, true), ow1 = wife(old, true); belt(os1, -1); belt(ow1, 1); old.rotation.y = P2;
function past(t) { H.go((t - v(50.5)) * 7); old.position.y = .014 * wave(t * 12); ride(os1, -1, { look: [-.2, .05], head: [0, -.15, 0], brow: .7, shut: wink(t) }); ride(ow1, 1, { look: [-.4, .05], head: [0, -.35, .04 * wave(t * 1.6)], brow: .8, shut: wink(t, 1) }); }
const grip = { l: [.17, 1.12, .47], r: [-.17, 1.12, .47] };
function practice(t) { clear(); alone(t, { ...grip, brow: .9, look: [-.6, .05] }); }
function both(t) { practice(t); ride(w, -1, { look: [.1, .05], head: [0, .1 * wave(t * .9), 0], brow: .6, shut: wink(t, 1) }); }
function still(t) { clear(); ride(s, 1, { ...grip, look: [0, .1], brow: 1, shut: wink(t) }); ride(w, -1, { look: [0, .05], brow: .6, shut: wink(t, 1) }); const h = .18 * wave(t * 7); stand(n, 1.5, .55, -.25, { look: [-.4, 0], brow: .8, shut: wink(t, 2), r: [-.29, .74, .1], l: [.42 + .3 * h, 1.5, .12] }); }
function look2(t) { // the same words, and her look
  clear(); const say = said(t, 59.95, 61.35), turn = ramp(t, v(61.3) + .1, v(61.3) + .5), oops = ramp(t, v(61.3) + .75, v(61.3) + 1.05);
  ride(s, 1, { ...grip, mood: say ? 0 : oops > .5 ? 'smile' : 0, talk: say, brow: 1, look: [mix(-.7, .5, oops), mix(0, .3, oops)], head: [0, mix(-.45, .12, oops), 0], shut: wink(t) });
  ride(w, -1, { mood: turn > .2 ? 0 : 'smile', brow: mix(.6, -1.3, turn), look: [mix(0, .8, turn), 0], head: [0, .62 * turn, -.05 * turn], shut: false });
}

/* ---------- the drive and the wish ---------- */
const O = front(), sc = santa(O), sack = [gift(O, .3, .26, '#1f7f86', '#ffc527', [0, 0, 0], .3), gift(O, .22, .3, '#ffffff', '#c4202f', [0, 0, 0], -.3)], oc = creta(O), os = sharma(oc), osb = belt(os, 1), ow = wife(oc), owb = belt(ow, -1), on2 = neha(O);
const wavebye = (t, x, z) => stand(on2, x, z, .05, { brow: .8, look: [-.2, 0], shut: wink(t, 2), r: [-.12, .96, .27], l: [.34 + .05 * wave(t * 7), 1.56, .16] });
const xmas = (t, x, z, yaw = .3) => { const h = wave(t * 7); stand(sc, x, z, yaw, { brow: .9, look: [.4, 0], head: [0, 0, .06 * wave(t * 2)], shut: wink(t, 4), r: [-.36 - .05 * h, 1.56, .2], l: [.2, 1.0, .3] }); sack.forEach((b, i) => { b.visible = true; b.position.set(x + (i ? .12 : -.3), 0, z + (i ? .42 : .3)); }); };
function morning() { sc.g.visible = false; sack.forEach(b => b.visible = false); oc.visible = on2.g.visible = false; O.open(0); }
function leave(t) { oc.visible = true; const k = clamp((t - v(61.9)) / (v(66.4) - v(61.9))); O.open(1); oc.position.set(.0, .008 * wave(t * 14), mix(-.7, 2.3, k * k * (1.6 - .6 * k))); oc.rotation.y = 0; ride(ow, -1, { look: [0, .05], brow: .7, shut: wink(t, 1) }); ride(os, 1, { look: [-.6, .05], head: [0, -.3, 0], brow: .7, shut: wink(t) }); wavebye(t, 1.75, -.8); xmas(t, -1.55, -.7); }
function wish(t) { oc.visible = true; O.open(1); oc.position.set(0, .006 * wave(t * 12), 1.9); const a = on(t, 66.9, 67.5); ride(ow, -1, { look: [.5 * (1 - a), .05], head: [0, .3 * (1 - a), .03 * wave(t * 2)], brow: .8, shut: wink(t, 1) }); ride(os, 1, { look: [-.5 * (1 - a), .05], head: [0, -.3 * (1 - a), .03 * wave(t * 2 + 1)], brow: .8, shut: wink(t) }); wavebye(t, 1.46, 1.5); xmas(t, -1.46, 1.5, .25); }

/* ---------- shots, words, cards ---------- */
const DAY = [1.06, 1.04, 1.03, '#fdfcff', 1.75, 1.85], EVE = [1.02, 1.04, 1.01, '#ffe6c4', 1.8, 1.7], SAD = [.8, 1.05, .96, '#e6ecff', 1.5, 1.6], DARK = [.7, 1.08, .62, '#b9c8ff', .9, 1.0], SUNNY = [1.1, 1.03, 1.03, '#fff4dc', 1.9, 1.8], SEPIA = [.5, 1.02, 1.03, '#ffcf8c', 2.1, 1.7], c = (...a) => a;
const FACE = [0, 1.98, 3.45, 0, 1.52, -.4, 47], WINDOW = [2.05, 1.66, -.12, .4, 1.4, -.42, 46];
const SHOTS = [ // a shot starts a little before its first word, so that the picture is there first
  [0, F, five, c(0, 1.9, 6.8, 0, 1.6, -1, 49), c(0, 1.95, 5.5, 0, 1.5, -.8, 48), EVE],
  [v(3.76) - .4, F, sits, c(0, 1.98, 3.9, 0, 1.58, -.4, 47), FACE, EVE, , .5],
  [v(6.78) - .35, F, days, c(2.5, 1.75, 6.5, .25, 1.6, -1, 48), c(2.3, 1.75, 6.1, .25, 1.65, -1, 48), EVE, , .4],
  [v(8.6) - .4, F, side, c(-1.75, 1.72, 1.35, .25, 1.42, -.45, 48), c(-1.6, 1.72, 1.2, .28, 1.42, -.45, 46), EVE, , .4],
  [v(12.36) - .4, F, gossip, c(1.55, 1.62, 3.5, 1.5, 1.4, .2, 45), c(1.6, 1.62, 3.2, 1.55, 1.42, .2, 45), DAY, , .45],
  [v(16.2) - .4, F, chai, gaze(v, [[15.6, 2.9, 1.68, 1.2, .5, 1.42, -.3, 50], [17.2, ...WINDOW], [19.0, 1.95, 1.66, -.14, .4, 1.4, -.42, 45]], t => 1 - on(t, 16.9, 17.5)), 0, EVE, , .45],
  [v(19.3) - .5, F, slowly, c(-.85, 1.78, 2.0, .12, 1.42, -.45, 45), c(-.8, 1.76, 1.75, .16, 1.45, -.45, 42), EVE, SAD, .6],
  [v(24.3) - .85, F, silent, c(1.05, 1.62, 2.2, 1.2, 1.42, 0, 42), c(1.08, 1.62, 1.95, 1.22, 1.46, 0, 41), SAD, , .5],
  [v(26.0) - .45, F, date, c(0, 1.7, 3.0, 0, 1.5, 0, 44), c(0, 1.7, 2.75, 0, 1.5, 0, 44), DAY, , .5],
  [v(27.0) - .1, F, wait, c(-.05, 1.65, 6.4, -.05, 1.3, 2, 46), c(-.05, 1.65, 6.0, -.05, 1.3, 2, 46), DAY, , .4],
  [v(33.0) - .5, F, nobody, c(0, 1.9, 6.8, 0, 1.6, -1, 49), c(0, 1.95, 6.0, 0, 1.55, -.9, 49), EVE, SAD, .5],
  [v(34.2) - .4, F, missed, gaze(v, [[33.9, 2.5, 1.68, .5, .45, 1.4, -.4, 49], [35.2, ...WINDOW]], t => 1 - on(t, 34.3, 35.0)), 0, SAD, , .4],
  [v(35.6) - .35, F, call, c(.85, 1.62, 3.9, .88, 1.42, 1.7, 42), c(.85, 1.62, 3.65, .88, 1.44, 1.7, 42), SAD, , .4],
  [v(36.7) + .25, F, night, c(.35, 2.1, 5.2, .1, 2.35, -1, 48), c(.35, 2.0, 4.6, .15, 2.2, -1, 48), SAD, DARK, .6],
  [v(37.7) - .6, O, morning, c(0, 1.6, 9.0, 0, 2.3, -2, 50), c(0, 1.6, 7.9, 0, 2.25, -2, 50), SUNNY, , .7],
  [v(39.4) - .35, E, noNeha(door), c(0, 1.62, 3.5, 0, 1.55, -1, 48), c(0, 1.6, 3.15, 0, 1.36, -.6, 47), SUNNY, , .45],
  [v(43.5) + .25, E, relief, c(.08, 1.6, 2.5, .1, 1.36, 0, 41), c(.08, 1.6, 2.3, .1, 1.38, 0, 41), SUNNY, , .35],
  [v(44.0) - .3, F, keys, c(0, 1.6, 5.75, 0, 1.27, 2.2, 46), c(.02, 1.6, 5.45, .02, 1.28, 2.2, 46), DAY, , .4],
  [v(48.85) - .4, F, proud, c(.02, 1.62, 5.5, .02, 1.3, 2.2, 45), c(.06, 1.62, 5.0, .06, 1.34, 2.2, 45), DAY, , .35],
  [v(51.0) - .6, H, past, c(6.7, 1.9, 1.75, .5, 1.42, 0, 41), c(6.3, 1.9, 1.65, .5, 1.42, 0, 41), SEPIA, , .6],
  [v(53.8) - .4, F, practice, c(0, 1.98, 3.75, 0, 1.52, -.4, 47), FACE, EVE, , .6],
  [v(55.1), F, both, FACE, c(0, 1.98, 3.4, 0, 1.52, -.4, 47), EVE, DAY, .7],
  [v(56.5) - .45, F, still, c(.4, 1.8, 7.1, .4, 1.5, -.6, 47), c(.4, 1.8, 6.6, .4, 1.5, -.6, 47), DAY, , .45],
  [v(59.0) - .3, F, look2, c(0, 1.98, 3.6, 0, 1.52, -.4, 47), c(0, 1.95, 3.1, 0, 1.55, -.4, 47), DAY, , .4],
  [v(62.05) - .5, O, leave, c(0, 1.9, 9.0, 0, 2.2, -2, 50), c(0, 1.9, 8.9, 0, 2.9, -2, 50), SUNNY, , .5],
  [v(66.75) - .5, O, wish, c(0, 2.0, 10.7, 0, .85, 1.5, 47), c(0, 2.0, 10.1, 0, .7, 1.5, 47), SUNNY, , .5],
];
const SUBS = [
  [0, 1.55, 'Roz shaam <b>paanch baje</b>'], [1.62, 3.6, 'Sharma ji<br><b>Dee Emm Hyundai</b><br>aate the.'], [3.72, 4.95, '<b>Gaadi lene</b> nahi.'], [5.2, 6.7, 'Bas... <b>baithne.</b>'], [6.8, 8.4, 'Hamesha <b>wahi gaadi.</b>'], [8.55, 10.35, 'Hamesha<br><b>bagal wali seat.</b>'], [10.55, 12.0, '<b>Seat belt</b> laga ke.'],
  [12.3, 13.6, '<b>Daam</b> kabhi nahi poocha.'], [13.8, 14.68, 'Staff bola,'], [14.72, 15.7, '<b>"Timepass hai."</b>'], [16.08, 17.3, 'Par advisor <b>Neha</b>'], [17.34, 19.0, 'roz unke liye<br><b>chai</b> laati thi.'],
  [19.25, 20.12, 'Ek din unhone'], [20.16, 21.68, '<b>khaali driver seat</b><br>se kaha,'], [21.72, 23.6, '<b>"Thoda dheere chalao."</b>'], [24.2, 25.6, 'Neha <b>chup</b> ho gayi.'],
  [25.95, 27.0, '<b>24 December.</b>'], [27.05, 29.75, 'Kisi aur ko <b>wahi gaadi</b><br>chahiye thi.'], [29.95, 30.78, 'Neha ne kaha,'], [30.85, 32.6, '<b>"Bas kal tak rukiye."</b>'],
  [32.95, 33.95, '<b>Paanch baj gaye.</b>'], [34.12, 35.3, 'Sharma ji <b>nahi aaye.</b>'], [35.52, 36.9, 'Phone bhi <b>nahi uthaya.</b>'],
  [37.8, 39.1, '<b>25 December.</b>'], [39.35, 40.3, '<b>Darwaza khula.</b>'], [40.4, 41.4, '<b>Sharma ji</b> the.'], [41.6, 42.55, 'Aur unke saath...'], [42.6, 43.8, 'unki <b>wife.</b>'],
  [44.05, 46.45, 'Neha ne <b>test drive ki chaabi</b><br>Sharma ji ko di.'], [46.7, 48.7, 'Unhone chaabi...<br><b>wife ko de di.</b>'], [48.9, 50.65, '"Kal inka <b>licence</b> aaya hai."'],
  [50.95, 53.6, '<b>Chaalees saal</b> gaadi<br>Sharma ji ne chalayi thi.'], [53.75, 56.25, 'Ab woh bagal mein baithne<br>ki <b>practice</b> kar rahe the.'],
  [56.45, 58.8, 'Gaadi abhi showroom se<br><b>nikli bhi nahi thi.</b>'], [58.95, 59.9, 'Sharma ji bole,'], [59.95, 61.7, '<b>"Thoda dheere chalao."</b>'],
  [62.0, 63.2, 'Is <b>Christmas,</b>'], [63.25, 64.3, '<b>chaabi unhe do</b>'], [64.32, 66.4, 'jinhone <b>hamesha</b><br>saath diya.'],
].map(([a, b, s]) => [a ? v(a) : 0, v(b), s]); // a start must come after the pause before its first word
const $ = q => document.querySelector(q);
document.head.insertAdjacentHTML('beforeend', `<style>#sub{color:#fff;top:1285px;-webkit-text-stroke-width:15px}#sub b{color:#fff;background:${BLUE};box-shadow:0 0 0 4px ${SKY};-webkit-text-stroke:0;padding:0 .2em .05em;border-radius:.2em;white-space:nowrap;margin:0 4px;line-height:1.36}
#card{background:#fff;color:${BLUE};top:250px;left:40px;width:1000px;padding:44px 40px 36px;border-radius:44px}#card img{width:520px;display:block;margin:0 auto 26px}#card h1{font:800 80px/1.15 Jakarta;margin:0 0 20px;white-space:nowrap;letter-spacing:-.02em}#card h2{background:none;color:${BLUE};border:5px solid ${SKY};border-radius:60px;font:800 84px/1.1 Jakarta;padding:12px 54px 20px}#card p{margin-top:24px;font:700 42px/1.4 Jakarta}#card small{display:block;margin-top:16px;font:700 31px Jakarta;color:#6b7683}
#wish{position:absolute;inset:0;text-align:center;opacity:0}#wish h1{position:absolute;top:1360px;width:1080px;white-space:nowrap;font:800 116px/1.2 Jakarta;letter-spacing:-.03em;color:#fff;-webkit-text-stroke:22px ${BLUE};paint-order:stroke fill}#wish div{position:absolute;top:1515px;left:260px;width:560px;background:#fff;border-radius:36px;padding:34px 0 28px}#wish img{width:440px}</style>`);
$('#card').innerHTML = '<img src="roz-paanch-baje/logo.png"><h1>Test drive book kijiye</h1><h2>97736 47900</h2><p>Sector 14 &nbsp;|&nbsp; Sector 18<br>Sector 49 &nbsp;|&nbsp; Daulatabad</p><small>Cartoon drawing. Asli Creta alag dikhti hai.</small>'; document.body.insertAdjacentHTML('beforeend', '<div id="wish"><h1>Merry Christmas!</h1><div><img src="roz-paanch-baje/logo.png"></div></div>'); await Promise.all([...document.images].map(i => i.decode()));
film({ shots: SHOTS, subs: SUBS, rooms: [F, E, H, O], end: END, card: [v(64.35), v(66.75)], lens: .2 });
const draw = window.render; window.render = t => { draw(t); $('#card').style.opacity *= 1 - ramp(t, v(66.75) - .5, v(66.75)); const k = ramp(t, v(68.2), v(68.55)); $('#wish').style.opacity = k; $('#wish').style.transform = `translateY(${60 * (1 - k)}px)`; }; // the wish, while the voice says it
