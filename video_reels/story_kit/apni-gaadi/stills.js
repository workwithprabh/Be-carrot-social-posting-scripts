import { film, me, mine, V } from '../look.js';
import * as W from './world.js';
const c = (...a) => a, D = [1.02, 1.04, 1.03, '#fff0d6', 1.9, 1.8], N = [.98, 1.05, .98, '#ffd39a', 1.6, 1.35];
const R = W.room(), p = W.papa(R), b = W.beta(R), Y = W.yard(), yp = W.papa(Y, false), yo = W.papa(Y), kids = W.YOUNG.map(f => f(Y)), S = W.bare(W.showroom('Happy New Year!'), 2), F = W.bare(W.floor(), 1);
const car = W.suv(S, W.CAR), sp = W.papa(S), sb = W.beta(S), sa = W.adviser(S), fc = W.suv(F, W.CAR), fb = W.beta(F), fa = W.adviser(F), dia = W.book(me), bi = W.bill(me), ph = W.phone(me), hand = mine({ sleeve: '#efe6d2', cuff: '#efe6d2', skin: W.SKIN }), pn = W.biro(me);
W.bow(car); car.position.set(0, 0, -.7); car.rotation.y = .55; fc.position.set(0, 0, -.7); fc.rotation.y = .9;
const own = o => { for (const x of [dia, bi, ph, pn]) x.visible = x === o; };
const yard = i => () => { Y.year(i); const P = i < 1 ? yp : yo; yp.g.visible = yo.g.visible = false; kids.forEach(k => k.g.visible = false); const k = kids[i];
  if (i === 0) { P.pose({ at: [-.08, 0, .5], yaw: .5, mood: 'smile', brow: .8, look: [.4, -.4], head: [.15, .1, 0], l: [.1, .8, .38], r: [-.16, .82, .34] }); k.pose({ at: [.24, .16, 1.0], yaw: .55, sit: .8, mood: 'smile', brow: 1, look: [0, .1], l: [.24, .78, .42], r: [-.24, .78, .42] }); }
  else { P.pose({ at: [-.42, 0, .9], yaw: .3, mood: 'smile', brow: .7, look: [.6, 0], head: [0, .3, 0], l: [.42, 1.18, .12] }); k.pose({ at: [.34, 0, 1.0], yaw: -.15, mood: 'smile', brow: 1, look: [-.2, .1], l: i === 1 ? [.34, 1.7, .1] : [.16, .98, .36], r: [-.16, .98, .36] }); }
  if (i === 2) { Y.lap.position.set(...k.near(0, 1.0, .42)); Y.lap.rotation.set(0, -.15, 0); } if (i === 3) { Y.fee.position.set(...k.near(0, 1.02, .44)); Y.fee.rotation.set(-.15, -.15, 0); } };
const sitP = o => p.pose({ at: [0, 0, 0], sit: 1, mood: 'sad', brow: .5, look: [0, -.6], head: [.2, 0, 0], l: [.2, 1.12, .42], r: [-.2, 1.12, .42], ...o });
film({ shots: [
  [0, R, () => { p.g.visible = b.g.visible = false; own(dia); dia.position.set(0, .1, 0); dia.show({ year: '2026', cut: 1 }); hand({ l: [.27, -.2, .02], r: [-.27, -.2, .02] }); }, c(0, 1.5, 1.4, 0, .5, -.4, 50), , N],
  [1, R, () => { R.clock(23.7 % 12); R.jan.visible = false; b.g.visible = false; sitP({ cry: .3 }); }, c(0, 1.75, 4.6, 0, 1.55, 0, 44), , N],
  [2, Y, yard(0), c(0, 1.55, 6.2, 0, 1.62, 0, 44), , D], [3, Y, yard(1), c(0, 1.55, 6.2, 0, 1.62, 0, 44), , D], [4, Y, yard(2), c(0, 1.55, 6.2, 0, 1.62, 0, 44), , D], [5, Y, yard(3), c(0, 1.55, 6.2, 0, 1.62, 0, 44), , D],
  [6, F, () => { fb.pose({ at: [-.5, 0, 1.9], yaw: .45, mood: 0, talk: .3, brow: .6, look: [.5, 0] }); fa.pose({ at: [.5, 0, 1.9], yaw: -.45, mood: 'smile', brow: .7, look: [-.5, 0], r: [-.34, 1.15, .3] }); }, c(0, 1.6, 6.4, 0, 1.6, 0, 46), , D],
  [7, F, () => { fb.g.visible = fa.g.visible = false; own(bi); bi.position.set(0, .08, 0); bi.lines(4); hand({}); }, c(0, 1.5, 2.6, 0, 1.0, -.5, 50), , D],
  [8, F, () => { fb.g.visible = fa.g.visible = false; own(ph); ph.position.set(0, .05, 0); ph.msgs(4); hand({}); }, c(0, 1.5, 2.6, 0, 1.0, -.5, 50), , D],
  [9, R, () => { p.g.visible = b.g.visible = false; own(dia); pn.visible = true; pn.position.set(.0, -.1, .03); dia.position.set(0, .1, 0); dia.show({ year: '2027', by: 'beta', tick: 1 }); hand({ l: [.27, -.2, .02], r: [-.1, -.12, .06] }); }, c(0, 1.5, 1.4, 0, .5, -.4, 50), , N],
  [10, R, () => { R.clock(0); R.jan.visible = true; R.cal.visible = false; [0, 1, 2].forEach(i => R.fire(i, .4)); sitP({ mood: 0, brow: 1, look: [-.7, .3], r: [-.16, 1.2, .46] }); b.pose({ at: [-.62, 0, .12], yaw: .4, mood: 'smile', brow: .6, look: [.5, -.2], l: [.36, 1.02, .42] }); }, c(0, 1.8, 4.8, -.1, 1.6, 0, 44), , N],
  [11, S, () => { sp.pose({ at: [0, 0, 2.2], yaw: .3, mood: 'smile', brow: 1, look: [.4, -.2], cry: .4, l: [.1, 1.05, .4], r: [-.12, 1.0, .36] }); sa.pose({ at: [.78, 0, 2.1], yaw: -.5, mood: 'smile', brow: .7, look: [-.4, 0], r: [-.16, 1.1, .4] }); sb.pose({ at: [-.76, 0, 2.1], yaw: .3, mood: 'smile', brow: .8, look: [.5, 0] }); }, c(0, 1.7, 8.4, 0, 1.95, -.5, 45), , D],
], subs: [], rooms: [R, Y, S, F], end: 12 });
