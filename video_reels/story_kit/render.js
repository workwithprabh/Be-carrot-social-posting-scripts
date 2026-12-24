// node render.js <scene.html> <out.mp4> <seconds> [fps=30] [workers=4] [from=0]   |   node render.js <scene.html> <dir> --at 0.5 3 7.2
const { chromium } = require('playwright'), { spawn, execFileSync } = require('child_process'), path = require('path'), fs = require('fs');
const [,, html, out, ...rest] = process.argv;
const open = async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => { console.error(e.message); process.exit(1); });
  p.on('console', m => m.type() === 'error' && console.error(m.text()));
  await p.goto('file://' + path.resolve(html)); await p.waitForFunction('window.render'); await p.evaluate(() => document.fonts.ready);
  return [b, p];
};
const shot = async (p, t, o) => { await p.evaluate(t => render(t), t); return p.screenshot(o); };
(async () => {
  if (rest[0] === '--at') {
    const [b, p] = await open(); fs.mkdirSync(out, { recursive: true });
    for (const t of rest.slice(1)) await shot(p, +t, { path: `${out}/f_${t.padStart(5, '0')}.png` });
    return b.close();
  }
  const fps = +(rest[1] || 30), n = Math.round(+rest[0] * fps), W = +(rest[2] || 4), from = +(rest[3] || 0), parts = [];
  await Promise.all([...Array(W)].map(async (_, w) => {
    const [b, p] = await open(), f = `${out}.${w}.mp4`; parts[w] = f;
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', fps, '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-crf', '17', f], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = Math.round(n * w / W); i < Math.round(n * (w + 1) / W); i++) ff.stdin.write(await shot(p, from + i / fps, { type: 'jpeg', quality: 96 }));
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
  }));
  fs.writeFileSync(out + '.txt', parts.map(f => `file '${path.resolve(f)}'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', out + '.txt', '-c', 'copy', '-movflags', '+faststart', out]);
  [...parts, out + '.txt'].forEach(f => fs.unlinkSync(f));
})();
