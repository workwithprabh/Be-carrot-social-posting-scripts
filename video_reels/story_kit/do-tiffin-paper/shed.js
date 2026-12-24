// Test of the paper look: the shed scene (film seconds 51.5 to 65.6). The page's t starts at 0.
import * as THREE from 'three';
import { Pipe } from '../paper/post.js';
import { stage, aim } from '../paper/stage.js';
import { sheet, skyPanel, paint, tex } from '../paper/paper.js';
import { ss, seg, lerp, mulberry, vnoise, track, eo } from '../paper/lib.js';
import { person, tiffin, piece, reach, curve, CM } from '../paper/people.js';
import LIPS from '../do-tiffin/lips.js';
const FROM = 51.5, r = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: false, preserveDrawingBuffer: true });
r.setPixelRatio(1); r.setSize(1080, 1920, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.VSMShadowMap; r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace;
const pipe = new Pipe(r, 1080, 1920, 1);
const S = stage({ light: [.02, .16, -.12], lightR: .2, lightCol: '#bfc4c8', key: .85, keyCol: '#e6e6e4', keyPos: [-.12, .6, .36], keyTarget: [0, .08, -.06], keyAngle: .8, amb: .2, ambCol: '#aeb4bd', floor: .3, shadowR: 8 }), { U } = S;
S.key.shadow.mapSize.set(1024, 1024);
// scenery: cream far away, black in front
S.add(skyPanel({ w: 1, h: 1, y: .1, z: -.15, stops: [[0, '#3b3e42'], [.42, '#7e8285'], [.62, '#c6c3b8'], [.7, '#aaa8a0']], gain: .8 }));
const layer = (z, trans, col, draw, o = {}) => S.add(sheet({ U, w: .62, h: .66, y: .1, z, trans, ppm: 3000, ...o, draw: x => { x.save(); x.scale(CM, CM); x.translate(0, -100); x.fillStyle = x.strokeStyle = col; x.lineCap = 'round'; draw(x); x.restore(); }, glowDraw: o.glowDraw && (x => { x.save(); x.scale(CM, CM); x.translate(0, -100); x.fillStyle = '#fff'; o.glowDraw(x); x.restore(); }) }));
const blocks = [[-150, 62, 200], [-84, 50, 262], [-30, 58, 178], [36, 52, 238], [92, 66, 196], [160, 54, 250]], win = (x, lit) => { const R = mulberry(4); for (const [bx, w, h] of blocks) for (let y = 92; y < h - 12; y += 17) for (let u = bx - w / 2 + 7; u < bx + w / 2 - 10; u += 13) { const on = R() < .13; if (on === lit) x.fillRect(u, y, 6, 8.5); } };
layer(-.13, .62, '#84868a', x => { for (const [bx, w, h] of blocks) { x.fillRect(bx - w / 2, -200, w, 200 + h); x.fillRect(bx - 8, h - 1, 13, 10); } x.fillRect(-320, -240, 640, 300); x.globalCompositeOperation = 'destination-out'; x.globalAlpha = .45; win(x, false); }, { glow: 1.1, glowCol: '#ffe3ae', glowDraw: x => win(x, true) });
const tree = (x, tx, h, s, seed) => { const R = mulberry(seed); x.beginPath(); x.moveTo(tx - 5 * s, -60); x.quadraticCurveTo(tx - 2 * s, h * .5, tx - 3 * s, h); x.lineTo(tx + 3 * s, h); x.quadraticCurveTo(tx + 3 * s, h * .5, tx + 6 * s, -60); x.fill(); for (let i = 0; i < 46; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * 44 * s, cx = tx + Math.cos(a) * d * 1.15, cy = h + 22 * s + Math.sin(a) * d * .8; x.beginPath(); for (let k = 0; k <= 14; k++) { const b = k / 14 * 6.283, q = (9 + 6 * R()) * s; x.lineTo(cx + Math.cos(b) * q, cy + Math.sin(b) * q); } x.fill(); } };
layer(-.112, .36, '#54575b', x => { x.fillRect(-320, -240, 640, 268); tree(x, -104, 116, 1.2, 3); tree(x, 128, 132, 1.3, 8); tree(x, 22, 74, .8, 5); });
layer(-.092, .16, '#303234', x => { x.fillRect(-320, -240, 640, 248); tree(x, -150, 128, 1.35, 11); tree(x, 158, 118, 1.4, 14); for (let i = 0; i < 60; i++) { const R = mulberry(i + 40), u = -310 + i * 10.6; x.beginPath(); x.arc(u, 10 + R() * 6, 9 + R() * 7, 0, 7); x.fill(); } });
layer(-.066, .03, '#181818', x => { x.fillRect(-320, -240, 640, 238); for (const u of [-104, 104]) { x.fillRect(u - 4, -10, 8, 238); x.beginPath(); x.moveTo(u, 196); x.lineTo(u - Math.sign(u) * 30, 226); x.lineWidth = 4; x.stroke(); } x.beginPath(); x.moveTo(-140, 214); x.lineTo(0, 262); x.lineTo(140, 214); x.lineTo(140, 224); x.lineTo(0, 274); x.lineTo(-140, 224); x.fill(); x.fillRect(-114, 219, 228, 6); for (let u = -80; u <= 80; u += 20) x.fillRect(u - 1.4, 222, 2.8, 48 - Math.abs(u) * .34); });
// a bench from the side
S.add(sheet({ U, w: .16, h: .11, x: -.052, y: .05, z: -.0505, trans: .02, ppm: 5000, draw: x => { x.scale(CM, CM); x.translate(52, -50); x.fillStyle = '#2f261c'; x.fillRect(-86, 36, 66, 6); x.fillRect(-82, 0, 5, 38); x.fillRect(-29, 0, 5, 38); x.save(); x.translate(-83, 38); x.rotate(.1); x.fillRect(-2, 0, 5, 56); x.fillRect(-4, 44, 9, 10); x.fillRect(-4, 26, 9, 10); x.restore(); } }));
// wet ground in front, with grass: also the quiet place for the words
layer(.004, 0, '#0f0d0b', x => { const R = mulberry(9); x.beginPath(); x.moveTo(-320, -240); x.lineTo(-320, -16); for (let u = -320; u <= 320; u += 8) x.lineTo(u, -17 + 3 * Math.sin(u * .05)); x.lineTo(320, -240); x.fill(); for (let i = 0; i < 230; i++) { const u = -200 + R() * 400, e = Math.min(1, Math.max(0, (Math.abs(u) - 34) / 60)), h = 4 + e * 22 * R(); x.beginPath(); x.moveTo(u - 1.2, -20); x.quadraticCurveTo(u, -12, u + (R() - .5) * 9, -16 + h); x.quadraticCurveTo(u + 1, -12, u + 1.4, -20); x.fill(); } }, { shadow: false, finish: { rim: .16, under: 0 } });
const shine = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.05, .085), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { k: { value: 0 }, t: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float k,t;void main(){vec2 p=u*2.-1.;p.x+=.18*sin(p.y*22.+t*3.)*(1.-u.y);float a=exp(-p.x*p.x*7.)*smoothstep(0.,.95,u.y)*(1.-smoothstep(.95,1.,u.y))*(.65+.35*sin(p.y*46.+t*4.));gl_FragColor=vec4(vec3(1.,.6,.12)*a*k,1.);}' })); m.position.set(0, -.066, .006); m.renderOrder = 9; S.add(m); return m; });
// rain: thin cream slips, behind the shed and in front of it at the sides
const N = 230, drops = new THREE.InstancedMesh(new THREE.PlaneGeometry(.00055, .016), new THREE.MeshBasicMaterial({ color: '#d9cfb8', transparent: true, opacity: .42, depthWrite: false }), N), M = new THREE.Matrix4(); drops.frustumCulled = false; S.add(drops);
function rain(t) { const R = mulberry(21); for (let i = 0; i < N; i++) { const front = i > 190, a = R(), b = R(), c = R(), y = .34 - ((b + t * (1.15 + .5 * c)) % 1) * .42; let x = (a - .5) * .5; if (front) x = Math.sign(a - .5) * (.108 + .1 * Math.abs(a - .5)); M.makeRotationZ(-.06).setPosition(x + (y - .1) * .06, y, front ? -.01 : -.07 - .03 * c); drops.setMatrixAt(i, M); } drops.instanceMatrix.needsUpdate = true; }
// the two of them
const papa = person(U, 'papa', { skin: '#8a5b3c', shirt: '#cbbd9d', trousers: '#2b2620' }), rohan = person(U, 'rohan', { skin: '#8f5f3e', shirt: '#7f8a96', trousers: '#221e1a' }), T1 = tiffin(U), T2 = tiffin(U);
papa.position.set(-.062, .05, -.046); papa.add(T1); T1.position.set(.033, .0085, .0032); S.add(papa); S.add(rohan); rohan.scale.x = -1; rohan.add(T2);
S.scene.traverse(o => { if (o.isMesh && o.parent !== S.scene) S.layers.push(o); });

const cam = track([[0, [0, .105, .93, 0, .086, -.05]], [3.4, [0, .108, .84, 0, .088, -.05]], [7.2, [-.003, .118, .68, -.003, .094, -.05]], [9.3, [-.002, .128, .605, -.002, .101, -.05]], [10.6, [-.008, .132, .55, -.008, .106, -.05]], [14.1, [-.034, .138, .4, -.034, .114, -.05]]]);
const lit = (t, a, b) => ss(seg(t, a, b)), lips = t => { const i = Math.max(0, (t + FROM - .3) * 30); return +(LIPS[Math.floor(i)] || 0) / 9; };
function R(t) {
  // Papa: a dark, bent shape with a covered tiffin. The light and his face come up in the silence
  const look = lit(t, 7.85, 8.6), fear = lit(t, 8.3, 8.8), down = lit(t, 11.2, 12.6), br = .5 * Math.sin(t * 2.1);
  papa.torso.rotation.z = lerp(-.24, -.02, look) - .1 * down + br * .008; papa.neck.rotation.z = lerp(-.5, .16, look) - .42 * down;
  papa.legs[0].hip.rotation.z = papa.legs[1].hip.rotation.z = 1.5; for (const l of papa.legs) { l.shin.rotation.z = -1.56; l.foot.rotation.z = .06; } papa.legs[0].hip.rotation.z = 1.42;
  reach(papa, 1, 23, 13); reach(papa, 0, 41, 17); papa.face({ brow: lerp(0, .75, fear), wide: fear * (1 - .6 * down) - (t % 3.1 < .1 ? 1.5 : 0), look: 1 }); papa.shade(lerp(.1, 1, lit(t, 8.1, 9.1))); T1.lit(lerp(.1, 1, lit(t, 8.5, 9.4)) * (1 + .03 * Math.sin(t * 7.3) * Math.sin(t * 3.1)));
  // Rohan: walks in with his light, slows down, stops
  const w = eo(seg(t, -.8, 3.1)), near = ss(seg(t, 4.6, 6.6)), back = lit(t, 9.0, 9.5), x = lerp(.175, .078, w) - .024 * near + .008 * back, ph = (.175 - x) / .034 * Math.PI, mv = Math.min(1, (1 - w) * 6) + Math.sin(near * Math.PI) * .8, sw = Math.sin(ph) * .42 * Math.min(1, mv);
  rohan.position.set(x, .085 + .0012 * Math.abs(Math.sin(ph)) * mv, -.034); rohan.torso.rotation.z = -.05 * mv + .07 * back;
  rohan.legs[0].hip.rotation.z = sw; rohan.legs[1].hip.rotation.z = -sw; rohan.legs[0].shin.rotation.z = -Math.max(0, -Math.cos(ph)) * .55 * mv; rohan.legs[1].shin.rotation.z = -Math.max(0, Math.cos(ph)) * .55 * mv; rohan.legs.forEach((l, i) => l.foot.rotation.z = -l.hip.rotation.z - l.shin.rotation.z);
  const hx = 25 + 2 * Math.sin(ph) * mv, hy = lerp(20, 27, near) - 5 * back; reach(rohan, 1, hx, hy); reach(rohan, 0, hx - 1, hy + .5); T2.position.set((hx + 1) * CM, (hy - 42) * CM, .0055); T2.rotation.z = .06 * Math.sin(t * 5) * mv + .12 * Math.sin((t - 9) * 9) * Math.exp(-Math.max(0, t - 9) * 2.5) * (t > 9 ? 1 : 0); T2.lit(lerp(.85, 1.15, near));
  rohan.neck.rotation.z = -.16 * near + .06 * back; rohan.face({ brow: lerp(.1, .85, lit(t, 8.7, 9)), wide: lit(t, 8.7, 9) - (t % 2.7 < .1 ? 1.4 : 0), look: 1 });
  shine[0].position.x = papa.position.x + .033; shine[0].material.uniforms.k.value = .34 * lerp(.08, 1, lit(t, 8.5, 9.4)); shine[1].position.x = x - .025; shine[1].material.uniforms.k.value = .4; shine.forEach(m => m.material.uniforms.t.value = t);
  rain(t); const p = cam(t); aim(S.cam, p, t, { hand: .0008 });
  U.uLit.value = lerp(1, .55, lit(t, 7.4, 9)); S.key.intensity = lerp(.85, .5, lit(t, 7.4, 9));
  pipe.shot(S.scene, S.cam, { focus: p[2] + .045, aper: lerp(4, 3, seg(t, 7, 9)), maxCoc: 7, bloom: { strength: .32, radius: .55, threshold: .9 } }, pipe.rtA);
  pipe.final({ vig: .5, contrast: .14, lift: [.002, .002, .002], gain: [1.01, 1, .98], expo: 1.12 });
  const s = SUBS.find(([a, b]) => t >= a && t < b); document.getElementById('sub').innerHTML = s ? s[2] : '';
}
const SUBS = [[51.74, 53.54, 'Wahan koi <b>pehle se</b><br>baitha tha.'], [53.58, 54.82, 'Press ki hui shirt.'], [54.86, 56.1, 'Haath mein <b>tiffin.</b>'], [56.14, 58.6, 'Rohan ko laga, koi<br>uske jaisa hi hoga.'], [60.3, 61.3, '<b>Papa.</b>'], [62.34, 65.35, 'Papa ki naukri <b>paanch mahine</b><br>pehle ja chuki thi.']].map(([a, b, s]) => [a - FROM, b - FROM, s]);
await document.fonts.ready; window.render = R;
