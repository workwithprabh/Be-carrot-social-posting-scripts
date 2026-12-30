import { film, me, mine, group } from '../look.js';
import { ball } from '../kit.js';
import { riya, papa, padosi, adviser, shop, house, suv, cover, keys, file, CAR, YEL } from './world.js';
const c = (...a) => a, H = house({ wall: '#e0b98c', leaf: '#3f6673', no: '7', next: ['#c9a0a0', '#9fb5c4'] }), r = riya(H), p = papa(H), n = padosi(H), car = suv(H, CAR), cl = cover(car); car.position.set(-.35, 0, -.35); car.rotation.y = .72;
const hand = mine({ sleeve: '#5c84ad', cuff: '#ffffff', skin: '#c98f63' }), k = keys(me); k.scale.setScalar(1.55);
const S = shop(), a = adviser(S), sr = riya(S), f = file(S), sc = suv(S, CAR); sc.position.set(.1, 0, -1.3); sc.rotation.y = .5;
const NIGHT = [1.0, 1.05, 1.0, '#ffd9a6', 1.45, 1.35];
film({ shots: [
  [0, H, () => { r.g.visible = p.g.visible = n.g.visible = false; cl.visible = true; hand({ l: [.42, -.9, 0], r: [-.1, -.29, .02], thumb: [.06, .08, .04] }); k.visible = true; k.position.set(-.03, -.2, .07); }, c(0, 1.65, 6.6, 0, 1.75, -.6, 48), undefined, NIGHT],
  [1, S, () => { a.pose({ at: [.5, 0, 1.7], yaw: -.35, mood: 'smile', brow: .7, look: [-.5, -.1], l: [.12, 1.1, .36], r: [-.24, 1.1, .36] }); sr.pose({ at: [-.55, 0, 1.7], yaw: .4, mood: 'smile', brow: .8, look: [.5, -.3], l: [.1, 1.08, .3], r: [-.1, 1.08, .3] }); f.position.set(...a.near(-.06, 1.12, .44)); f.rotation.set(-.15, -.35, 0); }, c(0, 1.7, 6.2, 0, 1.95, 0, 47), undefined, [1.04, 1.05, 1.02, '#fdfcff', 1.75, 1.8]],
  [2, H, () => { cl.visible = false; r.pose({ at: [.62, 0, 2.0], yaw: -.2, mood: 'sad', brow: 1, look: [0, -.9], head: [.18, 0, -.05], l: [.1, 1.0, .28], r: [-.1, 1.0, .28] }); p.pose({ at: [-.1, 0, 1.85], yaw: .2, mood: 0, talk: .9, brow: -.1, shut: true, head: [-.12, .1, 0], l: [.14, 1.05, .3], r: [-.29, .74, .08] }); n.pose({ at: [-1.0, 0, 1.6], yaw: .5, mood: 0, talk: .4, brow: 1, look: [.5, 0], r: [-.29, .74, .08], l: [.22, 1.24, .38] }); }, c(-.1, 1.7, 7.2, -.1, 1.95, -.4, 47), undefined, NIGHT],
], subs: [], rooms: [H, S], end: 3 });
