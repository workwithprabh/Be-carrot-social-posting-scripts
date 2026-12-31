import { film, view, W } from '../flat.js';
import { grade } from '../cut.js';
import { papa, beti, adviser, oldcar, newcar, keys, FRONT as front, INSIDE as inside, HOME as home, burst } from './world.js';
const FRONT = front(), INSIDE = inside(), HOME = home(), cam = [540, 960, 1], bg = (x, c, img, far = .9, dx = 0) => view(x, c, far, x => x.drawImage(img, -(img.width - W) / 2 + dx, 0));
film({ shots: [
  [0, (x) => { bg(x, cam, FRONT); view(x, cam, 1, x => { oldcar(x, { at: [560, 1640], s: 1.08 }); papa(x, { at: [400, 1800], s: 1.02, turn: .7, tilt: .1, look: [.6, .8], mood: 0, brow: .9, specs: 'head', l: [150, -270], r: [-168, -250] }); }); grade(x, '#ffe2c4', .5, .55); }],
  [1, (x) => { const c = [560, 1130, 1.18]; bg(x, c, FRONT); view(x, c, 1, x => { oldcar(x, { at: [720, 1650], s: 1.16 }); papa(x, { at: [330, 1760], s: 1.02, turn: .75, tilt: .07, look: [.7, .3], mood: 'sad', brow: 1, specs: 'eyes', l: [150, -300] }); beti(x, { at: [890, 1850], s: 1.02, turn: -.7, mood: 0, look: [-.7, 0], brow: 1, l: [38, -280], r: [-34, -290] }); }); grade(x, '#ffe2c4', .5, .55); }],
  [2, (x) => { const c = [540, 1060, 1.05]; bg(x, c, INSIDE); view(x, c, 1, x => { adviser(x, { at: [540, 1760], s: 1.2, tilt: .04, look: [0, .8], mood: 'smile', brow: .6, r: [-74, -330], l: [70, -300], hold: x => { keys(x, { at: [-70, -332], s: .85, key: false }); keys(x, { at: [72, -302], s: .8, tag: false }); } }); }); grade(x, '#fff2dc', .45, .4); }],
  [3, (x) => { bg(x, cam, HOME); burst(x, 300, 260, 190, .45, '#ffc54a'); burst(x, 700, 190, 160, .3, '#ff7a66'); newcar(x, { at: [330, 1610], s: .88 }); beti(x, { at: [905, 1690], s: .86, turn: -.6, look: [-.7, 0], l: [34, -290], r: [-34, -290] }); papa(x, { at: [660, 1840], s: .98, turn: -.8, step: .6, look: [-.8, 0], brow: .8, specs: 'eyes', r: [-190, -300] }); grade(x, '#e6d6f4', .5, .6); }],
], subs: [], end: 4 });
