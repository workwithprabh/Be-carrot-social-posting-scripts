"""Layers for the New Year night posts: python3 newyear_prep.py <build dir> (needs opencv-python-headless).
In: xuv3xo.jpg, plaza.jpg, car_{bayon,creta,venue}.png (sources in README.md). Out: m_land.png, m_sky.jpg, h_bg.jpg, h_{bayon,creta,venue}.png"""
import sys, cv2, numpy as np
B = sys.argv[1]; W, H = 2160, 2700
# Mahindra: keep the photo from just under its safety badge; everything above becomes a new night sky
im = cv2.imread(f'{B}/xuv3xo.jpg'); s = W / im.shape[1]; im = cv2.resize(im, (W, round(im.shape[0] * s)), interpolation=cv2.INTER_AREA)
OFF, CUT = 420, round(3490 * s); a = np.ones(im.shape[:2], np.uint8)
b, g, r = [im[..., i].astype(int) for i in range(3)]
sky = ((b > 78) & (b > r + 34) & (g < b - 18)).astype(np.uint8); sky[:CUT] = 1; sky[round(3960 * s):] = 0
_, lab = cv2.connectedComponents(sky, connectivity=4); sky = (lab == lab[0, 0]).astype(np.uint8)
n, lab, st, _ = cv2.connectedComponentsWithStats(1 - sky, connectivity=4)                        # stars in the sky are small islands
sky = 1 - (lab == 1 + np.argmax(st[1:, 4])).astype(np.uint8)
edge = np.argmax(sky[:, :790] == 0, 0).astype(np.float32)[None]                                    # left hills: one smooth ridge line
edge = cv2.GaussianBlur(np.median(np.lib.stride_tricks.sliding_window_view(np.pad(edge[0], 60, 'edge'), 121), -1)[None].astype(np.float32), (0, 0), 22, borderType=cv2.BORDER_REPLICATE)[0]
sky[:, :790] = np.arange(sky.shape[0])[:, None] < edge
roof = slice(CUT, CUT + round(330 * s)); m = cv2.morphologyEx(1 - sky[roof, 790:], cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (27, 27)))
sky[roof, 790:] = cv2.GaussianBlur(m * 255, (0, 0), 4) < 128                                     # clean roof line, without loose bits
land = cv2.GaussianBlur(cv2.erode((1 - sky) * 255, np.ones((3, 3), np.uint8)), (0, 0), 1.1)
sea = np.argmax(land[:, W - 60] > 128); land[sea:sea + 70, 1800:] = np.minimum(land[sea:sea + 70, 1800:], np.where(b[sea:sea + 70, 1800:] > r[sea:sea + 70, 1800:] + 30, np.linspace(0, 255, 70)[:, None], 255)).astype(np.uint8)
out = np.zeros((H, W, 4), np.uint8); out[..., :3] = im[OFF:OFF + H]; out[..., 3] = land[OFF:OFF + H]; cv2.imwrite(f'{B}/m_land.png', out)
low = np.array([136, 72, 34.]); top = np.array([38, 14, 8.]); t = np.clip(np.arange(H) / 1500, 0, 1)[:, None, None] ** 1.5
def grain(x, k=1.6): return np.clip(x + np.random.default_rng(1).normal(0, k, x.shape[:2])[..., None], 0, 255).astype(np.uint8)   # hides banding
cv2.imwrite(f'{B}/m_sky.jpg', grain(np.broadcast_to(top + (low - top) * t, (H, W, 3))), [1, 96])
# Hyundai: skyline part of the plaza photo, and its floor from a wider crop so the paving stays sharp
p = cv2.imread(f'{B}/plaza.jpg'); far = p[:, 896:1550]; k = W / far.shape[1]; far = cv2.resize(far, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC)
HOR = 1770; y0 = round(HOR - 445 * k); c = np.zeros((H, W, 3)); h = min(H - y0, far.shape[0]); c[y0:y0 + h] = far[:h]
tint = p[2:14, 900:1540].reshape(-1, 3).mean(0); u = np.linspace(0, 1, y0)[:, None, None]; c[:y0] = tint * (.45 + .55 * u)
v = np.clip((np.arange(H) - y0) / 90, 0, 1)[:, None, None]; c[y0:] = c[y0:] * v[y0:] + tint * (1 - v[y0:])
fl = p[500:1020, 300:1550]; k2 = W / fl.shape[1]; fl = cv2.resize(fl, None, fx=k2, fy=k2, interpolation=cv2.INTER_CUBIC); f0 = HOR + 50; n = min(H - f0, fl.shape[0])
m = np.clip(np.arange(n) / 130, 0, 1)[:, None, None]; c[f0:f0 + n] = c[f0:f0 + n] * (1 - m) + fl[:n] * m
if f0 + n < H: c[f0 + n:] = c[f0 + n - 1]
d = np.clip((np.arange(H) - HOR) / (H - HOR), 0, 1)[:, None, None]; c *= 1 - .72 * d ** 1.1
cv2.imwrite(f'{B}/h_bg.jpg', grain(c), [1, 96])
for n in ('bayon', 'creta', 'venue'):
    c = cv2.imread(f'{B}/car_{n}.png', -1).astype(float); al = c[..., 3:] / 255
    y, x = np.mgrid[:c.shape[0], :c.shape[1]]; y, x = y[..., None], x[..., None]
    body = np.zeros(al.shape[:2], np.uint8); cs, _ = cv2.findContours((al[..., 0] > .6).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    cv2.drawContours(body, cs, -1, 1, -1); glass = (cv2.erode(body, np.ones((5, 5), np.uint8))[..., None] > 0) & (y < 200)
    c[..., :3] = np.where(glass, c[..., :3] * al + np.array([44, 34, 26]) * (1 - al), c[..., :3]); al = np.where(glass, 1, al)   # window glass: opaque, dark reflection
    f = cv2.GaussianBlur(np.clip((al - .93) / .06, 0, 1), (0, 0), 1.2)[..., None]; c[..., :3] *= np.where(y > 372, .06 + .94 * f * (y < 398), 1)          # studio shadow, dark for a night floor
    if n == 'bayon':                                                                               # its studio floor is light: dark under the car, gone beside it
        c[..., :3] *= 1 - .9 * np.clip((y - 344) / 6, 0, 1) * np.clip((139 - abs(x - 560)) / 4, 0, 1)
        al = np.where((y > 225) & (abs(x - 560) > 188), np.where(y > 378, al * np.clip((250 - abs(x - 560)) / 62, 0, 1) * np.clip((y - 378) / 16, 0, 1), 0), al)
    haze = body[..., None] == 0; keep = np.clip((345 - abs(x - 560)) / 110, 0, 1) * np.clip((424 - y) / 14, 0, 1) * np.clip((y - 345) / 30, 0, 1)
    al = np.where(haze, al * np.where(y < 345, al > .25, keep), al * np.where(y > 398, keep, 1))                                 # drop the studio floor's faint wide haze
    c[..., 3:] = al * 255
    c = cv2.resize(c, None, fx=2, fy=2, interpolation=cv2.INTER_LANCZOS4); bl = cv2.GaussianBlur(c, (0, 0), 2); c[..., :3] += .6 * (c[..., :3] - bl[..., :3])
    cv2.imwrite(f'{B}/h_{n}.png', np.clip(c, 0, 255).astype(np.uint8))
