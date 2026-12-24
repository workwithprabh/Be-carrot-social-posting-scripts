// "Recorded Call", the full film, seen through Priya's eyes. We see her from outside only in the first and the last picture;
// Papa at home is what she imagines, and near the end we look through his eyes at his phone.
// t = seconds in the film. v(x) turns seconds in the recorded take into film seconds (voice starts at .3 s, three silences were added).
import LIPS from './lips.js';
import { clamp, ramp, flat, box, cyl } from '../kit.js';
import { film, cam, V, me, mine, gaze, put, mix, mix3, wave, P2, group, quad, HOME, NIGHT, OFFICE, MORNING, DAY } from '../look.js';
import { papa, boss, phone, laptop, home, office } from '../do-tiffin/world.js';
import { priya, badge, headset, callroom, desk, SCREEN, COLLEGE, DRAFTS, PAPAFONE, BILLS } from './world.js';
const v = x => x + .3 + (x > 52.2 ? .6 : 0) + (x > 97.7 ? .5 : 0) + (x > 109 ? 1 : 0), END = 115.8;
const lips = t => { const i = Math.max(0, (t - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.1 < .13, tick = t => t % 1 < .55;
const only = (all, ...who) => all.forEach(p => { (p.g || p).visible = who.includes(p); });
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };

/* ---------- two pairs of hands: Priya's and, for one scene, Papa's ---------- */
const pair = o => { const n = me.children.length, f = mine(o), parts = me.children.slice(n); return { parts, f }; };
const her = pair({ sleeve: '#7d6bb0', cuff: '#9a8ac8', skin: '#c98e62' }), dad = pair({ sleeve: '#f1efe8', cuff: '#ffffff', skin: '#bd8556' });
const LAP = laptop(me), BADGE = badge(me, .34), FONE = phone(me, PAPAFONE), props = [LAP, BADGE, FONE];
LAP.children.at(-1).children[2].material = flat('#fff', { map: DRAFTS, transparent: true });
const use = (who, o, ...show) => { props.forEach(p => p.visible = show.includes(p)); her.parts.forEach(p => p.visible = who === her); dad.parts.forEach(p => p.visible = who === dad); who.f(o); };
const keys = (t, tap, off) => { const at = s => cam.worldToLocal(V(s * .15 + (s < 0 ? -.03 * tap : 0), .735 + .006 * wave(t * 9 + s) - .02 * tap * (s < 0 ? 1 : 0), .3 + .16 * off)).sub(V(0, .03, -.5 / Math.tan(cam.fov * Math.PI / 360))).toArray(); use(her, { l: at(1), r: at(-1), thumb: [.062, .0, .0] }); }; // her hands stay on the keyboard while her head moves
const rest = (t, o) => use(her, { l: [.17, -.4 + .004 * wave(t * 9), .02], r: [-.19, -.4, .02], ...o });

/* ---------- the call centre ---------- */
const crew = (g, x, z, i) => { const p = put(g, { skin: ['#d0a077', '#a87048'][i], top: ['#5f8f86', '#b0705c'][i], legs: '#3b4256', hair: ['#2a2526', '#1d1a1c'][i] }); headset(p); return p; };
const chief = g => { const p = boss(g, '#59637a', '#2a2526', { tie: '#b3563e', skin: '#c08a5c' }); return p; };
const F = callroom(crew), pr = priya(F); desk(F, { x: .47, z: .56, back: -1, wall: false }); // seen from the front
const C = callroom(crew), sup = chief(C); desk(C, { z: .06, tex: SCREEN }); const snap = box(C, [.175, .215, .004], '#fffdf6', [.27, 1.2, -.045], { rot: [0, 0, -.09] }); quad(snap, .17, .21, COLLEGE, [0, 0, .003]);
const busy = (room, t) => room.crew.forEach((p, i) => p.pose({ sit: 1, at: [i ? 1.45 : -1.25, 0, -2.45], yaw: i ? -.2 : .2, talk: Math.max(0, wave(t * 7 + i * 2)) * .7, look: [.3 * wave(t * .7 + i), -.3], shut: wink(t, i + 1), head: [.05, .15 * wave(t * .6 + i * 2), 0], l: [.14, 1.0, .3], r: [-.14, 1.0, .3] }));
function first(t) { // a name badge that is not her name
  busy(F, t); F.target(0); pr.badge.name(0); pr.phones.visible = true; const down = on(t, 4.1, 4.5) * (1 - on(t, 5.9, 6.2));
  pr.pose({ sit: 1, look: [.45 * wave(t * .9) * (1 - down), -.15 - .7 * down], brow: .15 + .5 * down, talk: .5 * said(t, .9, 4) * (wave(t * 1.2) > 0 ? 1 : 0), shut: wink(t), head: [.03 + .16 * down, .16 * wave(t * .7) * (1 - down), 0], l: [.17, .98 + .008 * wave(t * 17), .42], r: [-.17, .98 + .008 * wave(t * 19 + 1), .42] });
}
const LINE1 = 'Sir, main Pooja bol|rahi hoon.', LINE2 = 'Aapki teen EMI|baaki hain.', LINE3 = 'Sir, kis|taareekh tak?';
function call(t) { // everything on her screen and the man behind it
  busy(C, t); const won = t > v(57.95), live = t > v(29.4) ? t - v(29.4) : -1; C.target(won ? 1 : 0); keys(t, on(t, 26.9, 27.02) * (1 - on(t, 27.1, 27.3)), on(t, 52.9, 53.6));
  SCREEN.redraw({ next: ramp(t, v(13.35), v(13.95)), hot: on(t, 21.1, 21.5) * (1 - on(t, 26, 26.4)), emi: on(t, 32.1, 32.4), ring: t > v(27.05), live, call: on(t, 25.3, 25.7), won: won ? 1 : 0, date: on(t, 49.2, 49.5), blink: tick(t), line: t < v(32.1) ? LINE1 : t < v(42.6) ? LINE2 : LINE3 });
  const near = on(t, 6.9, 7.6) * (1 - on(t, 13, 13.3)) + on(t, 25.3, 25.8) * (1 - on(t, 28.6, 29.4)) + on(t, 42.5, 43), clap = won ? 1 : 0, says = said(t, 10.1, 13.1) + said(t, 25.7, 27.72) + said(t, 58, 59.5);
  sup.pose({ at: [mix(-.75, .02, Math.min(1, near)), 0, mix(-1.35, -.72, Math.min(1, near))], yaw: mix(.5, 0, Math.min(1, near)), lean: .1 * Math.min(1, near), look: clap ? [0, .1] : [0, -.1], brow: clap ? .8 : -.7, talk: says, mood: clap ? (says > .1 ? undefined : 'smile') : says > .05 ? undefined : 'sad', shut: wink(t, 2), head: [.1 + .05 * wave(t * 5) * (says > .1 ? 1 : 0), 0, 0],
    l: clap ? [.05 + .09 * Math.abs(wave(t * 11)), 1.22, .34] : [.27, 1.1, .3], r: clap ? [-.05 - .09 * Math.abs(wave(t * 11)), 1.22, .34] : t < v(13.1) && t > v(10.1) ? [-.2, 1.26 + .05 * wave(t * 9), .36] : [-.27, 1.1, .3] });
}

/* ---------- home ---------- */
const H = home(), hp = papa(H), hf = phone(H), roti = group(H), bills = group(H), plate = group(H), homeAll = [hp, hf, roti, bills, plate, H.table];
for (const g of [roti]) { cyl(g, .092, .092, .014, '#e3bd85', [0, 0, 0]); for (const [x, z] of [[.03, .02], [-.035, .01], [.005, -.045]]) cyl(g, .016, .016, .004, '#a87048', [x, .009, z], { noInk: true }); }
cyl(plate, .16, .13, .02, '#d5dbe2', [0, 0, 0]); cyl(plate, .092, .092, .014, '#e3bd85', [-.03, .018, 0]); cyl(plate, .048, .036, .045, '#d5dbe2', [.1, .03, -.05]); cyl(plate, .04, .04, .005, '#c06a2c', [.1, .054, -.05]);
BILLS.forEach((b, i) => { const m = box(bills, [.19, .006, .25], '#fffdf6', [(i - 1) * .21, .652 + i * .004, .42 + .05 * (i % 2)], { rot: [0, .12 - .13 * i, 0] }); quad(m, .19, .25, b, [0, .0045, 0], { rot: [-P2, 0, 0] }); });
const house = (night, ...who) => { only(homeAll, ...who); H.when(2, night); H.plates.visible = false; if (who.includes(H.table)) { H.table.position.set(0, 0, .15); H.table.rotation.y = P2; } };
function far(t) { // what she imagines: Papa whispering in the kitchen
  house(true, hp, hf); const asks = t > v(48), kind = on(t, 50.2, 50.7), say = said(t, 36, 42.4) + said(t, 50.8, 52.1), peek = asks ? 0 : on(t, 38.2, 38.6) * (1 - on(t, 40, 40.4));
  hp.pose({ at: [0, 0, -.35], yaw: .28 * (1 - kind), look: [mix(.1, -.75, peek), mix(-.45, .12, kind)], brow: 1, talk: say, mood: say > .06 ? undefined : kind > .5 ? 'smile' : 'sad', shut: wink(t), head: [.14 - .12 * kind, -.4 * peek, -.1], r: [-.25, 1.53, .1], l: mix3([.03, 1.43, .3], [.12, 1.1, .3], Math.max(kind, asks ? 1 : 0)) });
  place(hf, hp.near(-.235, 1.6, .06), [0, hp.g.rotation.y + P2 + .2, .12]); hf.scale.setScalar(.8);
}
function dinner(t) { // nobody says anything. One more roti
  house(true, hp, H.table, plate, roti); const give = on(t, 65.1, 66.4), back = on(t, 66.7, 67.4), a = [-.04, .74, -.28], b = [-.01, .74, .3], at = mix3(a, b, give); at[1] += .1 * wave(Math.PI * give); if (give >= 1) at[1] = mix(.74, .69, on(t, 66.4, 66.6));
  place(plate, [0, .668, .32]); place(roti, at, [0, 1, 0]); rest(t, { l: [.24, -.42, 0], r: [-.24, -.42, 0], at: [0, -.4 * on(t, 64.8, 65.2) * (1 - on(t, 67.1, 67.6)), 0] });
  hp.pose({ sit: 1, at: [0, 0, -.62], lean: .24 * give * (1 - back), look: [0, mix(-.75, mix(-.3, .1, on(t, 66.8, 67.1)), on(t, 64.9, 65.2))], brow: .7, mood: back > .3 ? 'smile' : undefined, shut: wink(t), head: [mix(.2, .04, back), 0, 0], l: [.2, .97, .36], r: [-.2, .97, .36] });
  if (back < .5) hp.hand('r', hp.to([at[0] - .1, at[1] + .02, at[2] - .04]));
}
function need(t) { // she cannot leave: the badge, the bills, Papa looking at them
  house(true, hp, H.table, bills); const lift = on(t, 67.7, 68.2) * (1 - on(t, 69.9, 70.5));
  use(her, { l: [.115, -.1, -.01], r: [-.115, -.1, -.01], at: [0, -.55 * (1 - lift), 0], thumb: [.05, .05, .06] }, BADGE); BADGE.name(0); BADGE.position.set(0, .02, 0); BADGE.rotation.set(-.08, 0, .03 * wave(t * 1.4));
  hp.pose({ sit: 1, at: [0, 0, -.62], look: [-.1, -.8], brow: .8, mood: 'sad', shut: wink(t), head: [.2 + .02 * wave(t * 1.6), .1, .06], l: [.16, .98, .4], r: [-.12, .98, .42] });
}

/* ---------- weekend: her laptop at home ---------- */
const D = home(), dp = desk(D, { z: -.2, wall: false, monitor: false }); box(D, [2.6, .05, 1.8], '#c3a27c', [0, .629, -1.1]); D.table.visible = false; D.when(1, false);
function learn(t) {
  const early = t < v(75), course = t > v(88.1), lines = clamp((t - v(77.55)) * 7, 0, 10), side = on(t, 81.4, 82.1); LAP.show(early || course ? 0 : 1);
  if (!early && !course) DRAFTS.redraw({ step: t < v(77.5) ? 0 : t < v(86.35) ? 1 : 2, lines: Math.floor(lines), hot: t > v(79.2) && t < v(80.18) ? 0 : t > v(80.18) && t < v(81.45) ? 1 : -1, side, cut: clamp((t - v(84.9)) * 8, 0, 10), typed: clamp((t - v(86.6)) * 9, 0, 14), blink: tick(t * 2) });
  const type = t > v(86.4) && t < v(88.1) ? 1 : .3, k = .016 * wave(t * 21) * type; use(her, { l: [.12, -.2 + k, .11], r: [-.12, -.2 - k, .11], thumb: [.05, 0, .05] }, LAP);
  LAP.scale.setScalar(1.08); LAP.position.set(0, -.1 - .22 * on(t, 90.4, 90.8), -.02); LAP.rotation.set(.3, 0, 0);
}

/* ---------- the interview, and Papa's phone ---------- */
const O = office(), lady = put(O, { skin: '#d0a077', top: '#8a4f5c', legs: '#2f333d', hair: '#3a2420', glasses: true }), show = phone(O, null); O.desk.position.set(0, 0, .05);
function asked(t) {
  const read = 1 - on(t, 99.4, 99.7), soft = on(t, 102.6, 103); rest(t, { l: [.13, -.4, .02], r: [-.13, -.4, .02] });
  lady.pose({ sit: 1, at: [0, 0, -.5], look: [0, mix(.12, -.75, read)], brow: .5 + .4 * soft, talk: said(t, 99.5, 101), mood: soft > .4 ? 'smile' : undefined, shut: wink(t), head: [.14 * read, .06 * soft, .07 * soft], r: [-.09, mix(1.2, 1.08, soft), .44], l: [.2, .98, .4] });
  place(show, lady.near(-.0, mix(1.27, 1.13, soft), .44), [-.2, Math.PI + .1, 0]); show.scale.setScalar(.85);
}
function reply(t) { // through Papa's eyes
  house(true, H.table); const post = on(t, 109.3, 109.6), size = 1.75, typing = t > v(107.9) && t < v(109.3) ? 1 : 0;
  PAPAFONE.redraw({ up: on(t, 104.2, 105.2), line: on(t, 106.15, 106.5), talk: on(t, 107.3, 107.9), post, dots: typing ? Math.floor(t * 4) % 3 : -1 });
  use(dad, { l: [.088 * size, -.19 + .02 * typing * Math.abs(wave(t * 13)), -.02], r: [-.088 * size, -.19 + .02 * typing * Math.abs(wave(t * 13 + 1.5)), -.02], thumb: [.055, .05, .06], at: [0, -.5 * (1 - on(t, 103.2, 103.8)), 0] }, FONE); FONE.scale.setScalar(size); FONE.position.set(0, .03, 0); FONE.rotation.set(-.08, 0, 0);
}
const pf = phone(F, null); pf.visible = false;
function last(t) { // the same chair, her own name
  busy(F, t); F.target(1); pr.badge.name(1); const up = ramp(t, v(110.7) + .7, v(110.7) + 1.3); pr.phones.visible = true; pr.phones.position.set(0, -.33, .06); pr.phones.rotation.x = -P2 - .15; pr.phones.scale.setScalar(.8); pr.phones.children.slice(-2).forEach(m => m.visible = false); // the headset is off, around her neck
  pr.pose({ sit: 1, look: [0, mix(-.8, .05, up)], brow: .8, mood: 'smile', shut: t > END - 1.05 && t < END - .92, head: [mix(.2, -.02, up), 0, .05 * up], l: [.25, .98, .42], r: [-.27, 1.0, .42], cry: .01 });
  pr.tears.forEach((d, i) => { d.visible = i === 0; d.position.y = -.05; });
  place(pf, pr.near(-.25, 1.08, .43), [-.6, Math.PI, 0]); pf.scale.setScalar(.7);
}

const EVE = [.95, 1.05, 1.02, '#e6ecff', 1.5, 1.45], GREEN = [1.05, 1.05, 1.05, '#fff3dc', 1.8, 1.7], KITCHEN = [.92, 1.06, .98, '#ffc58a', 1.5, 1.15], SUNNY = [1.05, 1.04, 1.03, '#fff0d6', 1.9, 1.75], c = (...a) => a;
const SHOTS = [
  [0, F, first, gaze(v, [[-.3, 0, 1.2, 1.95, 0, 1.06, 0, 42], [3.8, 0, 1.2, 1.7, 0, 1.08, 0, 42], [4.6, 0, 1.12, 1.0, 0, .84, .1, 38], [5.9, 0, 1.12, .95, 0, .84, .1, 36], [6.3, 0, 1.34, .8, 0, 1.3, 0, 40], [6.95, 0, 1.36, .27, 0, 1.345, 0, 45]]), 0, EVE],
  [v(6.9), C, call, gaze(v, [[6.9, 0, 1.36, 1.05, 0, .92, -.2, 62], [7.7, 0, 1.36, 1.05, 0, 1.12, -.3, 62], [8.8, 0, 1.36, 1.02, 0, 1.50, -.6, 60], [13, 0, 1.36, .95, 0, 1.55, -.6, 54], [13.5, 0, 1.36, 1.02, 0, .9, -.1, 60], [14.9, 0, 1.36, .98, 0, .9, -.1, 58], [15.6, -.02, 1.32, .86, -.03, .98, -.1, 55], [17, -.02, 1.32, .8, -.03, .98, -.1, 54], [18.5, 0, 1.34, .9, 0, .93, -.1, 58], [20.5, 0, 1.34, .88, 0, .92, -.1, 58], [21.3, .05, 1.3, .84, .07, .93, -.1, 53], [22.3, .05, 1.3, .8, .07, .93, -.1, 52], [23, .05, 1.32, .55, .24, 1.12, -.05, 46], [25, .06, 1.32, .5, .26, 1.13, -.05, 44], [25.7, 0, 1.36, .98, 0, 1.50, -.6, 58], [26.7, 0, 1.36, .98, 0, 1.47, -.6, 58], [27.3, 0, 1.36, 1.0, 0, .88, -.1, 60], [30, 0, 1.36, .96, 0, .9, -.1, 58], [34.4, 0, 1.34, .84, 0, .91, -.1, 56]]), 0, EVE],
  [v(34.36), H, far, c(-.25, 1.55, 1.5, .04, 1.3, -.4, 44), c(-.1, 1.56, 1.1, .03, 1.36, -.4, 42), KITCHEN],
  [v(40.5), C, call, gaze(v, [[40.4, .06, 1.32, .52, .25, 1.12, -.05, 46], [42.3, .06, 1.32, .46, .26, 1.13, -.05, 44], [42.9, 0, 1.36, .98, 0, 1.47, -.6, 58], [44.4, 0, 1.36, .96, 0, 1.50, -.6, 56], [45, 0, 1.36, 1.0, 0, .9, -.1, 60], [48.3, 0, 1.36, .84, 0, .92, -.1, 56], [50, 0, 1.36, .82, 0, .92, -.1, 55]]), 0, EVE],
  [v(49.95), H, far, c(0, 1.58, 1.0, 0, 1.4, -.4, 42), c(0, 1.58, .72, 0, 1.45, -.4, 40), KITCHEN],
  [v(52.1), C, call, gaze(v, [[52, 0, 1.36, .86, 0, .92, -.1, 56], [53.9, 0, 1.36, .82, 0, .93, -.1, 55], [54.9, .05, 1.32, .56, .24, 1.11, -.05, 48], [57.2, .06, 1.32, .44, .26, 1.13, -.05, 42], [58.1, 0, 1.36, 1.0, 0, 1.47, -.6, 60], [59.5, 0, 1.36, 1.0, 0, 1.49, -.6, 58], [60.2, 0, 1.36, 1.0, 0, .92, -.1, 58], [61.2, 0, 1.36, .96, 0, .92, -.1, 57]]), 0, EVE],
  [v(61.15), H, dinner, gaze(v, [[61.1, 0, 1.34, 1.05, 0, .95, -.5, 63], [64.9, 0, 1.34, 1.02, 0, .94, -.5, 62], [65.8, 0, 1.36, .98, 0, .74, -.05, 60], [66.7, 0, 1.36, .96, 0, .72, .0, 60], [67.3, 0, 1.35, .96, 0, 1.0, -.5, 58], [67.9, 0, 1.35, .94, 0, 1.02, -.5, 57]]), 0, NIGHT],
  [v(67.86), H, need, gaze(v, [[67.8, 0, 1.36, 1.05, 0, .82, .2, 60], [69.8, 0, 1.36, 1.05, 0, .82, .2, 60], [70.6, 0, 1.36, 1.05, 0, .9, -.1, 58], [71.6, 0, 1.36, 1.0, 0, .96, -.3, 56]]), 0, NIGHT],
  [v(71.6), D, learn, gaze(v, [[71.5, 0, 1.3, 1.1, 0, 1.12, -1, 62], [81.4, 0, 1.3, 1.1, 0, 1.12, -1, 58], [86.3, 0, 1.3, 1.1, 0, 1.12, -1, 57], [88.1, 0, 1.3, 1.08, 0, 1.08, -1, 55]]), 0, SUNNY],
  [v(88.12), D, learn, gaze(v, [[88, 0, 1.3, 1.1, 0, 1.18, -1, 64], [98, 0, 1.3, 1.1, 0, 1.18, -1, 62]]), 0, SUNNY],
  [v(97.7), O, asked, gaze(v, [[97.7, 0, 1.36, 1.1, 0, 1.1, -.5, 58], [101, 0, 1.36, .95, 0, 1.16, -.5, 54], [103.5, 0, 1.36, .86, 0, 1.18, -.5, 52]]), 0, OFFICE, HOME],
  [v(103.45), H, reply, gaze(v, [[103.4, 0, 1.36, 1.1, 0, 1.0, -.6, 62], [106, 0, 1.36, 1.1, 0, 1.0, -.6, 58], [111, 0, 1.36, 1.05, 0, 1.0, -.6, 52]]), 0, NIGHT, HOME],
  [v(110.68), F, last, c(0, 1.22, 1.7, 0, 1.07, 0, 42), c(0, 1.2, 1.95, 0, 1.06, 0, 42), GREEN],
];
const SUBS = [
  [0, 1.34, 'Priya ka kaam tha,'], [1.36, 4.28, 'logon ko phone karke<br><b>loan ke paise</b> maangna.'], [4.3, 5.74, 'Office mein uska naam tha,'], [5.76, 6.88, '<b>Pooja.</b>'], [6.92, 8.76, 'Mahine ka <b>aakhri din</b> tha.'], [8.8, 11.3, 'Supervisor bola,<br>"Ek <b>payment</b> aur.'], [11.32, 13.16, 'Warna <b>kal se mat aana.</b>"'], [13.2, 15.28, 'Screen pe agla naam aaya.'], [15.33, 16.92, 'Uske <b>Papa</b> ka.'],
  [16.96, 20.56, 'Papa ne ghar pe kabhi kisi<br><b>loan</b> ki baat nahi ki thi.'], [20.59, 22.38, 'Priya ne <b>taareekh</b> dekhi.'], [22.4, 25.7, 'Wahi mahina, jab uska <b>college</b><br>mein admission hua tha.'], [25.72, 27.74, '"Kya hua, Pooja?<br><b>Call lagao.</b>"'], [27.76, 29.44, 'Call <b>record</b> ho rahi thi.'], [29.46, 30.2, '"Hello?"'], [30.24, 32.12, '"Sir, main <b>Pooja</b><br>bol rahi hoon.'], [32.16, 34.34, 'Aapki <b>teen EMI</b> baaki hain."'],
  [34.4, 36.04, 'Papa dheere se bole,'], [36.08, 38.28, '"Beta, thoda <b>time</b> de dijiye.'], [38.32, 40.52, 'Aur <b>meri beti</b> ko<br>phone mat kijiyega.'], [40.56, 42.6, 'Usko lagta hai<br><b>sab theek hai.</b>"'], [42.64, 44.64, 'Supervisor sun raha tha.'], [44.67, 46.52, 'Priya ne agli line padhi.'], [46.56, 48.26, '"Sir, kis <b>taareekh</b> tak?"'], [48.28, 49.95, 'Papa ne taareekh bata di.'], [49.97, 50.84, 'Phir bole,'], [50.87, 52.15, '<b>"Khana kha liya?"</b>'],
  [52.96, 55.02, 'Yeh sawaal Papa duniya mein'], [55.04, 57.2, 'sirf <b>ek insaan</b> se poochhte the.'], [58, 59.6, '"Badhiya call, <b>Pooja!</b>"'], [59.68, 61.16, 'Naukri <b>bach gayi.</b>'], [61.2, 63.4, 'Us raat dono ne<br><b>saath</b> khana khaya.'], [63.44, 64.92, 'Kisi ne kuch nahi kaha.'], [64.96, 67.88, 'Bas Papa ne <b>ek roti zyada</b><br>rakh di.'],
  [67.92, 70.06, 'Priya naukri <b>chhod nahi</b><br>sakti thi.'], [70.08, 71.64, 'Ghar usi se chalta tha.'], [71.68, 74.94, 'Toh weekend pe usne <b>digital marketing</b> seekhni shuru ki.'], [74.96, 77.5, 'Pehla kaam,<br>gali ke <b>dhabe ka ad.</b>'], [77.52, 79.23, '<b>AI</b> ne das line likhi.'], [79.25, 80.19, '"Jaldi karo!"'], [80.21, 81.42, '"Aakhri mauka!"'], [81.44, 84.76, 'Bilkul waise, jaise woh din bhar<br><b>phone pe</b> bolti thi.'], [84.8, 86.38, 'Priya ne <b>sab kaat di.</b>'], [86.4, 88.2, 'Aur ek line <b>khud likhi.</b>'],
  [88.24, 90.5, '<b>Naukri chhode bina</b><br>naya kaam seekhna hai?'],
  [98.3, 99.55, 'Interview mein sawaal aaya,'], [99.57, 100.98, '"Yeh line <b>kahan se</b> aayi?"'], [101, 101.87, 'Priya boli,'], [101.89, 103.5, '"Ek <b>recorded call</b> se."'], [103.52, 106.2, 'Us raat ad <b>Papa ke phone</b><br>pe bhi pahuncha.'], [106.24, 107.34, '<b>"Khana kha liya?"</b>'], [107.36, 109, 'Neeche <b>pehla comment</b> aaya.'], [109.36, 110.7, '"Haan, <b>Priya beta.</b>'], [110.72, 111.6, '<b>Tumne?"</b>'],
].map(([a, b, s]) => [a ? v(a) : 0, v(b), s]);
document.querySelector('#card p').innerHTML = 'Naukri ke saath.<br>Live, sirf weekend.';
film({ shots: SHOTS, subs: SUBS, rooms: [F, C, H, D, O], end: END, card: [v(90.6), v(97.75)], lens: .42 });
const draw = window.render; // her eyes fill up: the picture goes soft
window.render = t => { draw(t); const b = 7 * (on(t, 46.6, 48.2) * (t < v(49.95) ? 1 : 0)) * .5 + 6 * on(t, 55.6, 57) * (1 - on(t, 57.7, 58.1)); if (b > .1) document.getElementById('c').style.filter += ` blur(${b.toFixed(2)}px)`; };
