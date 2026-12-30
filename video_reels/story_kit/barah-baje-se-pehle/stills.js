import { wave, film, me, mine, P2 } from '../look.js';
import { box, flat } from '../kit.js';
import { floor, front, creta, neha, sharma, wife, staff, buyer, key, form, envelope, learner, santa, BLUE } from './world.js';
import { rockets } from '../newyear.js';
const c = (...a) => a, F = floor(), n = neha(F), s = sharma(F), w = wife(F), b = buyer(F), k = key(F), e = envelope(F), car = creta(F), all = [n, s, w, b]; car.position.set(1.5, 0, .1); car.rotation.y = -.75; k.scale.setScalar(1.5);
const clear = h => { all.forEach(p => p.g.visible = false); k.visible = e.visible = car.visible = false; F.clock(h); };
const hand = mine({ sleeve: BLUE, cuff: '#ffffff', skin: '#c98f63' }), f2 = form(me, .36), e2 = envelope(me, .4);
const O = front(), oc = creta(O), on = neha(oc), ow = wife(oc), os = sharma(oc); learner(oc);
const ride = (p, x, z, o) => { if (p.skirt) p.skirt.visible = false; p.pose({ sit: 1, at: [x, .16, z], ...o }).shoes.forEach(q => q.parent.parent.visible = false); };
film({ shots: [
  [0, F, () => { clear(11); car.visible = true; n.pose({ at: [.42, 0, 2.3], yaw: -.5, mood: 'smile', brow: .6, look: [-.5, 0], r: [-.02, 1.16, .42], l: [.29, .74, .1] }); b.pose({ at: [-.5, 0, 2.3], yaw: .5, mood: 'smile', brow: .8, look: [.5, 0], l: [.05, 1.02, .38], r: [-.29, .72, .08] }); k.visible = true; k.position.set(...n.near(-.02, 1.23, .5)); }, c(0, 1.62, 6.9, 0, 1.7, 1.2, 46), undefined, [1.06, 1.04, 1.03, '#fdfcff', 1.75, 1.85]],
  [1, F, () => { clear(11.83); n.pose({ at: [.1, 0, .9], yaw: 0, mood: 0, brow: 1, look: [0, -.7], head: [.14, 0, .04], l: [.13, 1.14, .36], r: [-.13, 1.14, .36] }); e.visible = true; e.position.set(...n.near(0, 1.2, .44)); e.rotation.set(-.25, 0, 0); }, c(0, 1.7, 5.2, 0, 2.05, -.6, 48), undefined, [.8, 1.06, .86, '#c3d0ff', 1.3, 1.3]],
  [2, F, () => { clear(11.83); hand({ l: [.175, -.26, .02], r: [-.175, -.26, .02], thumb: [.05, .07, .05] }); f2.visible = true; e2.visible = false; f2.position.set(0, -.09, .0); f2.rotation.set(-.08, 0, 0); }, c(0, 1.7, 2.4, 0, 1.3, -1.5, 50), undefined, [.86, 1.05, .92, '#ffe0b0', 1.5, 1.4]],
  [3, O, () => { oc.position.set(0, 0, 1.2); O.open(1); ride(on, -.38, -.02, { l: [.15, 1.33, .44], r: [-.15, 1.33, .44], mood: 0, brow: 1, look: [.2, .1] }); ride(ow, .38, -.02, { mood: 'smile', look: [-.7, .1], head: [0, -.35, 0], l: [.12, .95, .4], r: [-.12, .95, .4] }); ride(os, 0, -1.0, { mood: 'smile', brow: .8, look: [-.3, .1], l: [.12, .95, .4], r: [-.12, .95, .4] }); }, c(0, 1.95, 7.6, 0, 1.5, 1.2, 41), undefined, [1.1, 1.03, 1.03, '#fff4dc', 1.9, 1.8]],
], subs: [], rooms: [F, O], end: 4 });
