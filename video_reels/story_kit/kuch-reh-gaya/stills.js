import { film, me, mine } from '../look.js';
import { papa, beti, adviser, oldcar, ring, key, front, floor, creta, house, CORAL } from './world.js';
const c = (...a) => a, O = front(), p = papa(O), b = beti(O), o = oldcar(O); o.position.set(.35, 0, -.35); o.rotation.y = 1.15;
const F = floor(), a = adviser(F), fp = papa(F), fb = beti(F), k = key(F), r = ring(F); k.scale.setScalar(1.7); r.scale.setScalar(2);
const H = house({ wall: '#c9d2c0', leaf: '#2f5f8a', no: '31' }), hp = papa(H), hb = beti(H), n = creta(H, '#c8202c', true); n.position.set(-1.0, 0, -.5); n.rotation.y = .75;
const NIGHT = [.98, 1.05, 1.0, '#ffd9a6', 1.45, 1.35];
film({ shots: [
  [0, O, () => { b.g.visible = false; p.specs('head'); p.pose({ at: [-.1, 0, 1.25], yaw: .3, mood: 0, brow: 1, look: [.3, -.8], head: [.12, .1, .05], l: [.25, 1.0, .3], r: [-.3, 1.0, .22] }); }, c(0, 1.7, 6.4, 0, 2.1, -.6, 47), undefined, NIGHT],
  [1, O, () => { p.specs('eyes'); o.door(1); p.pose({ at: [-.55, 0, 1.05], yaw: 1.1, mood: 'sad', brow: 1, look: [.5, -.3], head: [.1, .1, 0], l: [.2, 1.0, .3], r: [-.29, .72, .08] }); b.pose({ at: [.75, 0, 2.3], yaw: -.6, mood: 0, brow: 1, look: [-.7, 0], l: [.12, 1.1, .28], r: [-.12, 1.1, .28] }); }, c(.1, 1.65, 6.7, .1, 1.7, 0, 47), undefined, NIGHT],
  [2, F, () => { F.clock(18.9); a.pose({ at: [0, 0, 1.2], yaw: 0, mood: 'smile', brow: .8, look: [0, -.5], head: [.1, 0, 0], l: [.12, 1.1, .38], r: [-.12, 1.36, .4] }); fp.g.visible = fb.g.visible = false; k.position.set(...a.near(.12, 1.2, .46)); r.position.set(...a.near(-.12, 1.3, .46)); r.rotation.z = .1; }, c(0, 1.65, 5.6, 0, 1.75, 0, 47), undefined, [1.04, 1.03, 1.02, '#fff6e6', 1.8, 1.8]],
  [3, H, () => { H.fire(0, .45); H.fire(1, .25); hp.specs('eyes'); hp.pose({ at: [.0, 0, 2.6], yaw: -.7, step: .3, mood: 'smile', brow: .9, look: [-.6, 0], l: [.29, .74, .12], r: [-.2, 1.2, .3] }); hb.pose({ at: [1.0, 0, 2.0], yaw: -.45, mood: 'smile', brow: .7, look: [-.5, -.05], l: [.12, 1.1, .28], r: [-.12, 1.1, .28] }); }, c(.1, 1.8, 8.4, .1, 2.6, -1, 49), undefined, NIGHT],
], subs: [], rooms: [O, F, H], end: 4 });
