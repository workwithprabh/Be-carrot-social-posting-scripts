// People, places and screens of "Recorded Call". Gold is kept for the name badge and the demo card.
import { THREE, HAIR, clamp, flat, add, box, ball, cyl, limb, paint } from '../kit.js';
import { P2, set, group, quad, put } from '../look.js';
const font = (n, w = 800) => `${w} ${n}px Jakarta`, GOLD = '#ffc527', TEAL = '#2f8a86', RED = '#b3261e', INK = '#141414';
const text = (c, s, x, y, size, color = INK, align = 'left', w) => { c.fillStyle = color; c.font = font(size, w); c.textAlign = align; c.fillText(s, x, y); };
const card = (c, x, y, w, h, color, r = 28) => { c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const face = (c, x, y, r, { skin = '#bd8556', hair = '#67646b', top = '#f1efe8', old = true, girl } = {}) => { // small drawn portrait
  c.save(); c.translate(x, y); c.scale(r / 100, r / 100); if (girl) { c.fillStyle = hair; c.beginPath(); c.roundRect(-84, -80, 168, 200, 70); c.fill(); }
  c.fillStyle = top; c.beginPath(); c.ellipse(0, 175, 120, 90, 0, Math.PI, 0); c.fill(); c.fillStyle = skin; c.fillRect(-22, 60, 44, 50); c.beginPath(); c.ellipse(0, 0, 70, 84, 0, 0, 7); c.fill(); c.fillStyle = hair; c.beginPath(); c.ellipse(0, -34, 76, 62, 0, Math.PI, 0); c.fill();
  for (const s of [-1, 1]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(s * 28, 0, 21, 0, 7); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(s * 28, 2, 8, 0, 7); c.fill(); if (old) { c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(s * 28, 0, 25, 0, 7); c.stroke(); } }
  if (old) { c.fillStyle = hair; c.beginPath(); c.ellipse(0, 38, 32, 11, 0, 0, 7); c.fill(); } c.strokeStyle = '#3a1518'; c.lineWidth = 7; c.beginPath(); c.arc(0, old ? 44 : 28, 20, .3, Math.PI - .3); c.stroke(); c.restore();
};
const GIRL = { skin: '#c98e62', hair: '#2a1c1e', top: '#7d6bb0', old: false, girl: true };

/* ---------- people ---------- */
export const headset = p => { const h = group(p.head), K = '#23252e'; add(h, new THREE.TorusGeometry(.225, .014, 8, 28, Math.PI), K, [0, .03, -.03], { scale: [1, 1.22, 1] }); for (const s of [-1, 1]) ball(h, .055, K, [s * .218, .0, -.02], { scale: [.55, 1, 1] }); limb(h, [.215, -.03, .02], [.115, -.135, .2], .008, K); ball(h, .02, K, [.105, -.14, .205]); return h; };
export const badge = (g, w = .2) => { // the story's object: POOJA at work, PRIYA at the end
  const b = group(g), h = w * .72; box(b, [w, h, .01], GOLD, [0, 0, 0]); box(b, [w * .2, w * .07, .014], '#23252e', [0, h * .5, 0]);
  const names = ['POOJA', 'PRIYA'].map(n => quad(b, w * .96, h * .94, paint(480, 340, c => { c.fillStyle = GOLD; c.fillRect(0, 0, 480, 340); text(c, 'Hello, I am', 240, 90, 44, INK, 'center', 700); text(c, n, 240, 225, 128, INK, 'center'); c.fillStyle = INK; c.fillRect(40, 270, 400, 12); }), [0, 0, .007]));
  b.name = n => names.forEach((q, i) => q.visible = i === n); b.name(0); return b;
};
export const priya = g => {
  const hair = '#2a1c1e', p = put(g, { skin: '#c98e62', top: '#7d6bb0', legs: '#3a3550', hair, shoe: '#4a3a44' }), id = { id: HAIR };
  ball(p.head, .17, hair, [0, -.09, -.13], { ...id, scale: [1.02, 1.55, .62] }); for (const s of [-1, 1]) { limb(p.head, [s * .165, .13, -.02], [s * .185, -.2, -.01], .05, hair).userData.id = HAIR; ball(p.head, .1, hair, [s * .075, .2, .03], { ...id, scale: [1.05, .62, .8] }); ball(p.head, .014, '#cfd6df', [s * .172, -.075, .04]); }
  for (const s of [-1, 1]) { limb(p.g, [s * .1, 1.37, .07], [s * .06, 1.2, .175], .011, '#23252e'); limb(p.g, [s * .06, 1.2, .175], [0, 1.1, .19], .011, '#23252e'); }
  p.head.children.filter(m => m.geometry?.parameters.depth === .03).forEach(b => b.scale.set(.75, .38, .8)); p.badge = badge(p.g, .21); p.badge.position.set(0, 1.03, .195); p.badge.rotation.x = -.08; p.phones = headset(p); return p;
};

/* ---------- the call centre: rows of desks, a target on the wall ---------- */
const BOARD = n => paint(900, 520, c => { c.fillStyle = '#20263a'; c.fillRect(0, 0, 900, 520); text(c, 'AAJ KA TARGET', 450, 130, 84, '#fff', 'center'); text(c, n + ' / 50', 450, 380, 220, n < 50 ? '#ff7a66' : '#6fe0a0', 'center'); });
export function callroom(crew) { // crew(g, x, z, i) puts a colleague behind the second row
  const g = set(); box(g, [8, .1, 8], '#626b84', [0, -.05, 0]); box(g, [8, 3.4, .1], '#aeb9d0', [0, 1.6, -3.4]); for (const s of [-1, 1]) box(g, [.1, 3.4, 8], '#9ba7c0', [s * 2.9, 1.6, 0]); box(g, [8, .1, 8], flat('#3d4560'), [0, 3.15, 0]);
  for (const x of [-1.3, 1.3]) for (const z of [-2.6, -.8, 1]) box(g, [.9, .04, .22], flat('#fbfdff'), [x, 3.08, z], { noInk: true });
  const boards = [49, 50].map(n => quad(g, 1.4, .8, BOARD(n), [0, 2.7, -3.33])); box(g, [1.48, .88, .04], '#12151f', [0, 2.7, -3.36]); g.target = n => boards.forEach((b, i) => b.visible = i === n); g.target(0);
  for (const s of [-1, 1]) { box(g, [.95, 1.05, .05], '#e9edf5', [s * 1.9, 2.2, -3.34]); box(g, [.85, .95, .06], flat('#2b3a63'), [s * 1.9, 2.2, -3.335]); for (let i = 0; i < 7; i++) box(g, [.07, .08, .02], flat('#ffd98a'), [s * 1.9 - .3 + (i * 37 % 60) / 100, 1.85 + (i * 23 % 55) / 100, -3.29], { noInk: true }); }
  box(g, [5.6, .62, .06], '#6f86b6', [0, .8, -1.95]); box(g, [5.6, .04, .1], '#dfe5f0', [0, 1.12, -1.95]);
  g.crew = [[-1.0, 0], [1.0, 1]].map(([x, i]) => crew(g, x, -2.45, i)); return g;
}
export function desk(g, { x = 0, z = 0, back = 1, tex, wall = true, monitor = true }) { // back = -1: we see the back of the monitor
  const d = group(g); box(d, [1.7, .05, .78], '#c3a27c', [0, .63, z]); if (wall) { box(d, [1.7, .36, .05], '#8297c2', [0, .82, z - .42 * back]); box(d, [1.7, .03, .08], '#e4e9f3', [0, 1.01, z - .42 * back]); }
  if (!monitor) return d;
  const m = group(d); m.position.set(x, 0, z - .16 * back); if (back < 0) m.rotation.y = Math.PI; box(m, [.6, .57, .04], '#1c1f28', [0, 1.02, 0]); limb(m, [0, .66, -.03], [0, .8, -.03], .03, '#1c1f28'); box(m, [.26, .02, .18], '#1c1f28', [0, .665, -.02]); if (tex) quad(m, .56, .52, tex, [0, 1.025, .022]);
  if (tex) { box(d, [.42, .02, .15], '#dfe4ee', [-.03, .666, z + .2]); for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) box(d, [.034, .008, .034], '#8d97ab', [-.2 + k * .043, .68, z + .16 + r * .042], { noInk: true }); ball(d, .035, '#2b2f3b', [.3, .67, z + .2], { scale: [1, .6, 1.5] }); cyl(d, .035, .03, .09, '#d98c73', [-.42, .7, z + .02]); }
  return d;
}

/* ---------- screens. redraw(...) paints them again for the frame ---------- */
const row = (c, y, a, b, hot) => { if (hot > 0) { c.globalAlpha = hot; card(c, 40, y - 62, 1000, 92, '#ffd9d2', 20); c.globalAlpha = 1; } text(c, a, 70, y, 44, '#6b7280', 'left', 700); text(c, b, 1010, y, 52, hot > .3 ? RED : INK, 'right'); };
export const SCREEN = paint(1080, 1000, (c, w, h, s = {}) => { // the caller's screen
  const { next = 0, hot = 0, emi = 0, ring = 0, live = -1, line = '', date = 0, won = 0, call = 1, blink = 1 } = s, clock = Math.max(0, live);
  c.fillStyle = '#eef1f7'; c.fillRect(0, 0, w, h); c.save(); c.beginPath(); c.rect(0, 120, w, h); c.clip();
  for (const [y, name, papa] of [[0 - 900 * next, 'Anita Rao', false], [900 - 900 * next, 'Suresh Verma', true]]) { if (y < -890 || y > 890) continue; c.save(); c.translate(0, y + 120);
    card(c, 30, 26, 1020, 270, '#fff'); c.save(); c.beginPath(); c.arc(165, 160, 105, 0, 7); c.fillStyle = '#cfe0e6'; c.fill(); c.clip(); papa ? face(c, 165, 160, 82) : face(c, 165, 160, 82, { ...GIRL, top: '#c77f8c' }); c.restore(); text(c, name, 310, 150, 82); text(c, papa ? 'Customer 50' : 'Customer 49', 312, 225, 46, '#6b7280', 'left', 700);
    row(c, 380, 'Loan ki taareekh', papa ? '12 July 2021' : '3 March 2023', papa ? hot : 0); row(c, 480, 'EMI baaki', papa ? '3' : '1', papa ? emi : 0); c.restore(); }
  if (next > .98) {
    if (live < 0) { c.globalAlpha = call; card(c, 150, 680, 780, 150, ring ? '#8a93a5' : '#23935a', 60); text(c, ring ? 'Calling...' : 'CALL', 540, 780, 76, '#fff', 'center'); c.globalAlpha = 1; }
    else if (won > 0) { card(c, 60, 670, 960, 190, '#23935a', 40); text(c, 'Payment ka vaada', 540, 755, 70, '#fff', 'center'); text(c, '50 / 50', 540, 832, 62, '#d6ffe6', 'center'); }
    else { card(c, 40, 650, 1000, 230, '#dfe6f5', 30); text(c, 'YEH BOLO:', 80, 712, 40, '#4b5a86'); line.split('|').forEach((l, i) => text(c, l, 80, 778 + i * 66, 54)); if (date > 0) { c.globalAlpha = date; card(c, 700, 670, 310, 90, '#23935a', 24); text(c, '5 taareekh', 855, 731, 48, '#fff', 'center'); c.globalAlpha = 1; } }
  }
  c.restore(); c.fillStyle = '#20263a'; c.fillRect(0, 0, w, 120); text(c, 'Agent: POOJA', 40, 80, 54, GOLD); 
  if (live >= 0 && !won) { c.fillStyle = blink ? '#ff4b3a' : '#7a2a28'; c.beginPath(); c.arc(505, 62, 20, 0, 7); c.fill(); text(c, 'REC 00:' + String(Math.floor(clock)).padStart(2, '0'), 540, 80, 50, '#fff'); }
});
export const COLLEGE = paint(420, 520, c => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, 420, 520); c.save(); c.beginPath(); c.rect(24, 24, 372, 380); c.clip(); c.fillStyle = '#bfe2ee'; c.fillRect(0, 0, 420, 420); c.fillStyle = '#d9b48a'; c.fillRect(60, 60, 300, 200); c.fillStyle = '#8a5a3c'; for (let i = 0; i < 4; i++) c.fillRect(82 + i * 72, 110, 36, 150); face(c, 130, 200, 82); face(c, 288, 232, 74, GIRL); c.restore(); text(c, 'College!', 210, 455, 52, INK, 'center'); text(c, 'July 2021', 210, 503, 40, RED, 'center'); });
const LOUD = ['Jaldi karo!', 'Aakhri mauka!', 'Abhi order karo!', 'Sirf aaj!', 'Der mat karo!', 'Turant call karo!', 'Last chance!', 'Offer khatam!', 'Mauka mat chhodo!', 'Abhi ya kabhi nahi!'], SCRIPT = ['Jaldi payment karo!', 'Aakhri mauka hai!', 'Aaj hi karo!', 'Der mat karo!'];
export const dhaba = (c, x, y, k) => { c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = '#8fc7d8'; c.fillRect(0, 0, 420, 330); c.fillStyle = '#d9b48a'; c.fillRect(0, 270, 420, 60); c.fillStyle = '#a5563b'; c.fillRect(50, 120, 320, 160); c.fillStyle = '#5a2f22'; c.fillRect(80, 170, 260, 110); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff8e6' : RED; c.beginPath(); c.moveTo(40 + i * 42.5, 110); c.lineTo(82.5 + i * 42.5, 110); c.lineTo(82.5 + i * 42.5, 160); c.arc(61 + i * 42.5, 160, 21, 0, Math.PI); c.fill(); } card(c, 90, 40, 240, 66, '#fff8e6', 10); text(c, 'SHARMA DHABA', 210, 84, 29, RED, 'center'); c.fillStyle = '#2b2022'; c.beginPath(); c.ellipse(210, 240, 80, 20, 0, 0, 7); c.fill(); c.fillStyle = '#ff9d3c'; c.beginPath(); c.ellipse(210, 262, 46, 14, 0, 0, 7); c.fill(); c.restore(); };
export const DRAFTS = paint(1000, 640, (c, w, h, s = {}) => { // AI writes ten loud lines, she crosses them out
  const { step = 0, lines = 0, hot = -1, side = 0, cut = 0, typed = 0, blink = 1 } = s; c.fillStyle = '#fffdf8'; c.fillRect(0, 0, w, h);
  if (step === 0) { dhaba(c, 40, 130, 1.12); text(c, 'Pehla kaam', 40, 85, 62); text(c, 'Dhabe', 560, 290, 92); text(c, 'ka ad', 560, 390, 92, TEAL); return; }
  if (step === 1) { card(c, 36, 30, 300, 76, INK, 20); text(c, 'AI: 10 lines', 186, 84, 42, '#fff', 'center');
    LOUD.forEach((l, i) => { if (i >= lines) return; const q = side > 0 ? 40 : i < 5 ? 40 : 520, y = side > 0 ? 160 + i * 50 : 200 + (i % 5) * 92, z = side > 0 ? 38 : 46; if (hot === i) card(c, q - 16, y - z, 470, z * 1.45, '#ffd9d2', 14); text(c, l, q, y, z, hot === i ? RED : INK); if (cut > i) { c.strokeStyle = RED; c.lineWidth = 9; c.beginPath(); c.moveTo(q - 8, y - 10); c.lineTo(q + Math.min(1, cut - i) * (side > 0 ? 400 : 440), y - 18); c.stroke(); } });
    if (side > 0) { const x = 1000 - 480 * side; card(c, x, 30, 460, 580, '#dfe6f5', 26); text(c, 'POOJA, YEH BOLO:', x + 28, 100, 40, '#4b5a86'); SCRIPT.forEach((l, i) => text(c, l, x + 28, 200 + i * 105, 42, RED)); } return; }
  text(c, 'Meri line:', 60, 170, 74, TEAL); card(c, 50, 240, 900, 180, '#eef1f7', 30); for (let i = 0; i < Math.floor(typed); i++) { c.fillStyle = '#8a93a5'; c.beginPath(); c.arc(110 + i * 54, 332, 17, 0, 7); c.fill(); } if (blink) { c.fillStyle = INK; c.fillRect(100 + Math.floor(typed) * 54, 285, 8, 92); } // the line stays secret until the end
});
export const PAPAFONE = paint(580, 1160, (c, w, h, s = {}) => { // the ad reaches Papa
  const { up = 0, line = 0, talk = 0, post = 0, dots = -1 } = s; c.fillStyle = '#eef1f7'; c.fillRect(0, 0, w, h); c.save(); c.translate(0, 900 * (1 - up)); card(c, 0, -780, w, 700, '#fff', 0); face(c, 90, -700, 44, { ...GIRL, top: '#c77f8c' }); text(c, 'Anu', 160, -690, 46); c.fillStyle = '#b8d8c2'; c.fillRect(0, -620, w, 470);
  c.fillStyle = '#fff'; c.fillRect(0, 0, w, 1160); text(c, 'Sharma Dhaba', 30, 78, 50); text(c, 'Ad', 520, 78, 36, '#8a93a5', 'left', 700); c.fillStyle = '#5a2f22'; c.fillRect(0, 110, w, 620);
  c.fillStyle = '#d5dbe2'; c.beginPath(); c.ellipse(290, 560, 235, 120, 0, 0, 7); c.fill(); c.fillStyle = '#e9eef3'; c.beginPath(); c.ellipse(290, 552, 205, 98, 0, 0, 7); c.fill(); for (const [x, y] of [[215, 565], [235, 545]]) { c.fillStyle = '#e3bd85'; c.strokeStyle = '#a87048'; c.lineWidth = 5; c.beginPath(); c.ellipse(x, y, 95, 48, 0, 0, 7); c.fill(); c.stroke(); } for (const [x, y, q] of [[390, 520, '#c06a2c'], [385, 600, '#4f8f3c']]) { c.fillStyle = '#aab3c0'; c.beginPath(); c.ellipse(x, y, 58, 34, 0, 0, 7); c.fill(); c.fillStyle = q; c.beginPath(); c.ellipse(x, y - 5, 46, 24, 0, 0, 7); c.fill(); }
  c.globalAlpha = line; text(c, 'Khana', 290, 245, 118, '#fff8e6', 'center'); text(c, 'kha liya?', 290, 368, 118, '#fff8e6', 'center'); c.globalAlpha = 1; c.restore();
  if (talk > 0) { c.save(); c.translate(0, 750 * (1 - talk)); card(c, 0, 410, w, 900, '#fff', 40); c.fillStyle = '#d5dbe2'; c.fillRect(230, 430, 120, 8); text(c, 'Comments', 290, 492, 42, '#6b7280', 'center');
    if (post > 0) { c.globalAlpha = post; c.save(); c.beginPath(); c.arc(80, 590, 54, 0, 7); c.fillStyle = '#cfe0e6'; c.fill(); c.clip(); face(c, 80, 592, 42); c.restore(); text(c, 'Papa', 155, 565, 44, '#6b7280'); text(c, 'Haan, Priya beta.', 155, 630, 48); text(c, 'Tumne?', 155, 694, 48); c.globalAlpha = 1; } else for (let i = 0; i < 3; i++) { c.fillStyle = i === dots ? '#4b5a86' : '#c3cad8'; c.beginPath(); c.arc(240 + i * 50, 610, 15, 0, 7); c.fill(); }
    c.restore(); }
});
export const BILLS = ['Kiraya', 'Bijli', 'EMI'].map((n, i) => paint(300, 400, c => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, 300, 400); c.fillStyle = [TEAL, '#8a5a3c', RED][i]; c.fillRect(0, 0, 300, 96); text(c, n, 150, 68, 58, '#fff', 'center'); c.fillStyle = '#c8c3b6'; for (let k = 0; k < 4; k++) c.fillRect(34, 146 + k * 44, 232 - 40 * (k % 2), 12); text(c, '₹ ----', 150, 368, 52, INK, 'center'); }));
