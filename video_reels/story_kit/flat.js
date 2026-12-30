// The 2D film loop for the two hand-made looks (cut paper: cut.js, ink sketch: ink.js). Same contract as look.js: window.render(t), subtitles and end card in film.html.
export const W = 1080, H = 1920, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = x => { x = clamp(x); return x * x * (3 - 2 * x); }, ramp = (t, a, b) => ease((t - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k, wave = Math.sin;
export const rnd = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); }; // the same "random" on every render
export const noise = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return mix(rnd(i), rnd(i + 1), u); };
export const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
export const picture = async src => { const i = new Image(); i.src = src; await i.decode(); return i; };
export const tint = (img, col) => { const c = canvas(img.width, img.height), x = c.getContext('2d'); x.drawImage(img, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); return c; };
export const smooth = (p, closed = true, step = 6) => { // a soft curve through the points, as many short steps
  const n = p.length, out = [], at = i => closed ? p[(i + n) % n] : p[clamp(i, 0, n - 1)]; for (let i = 0; i < (closed ? n : n - 1); i++) { const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; for (let j = 0; j < step; j++) { const u = j / step, f = k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3); out.push([f(0), f(1)]); } } if (!closed) out.push(p[n - 1]); return out; };
export const oval = (x, y, rx, ry = rx, n = 28, rot = 0) => [...Array(n)].map((_, i) => { const a = i / n * 2 * Math.PI, u = rx * Math.cos(a), v = ry * Math.sin(a); return [x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot)]; });
export const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const view = (x, [cx, cy, z, tilt = 0], far = 1, draw) => { x.save(); x.translate(W / 2, H / 2); x.rotate(tilt); x.scale(1 + (z - 1) * far, 1 + (z - 1) * far); x.translate(-W / 2 - (cx - W / 2) * far, -H / 2 - (cy - H / 2) * far); draw(x); x.restore(); }; // camera: centre and zoom; far < 1 moves less
// shots: [from, draw(x, t, k), seconds of soft change]
export function film({ shots, subs, end, card = [0, 0] }) {
  const $ = q => document.querySelector(q), c = $('#c'), x = c.getContext('2d'), was = canvas(W, H), wx = was.getContext('2d'); c.width = W; c.height = H;
  const shoot = (g, i, t) => { const [from, act] = shots[i], to = shots[i + 1]?.[0] ?? end; g.save(); act(g, t, clamp((t - from) / (to - from))); g.restore(); };
  window.render = t => { const i = Math.max(0, shots.findLastIndex(s => t >= s[0])), soft = shots[i][2] || 0, k = soft && i ? clamp((t - shots[i][0]) / soft) : 1; shoot(x, i, t); if (k < 1) { shoot(wx, i - 1, t); x.globalAlpha = 1 - ease(k); x.drawImage(was, 0, 0); x.globalAlpha = 1; }
    $('#sub').innerHTML = subs.find(s => t >= s[0] && t < s[1])?.[2] || ''; const on = t >= card[0] && t < card[1], q = ramp(t, card[0], card[0] + .3); $('#card').style.cssText += `;display:${on ? 'block' : 'none'};opacity:${q};transform:translateY(${40 * (1 - q)}px)`; };
}
