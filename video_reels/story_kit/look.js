// The film look for narrated stories: one scene, people who can sit and hold things, shots, colour, soft shadows, subtitles.
import { track, vnoise } from './paper/lib.js';
import { THREE, HAIR, clamp, ease, ramp, toon, flat, add, box, ball, cyl, limb, paint, person, stage } from './kit.js';
await Promise.all([document.fonts.load('800 20px Jakarta'), document.fonts.load('700 20px Jakarta')]); // signs are painted once, so the font must be there
export const V = (...a) => new THREE.Vector3(...a), P2 = Math.PI / 2, wave = Math.sin;
export const R = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); }; // same "random" on every render
export const mix = (a, b, k) => a + (b - a) * k, mix3 = (a, b, k) => a.map((x, i) => mix(x, b[i], k));
export const cam = new THREE.PerspectiveCamera(45, 1080 / 1920, .05, 60);
const scene = new THREE.Scene(), $ = id => document.getElementById(id);
const hemi = new THREE.HemisphereLight('#fff6e4', '#8d86a8', 2), sun = new THREE.DirectionalLight('#fff', 1.5); scene.add(cam, hemi, sun);
export const set = () => { const g = new THREE.Group(); scene.add(g); return g; };
export const group = p => { const g = new THREE.Group(); p.add(g); return g; };
export const quad = (p, w, h, tex, pos, o) => add(p, new THREE.PlaneGeometry(w, h), flat('#fff', { map: tex, transparent: true }), pos, { noInk: true, ...o });

/* ---------- people: hands and knees are placed again on every frame. Hand places are measured from the person ---------- */
const UP = V(0, 1, 0), lay = (m, a, b) => { const d = b.clone().sub(a); m.position.copy(a).addScaledVector(d, .5); m.scale.y = d.length(); m.quaternion.setFromUnitVectors(UP, d.normalize()); };
export const put = (parent, o) => {
  const p = person(parent, { arms: [], openFace: true, eyes: 1.28, ...o }), mouth = p.head.children.at(-1), hairTop = p.head.children[3], T = toon(o.top), L = toon(o.legs);
  p.g.children.slice(0, 4).forEach(m => p.g.remove(m)); // the kit's straight legs
  const legs = [-1, 1].map(s => { const hip = group(p.g), id = { id: s < 0 ? .21 : .29 }; hip.position.set(s * .1, .75, 0); const a = limb(hip, [0, .02, 0], [0, -.34, 0], .087, L), knee = group(hip); knee.position.y = -.34; const b = limb(knee, [0, 0, 0], [0, -.29, 0], .08, L); a.userData.id = b.userData.id = id.id; const shoe = box(knee, [.13, .09, .27], o.shoe || '#4b3426', [0, -.355, .05]); return { hip, knee, shoe }; });
  p.shoes = legs.map(l => l.shoe);
  p.sit = (k, step = 0) => legs.forEach((l, i) => { l.hip.rotation.x = -1.5 * k + (i ? -1 : 1) * step; l.knee.rotation.x = 1.45 * k + Math.max(0, (i ? 1 : -1) * step) * 1.1; });
  const arms = Object.fromEntries([['r', -1], ['l', 1]].map(([k, s]) => {
    const id = { id: s < 0 ? .37 : .52 }, bar = r => cyl(p.g, r, r, 1, T, [0, 0, 0], id), sh = V(s * .25, 1.2, 0); ball(p.g, .07, T, sh.toArray(), id);
    const parts = [bar(.07), bar(.062), ball(p.g, .067, T, [0, 0, 0], id), ball(p.g, .07, o.skin, [0, 0, 0])];
    return [k, h => { const half = h.distanceTo(sh) / 2, bend = Math.sqrt(Math.max(0, .29 ** 2 - half ** 2)), e = h.clone().add(sh).multiplyScalar(.5).add(V(s * bend * .75, -bend * .65, 0)); lay(parts[0], sh, e); lay(parts[1], e, h); parts[2].position.copy(e); parts[3].position.copy(h); }];
  }));
  p.hand = (k, at) => arms[k](V(...(at || [(k === 'l' ? 1 : -1) * .29, .72, .08])));
  hairTop.position.set(0, .176, -.115); ball(p.head, .182, o.hair, [0, .035, -.066], { id: HAIR }); // hair back and up, so there is a forehead, and down to the neck
  p.head.children.filter(m => m.geometry.parameters.depth === .03).forEach(b => { b.position.z = .134; b.scale.set(.8, .65, .8); b.rotation.x = -.35; });
  const arc = {}; for (const [m, r, y, tilt, z, w] of [['smile', .055, -.095, .25, Math.PI, .011], ['sad', .034, -.135, -.25, 0, .007]]) arc[m] = add(p.head, new THREE.TorusGeometry(r, w, 8, 24, Math.PI), flat('#3a1518'), [0, y, .152], { rot: [tilt, 0, z], noInk: true });
  p.mood = m => { mouth.visible = !m; for (const k in arc) arc[k].visible = k === m; };
  p.head.traverse(m => m.userData.face = true);
  p.tears = [-1, 1].map(s => ball(p.head, .021, flat('#8fdcff'), [s * .075, -.045, .172], { scale: [.62, 1.2, .6] })); p.tears.forEach(t => t.visible = false);
  p.near = (x, y, z) => p.g.localToWorld(V(x, y, z)).toArray(); p.to = a => p.g.worldToLocal(V(...a)).toArray();
  // everything about one person on one frame
  p.pose = ({ at = [0, 0, 0], yaw = 0, sit = 0, step = 0, look = [0, 0], brow = .1, mood, talk = 0, head = [0, 0, 0], l, r, lean = 0, cry = 0, shut = false }) => {
    p.g.visible = true; p.g.position.set(at[0], at[1] - .3 * sit, at[2]); p.g.rotation.set(lean, yaw, 0, 'YXZ'); p.sit(sit, step); p.look(...look); p.brow(brow); p.shut(shut); p.mood(mood); p.talk(talk); p.head.rotation.set(...head); p.hand('l', l); p.hand('r', r);
    p.tears.forEach((d, i) => { d.visible = cry > 0; d.position.y = -.03 - .07 * ((cry + i * .4) % 1); }); p.g.updateWorldMatrix(true, true); return p;
  };
  return p;
};

/* ---------- through his eyes: two arms fixed to the camera. Places are measured from a point in front of the eyes ---------- */
// where the hero looks. keys: [time, from x,y,z, look x,y,z, lens]; at() turns key times into film time; the head is never quite still; walk(t) 0..1 adds steps
export const gaze = (at, keys, walk = () => 0, pace = 5.6) => { const path = track(keys.map(([t, ...c]) => [at(t), c])); return t => { const c = path(t), w = walk(t), n = (a, f) => vnoise(t * f + a) - .5; c[0] += .012 * w * wave(t * pace); c[1] += .022 * w * Math.abs(wave(t * pace)) + .008 * n(3, 1.1); c[3] += .035 * n(9, .9); c[4] += .03 * n(20, .8) + .012 * w * wave(t * pace * 2); return c; }; };
export const me = group(cam);
export function mine({ sleeve, cuff, skin }) { // hands({ l, r }) puts his hands somewhere; things he holds are children of `me`
  const arms = [['l', 1], ['r', -1]].map(([k, s]) => { const id = { id: s > 0 ? .71 : .77 }; return [k, s, cyl(me, .056, .06, 1, sleeve, [0, 0, 0]), cyl(me, .06, .06, 1, cuff, [0, 0, 0]), ball(me, .053, skin, [0, 0, 0], id), cyl(me, .017, .017, 1, skin, [0, 0, 0], id), ball(me, .017, skin, [0, 0, 0], id)]; });
  return ({ l = [.105, -.345, .03], r = [-.105, -.345, .03], at = [0, 0, 0], roll = 0, thumb = [.06, .034, .056] }) => {
    me.visible = true; me.position.set(at[0], .03 + at[1], at[2] - .5 / Math.tan(cam.fov * Math.PI / 360)); me.rotation.z = roll; // same size on screen for every lens
    for (const [k, s, arm, cf, hand, th, tip] of arms) { const h = V(...(k === 'l' ? l : r)), from = V(s * .42, -.68, .3), d = from.clone().sub(h).normalize(), a = h.clone().addScaledVector(d, .06), b = h.clone().addScaledVector(d, .1), t0 = h.clone().add(V(-s * .02, .02, .035)), t1 = h.clone().add(V(-s * thumb[0], thumb[1], thumb[2])); lay(arm, b, from); lay(cf, a, b); hand.position.copy(h); lay(th, t0, t1); tip.position.copy(t1); }
  };
}

/* ---------- colour: saturation, contrast, brightness, then light: sun colour, sun, sky ---------- */
export const DAY = [1.05, 1.04, 1, '#fff0d6', 2, 1.75], DULL = [.78, 1.05, .97, '#fff0d6', 1.9, 1.7], HOME = [1, 1.04, 1.02, '#ffd9a6', 1.6, 1.7], NIGHT = [.88, 1.06, .96, '#ffc078', 1.6, 1.1], RAIN = [.76, 1.06, .97, '#cfe0ff', 1.2, 1.45], OFFICE = [.72, 1.04, 1.04, '#e8f0ff', 1.5, 1.7], MORNING = [1.12, 1.03, 1.03, '#ffe2ae', 2.2, 1.7];

// shots: [from, room, what moves, camera [x,y,z, look x,y,z, lens] at the start, at the end, colour, colour at the end, seconds of soft change from the shot before]; the first camera can also be a function of time   subs: [from, to, html]   card: [from, to]
export function film({ shots, subs, rooms, end, card = [0, 0], lens = .16 }) {
  const st = stage($('c'), 1080, 1920), tint = new THREE.Color();
  st.renderer.shadowMap.enabled = true; st.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  sun.castShadow = true; sun.position.set(2.6, 4.4, 4.2); sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0012; sun.shadow.normalBias = .02; Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: .5, far: 14 });
  for (const g of rooms) g.traverse(m => { if (!m.isMesh || m.material.transparent) return; const s = m.geometry.parameters; m.receiveShadow = !m.userData.face && m.userData.id !== HAIR; /* clean faces */ m.castShadow = !(s.width > 3 || s.depth > 3 || s.height > 2.5); }); // people and props drop shadows, walls only catch them
  const before = $('c').cloneNode(), pen = before.getContext('2d'); before.id = 'before'; before.width = 1080; before.height = 1920; before.style.cssText = 'position:absolute;inset:0;width:1080px;height:1920px'; $('c').after(before);
  const shoot = (i, t) => {
    const [from, room, act, a, z = a, g0, g1 = g0] = shots[i], to = shots[i + 1]?.[0] ?? end, k = clamp((t - from) / (to - from));
    const c = a.call ? a(t) : mix3(a, z, ease(k)), h = .006; cam.position.set(c[0] + h * wave(t * 1.9), c[1] + h * wave(t * 2.7 + 1), c[2]); cam.lookAt(c[3], c[4], c[5]); cam.fov = c[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    rooms.forEach(r => r.visible = r === room); me.visible = false; act(t, k); // after the camera, so that hands can reach from it
    const w = ramp(k, .3, .75), g = n => mix(g0[n], g1[n], w); sun.color.set(g0[3]).lerp(tint.set(g1[3]), w); sun.intensity = g(4); hemi.intensity = g(5);
    st.uniforms.vig.value = .42; st.uniforms.lens.value = lens; $('c').style.filter = `saturate(${g(0)}) contrast(${g(1)}) brightness(${g(2)})`;
    st.draw(scene, cam);
  };
  window.render = t => {
    const i = Math.max(0, shots.findLastIndex(s => t >= s[0])), soft = shots[i][7] || 0, k = soft && i ? clamp((t - shots[i][0]) / soft) : 1;
    if (k < 1) { shoot(i - 1, t); pen.drawImage($('c'), 0, 0, 1080, 1920); before.style.filter = $('c').style.filter; }
    before.style.opacity = 1 - ease(k); shoot(i, t);
    $('sub').innerHTML = subs.find(s => t >= s[0] && t < s[1])?.[2] || '';
    const on = t >= card[0] && t < card[1], q = ramp(t, card[0], card[0] + .3); $('card').style.display = on ? 'block' : 'none'; $('card').style.opacity = q; $('card').style.transform = `translateY(${40 * (1 - q)}px)`;
  };
}
