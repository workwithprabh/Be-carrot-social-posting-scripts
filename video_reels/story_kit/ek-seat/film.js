// "Ek Seat": film for Dee Emm Mahindra, Christmas 2026. Only the showroom shot so far (for the still); the rest follows once the voice is approved.
import { film, DAY } from '../look.js';
import { showroom, suv, advisor, phone } from './world.js';
const S = showroom(), car = suv(S), ad = advisor(S), ph = phone(S);
car.position.set(-.5, 0, -.75); car.rotation.y = .62;
function call(t) {
  ad.pose({ at: [1.28, 0, 1.0], yaw: -.22, look: [-.2, .05], brow: .5, mood: 'smile', head: [0, -.05, -.06], r: [-.25, 1.53, .1], l: [.24, 1.06, .26] });
  ph.position.set(...ad.near(-.205, 1.6, .07)); ph.rotation.set(0, ad.g.rotation.y + Math.PI / 2, .12);
}
film({ shots: [[0, S, call, [.05, 1.75, 9.3, .05, 1.95, -1, 46], undefined, DAY]], subs: [], rooms: [S], end: 4, lens: .2 });
