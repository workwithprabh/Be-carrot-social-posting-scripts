import { film, view, W } from '../flat.js';
import { boil } from '../ink.js';
import { aman, kamal, maa, horn, suv, lamps, table, gate, fog, tone, BAY, VILLAGE } from './world.js';
const page = (x, c, img, far) => view(x, c, far, x => x.drawImage(img, -(img.width - W) / 2, 0));
film({ shots: [
  [0, (x, t) => { boil(t); const c = [540, 960, 1]; page(x, c, BAY, .9); kamal(x, { at: [320, 1800], s: 1.0, turn: .5, tilt: .08, mood: 'sad', brow: 1, look: [.5, .7], l: [70, -430], r: [-80, -430] }); aman(x, { at: [770, 1800], s: 1.0, turn: -.6, mood: 0, talk: .5, brow: .7, look: [-.6, .2], l: [60, -440], r: [-120, -450] }); table(x, { at: [540, 1530] }); horn(x, { at: [330, 1400], old: true }); horn(x, { at: [650, 1400] }); }],
  [1, (x, t) => { boil(t); const c = [540, 1010, 1.17]; page(x, c, BAY, .8); view(x, c, 1, x => { table(x, { at: [540, 1530] }); horn(x, { at: [300, 1370], s: 1.3, old: true }); horn(x, { at: [660, 1370], s: 1.3 }); }); }],
  [2, (x, t) => { boil(t); const c = [540, 960, 1]; page(x, c, VILLAGE, .9); suv(x, { at: [640, 1480], s: .74 }); fog(x, t, .8); x.save(); x.translate(640, 1480); x.scale(.74, .74); lamps(x, 1); x.restore(); x.save(); x.translate(-160, 0); gate(x, 1); x.restore(); tone(x, '#c9cdea', .55); maa(x, { at: [330, 1790], s: 1.0, turn: .55, tilt: -.05, mood: 'smile', brow: .7, shut: true, l: [40, -470], r: [-34, -466] }); fog(x, t + 9, .25); }],
], subs: [], end: 3 });
