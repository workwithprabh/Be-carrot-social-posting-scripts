// "Ek Dabba Extra": film for Mahindra Arav, Christmas 2026. Raju gives the colony's children their gifts; one box too many is for him.
// t = seconds in the film. v(x) turns seconds in the recorded take into film seconds: the voice starts at .3 s, and gaps.js lists the pauses [second in the take, seconds]. sound.py reads the same list.
import LIPS from './lips.js';
import GAPS from './gaps.js';
import { clamp, ramp, box, limb } from '../kit.js';
import { film, me, mine, mix, mix3, wave, V, P2, group, quad } from '../look.js';
import { RED, paper } from '../ek-seat/world.js';
import { phone } from '../do-tiffin/world.js';
import { CAR, TAG, DRAWING, raju, guddi, advisor, santa, seller, kid, gift, belt, suv, fit, drive, cap, extra, crate, boot, front, bay, colony, door, room, shop, dash } from './world.js';
const v = x => GAPS.reduce((s, [at, d]) => s + (x > at ? d : 0), x + .3), take = t => GAPS.reduce((x, [at, d]) => x > at ? Math.max(at, x - d) : x, t - .3), END = v(79.6) + 1.9;
const lips = t => { const i = Math.max(0, take(t) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => t > 1 && (t + k * 1.3) % 3.1 < .13; // nobody blinks on the first picture
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); }, stand = (p, x, z, yaw, o = {}) => p.pose({ at: [x, 0, z], yaw, mood: 'smile', brow: .5, ...o });
const DOWN = { l: [.29, .72, .08], r: [-.29, .72, .08] }, box2 = (y = 1.02, z = .34, w = .16) => ({ l: [w, y, z], r: [-w, y, z] }); // arms down, or both hands under a box

/* ---------- Raju's hands, and the box ---------- */
const hand = mine({ sleeve: '#7d2a3a', cuff: '#5e1d2a', skin: '#b97f52' }), myBox = extra(me), myPic = box(me, [.5, .376, .006], '#fffdf4', [0, 0, 0]); quad(myPic, .49, .369, DRAWING, [0, 0, .005]); myBox.scale.setScalar(.62);
const hold = (m, x, y, tilt = .3) => { hand({ l: [x + .155, y + .09, .06], r: [x - .155, y + .09, .06], thumb: [.05, .05, .05] }); myBox.visible = m === myBox; myPic.visible = m === myPic; if (m) place(m, [x, y, 0], [tilt, 0, 0]); };
let written = -1; const name = s => { if (s !== written) TAG.redraw(written = s); }; // the empty tag; at the end Guddi writes on it

/* ---------- the boot ---------- */
const B = boot(), lone = extra(B); lone.position.set(.04, .73, -.78);
const load = (n, one) => { name(0); B.gifts.forEach((g, i) => g.visible = i >= n); lone.visible = one; };
function forty(t) { load(0, false); const k = on(t, 3.3, 4.4), j = on(t, 4.75, 5.05); hold(myBox, .006 * wave(t * 1.4), mix(-.4, -.27, k) + .012 * wave(j * Math.PI) + .004 * wave(t * 2.3), mix(.3, .16, k)); }
function nameless(t) { load(17, true); B.gifts[17].visible = B.gifts[18].visible = false; }
function last(t) { load(40, true); }

/* ---------- the colony ---------- */
const C = colony(), car = fit(suv(C, CAR, true)), cr = raju(car), cg = guddi(car), cb = belt(cr, -1), cgb = belt(cg, 1), rc = raju(C), ph = phone(C), rg = gift(C, .34, .26, RED, '#fff8e6', [0, 0, 0]), ck = [kid(C, { top: '#2f8a86' }), kid(C, { top: '#e0568a', girl: '#ffc527', hair: '#2b2022' })], cgs = ck.map((_, i) => gift(C, .3, .22, ...(i ? ['#ffc527', RED] : ['#fff8e6', RED]), [0, 0, 0]));
cr.g.scale.setScalar(.8); // a little smaller in the car: shoulders and belt show over the door, hair stays under the roof
const street = () => { for (const p of [cr, cg, rc, ...ck]) p.g.visible = false; for (const x of [ph, rg, ...cgs]) x.visible = false; car.rotation.y = P2; };
const wheel = t => ({ l: [.17, 1.2, .56], r: [-.17, 1.2 + .01 * wave(t * 3), .56] });
const X = t => mix(-2.6, 1.2, (t - v(6.0)) / (v(9.7) - v(6.0)));
function goes(t) { street(); cr.cap(false); car.position.set(X(t), .008 * wave(t * 15), 0); drive(car, cr, -1, -.06, .43, { ...wheel(t), look: [-.3 * wave(t * 1.1), .05], shut: wink(t) }); }
function smiles(t) { street(); car.position.set(-.5, 0, -.7); const k = on(t, 17.7, 18.2); stand(rc, .12, 1.7, .05, { ...box2(1.0), brow: mix(.4, .8, k), look: [mix(.5, -.1, k), mix(0, -.1, k)], head: [.07 * k, .18 * (1 - k), .05 * k], shut: wink(t, 1) }); rc.cap(false); place(rg, rc.near(0, .97, .4), [0, .05, 0]); }
function recalls(t) { street(); car.position.set(-.5, 0, -.7); rc.cap(false); const k = on(t, 36.1, 36.45); stand(rc, .12, 1.7, -.05, { mood: 0, brow: mix(-.3, 1.2, k), look: [mix(-.7, 0, k), mix(.6, .1, k)], head: [mix(.04, -.06, k), mix(-.2, 0, k), mix(.09, 0, k)], talk: .25 * k, l: DOWN.l, r: mix3([-.07, 1.38, .24], [-.2, 1.2, .34], k), shut: wink(t, 1) && k < .1 }); }
function calls(t) { street(); car.position.set(-.5, 0, -.7); rc.cap(false); stand(rc, .12, 1.7, .1, { mood: 0, brow: .8, look: [.3 * wave(t * 1.1), .1], head: [0, .08 * wave(t), -.08], l: [.25, 1.5, .12], r: [-.28, .76, .1], shut: wink(t, 1) }); place(ph, rc.near(.215, 1.6, .11), [-.12, .75, .16]); } // the car is parked
function thanks(t) { // the children wave as he takes Guddi for a drive
  street(); const k = clamp((t - v(71.6)) / (v(75.0) - v(71.6))); car.rotation.y = 0; car.position.set(0, .008 * wave(t * 15), mix(-1.7, .2, k)); cr.cap(true); drive(car, cr, -1, -.06, .35, { ...wheel(t), look: [-.2, .05], head: [0, -.12, 0], shut: wink(t) }); drive(car, cg, .05, -.8, .53, { brow: .9, look: [.1, .1], head: [0, 0, .06 * wave(t * 4)], shut: wink(t, 1) });
  ck.forEach((p, i) => { const h = wave(t * 8 + i * 2), q = i ? 1 : -1; stand(p, q * 1.24, 2.6, -q * .5, { brow: .9, look: [-q * .4, .1], ...(i ? { l: [.12, .98, .3], r: [-.36 - .06 * h, 1.58, .16] } : { r: [-.12, .98, .3], l: [.36 + .06 * h, 1.58, .16] }), shut: wink(t, i + 2) }); place(cgs[i], p.near(q * -.05, .88, .36), [0, -q * .5, 0]); });
}

/* ---------- two front doors ---------- */
const D = door(), dk = [[kid(D, { top: '#4a6fa5' }), kid(D, { top: '#ffc527', girl: RED })], [kid(D, { top: '#e0568a', girl: '#fff8e6', hair: '#2b2022' }), kid(D, { top: '#2f8a86', skin: '#b97f52' })]], dg = dk.map((_, i) => gift(D, .34, .26, ...(i ? ['#ffc527', '#2f8a86'] : [RED, '#fff8e6']), [0, 0, 0])), GIVE = v(15.35);
const kids = (n, t, held) => { D.house(n); dk.forEach((q, i) => q.forEach(p => p.g.visible = i === n)); dg.forEach((g, i) => g.visible = i === n); dk[n].forEach((p, i) => { const j = Math.abs(wave(t * 6.5 + i * 1.3)) * held; p.pose({ at: [i ? .27 : -.25, .13 * j, i ? -.95 : -.7], yaw: i ? -.15 : .12, mood: said(t, 15.95, 17.25) ? 0 : 'smile', talk: said(t, 15.95, 17.25), brow: 1, look: [0, .35], head: [-.12, 0, .05 * wave(t * 3 + i)], ...(i ? { l: [.3, 1.2 + .35 * held, .15], r: [-.3, 1.2 + .35 * held, .15] } : box2(mix(.95, 1.05, held), .36)), shut: wink(t, i) }); }); };
function gives(t) { const k = ramp(t, GIVE - .75, GIVE), out = ramp(t, GIVE, GIVE + .45); kids(0, t, out); const at = dk[0][0].near(0, .92, .42); if (k < 1) { const from = V(0, -.36, -1.25).applyMatrix4(me.parent.matrixWorld); place(dg[0], from.lerp(V(...at), k).toArray(), [0, .1, 0]); hand({ l: [mix(.2, .02, k), mix(-.36, -.17, k), 0], r: [mix(-.2, -.22, k), mix(-.36, -.17, k), 0] }); } else { place(dg[0], at, [0, .1, 0]); if (out < 1) hand({ l: [mix(.02, .25, out), mix(-.17, -.7, out), 0], r: [mix(-.22, -.35, out), mix(-.17, -.7, out), 0] }); } myBox.visible = myPic.visible = false; }
function cheers(t) { kids(1, t, 1); place(dg[1], dk[1][0].near(0, 1.02, .42), [0, .1, 0]); }

/* ---------- home ---------- */
const H = room(), hr = raju(H), hg = guddi(H), hb = extra(H), cr2 = crate(H), hat = cap(H), pic = box(H, [.42, .316, .006], '#fffdf4', [0, 0, 0]), stool = box(H, [.42, .4, .34], '#754a31', [-.36, .2, .22]), sheet = box(H, [.42, .004, .316], '#fffdf4', [0, 0, 0]), pen = group(H); quad(pic, .412, .31, DRAWING, [0, 0, .005]); limb(pen, [0, 0, 0], [.07, .2, .06], .013, RED);
const home = day => { H.day(day); hr.cap(false); for (const p of [hr, hg]) p.g.visible = false; for (const x of [hb, cr2, hat, pic, stool, pen, sheet]) x.visible = false; H.crayons.visible = false; };
function asks(t) { // the paper lies on the table, so we see it before we know what is on it
  home(true); H.crayons.visible = true; place(sheet, [-.35, .652, 1.05], [0, .1, 0]); const say = said(t, 21.88, 24.25), up = on(t, 21.2, 21.8);
  stand(hg, -.42, .3, mix(0, .55, up), { mood: say ? 0 : 'smile', talk: say, brow: mix(.2, 1, up), look: [mix(0, .5, up), mix(-.7, .75, up)], head: [mix(.3, -.22, up), 0, .06 * up], l: [.15, .98, .3], r: mix3([-.14 + .03 * wave(t * 9), .96, .42], [-.2, .98, .28], up), shut: wink(t, 1) });
  stand(hr, .42, -.1, -.3, { brow: .5, look: [-.45, mix(-.1, -.5, up)], head: [.1 * up, -.15 * up, 0], l: mix3([.12, 1.02, .28], DOWN.l, up), r: mix3([-.08, 1.0, .28], DOWN.r, up), shut: wink(t) });
}
function answers(t) { asks(t); const say = said(t, 26.0, 27.55), low = on(t, 26.9, 27.4), pat = on(t, 25.0, 25.6); stand(hr, .3, .02, -.6, { mood: say ? 0 : low > .5 ? 'sad' : 0, talk: say, brow: 1, look: [-.35, -.55], head: [.18, -.1, 0], l: DOWN.l, r: mix3(DOWN.r, [-.3, 1.0, .4], pat), shut: wink(t) }); stand(hg, -.36, .3, .55, { mood: low > .5 ? 'sad' : 0, brow: 1, look: [.3 * (1 - low), mix(.7, -.4, low)], head: [mix(-.2, .16, low), 0, 0], l: [.15, .98, .3], r: [-.16, .97, .3], shut: wink(t, 1) }); }
const onTable = [.0, .65, 1.0];
function guess(t) { home(false); name(0); place(hb, onTable); const k = on(t, 46.2, 46.7); stand(hg, -.46, .42, .3, { brow: 1, look: [.3, mix(.0, .5, k)], head: [mix(.05, -.12, k), .3 * k, 0], ...box2(1.0, .3, .1), shut: wink(t, 1) }); stand(hr, .42, .1, -.25, { brow: .6, look: [-.45, -.5], head: [.12, -.15, 0], ...DOWN, r: mix3(DOWN.r, [-.2, 1.0, .36], k), shut: wink(t) }); }
function opens(t) { // the lid, then the cap comes up out of the box
  home(false); place(cr2, [0, .65, 1.0]); const k = ramp(t, v(47.95), v(48.75)), up = ramp(t, v(49.1), v(50.0)); cr2.lid.visible = k < 1; cr2.lid.position.set(0, .35 + .5 * k, .5 * k); myBox.visible = myPic.visible = false;
  place(hat, [0, mix(.74, 1.14, up), mix(1.0, 1.12, up)], [.1, .3 * wave(t * 1.2) * up, 0]); hat.scale.setScalar(mix(1.05, 1.12, up)); const back = ramp(k, .8, 1) * (1 - ramp(t, v(48.85), v(49.2)));
  hand(up > 0 || t > v(48.85) ? { l: [.17, mix(mix(-.5, -.12, ramp(t, v(48.85), v(49.2))), .0, up), .0], r: [-.17, mix(mix(-.5, -.12, ramp(t, v(48.85), v(49.2))), .0, up), .0] } : { l: [.2, mix(-.06, -.5, k), .02], r: [-.2, mix(-.06, -.5, k), .02] });
}
function shows(t) { home(false); place(cr2, [0, .65, .75]); cr2.lid.visible = false; const k = on(t, 50.9, 51.4); hold(myPic, 0, mix(-.5, -.1, k) + .004 * wave(t * 2), -.08); hand({ l: [.245, mix(-.5, -.12, k), .03], r: [-.245, mix(-.5, -.12, k), .03] }); }
function closer(t) { home(false); hold(myPic, 0, -.06 + .004 * wave(t * 2), -.06); hand({ l: [.245, -.1, .03], r: [-.245, -.1, .03] }); }
function himself(t) { home(false); const k = on(t, 58.95, 59.5); stand(hr, 0, .35, .03, { mood: k > .4 ? 'smile' : 0, brow: 1, look: [0, mix(-.7, -.35, k)], head: [mix(.2, .08, k), 0, .05 * k], cry: t > v(59.7) ? .15 + .45 * (t - v(59.7)) : 0, l: [.21, 1.0, .36], r: [-.21, 1.0, .36], shut: wink(t) && t < v(59.7) }); place(pic, hr.near(0, 1.0, .42), [-.35, .03, 0]); pic.rotation.y += Math.PI; }
function writes(t) { // Guddi puts the missing name on the box
  home(false); const k = ramp(t, v(63.35), v(64.5)); name(k > 0 ? Math.round(k * 20) / 20 : 0); place(hb, [0, .65, 1.0]); const q = .0255 + .196 * (.15 + .72 * k) - .098; const show = ramp(t, v(62.6), v(63.2)) * (1 - ramp(t, v(64.6), v(65.0)));
  pen.visible = show > 0; pen.position.set(.02 + (k < 1 ? -.075 + .16 * k : .09) + .25 * (1 - show), .795 + .02 * wave(t * 24) * (k > 0 && k < 1 ? 1 : 0) - .1 * (1 - show), 1.228); stand(hg, -.5, .55, .5, { brow: .9, look: [.4, -.4], head: [.2, .1, 0], ...box2(1.0, .3, .1), shut: wink(t, 1) }); stand(hr, .5, .3, -.45, { brow: 1, look: [-.4, -.5], head: [.16, 0, 0], ...DOWN, shut: wink(t) });
}
const CROWN = v(66.35);
function crowns(t) { // Papa is down on his knees behind the table, Guddi stands on a stool
  home(false); stool.visible = true; name(1); place(hb, [.33, .65, 1.05], [0, -.12, 0]); const k = ramp(t, CROWN - .9, CROWN), set = t >= CROWN, down = ramp(t, CROWN + .15, CROWN + .7), say = said(t, 68.1, 70.8);
  hr.pose({ at: [.26, -.42, .3], yaw: -.12, mood: 'smile', brow: set ? 1 : .6, look: [mix(-.3, -.5, down), mix(.4, .2, down)], head: [-.05, -.25 * down, -.04 * down], l: [.14, 1.2, .3], r: [-.14, 1.2, .3], shut: wink(t) || (t > v(70.0) && t < v(70.5)) }); hr.cap(set);
  const side = down > .5; hg.pose({ at: [-.34, .4, .26], yaw: mix(.75, .35, down), mood: say ? 0 : 'smile', talk: say, brow: .9, look: [mix(.4, .3, down), mix(.1, .1, down)], head: [0, .1 * wave(t * 2) * down, .05 * wave(t * 2.4)], shut: wink(t, 1) });
  const head = hr.near(0, 1.8, -.04), from = [-.02, 1.22, .72], h = set ? head : mix3(from, [head[0], head[1] + .05, head[2]], k), grip = s => hg.to([h[0] + s * .12, h[1] + .0, h[2] + .1]), rest = { l: [.33, 1.06, .24], r: [-.12, 1.0, .3] };
  hg.hand('l', mix3(grip(1), rest.l, down)); hg.hand('r', mix3(grip(-1), rest.r, down)); if (!set) { place(hat, h, [-.1, .2, -.05]); hat.scale.setScalar(1.1); }
}

/* ---------- the shop, the dashboard, the service centre ---------- */
const S = shop(), sl = seller(S), Z = dash(), za = advisor(Z);
function shopkeeper(t) { name(0); const say = said(t, 33.55, 35.25), k = on(t, 33.4, 33.9); stand(sl, .1, -.75, 0, { mood: say ? 0 : 'smile', talk: say, brow: .9, look: [0, mix(-.5, .1, k)], head: [mix(.12, 0, k), .12 * wave(t * 4) * k, .07 * k], l: mix3([.16, 1.12, .3], [.44, 1.16, .24], k), r: mix3([-.16, 1.12, .3], [-.44, 1.16, .24], k), shut: wink(t) }); hold(myBox, 0, -.42 + .004 * wave(t * 2), .3); }
const steer = t => { hand({ l: [.2, -.37 + .004 * wave(t * 3), 0], r: [.02, -.38 + .004 * wave(t * 3 + 1), 0] }); myBox.visible = myPic.visible = false; };
function clock(time) { return t => { Z.at('road', time); za.g.visible = false; steer(t); }; }
function noticed(t) { // the same drawing, that morning. The advisor sees it through the windscreen
  Z.at('bay', '10:20 AM'); const k = ramp(t, v(55.3), v(56.1)), see = on(t, 56.4, 56.8); stand(za, mix(-1.9, -.42, k), -2.45, mix(1.2, .05, k), { step: .4 * wave(t * 9) * Math.min(1, 5 * k * (1 - k)), brow: mix(.3, 1, see), look: [0, -.55], head: [.2 * see, 0, .06 * see], lean: .12 * see, shut: wink(t, 1) && see < .1 });
}
const O = front(), oc = fit(suv(O, CAR, true)), od = raju(oc), or = raju(O), og = guddi(O), oa = advisor(O), os = santa(O), sack = [gift(O, .3, .26, '#2f8a86', '#ffc527', [0, 0, 0], .3), gift(O, .22, .3, '#fff8e6', RED, [0, 0, 0], -.3)], oe = extra(O); belt(od, -1); od.g.scale.setScalar(.8);
const yard = few => { for (const p of [od, or, og, os]) p.g.visible = false; for (const x of [...sack, oe]) x.visible = !few; };
function service(t) { yard(true); const k = clamp((t - v(36.4)) / (v(39.6) - v(36.4))), q = 1 - (1 - k) ** 2; oc.position.set(mix(-3.6, -.35, q), .008 * wave(t * 15) * (1 - k), -.5); oc.rotation.y = P2 - .22; od.cap(false); drive(oc, od, -1, -.06, .43, { ...wheel(t), look: [.5, .05], head: [0, .3, 0], shut: wink(t) }); stand(oa, 1.12, 1.5, -.45, { brow: .8, look: [-.4, 0], l: DOWN.l, r: [-.36, 1.5 + .04 * wave(t * 7), .16], shut: wink(t, 1) }); }
function wish(t) { // Santa, the trees, and the box that has a name now
  yard(false); name(1); oc.position.set(-.2, 0, -.75); oc.rotation.y = .8; const h = wave(t * 7); or.cap(true); stand(or, 1.0, 1.75, -.12, { brow: .8, look: [-.2, 0], head: [0, -.08, .04 * wave(t * 2)], ...box2(.98), shut: wink(t) }); stand(og, .5, 2.0, .05, { brow: .9, head: [0, 0, .07 * wave(t * 2.4)], l: [.2, 1.0, .25], r: [-.36 - .05 * h, 1.6, .14], shut: wink(t, 1) });
  stand(oa, -.62, 1.8, .12, { brow: .7, l: [.12, 1.02, .3], r: [-.12, 1.02, .3], shut: wink(t, 2) }); stand(os, -1.2, 1.4, .25, { brow: .9, head: [0, 0, .05 * wave(t * 2 + 1)], r: [-.34 - .04 * h, 1.56, .16], l: [.2, 1.0, .3], shut: wink(t, 3) }); sack.forEach((b, i) => b.position.set(-1.2 + i * .32, 0, 2.0 + i * .2)); place(oe, or.near(0, .95, .42), [0, -.12, 0]);
}
const G = bay(), gc = suv(G, CAR), ga = advisor(G), gp = phone(G); gc.position.set(-.1, 0, -1.6); gc.rotation.y = .12;
function secret(t) { const say = said(t, 42.88, 44.75), k = on(t, 43.6, 44.0); stand(ga, .3, 1.75, -.08, { mood: say ? 0 : 'smile', talk: say, brow: mix(.5, 1, k), look: [mix(.4, -.1, k), .1], head: [0, .06 * wave(t * 1.4), -.07], l: [.25, 1.5, .12], r: mix3([-.28, .76, .1], [-.24, 1.12, .34], k), shut: wink(t, 1) }); place(gp, ga.near(.215, 1.6, .11), [-.12, .75, .16]); }

/* ---------- shots, words, cards ---------- */
const DAY = [1.06, 1.04, 1.03, '#fff8ea', 1.8, 1.85], EVE = [1.02, 1.04, 1.0, '#ffdcae', 1.7, 1.6], NIGHT = [.96, 1.06, .9, '#ffd09a', 1.4, 1.3], LATE = [.86, 1.06, .76, '#c9d0ff', 1.2, 1.2], WARM = [1.05, 1.03, 1.02, '#ffdfb0', 1.8, 1.6], HEART = [1.08, 1.03, 1.05, '#ffd79c', 1.95, 1.65], c = (...a) => a;
const SHOTS = [ // a shot starts a little before its first word, so that the picture is there first
  [0, B, forty, c(0, 1.75, 1.75, 0, 1.2, -.8, 56), c(0, 1.72, 1.55, 0, 1.2, -.8, 55), EVE],
  [v(6.36) - .35, C, goes, t => [X(t) + 2.2, 1.7, 7.6, X(t) + .25, 1.45, 0, 37], 0, EVE, , .5],
  [v(9.7) - .3, Z, clock('7:20 PM'), c(-.3, 1.44, 1.1, -.31, 1.12, -.8, 57), c(-.18, 1.42, .9, -.2, 1.13, -.8, 56), EVE, , .4],
  [v(11.38) - .3, B, nameless, c(0, 1.62, 1.2, 0, 1.02, -.7, 50), c(.03, 1.3, .55, .05, .87, -.6, 46), EVE, , .45],
  [v(14.41) - .4, D, gives, c(0, 1.5, 1.7, 0, 1.02, -.9, 55), c(0, 1.48, 1.55, 0, 1.0, -.9, 54), WARM, , .45],
  [v(15.95) - .1, D, cheers, c(0, 1.45, 1.6, 0, 1.0, -.9, 55), c(0, 1.43, 1.4, 0, 1.0, -.9, 54), WARM, , .3],
  [v(17.58) - .3, C, smiles, c(.1, 1.6, 4.3, .1, 1.4, 0, 42), c(.1, 1.6, 3.95, .1, 1.42, 0, 42), EVE, , .4],
  [v(19.52) - .5, H, asks, c(0, 1.45, 4.0, 0, 1.22, 0, 47), c(-.04, 1.4, 3.6, -.03, 1.2, 0, 46), DAY, , .6],
  [v(24.71) - .4, H, answers, c(.0, 1.45, 3.4, -.02, 1.27, 0, 44), c(.0, 1.42, 3.1, -.02, 1.24, 0, 44), DAY, , .4],
  [v(28.05) - .4, Z, clock('8:00 PM'), c(-.3, 1.44, 1.1, -.31, 1.12, -.8, 57), c(-.14, 1.42, .75, -.12, 1.13, -.8, 54), LATE, , .5],
  [v(29.23) - .3, B, last, c(0, 1.72, 1.7, 0, 1.12, -.8, 54), c(.02, 1.55, 1.15, .03, 1.0, -.8, 50), NIGHT, , .4],
  [v(32.6) - .45, S, shopkeeper, c(0, 1.62, 2.6, .04, 1.62, -.7, 52), c(0, 1.62, 2.4, .05, 1.62, -.7, 51), WARM, , .5],
  [v(35.67) - .5, C, recalls, c(.1, 1.62, 3.9, .1, 1.42, 0, 42), c(.1, 1.62, 3.5, .1, 1.45, 0, 41), NIGHT, , .5],
  [v(37.21) - .35, O, service, c(0, 1.7, 9.2, 0, 1.75, -1, 46), c(0, 1.65, 8.6, 0, 1.7, -1, 45), DAY, , .45],
  [v(40.47) - .4, C, calls, c(.1, 1.62, 4.0, .12, 1.42, 0, 42), c(.1, 1.62, 3.8, .12, 1.43, 0, 42), NIGHT, , .45],
  [v(41.75) - .3, G, secret, c(0, 1.65, 5.0, 0, 1.72, -1, 48), c(.05, 1.65, 4.5, .06, 1.7, -1, 46), DAY, , .35],
  [v(45.2) - .7, H, guess, c(0, 1.5, 4.1, 0, 1.15, 0, 47), c(0, 1.45, 3.7, 0, 1.13, 0, 46), WARM, , .6],
  [v(48.05) - .55, H, opens, c(0, 1.72, 2.3, 0, .92, .95, 48), c(0, 1.68, 2.15, 0, .98, .95, 47), WARM, , .5],
  [v(51.15) - .4, H, shows, c(0, 1.6, 2.4, 0, 1.0, .4, 48), c(0, 1.6, 2.35, 0, 1.0, .4, 48), WARM, , .4],
  [v(53.47) - .5, Z, noticed, c(-.5, 1.33, .5, -.5, 1.14, -.7, 46), c(-.27, 1.44, 1.15, -.27, 1.2, -.8, 56), DAY, , .5],
  [v(57.66) - .35, H, closer, c(0, 1.6, 2.4, 0, 1.05, .4, 44), c(0, 1.6, 2.4, 0, 1.05, .4, 33), WARM, HEART, .4],
  [v(59.01) - .15, H, himself, c(.04, 1.5, 2.6, .02, 1.42, .2, 42), c(.0, 1.5, 2.2, .0, 1.45, .2, 41), HEART, , .35],
  [v(61.44) - .55, H, writes, c(0, 1.45, 3.7, 0, 1.12, .3, 46), c(.02, 1.08, 2.15, .02, .69, 1.0, 42), WARM, , .6],
  [v(65.47) - .45, H, crowns, c(0, 1.45, 3.5, 0, 1.2, .2, 45), c(.05, 1.45, 3.1, .05, 1.22, .2, 45), HEART, , .5],
  [v(72.04) - .6, C, thanks, c(0, 1.8, 9.6, 0, 1.3, 0, 46), c(0, 1.8, 9.1, 0, 1.3, 0, 46), EVE, , .6],
  [v(74.55) - .3, O, wish, c(0, 1.7, 10.0, 0, 1.3, -1, 46), c(0, 1.65, 9.3, 0, 1.3, -1, 46), DAY, , .5],
];
const SUBS = [
  [0, 1.2, '<b>24 December.</b>'], [1.5, 3.8, 'Raju ki gaadi mein<br><b>chaalees gift</b> the.'], [4.1, 4.68, 'Par dabbe...'], [4.72, 6.0, '<b>iktaalees.</b>'],
  [6.2, 8.3, 'Har saal woh <b>colony ke<br>bachchon</b> ke gift'], [8.34, 9.6, '<b>khud</b> pahunchata tha.'], [9.65, 11.1, '<b>Raat aath baje tak.</b>'], [11.3, 12.35, 'Par is baar,'], [12.4, 14.2, 'ek dabbe pe<br><b>naam nahi</b> tha.'],
  [14.3, 15.9, 'Har ghar mein<br>bachche chillaate,'], [15.95, 17.3, '<b>"Santa aa gaye!"</b>'], [17.5, 19.2, 'Raju bas <b>muskura</b> deta.'],
  [19.45, 21.6, 'Subah uski beti <b>Guddi</b><br>ne poocha tha,'], [21.86, 24.4, '"Papa, <b>Santa hamare ghar</b><br>kyon nahi aate?"'], [24.65, 25.7, 'Raju bola tha,'], [25.95, 27.7, '<b>"Unki list lambi hai,</b><br>beta."'],
  [28.0, 28.9, '<b>Aath baj gaye.</b>'], [29.15, 30.7, 'Chaalees gift<br><b>pahunch gaye.</b>'], [31.05, 32.3, '<b>Ek dabba</b> bacha tha.'], [32.55, 33.5, 'Dukaan wale bole,'], [33.55, 35.4, '<b>"Humne toh chaalees</b><br>hi diye the."'],
  [35.63, 36.95, 'Tab Raju ko <b>yaad aaya.</b>'], [37.17, 40.15, 'Subah gaadi service ke liye<br><b>Mahindra Arav</b> gayi thi.'], [40.43, 41.45, 'Usne <b>phone</b> kiya.'], [41.7, 42.65, 'Advisor bola,'], [42.88, 44.85, '<b>"Sir, ghar jaake kholiye."</b>'],
  [45.15, 47.7, 'Raju ne socha,<br><b>Guddi ke liye</b> hoga.'], [48.0, 50.8, 'Par andar ek badi si<br><b>Santa cap</b> thi.'], [51.1, 52.6, 'Aur <b>Guddi ki drawing.</b>'],
  [53.43, 55.6, 'Drawing gaadi ke<br><b>dashboard</b> pe lagi thi.'], [55.92, 57.3, '<b>Advisor</b> ne dekh li thi.'], [57.62, 58.7, 'Usme <b>Santa...</b>'], [58.97, 60.0, '<b>Raju</b> tha.'],
  [61.4, 63.2, 'Sabko <b>gift</b> dete dete,'], [63.45, 65.15, 'Raju <b>khud ko</b><br>bhool gaya tha.'], [65.43, 67.1, 'Guddi ne Papa ko<br><b>cap</b> pehnayi.'], [67.15, 68.0, 'Boli, <b>"Dekha?</b>'], [68.12, 71.0, '<b>Santa</b> toh hamare ghar<br><b>roz</b> aate hain."'],
  [72.0, 74.5, 'Is Christmas,<br>unhe <b>thank you</b> bolna,'], [74.55, 76.3, 'jo <b>sabke liye</b><br>gaadi chalaate hain.'],
].map(([a, b, s]) => [a ? v(a) : 0, v(b), s]); // a start must come after the pause before its first word
const $ = q => document.querySelector(q), logo = w => `<img src="ek-dabba-extra/logo.png" style="width:${w}px">`;
document.head.insertAdjacentHTML('beforeend', `<style>#sub{color:#fff;top:1270px;-webkit-text-stroke-width:14px}#sub b{color:#fff;background:${RED};-webkit-text-stroke:0;padding:0 .18em .05em;border-radius:.16em;white-space:nowrap;margin:0 4px;line-height:1.36}
#card{background:#0b0b0d;top:150px;left:60px;width:960px;padding:38px 40px 38px;border-top:14px solid ${RED}}#card h1{white-space:nowrap;font:400 74px/1.15 Anton;margin:22px 0 18px}#card h2{display:block;background:none;color:#fff;font:800 56px/1.5 Jakarta;padding:0;word-spacing:.12em;white-space:nowrap}#card h2 span{color:#c9ccd4;font-weight:700;font-size:44px}#card small{display:block;margin-top:18px;font:700 31px Jakarta;color:#b9bdc6}
#wish{position:absolute;inset:0;text-align:center;opacity:0}#wish h1{position:absolute;top:1330px;width:1080px;white-space:nowrap;font:400 126px/1.2 Anton;color:#fff;-webkit-text-stroke:20px ${RED};paint-order:stroke fill}#wish div{position:absolute;top:1510px;left:270px;width:540px;background:#0b0b0d;border-radius:36px;padding:34px 0 28px}</style>`);
$('#card').innerHTML = `${logo(400)}<h1>SUV KI TEST DRIVE BOOK KIJIYE</h1><h2><span>Manesar</span> &nbsp;88600 86639</h2><h2><span>Sector 95, Gurgaon</span> &nbsp;98734 35712</h2><small>Cartoon car. Asli gaadi alag dikhti hai.</small>`; document.body.insertAdjacentHTML('beforeend', `<div id="wish"><h1>MERRY CHRISTMAS!</h1><div>${logo(420)}</div></div>`); await Promise.all([...document.images].map(i => i.decode()));
film({ shots: SHOTS, subs: SUBS, rooms: [B, C, D, H, S, Z, O, G], end: END, card: [v(74.95), v(76.57)], lens: .2 });
const draw = window.render; window.render = t => { draw(t); $('#card').style.opacity *= 1 - ramp(t, v(76.57) - .5, v(76.57)); const k = ramp(t, v(78.15), v(78.5)); $('#wish').style.opacity = k; $('#wish').style.transform = `translateY(${60 * (1 - k)}px)`; }; // the wish, while the voice says it
