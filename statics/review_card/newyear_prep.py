"""Layers for the New Year posts: python3 newyear_prep.py <build dir> (needs opencv-python-headless).
Photos to put in the build dir first (sources in README.md): thar.jpg, creta_360.png
Mahindra: sky.jpg (sky extended upwards, rock spire at the photo's top edge removed) and land.png (car + rocks, no sky).
Hyundai: creta.png (official studio cut-out with its own shadow, 2.4x, light unsharp)."""
import sys, cv2, numpy as np
from PIL import Image, ImageFilter
B = sys.argv[1]; W, H, OFF = 2160, 2700, 400          # OFF: px the photo moves down to make room for 2027
im = cv2.imread(f'{B}/thar.jpg'); im = cv2.resize(im, (W, round(im.shape[0] * W / im.shape[1])), interpolation=cv2.INTER_AREA)
b, g, r = [im[..., i].astype(int) for i in range(3)]
sky = ((b > r + 4) & (b > 95)).astype(np.uint8)
sky[int(H * .40):] = 0                                 # the car is blue too: sky ends well above it
n, lab, st, _ = cv2.connectedComponentsWithStats(sky, connectivity=4)
sky = (lab == 1 + np.argmax(st[1:, 4])).astype(np.uint8)
sky = 1 - cv2.morphologyEx(1 - sky, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))   # drop specks inside the sky
n, lab, st, _ = cv2.connectedComponentsWithStats(1 - sky, connectivity=4)
sky = 1 - (lab == 1 + np.argmax(st[1:, 4])).astype(np.uint8)
spire = np.zeros_like(sky); x = np.arange(W); rng = np.random.default_rng(4)       # spire cut by the photo's edge: end the ridge in a rough slope
rough = cv2.GaussianBlur(rng.normal(size=(1, W)), (0, 0), 7)[0] * 9 + cv2.GaussianBlur(rng.normal(size=(1, W)), (0, 0), 45)[0] * 60
line = 300 + (x - 1920) * .05 + rough
for i in range(1900, W): spire[:max(0, int(line[i])), i] = 1
land = (1 - sky) * (1 - spire)
a = cv2.GaussianBlur(cv2.erode(land * 255, np.ones((3, 3), np.uint8)), (0, 0), 1.2)
# clean sky: near the rocks blend into each row's median sky colour, so nothing of the ridge shines through behind it
sk = sky[:1600].astype(bool); med = np.zeros((1600, 3)); last = None
for y in range(1600):
    if sk[y].sum() > 300: last = np.median(im[y][sk[y]], 0)
    med[y] = last
med = np.stack([np.convolve(np.pad(med[:, i], 60, 'edge'), np.ones(121) / 121, 'valid') for i in range(3)], 1)
k = np.clip(cv2.distanceTransform(sky[:1600], cv2.DIST_L2, 5) / 260, 0, 1)[..., None]; k = k * k * (3 - 2 * k)
skyimg = im[:1600] * k + med[:, None, :] * (1 - k)
out = np.zeros((H, W, 3)); out[OFF:OFF + 1600] = skyimg; out[OFF + 1600:] = med[-1]
out[:OFF] = cv2.GaussianBlur(skyimg[:OFF][::-1], (0, 0), 30)     # mirrored and blurred, so no cloud repeats visibly
w = np.clip(1 - abs(np.arange(H) - OFF) / 90, 0, 1)[:, None, None]; out = out * (1 - w) + cv2.GaussianBlur(out, (0, 0), 30) * w
cv2.imwrite(f'{B}/sky.jpg', np.clip(out, 0, 255).astype(np.uint8), [1, 96])
L = np.zeros((H, W, 4), np.uint8); h = H - OFF; L[OFF:, :, :3] = im[:h]; L[OFF:, :, 3] = a[:h]; cv2.imwrite(f'{B}/land.png', L)
c = Image.open(f'{B}/creta_360.png').convert('RGBA'); c = c.crop(c.getchannel('A').getbbox())
c = c.resize((round(c.width * 2.4), round(c.height * 2.4)), Image.LANCZOS); al = c.getchannel('A')
c = c.filter(ImageFilter.UnsharpMask(2.2, 70, 2)); c.putalpha(al); c.save(f'{B}/creta.png'); print('creta', c.size)
