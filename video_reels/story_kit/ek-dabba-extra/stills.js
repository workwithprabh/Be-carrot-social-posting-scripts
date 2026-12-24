import { V, P2, wave, film, me, mine, put, DAY, HOME, OFFICE } from '../look.js';
import { raju, guddi, advisor, santa, gift, extra, DRAWING, cap, front, bay, boot, suv, CAR, TAG } from './world.js';
import { quad } from '../look.js'; import { box } from '../kit.js';
const c = (...a) => a, A = front(), car = suv(A, CAR, true), r = raju(A), a = advisor(A), k = guddi(A), s = santa(A); car.position.set(-.2, 0, -.75); car.rotation.y = .8;
const B = bay(), car2 = suv(B, CAR), b2 = advisor(B), dr = box(B, [.5, .38, .01], '#fffdf4', [0, 0, 0]); quad(dr, .49, .37, DRAWING, [0, 0, .008]); car2.position.set(0, .0, -1.6); car2.rotation.y = .12;
const C = boot(), hands = mine({ sleeve: '#7d2a3a', cuff: '#5e1d2a', skin: '#b97f52' }), e = extra(me); 
e.scale.setScalar(.62);
film({ shots: [
  [0, A, () => { TAG.redraw?.(0); r.pose({ at: [1.1, 0, 1.75], yaw: -.15, mood: 'smile', brow: .5, r: [-.3, 1.4, .2] }); k.pose({ at: [.55, 0, 2.05], yaw: 0, mood: 'smile', brow: .7, l: [.3, 1.5, .1], r: [-.3, 1.5, .1] }); a.pose({ at: [-.72, 0, 1.85], yaw: .15, mood: 'smile', brow: .5, l: [.12, 1.02, .3], r: [-.12, 1.02, .3] }); s.pose({ at: [-1.42, 0, 1.25], yaw: .3, mood: 'smile', r: [-.36, 1.5, .16] }); }, c(0, 1.6, 9.6, 0, 1.75, -1, 46), c(0, 1.6, 9.6, 0, 1.75, -1, 46), DAY],
  [1, C, () => { hands({ l: [.155, -.25, .06], r: [-.155, -.25, .06], thumb: [.05, .05, .05] }); e.visible = true; e.position.set(0, -.34, 0); e.rotation.set(.3, 0, 0); }, c(0, 1.75, 1.75, 0, 1.2, -.8, 56), c(0, 1.75, 1.75, 0, 1.2, -.8, 56), HOME],
  [2, B, () => { b2.pose({ at: [.45, 0, 1.75], yaw: -.3, look: [-.3, -.5], brow: 1, mood: 'smile', head: [.12, 0, .05], l: [.14, 1.12, .4], r: [-.16, 1.12, .4] }); dr.position.set(...b2.near(0, 1.18, .44)); dr.rotation.set(-.1, .05, .03); }, c(0, 1.65, 5.0, 0, 1.72, -1, 50), c(0, 1.65, 5.0, 0, 1.72, -1, 50), DAY],
], subs: [], rooms: [A, C, B], end: 3 });
