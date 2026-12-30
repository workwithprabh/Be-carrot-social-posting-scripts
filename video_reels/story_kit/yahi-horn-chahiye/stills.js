import { film, me, mine } from '../look.js';
import { suv } from '../ek-seat/world.js';
import { advisor, bay, kamal, maa, horn, bench, village, lamps, CAR } from './world.js';
const c = (...a) => a, B = bay(), a = advisor(B), k = kamal(B), b = bench(B), h1 = horn(B, true), h2 = horn(B), car = suv(B, CAR); b.position.set(0, 0, 1.7); h1.position.set(-.36, .96, 1.75); h2.position.set(.2, .96, 1.75); car.position.set(0, 0, -1.7); car.rotation.y = .12; h1.scale.setScalar(1.25); h2.scale.setScalar(1.25);
const V1 = village(), m = maa(V1), vc = suv(V1, CAR); vc.position.set(.35, 0, -5.2); vc.rotation.y = -.08; lamps(vc);
film({ shots: [
  [0, B, () => { a.pose({ at: [.55, 0, 1.05], yaw: -.3, mood: 0, talk: .4, brow: .9, look: [-.6, -.1], l: [.14, 1.18, .3], r: [-.29, 1.05, .3] }); k.pose({ at: [-.55, 0, 1.05], yaw: .25, mood: 'sad', brow: 1, look: [.2, -.6], head: [.08, 0, 0], l: [.1, 1.12, .3], r: [-.1, 1.12, .3] }); }, c(0, 1.85, 6.2, 0, 1.75, 0, 46), undefined, [1.05, 1.04, 1.03, '#fdfcff', 1.75, 1.8]],
  [1, B, () => { a.g.visible = k.g.visible = false; }, c(.02, 1.5, 5.2, .02, 1.3, 1.7, 39), undefined, [1.05, 1.04, 1.03, '#fdfcff', 1.75, 1.8]],
  [2, V1, () => { V1.gate(1); m.pose({ at: [-.62, 0, 1.0], yaw: .25, mood: 'smile', brow: 1, shut: true, head: [-.06, .3, .06], l: [.1, 1.08, .3], r: [-.1, 1.08, .3] }); }, c(.1, 1.5, 6.3, 0, 1.75, -1, 47), undefined, [.95, 1.05, .98, '#ffd9a0', 1.3, 1.25]],
], subs: [], rooms: [B, V1], end: 3 });
