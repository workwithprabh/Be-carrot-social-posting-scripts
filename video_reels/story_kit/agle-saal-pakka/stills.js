import { film, me, mine, P2 } from '../look.js';
import { suv, inside } from '../ek-seat/world.js';
import { papa, vihaan, meter, home, hills, floor, advisor, note, NEW, OLD, chit, CAR } from './world.js';
const c = (...a) => a, M = meter(), H = home(), p = papa(H), v = vihaan(H), ch = chit(H, '#ffd0c4', .13);
const hand = mine({ sleeve: '#35517d', cuff: '#ffffff', skin: '#c08a5c' }), old = note(me, OLD, .46);
const S = floor(), a = advisor(S), sp = papa(S), car = suv(S, CAR); car.position.set(.1, 0, -.6); car.rotation.y = .9;
const G = hills(), gc = suv(G, CAR), gp = papa(G), gv = vihaan(G); gc.position.set(.35, 0, -1.1); gc.rotation.y = 1.15; G.go(0);
film({ shots: [
  [0, M, () => { M.km('900', 'km'); }, c(0, 1.6, 1.0, 0, 1.13, -.7, 50), undefined, [1.02, 1.04, 1.02, '#fff0d6', 1.8, 1.7]],
  [1, S, () => { a.pose({ at: [-.5, 0, 2.2], yaw: .45, mood: 0, talk: .4, brow: .8, look: [.5, 0], l: [.14, 1.05, .32], r: [-.14, 1.05, .32] }); sp.pose({ at: [.45, 0, 2.2], yaw: -.45, mood: 'smile', brow: .4, look: [-.5, 0], l: [.29, .72, .08], r: [-.24, 1.3, .22] }); }, c(0, 1.62, 6.6, 0, 1.66, 0, 47), undefined, [1.05, 1.04, 1.02, '#fff6e6', 1.8, 1.8]],
  [2, H, () => { H.clock(11.84); H.jar.full(15); v.pose({ at: [.05, 0, .1], yaw: 0, mood: 'smile', brow: .8, look: [0, -.5], head: [.12, 0, 0], l: [.29, .8, .1], r: [-.06, 1.42, .46] }); ch.position.set(...v.near(-.06, 1.34, .52)); ch.rotation.set(.2, .3, .3); p.pose({ at: [-.78, 0, -.85], yaw: .35, sit: 1, mood: 'smile', brow: .2, look: [.6, -.2], l: [.16, .98, .36], r: [-.16, .98, .36] }); }, c(0, 1.55, 5.2, 0, 1.42, -.4, 46), undefined, [.98, 1.05, .98, '#ffd39a', 1.6, 1.35]],
  [3, H, () => { v.g.visible = p.g.visible = ch.visible = false; hand({ l: [.19, -.2, .02], r: [-.19, -.2, .02], thumb: [.06, .05, .05] }); old.visible = true; old.position.set(0, -.07, 0); old.rotation.set(-.08, 0, -.03); }, c(0, 1.5, 2.6, 0, .4, .4, 50), undefined, [.98, 1.05, .98, '#ffd39a', 1.6, 1.35]],
  [4, G, () => { gp.pose({ at: [-.35, 0, 1.6], yaw: .1, mood: 'smile', brow: .9, look: [.3, .1], l: [.34, 1.0, .16], r: [-.34, 1.56, .1] }); gv.pose({ at: [.3, 0, 1.75], yaw: -.1, mood: 'smile', brow: 1, look: [-.2, .2], l: [.34, 1.72, .1], r: [-.34, 1.72, .1] }); }, c(0, 1.55, 7.0, 0, 2.3, -1, 48), undefined, [1.12, 1.03, 1.03, '#ffe8bc', 2.1, 1.75]],
], subs: [], rooms: [M, H, S, G], end: 5 });
