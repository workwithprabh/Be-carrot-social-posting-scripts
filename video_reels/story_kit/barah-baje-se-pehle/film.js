// "Barah Baje Se Pehle": film for Dee Emm Hyundai, New Year 2027. Neha hands car keys to others every day and always takes the passenger seat. The Sharmas have seen it.
// t = seconds in the film; v(x) turns seconds in the recorded take into film seconds: the voice starts at .3 s and gaps.js lists the pauses. sound.py reads the same list.
import LIPS from './lips.js';
import GAPS from './gaps.js';
import { THREE, add, box, clamp, ramp, flat, cyl } from '../kit.js';
import { film, me, mine, gaze, mix, mix3, wave, R } from '../look.js';
import { BLUE, SKY, sharma, wife, neha, staff, buyer, girl, creta, belt, key, day, floor, front, form, envelope, learner } from './world.js';
const v = x => GAPS.reduce((s, [at, d]) => s + (x > at ? d : 0), x + .3), take = t => GAPS.reduce((x, [at, d]) => x > at ? Math.max(at, x - d) : x, t - .3), END = v(59.52) + 2.4;
const lips = t => { const i = Math.max(0, take(t) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => t > 1 && (t + k * 1.3) % 3.1 < .13;
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const stand = (p, x, z, yaw, o = {}) => p.pose({ at: [x, 0, z], yaw, mood: 'smile', brow: .5, ...o });
const DOWN = [.29, .72, .08], other = a => [-a[0], a[1], a[2]]; // an arm hanging down; the same place for the right hand

/* ---------- the showroom ---------- */
const F = floor(), n = neha(F), s = sharma(F), w = wife(F), b = buyer(F), m = staff(F), g2 = girl(F, { top: '#a9d3ea', skin: '#b97f52', tie: BLUE }), k1 = key(F), e = envelope(F), d31 = day(F, '31', .56), car = creta(F); k1.scale.setScalar(1.5);
for (const [p, c] of [[m, '#ffc527'], [g2, SKY]]) { const h = add(p.head, new THREE.ConeGeometry(.12, .3, 20), c, [.03, .46, -.02], { rot: [-.08, 0, -.12] }); p.hat = h; } // party hats
const clear = (hours, [x, z, yaw] = [1.5, .1, -.75]) => { for (const p of [n, s, w, b, m, g2]) p.g.visible = false; for (const q of [k1, e, d31]) q.visible = false; car.position.set(x, 0, z); car.rotation.y = yaw; F.clock(hours); };

function hands(t) { // the key goes to a customer, as every day
  clear(11); const g = ramp(t, 1.0, 1.55), up = ramp(t, 1.7, 2.3), nh = mix3([-.02, 1.16, .42], [-.29, .74, .1], up), bh = mix3(mix3([.12, .95, .3], [.05, 1.12, .42], g), [.1, 1.16, .34], up);
  stand(n, .42, 2.3, -.5, { brow: .6, look: [-.5, 0], r: nh, l: [.29, .74, .1], shut: wink(t, 1) }); stand(b, -.5, 2.3, .5, { brow: .8, look: [.5, -.1 * up], l: bh, r: other(DOWN), head: [.05 * wave(t * 5) * up, 0, 0], shut: wink(t) });
  place(k1, t < 1.55 ? n.near(-.02, 1.23, .5) : b.near(bh[0], bh[1] + .07, bh[2] + .07));
}
function date(t) { clear(5, [3.2, -.9, -.75]); place(d31, [0, 1.72, 1.0], [-.04, 0, .015 * wave(t * 1.6)]); }
const GIVE = v(12.35);
function gift(t) { // the Sharmas and the envelope
  clear(5, [2.6, -.6, -.75]); const out = ramp(t, v(11.0), v(11.7)), back = ramp(t, GIVE + .15, GIVE + .8), say = said(t, 13.1, 15.4), sh = mix3(mix3([.12, .98, .3], [.0, 1.12, .42], out), DOWN, back), nh = mix3(mix3(other(DOWN), [-.02, 1.1, .42], ramp(t, GIVE - .6, GIVE)), [-.1, 1.12, .36], back);
  stand(w, -.8, 2.05, .55, { mood: say ? 0 : 'smile', talk: say, brow: say ? 1 : .6, look: [.6, 0], head: [.05 * wave(t * 4) * on(t, 13.1), .15, 0], l: mix3([.1, .96, .28], [.12, 1.24, .36], on(t, 13.1, 13.5) * (1 - on(t, 14.9, 15.3))), r: [-.1, .95, .28], shut: wink(t, 1) });
  stand(s, -.14, 2.25, .7, { brow: .8, look: [.6, 0], l: sh, r: other(DOWN), head: [.05 * back, 0, 0], shut: wink(t) });
  stand(n, .68, 2.25, -.72, { mood: back > .6 ? 0 : 'smile', brow: mix(.5, 1, back), look: [-.5, mix(0, -.5, back) * (say ? 0 : 1)], r: nh, l: mix3(DOWN, [.12, 1.12, .36], back), shut: wink(t, 2) });
  const p = t < GIVE ? s.near(sh[0] + .06, sh[1] + .03, sh[2] + .08) : n.near(mix(-.06, .01, back), 1.16, .5); place(e, p, [-.1, mix(0, -.4, t < GIVE ? 0 : back), 0]);
}
function worry(t) { clear(5, [2.6, -.6, -.75]); const k = on(t, 17.0, 17.5), q = .012 * wave(t * 21) * k; stand(n, .1, .9, 0, { mood: k > .4 ? 'sad' : 0, brow: 1, look: [mix(0, .5 * wave(t * 1.7), k), mix(-.7, .1, k)], head: [mix(.14, .02, k), .06 * wave(t * 2) * k, .04], l: [.13, 1.14, .36], r: [-.13, 1.14, .36], shut: wink(t, 1) }); place(e, n.near(q, 1.2, .44), [-.25, 0, q]); }
const away = (t, a, b) => ramp(t, v(a), v(b)), go = q => Math.min(1, 5 * q * (1 - q));
function party(t) { // everyone leaves; one of them holds out the key
  clear(9, [2.6, -.6, -.75]); const say = said(t, 20.68, 21.97), up = on(t, 20.4, 20.95), walk = away(t, 18.3, 20.6), h = mix3([.2, .95, .26], [.04, 1.2, .4], up); m.hat.visible = g2.hat.visible = true;
  stand(g2, mix(-.5, -1.9, walk), .9, -1.25, { step: .4 * wave(t * 9) * go(walk), l: [.33, 1.55, .12 + .05 * wave(t * 8)], brow: .8 });
  stand(m, -.45, 2.2, mix(.1, .6, up), { mood: say ? 0 : 'smile', talk: say, brow: .9, look: [.6, 0], l: h, r: other(DOWN), head: [0, .15, .04 * wave(t * 3)], shut: wink(t) }); place(k1, m.near(h[0], h[1] + .07 + .01 * wave(t * 15) * up, h[2] + .07));
  stand(n, .55, 2.05, -.5, { mood: up > .6 ? 0 : 'smile', brow: 1, look: [-.5, -.1], l: [.12, 1.02, .3], r: [-.1, 1.0, .3], shut: wink(t, 1) }); place(e, n.near(0, 1.02, .38), [-.2, -.4, 0]);
}
function auto(t) { // she looks at the key a moment too long, and says no
  clear(9, [2.6, -.6, -.75]); const say = said(t, 23.4, 24.65), no = on(t, 23.0, 23.4) * (1 - on(t, 24.3, 24.6)); stand(n, .3, 1.9, -.2, { mood: say || t < v(22.7) ? 0 : 'smile', talk: say, brow: 1, look: [mix(-.6, -.3, on(t, 23, 23.4)), mix(-.45, .05, on(t, 22.9, 23.3))], head: [0, .16 * wave(t * 9) * no, 0], l: [.12, 1.02, .3], r: mix3([-.1, 1.0, .3], [-.24, 1.22, .36], no), shut: wink(t, 1) }); place(e, n.near(.03, 1.02, .38), [-.2, -.2, 0]);
}
function alone(t) { clear(9.3, [.62, .0, -.12]); const k = on(t, 25.1, 25.8); stand(n, -.92, .55, mix(.5, 1.0, k), { mood: 'sad', brow: 1, look: [.6, .0], head: [.06 * k, .25, .05 * k], l: [.12, 1.0, .3], r: [-.1, 1.0, .3], shut: wink(t, 1) }); place(e, n.near(0, 1.03, .38), [-.2, .6, 0]); } // the empty driver's seat
function ten(t) { clear(11.83, [2.6, -.6, -.75]); stand(n, 0, -1.9, 0, { mood: 0, brow: 1, look: [0, -.6], head: [.12, 0, 0], l: [.13, 1.14, .36], r: [-.13, 1.14, .36], shut: wink(t, 1) }); place(e, n.near(0, 1.18, .44), [-.25, 0, 0]); }

/* ---------- through her eyes: the envelope and the form ---------- */
const hand = mine({ sleeve: BLUE, cuff: '#ffffff', skin: '#c98f63' }), e2 = envelope(me, .5), f2 = form(me, .36), flap = e2.children.at(-1), flapZ = flap.position.z;
function open(t) {
  clear(11.83, [3.2, -.9, -.75]); const k = on(t, 28.1, 28.9), r1 = ramp(t, v(30.9) - .5, v(31.9)), r2 = on(t, 33.6, 34.2), r3 = ramp(t, v(35.0), v(35.5)); e2.visible = f2.visible = true;
  const y = -.335 + .006 * wave(t * 2.1), rise = .115 * r1 + .045 * r2 + .245 * r3; hand({ l: [.225, y - .02, .03], r: [-.225, y - .02, .03], thumb: [.06, .05, .045] }); e2.position.set(0, y, 0); e2.open(k); flap.position.z = mix(flapZ, -.07, k); f2.position.set(0, y - .09 + rise, -.012); f2.rotation.set(0, 0, .01 * wave(t * 1.4)); f2.visible = k > .9;
}
const letter = form(F, .3);
const noForm = f => (...a) => { letter.visible = false; f(...a); };
function understands(t) { clear(11.83, [2.6, -.6, -.75]); const a = v(36.08) + .45, k = ramp(t, a, a + .5), y = ramp(t, a + .5, a + 1.0); stand(n, .1, .9, 0, { mood: y > .5 ? 'smile' : 0, talk: y > .5 ? 0 : .25 * k, brow: 1, look: [0, mix(-.75, .05, y)], head: [mix(.16, -.03, y), 0, .07 * y], cry: y > .4 ? .2 + .45 * (t - a) : 0, l: mix3([.13, 1.12, .36], [.08, 1.16, .3], y), r: mix3([-.13, 1.12, .36], [-.08, 1.16, .3], y), shut: false }); place(letter, n.near(0, 1.12, .43), [-.35, 0, 0]); }
function seen(t) { clear(5, [2.6, -.6, -.75]); const say = said(t, 36.4, 37.7); stand(s, -.4, 2.3, .2, { brow: .9, look: [.5, .05], head: [.05 * wave(t * 4), .1, 0], shut: wink(t) }); stand(w, .42, 2.25, .1, { mood: say ? 0 : 'smile', talk: say, brow: .8, look: [mix(-.5, .3, on(t, 36.4, 36.9)), .05], head: [0, 0, .06], l: [.1, .98, .29], r: [-.1, .96, .28], shut: wink(t, 1) }); }

/* ---------- the car outside ---------- */
const O = front(), oc = creta(O), on1 = neha(oc), os = sharma(oc), ow = wife(oc), ob = buyer(oc), og = girl(oc, { top: '#e8b13a' }), om = staff(O), oL = learner(oc), ok = key(oc), nR = belt(on1, 1), nL = belt(on1, -1); belt(ob, -1); belt(og, -1); belt(ow, 1); belt(os, 1); ok.scale.setScalar(1.4);
const trees = O.children.filter(c => Math.abs(c.position.z + 1.85) < .06 || Math.abs(c.position.z + 2) < .01).filter(c => Math.abs(c.position.x) > 2.2 && c.children.length > 6); // Christmas trees: put away "kuch din baad"
const COL = [BLUE, SKY, '#ffffff', '#ffc527'], bits = [...Array(110)].map((_, i) => box(O, [.12, .075, .006], flat(COL[i % 4]), [0, 0, 0], { noInk: true }));
const street = (z = 1.2, xmas = false) => { for (const p of [on1, os, ow, ob, og, om]) p.g.visible = false; ok.visible = false; oL.visible = !xmas; trees.forEach(x => x.visible = xmas); bits.forEach(x => x.visible = false); oc.position.set(0, 0, z); O.open(1); };
const ride = (p, x, z, o) => { if (p.skirt) p.skirt.visible = false; p.pose({ sit: 1, at: [x, .16, z], mood: 'smile', brow: .5, ...o }).shoes.forEach(q => q.parent.parent.visible = false); }; // legs would show under the car
const LAP = { l: [.12, .95, .4], r: [-.12, .95, .4] }, WHEEL = { l: [.15, 1.33, .44], r: [-.15, 1.33, .44] };
const seat = (p, t, o = {}) => { ride(p, -.38, -.02, { ...WHEEL, look: [.1, .05], brow: .7, shut: wink(t), ...o }); nR(true); nL(false); ride(on1, .38, -.02, { ...LAP, shut: wink(t, 1), ...o.her }); }; // someone else drives, Neha sits beside
function never(t) { street(1.2, true); oc.position.y = .008 * wave(t * 13); const k = on(t, 4.2, 4.7); seat(ob, t, { her: { mood: k > .5 ? 0 : 'smile', brow: mix(.5, 1, k), look: [mix(0, -.8, k), mix(.05, -.2, k)], head: [0, -.3 * k, 0] } }); }
function again(t) { street(1.2, true); oc.position.y = .008 * wave(t * 13); const p = t < v(39.45) ? ob : og; seat(p, t, { her: { mood: 0, brow: 1, look: [-.8, -.2], head: [0, -.32, 0] } }); }
const drive = (t, o = {}, W = {}, S = {}) => { nR(false); nL(true); ride(on1, -.38, -.02, { ...WHEEL, mood: 0, brow: 1, look: [0, .1], shut: wink(t, 1), ...o }); ride(ow, .38, -.02, { ...LAP, look: [-.6, .1], head: [0, -.25, 0], shut: wink(t, 2), ...W }); ride(os, 0, -1.0, { ...LAP, look: [-.2, .1], brow: .8, shut: wink(t), ...S }); };
function days(t) { street(); const p = on(t, 46.4, 46.9), h = on(t, 43.2, 43.6); drive(t, { l: mix3([.17, 1.3, .44], WHEEL.l, h), look: [.25 * wave(t * 1.6), .1] }, { head: [0, -.25 * on(t, 45.6, 46.2), .03 * wave(t * 2)], look: [mix(0, -.6, on(t, 45.6, 46.2)), .1] }, { head: [0, 0, .08 * wave(t * 3) * p], brow: .5 + .5 * p }); }
function still(t) { street(); drive(t, { look: [.5 * wave(t * 1.8), .1] }, { look: [-.3, 0], head: [0, 0, 0] }); const h = .05 * wave(t * 7); stand(om, 1.5, 1.9, -.45, { look: [-.5, 0], brow: .9, l: [.34 + h, 1.56, .14], r: other(DOWN), shut: wink(t) }); }
function slowly(t) { // both of them, at the same time
  street(); const say = said(t, 51.5, 52.76), a = v(52.76), stare = ramp(t, a + .1, a + .3), laugh = ramp(t, a + 1.0, a + 1.3), lean = on(t, 49.9, 50.5);
  drive(t, { mood: laugh > .4 ? 'smile' : 0, brow: mix(1, -.9, stare) + 1.6 * laugh, look: [0, .05], head: [mix(0, -.08, laugh), 0, .06 * wave(t * 9) * laugh], shut: laugh > .5 }, { mood: say ? 0 : 'smile', talk: say, brow: 1, look: [-.7, .05], head: [0, -.45 * lean, 0] }, { mood: say ? 0 : 'smile', talk: say, brow: 1, look: [-.6, .05], head: [0, -.35 * lean, 0] });
}
function mykey(t) { street(); const k = on(t, 52.95, 53.5), h = mix3([-.15, 1.33, .44], [-.27, 1.36, .46], k); drive(t, { mood: 'smile', brow: .9, look: [mix(0, -.15, k), mix(.1, -.25, k * (1 - on(t, 54.0, 54.4)))], r: h }, { look: [-.6, 0] }); place(ok, on1.near(h[0], h[1] + .06, h[2] + .07)); ok.position.copy(oc.worldToLocal(ok.position)); } // the last picture of the key: in her own hand
function leave(t) { street(); const k = clamp((t - v(54.7)) / (v(56.72) - v(54.7))); oc.position.set(0, .008 * wave(t * 14), mix(-.3, 1.9, k)); const a = on(t, 55.4, 56); drive(t, { mood: 'smile', brow: .8, look: [0, .1] }, { look: [mix(-.6, 0, a), .05], head: [0, -.25 * (1 - a), .03 * wave(t * 2)] }, {}); stand(om, 1.55, -.6, -.2, { l: [.34 + .05 * wave(t * 7), 1.56, .14], r: other(DOWN), brow: .8 }); }
function wish(t) { leave(t); oc.position.z = 1.9; om.pose({ at: [1.5, 0, 1.4], yaw: -.15, mood: 'smile', brow: .8, l: [.34 + .05 * wave(t * 7), 1.56, .14], r: other(DOWN), shut: wink(t) }); const q = t - v(56.72) + .4; bits.forEach((x, i) => { x.visible = true; const f = (R(i) * 6 + q * (.9 + .5 * R(i + 90))) % 6; x.position.set(-2.4 + 4.8 * R(i + 200) + .15 * wave(q * 2 + i), 5.4 - f, 2.2 + 2.4 * R(i + 300)); x.rotation.set(q * 3 + i, q * 2 + i * 2, i); }); }

/* ---------- shots, words, cards ---------- */
const DAY = [1.06, 1.04, 1.03, '#fdfcff', 1.75, 1.85], EVE = [1.02, 1.04, 1.01, '#ffe6c4', 1.8, 1.7], SAD = [.8, 1.05, .96, '#e6ecff', 1.5, 1.6], LATE = [.86, 1.05, .93, '#ffe0b8', 1.5, 1.45], DARK = [.72, 1.08, .74, '#b9c8ff', 1.1, 1.15], MID = [.86, 1.05, .92, '#ffe0b0', 1.5, 1.4], SUNNY = [1.1, 1.03, 1.03, '#fff4dc', 1.9, 1.8], c = (...a) => a;
const CAR = c(.05, 1.92, 5.9, .02, 1.42, 1.2, 40), CAR2 = c(.1, 1.9, 5.3, .06, 1.44, 1.2, 40);
const SHOTS = [
  [0, F, hands, c(0, 1.62, 6.9, 0, 1.5, 1.2, 44), c(0, 1.62, 6.3, 0, 1.45, 1.2, 44), DAY],
  [v(3.48) - .35, O, never, CAR, CAR2, SUNNY, , .4],
  [v(6.1) - .45, F, date, c(0, 1.7, 3.0, 0, 1.5, 0, 44), c(0, 1.7, 2.75, 0, 1.5, 0, 44), EVE, , .5],
  [v(7.58) - .25, F, gift, c(-.05, 1.7, 7.6, -.05, 1.42, 1.8, 44), c(-.02, 1.65, 6.7, -.02, 1.38, 1.8, 44), EVE, , .4],
  [v(15.5) - .4, F, worry, c(.1, 1.68, 4.3, .1, 1.42, .4, 40), c(.1, 1.66, 3.7, .1, 1.44, .4, 40), EVE, SAD, .4],
  [v(18.48) - .6, F, party, c(-.05, 1.7, 7.0, -.05, 1.42, 1.6, 45), c(0, 1.66, 6.4, 0, 1.4, 1.6, 44), LATE, , .7],
  [v(22.2) - .5, F, auto, c(.25, 1.66, 5.0, .27, 1.42, 1.5, 38), c(.27, 1.64, 4.6, .28, 1.44, 1.5, 38), LATE, , .4],
  [v(24.84) - .35, F, alone, c(-.35, 1.75, 5.9, -.25, 1.35, 0, 45), c(-.38, 1.72, 5.2, -.3, 1.35, 0, 45), LATE, DARK, .5],
  [v(26.28) - .5, F, ten, gaze(v, [[26.0, 0, 2.6, 1.6, 0, 3.95, -4.1, 34], [27.35, 0, 2.6, 1.5, 0, 3.95, -4.1, 34], [28.0, 0, 1.75, 1.7, 0, 1.5, -2, 42]]), 0, DARK, , .7],
  [v(27.68) - .05, F, open, c(0, 1.7, 2.4, 0, 1.3, -1.5, 50), c(0, 1.7, 2.2, 0, 1.3, -1.5, 50), MID, , .45],
  [v(36.08) + .3, F, understands, c(.1, 1.66, 3.7, .1, 1.44, .4, 40), c(.1, 1.64, 3.25, .1, 1.48, .4, 40), MID, , .4],
  [v(36.44) - .3, F, seen, c(0, 1.66, 6.0, 0, 1.38, 2, 44), c(0, 1.66, 5.7, 0, 1.4, 2, 44), EVE, , .4],
  [v(38.06) - .3, O, again, CAR, c(.12, 1.9, 5.6, .06, 1.43, 1.2, 40), SUNNY, , .4],
  [v(39.45), O, again, c(.12, 1.9, 5.6, .06, 1.43, 1.2, 40), CAR2, SUNNY, , .45],
  [v(41.48) - .6, O, days, gaze(v, [[41.4, .42, 1.12, 5.4, .42, .97, 3.5, 40], [42.1, .42, 1.12, 5.3, .42, .97, 3.5, 40], [43.05, .1, 1.6, 5.5, .02, 1.25, 2.2, 38], [44.0, -.3, 1.82, 4.9, -.36, 1.42, 1.2, 34], [44.4, -.3, 1.82, 4.8, -.36, 1.42, 1.2, 34], [45.1, .3, 1.82, 4.8, .36, 1.42, 1.2, 34], [46.2, .3, 1.82, 4.8, .36, 1.42, 1.2, 34], [46.9, 0, 1.86, 5.2, 0, 1.46, .4, 36], [48.0, 0, 1.86, 5.0, 0, 1.46, .4, 36]]), 0, SUNNY, , .6],
  [v(48.06) - .4, O, still, c(.1, 1.9, 9.4, .1, 1.75, 0, 46), c(.1, 1.9, 9.1, .1, 1.7, 0, 46), SUNNY, , .5],
  [v(49.94) - .4, O, slowly, c(0, 1.9, 5.7, 0, 1.44, 1, 39), c(-.03, 1.88, 5.0, -.03, 1.45, 1, 39), SUNNY, , .4],
  [v(53.08) - .45, O, mykey, c(-.28, 1.84, 5.0, -.34, 1.42, 1.2, 33), c(-.3, 1.82, 4.75, -.35, 1.43, 1.2, 33), SUNNY, , .4],
  [v(54.4) - .1, O, leave, c(0, 1.9, 9.2, 0, 2.0, -2, 50), c(0, 1.9, 9.0, 0, 2.7, -2, 50), SUNNY, , .5],
  [v(56.72) - .5, O, wish, c(0, 2.0, 10.4, 0, .95, 1.5, 46), c(0, 2.0, 9.9, 0, .8, 1.5, 46), SUNNY, , .5],
];
const SUBS = [
  [0, 1.5, '<b>Neha</b> roz logon ko'], [1.52, 3.35, '<b>gaadi ki chaabi</b><br>deti thi.'], [3.48, 4.58, 'Par khud kabhi'], [4.6, 6.0, '<b>driver seat</b> pe<br>nahi baithi.'],
  [6.08, 7.4, '<b>31 December.</b>'], [7.56, 8.8, '<b>Dee Emm Hyundai.</b>'], [8.9, 11.2, '<b>Sharma ji</b><br>aur unki <b>wife</b> ne'], [11.22, 13.08, 'Neha ko ek<br><b>lifafa</b> diya.'], [13.12, 15.42, '<b>"Barah baje se pehle</b><br>kholna."'],
  [15.48, 16.85, 'Neha <b>ghabra gayi.</b>'], [17.0, 18.24, '<b>Shikayat</b> hogi.'], [18.46, 20.5, 'Raat ko sab <b>party</b><br>ke liye nikle.'], [20.66, 22.05, '<b>"Neha, tum chalao."</b>'], [22.18, 23.1, 'Neha boli,'], [23.36, 24.7, '<b>"Main auto le lungi."</b>'], [24.82, 26.1, '<b>Hamesha</b> ki tarah.'],
  [26.26, 27.45, '<b>Gyarah pachaas.</b>'], [27.64, 29.4, 'Usne <b>lifafa khola.</b>'], [30.88, 33.4, 'Andar <b>driving lessons</b><br>ka form tha.'], [33.62, 35.24, 'Naam ki jagah<br>likha tha,'], [35.26, 36.24, '<b>Neha.</b>'], [36.4, 37.8, '<b>"Humne dekha hai.</b>'], [38.02, 39.36, 'Har <b>test drive</b> mein,'], [39.38, 41.3, 'tum <b>bagal wali seat</b><br>pe baithti ho."'],
  [41.46, 42.7, '<b>Kuch din baad.</b>'], [42.88, 44.5, 'Driver seat pe <b>Neha.</b>'], [44.68, 46.28, 'Bagal mein<br><b>Mrs Sharma.</b>'], [46.42, 47.88, 'Peeche <b>Sharma ji.</b>'], [48.04, 49.72, 'Gaadi <b>hili bhi nahi</b> thi.'], [49.9, 51.36, 'Dono <b>ek saath</b> bole,'], [51.5, 52.88, '<b>"Thoda dheere chalao."</b>'],
  [53.06, 54.24, 'Is <b>naye saal,</b>'], [54.26, 56.5, '<b>driver seat</b> pe<br>khud baithna.'],
].map(([a, b, s]) => [a ? v(a) : 0, v(b), s]);
const $ = q => document.querySelector(q);
document.head.insertAdjacentHTML('beforeend', `<style>#sub{color:#fff;top:1285px;-webkit-text-stroke-width:15px}#sub b{color:#fff;background:${BLUE};box-shadow:0 0 0 4px ${SKY};-webkit-text-stroke:0;padding:0 .2em .05em;border-radius:.2em;white-space:nowrap;margin:0 4px;line-height:1.36}
#card{background:#fff;color:${BLUE};top:250px;left:40px;width:1000px;padding:44px 40px 36px;border-radius:44px}#card img{width:520px;display:block;margin:0 auto 26px}#card h1{font:800 80px/1.15 Jakarta;margin:0 0 20px;white-space:nowrap;letter-spacing:-.02em}#card h2{background:none;color:${BLUE};border:5px solid ${SKY};border-radius:60px;font:800 84px/1.1 Jakarta;padding:12px 54px 20px}#card p{margin-top:24px;font:700 42px/1.4 Jakarta}#card small{display:block;margin-top:16px;font:700 31px Jakarta;color:#6b7683}
#wish{position:absolute;inset:0;text-align:center;opacity:0}#wish h1{position:absolute;top:1360px;width:1080px;white-space:nowrap;font:800 112px/1.2 Jakarta;letter-spacing:-.03em;color:#fff;-webkit-text-stroke:22px ${BLUE};paint-order:stroke fill}#wish div{position:absolute;top:1515px;left:260px;width:560px;background:#fff;border-radius:36px;padding:34px 0 28px}#wish img{width:440px}</style>`);
$('#card').innerHTML = '<img src="roz-paanch-baje/logo.png"><h1>Test drive book kijiye</h1><h2>97736 47900</h2><p>Sector 14 &nbsp;|&nbsp; Sector 18<br>Sector 49 &nbsp;|&nbsp; Daulatabad</p><small>Cartoon car. Asli gaadi alag dikhti hai.</small>'; document.body.insertAdjacentHTML('beforeend', '<div id="wish"><h1>Happy New Year!</h1><div><img src="roz-paanch-baje/logo.png"></div></div>'); await Promise.all([...document.images].map(i => i.decode()));
film({ shots: SHOTS.map(([a, r, f, ...x]) => [a, r, r === F && f !== understands ? noForm(f) : f, ...x]), subs: SUBS, rooms: [F, O], end: END, card: [v(56.42) + .1, v(56.72)], lens: .2 });
const draw = window.render; window.render = t => { draw(t); $('#card').style.opacity *= 1 - ramp(t, v(56.72) - .5, v(56.72)); const k = ramp(t, v(58.4), v(58.75)); $('#wish').style.opacity = k; $('#wish').style.transform = `translateY(${60 * (1 - k)}px)`; }; window.END = END; window.v = v;
