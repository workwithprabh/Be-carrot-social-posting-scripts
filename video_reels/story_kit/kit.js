// Cartoon story kit: toon shading, ink outlines, simple people, a head-like camera. Everything is a function of time.
import * as THREE from 'three';
export { THREE };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
export const outBack = x => { x = clamp(x); return 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2; };
export const ramp = (t, a, b) => ease((t - a) / (b - a));

const steps = new THREE.DataTexture(new Uint8Array([120, 190, 255]), 3, 1, THREE.RedFormat);
steps.minFilter = steps.magFilter = THREE.NearestFilter; steps.needsUpdate = true;
export const toon = (color, o = {}) => new THREE.MeshToonMaterial({ color, gradientMap: steps, ...o });
export const flat = (color, o = {}) => new THREE.MeshBasicMaterial({ color, ...o });

let nextId = 1; export const HAIR = .95;
export function add(parent, geo, mat, pos = [0, 0, 0], o = {}) {
  const m = new THREE.Mesh(geo, typeof mat === 'object' ? mat : toon(mat));
  m.position.set(...pos);
  if (o.rot) m.rotation.set(...o.rot);
  if (o.scale) m.scale.set(...[].concat(o.scale, o.scale, o.scale).slice(0, 3));
  m.userData.id = o.noInk ? 0 : o.id || (nextId++ * 0.137) % 0.8 + 0.1; // same id = no line between parts; HAIR = not even where they bend
 
  parent.add(m); return m;
}
export const box = (p, size, mat, pos, o) => add(p, new THREE.BoxGeometry(...size), mat, pos, o);
export const ball = (p, r, mat, pos, o) => add(p, new THREE.SphereGeometry(r, 28, 20), mat, pos, o);
export const cyl = (p, r1, r2, h, mat, pos, o) => add(p, new THREE.CylinderGeometry(r1, r2, h, 28), mat, pos, o);
export function limb(p, a, b, r, mat) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  const m = add(p, new THREE.CapsuleGeometry(r, d.length(), 6, 16), mat);
  m.position.copy(A).addScaledVector(d, .5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return m;
}
export function paint(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'), tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  tex.redraw = (...a) => { g.clearRect(0, 0, w, h); draw(g, w, h, ...a); tex.needsUpdate = true; };
  tex.redraw(); return tex;
}

// A person about 1.65 m tall, facing +z. Returns handles to animate: look(x,y), talk(0..1), brow(-1..1).
export function person(parent, { skin, top, legs, pos = [0, 0, 0], yaw = 0, hair = '#222', glasses, moustache, balding, muffler, arms, openFace, eyes = 1 }) {
  const g = new THREE.Group(); g.position.set(...pos); g.rotation.y = yaw; parent.add(g);
  const S = toon(skin), T = toon(top), L = toon(legs), H = toon(hair), W = toon('#fbfbf4'), K = flat('#15151d');
  for (const s of [-1, 1]) { limb(g, [s * .1, .14, 0], [s * .1, .72, 0], .085, L); box(g, [.13, .08, .26], '#6b4a34', [s * .1, .05, .05]); }
  add(g, new THREE.CapsuleGeometry(.215, .33, 8, 24), T, [0, 1.0, 0], { scale: [1, 1, .78] });
  for (const [a, b, c] of arms || [[[-.25, 1.2, 0], [-.33, .95, .03], [-.29, .72, .08]], [[.25, 1.2, 0], [.33, .95, .03], [.29, .72, .08]]]) {
    limb(g, a, b, .07, T); limb(g, b, c, .062, T); ball(g, .07, S, c);
  }
  cyl(g, .065, .075, .14, S, [0, 1.39, 0]);
  if (muffler) { add(g, new THREE.TorusGeometry(.115, .06, 14, 28), muffler, [0, 1.37, .01], { rot: [Math.PI / 2, 0, 0] }); box(g, [.1, .22, .05], muffler, [.09, 1.24, .185], { rot: [.08, 0, .06] }); }
  const head = new THREE.Group(); head.position.set(0, 1.62, 0); g.add(head);
  ball(head, .18, S, [0, 0, 0], { scale: [.95, 1.12, .95] });
  for (const s of [-1, 1]) ball(head, .045, S, [s * .175, -.01, 0]);
  if (balding) for (const s of [-1, 1]) ball(head, .075, H, [s * .145, .03, -.06], { scale: [.7, 1.2, 1.3] });
  else ball(head, .19, H, openFace ? [0, .1, -.06] : [0, .055, -.03], { id: HAIR }); // openFace: hair back, thick brows, so the face can act
  const pupils = [], brows = [], whites = [], ex = .068 * (.3 + .7 * eyes); // eyes: 1.4 = big round cartoon eyes
  for (const s of [-1, 1]) {
    whites.push(ball(head, .062 * eyes, W, [s * ex, .025, .135], { scale: [1, 1.1, .7] }));
    pupils.push(ball(head, .022 * (.4 + .6 * eyes), K, [s * ex, .025, .182], { noInk: true, scale: [1, 1, .4] }));
    brows.push(box(head, openFace ? [.1, .032, .03] : [.085, .02, .02], H, [s * ex, .125, .16]));
    if (glasses) add(head, new THREE.TorusGeometry(.069 * eyes, .009 / eyes, 10, 32), K, [s * ex * 1.07, .025, .182]);
  }
  if (glasses) box(head, [.03, .01, .01], K, [0, .03, .185]);
  ball(head, .03, S, [0, -.035, .185], { scale: [.9, 1.1, 1] });
  if (moustache) for (const s of [-1, 1]) add(head, new THREE.CapsuleGeometry(.019, .05, 6, 12), H, [s * .036, -.072, .178], { rot: [0, s * .3, s * 1.25] });
  const mouth = ball(head, .035, flat('#3a1518'), [0, -.112, .15], { scale: [1.1, .2, .5] });
  return {
    g, head,
    look: (x, y) => pupils.forEach((p, i) => p.position.set((i ? 1 : -1) * ex + x * .026 * eyes, .025 + y * .03 * eyes, .138 + .0434 * eyes * Math.sqrt(Math.max(.2, 1 - (x * x + y * y) * .2)))),
    shut: on => { for (const w of whites) { w.scale.y = on ? .06 : eyes > 1 ? 1 : 1.1; w.scale.x = on ? .8 : 1; } pupils.forEach(p => p.visible = !on); },
    talk: a => mouth.scale.set(1.1 - a * .25, .2 + a * .75, .5),
    brow: a => brows.forEach((b, i) => { b.position.y = .125 + (eyes - 1) * .09 + a * .025; b.rotation.z = (i ? -1 : 1) * a * .25; }),
  };
}

// Two passes (colour, then normals + object id), then ink lines, slight lens curve and vignette.
export function stage(canvas, W, H, ss = 1) {
  const r = new THREE.WebGLRenderer({ canvas, preserveDrawingBuffer: true });
  r.setSize(W * ss, H * ss, false);
  const w = Math.round(W * ss * 1.12), h = Math.round(H * ss * 1.12);
  const col = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 });
  const ids = new THREE.WebGLRenderTarget(w, h, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, type: THREE.HalfFloatType });
  const idMat = new Map();
  const mat = new THREE.ShaderMaterial({
    uniforms: { a: { value: col.texture }, b: { value: ids.texture }, px: { value: new THREE.Vector2(1 / w, 1 / h) }, lw: { value: 1.35 * ss }, vig: { value: .35 }, lens: { value: .16 }, dark: { value: 0 } },
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 u;uniform sampler2D a,b;uniform vec2 px;uniform float lw,vig,lens,dark;
      float e(vec2 p,vec2 d){vec4 x=texture2D(b,p-d),y=texture2D(b,p+d);if(min(x.z,y.z)<.05||min(x.z,y.z)>.93)return 0.;
        float far=1.-smoothstep(3.,9.,min(x.w,y.w))*.45;
        return max(step(.02,abs(x.z-y.z)),smoothstep(.35,.7,distance(x.xy,y.xy)))*far;}
      void main(){vec2 c=u-.5;c*=.9612/(1.+.5*lens)*(1.+lens*dot(c,c));vec2 p=c+.5;float k=0.;
        for(int i=0;i<4;i++){float an=float(i)*.785;vec2 d=vec2(cos(an),sin(an))*px;k+=.5*e(p,d*lw)+.5*e(p,d*lw*.5);}
        k=clamp(k*.55,0.,1.);vec3 q=mix(texture2D(a,p).rgb,vec3(.004,.004,.012),k);
        q*=1.-vig*smoothstep(.25,.75,length(c));q*=1.-dark;
        q=mix(q*12.92,1.055*pow(max(q,vec3(.0001)),vec3(1./2.4))-.055,step(.0031308,q));gl_FragColor=vec4(q,1.);}`,
  });
  const quad = new THREE.Scene(); quad.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
  const flatCam = new THREE.Camera();
  return {
    uniforms: mat.uniforms, renderer: r,
    draw(scene, cam) {
      r.setRenderTarget(col); r.render(scene, cam);
      const old = [], bg = scene.background; scene.background = null;
      scene.traverse(m => {
        if (!m.isMesh) return; old.push([m, m.material, m.visible]);
        if (m.material.transparent) { m.visible = false; return; }
        if (!idMat.has(m)) idMat.set(m, new THREE.ShaderMaterial({
          uniforms: { id: { value: m.userData.id || 0 } }, side: m.material.side,
          vertexShader: 'varying vec3 n;varying float z;void main(){n=normalize(normalMatrix*normal);vec4 v=modelViewMatrix*vec4(position,1.);z=-v.z;gl_Position=projectionMatrix*v;}',
          fragmentShader: 'varying vec3 n;varying float z;uniform float id;void main(){gl_FragColor=vec4(normalize(n).xy,id,z);}',
        }));
        m.material = idMat.get(m);
      });
      r.setClearColor(0, 0); r.setRenderTarget(ids); r.clear(); r.render(scene, cam);
      old.forEach(([m, a, v]) => { m.material = a; m.visible = v; }); scene.background = bg;
      r.setRenderTarget(null); r.render(quad, flatCam);
    },
  };
}

// Camera keys: [time, x, y, z, yaw, pitch] in metres and degrees. Moves ease in and out; a tiny drift keeps it alive.
export function camAt(keys, t, drift = 1) {
  let i = 0; while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1], k = ramp(t, a[0], b[0]), v = a.map((x, j) => x + (b[j] - x) * k);
  v[4] += drift * (Math.sin(t * 1.3) * .5 + Math.sin(t * 2.9) * .2); v[5] += drift * (Math.sin(t * 1.7 + 1) * .4 + Math.sin(t * 3.7) * .15);
  return v;
}
