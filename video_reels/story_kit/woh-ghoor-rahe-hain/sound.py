# Sound for "Woh uncle ghoor rahe hain": every effect, the car's song and the soft notes are made in ../sfx.py and here, so there is nothing to license.
# python3 sound.py <voice.mp3> <out.wav>   (needs numpy and ffmpeg)
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
GAPS = json.loads((Path(__file__).parent / 'gaps.js').read_text().split('default')[1].strip().rstrip(';'))  # the same pauses as the film
v = lambda x: x + .3 + sum(d for at, d in GAPS if x > at)
END = v(83.24) + 1.9  # same as film.js
fx, music, rng, voice = start(END, sys.argv[1]); parts, last = [], 0
for at, d in GAPS:
    cut = int(at * SR); assert np.abs(voice[cut - 1000:cut + 1000]).max() < .02, f'the pause at {at} s would cut into a word'
    parts += [voice[last:cut], np.zeros(int(d * SR), 'f4')]; last = cut
voice = 1.35 * np.concatenate([*parts, voice[last:]])

fx += .010 * noise(55, 200) + .005 * noise(300, 1500)  # the road at night
horn = lambda t, d=.28, f=392, vol=.05, to=None: put(band(tone(f, d, .4, (1, .6, .45, .3)) + tone(f * 1.26, d, .4, (1, .6, .45, .3)), 200, 2600), t, vol, to)
for t, f in ((1.9, 350), (5.9, 440), (13.3, 330), (24.9, 415)): horn(t, .22, f, .012)  # far away

# the song in the car: heard through the windows, louder when Papa turns it up, gone with the battery
song, beat = np.zeros(len(fx)), .5; tune = (0, 4, 7, 4, 9, 7, 4, 2)
for i, t in enumerate(np.arange(v(9.8), v(29.43), beat)):
    put(tone(62, .22, 14), t, 1, song); put(tone(110, .12, 26), t + .25, .45, song); put(tone(98 * 2 ** ((0, 0, 5, 7)[i // 4 % 4] / 12), .4, 5, (1, .5)), t, .5, song)
    for k in (0, .25): put(tone(392 * 2 ** (tune[(2 * i + int(k * 4)) % 8] / 12), .3, 8, (1, .5, .3)), t + k, .32, song)
song = band(song, 50, 1100); die = v(29.43); level = .055 * gate(v(9.8), v(21.7), .3) + .115 * gate(v(21.7), v(23.2), .15) + .04 * gate(v(23.2), die, .15)
for x in (28.07, 28.84): level *= 1 - .9 * gate(v(x), v(x) + .3, .04)  # the wire
music += song * level

for x in (28.07, 28.84): clack(v(x), .1); put(tone(150, .12, 30, (1, .6, .4)), v(x), .16)
put(tone(220, .7, 5, (1, .3)), die, .07); put(tone(147, .9, 4, (1, .3)), die + .25, .07)
for x in (31.75, 32.05, 32.3): horn(v(x), .2, 392, .075)
for i, t in enumerate(np.arange(v(32.45), v(35.0), .476)): step(t, .10 + .02 * i)
for t in (v(35.35), v(35.6), v(36.0)): put(tone(58, .3, 12), t, .22)  # his heart, or Papa's
n = int(SR * .9); put(band(rng.standard_normal(n), 250, 900) * np.hanning(n), v(36.5), .10)  # the window goes down
for x in np.arange(v(43.6), v(46.9), .27): put(hiss(.03, 2500, 7000, 90), x + .05 * rng.random(), .045)  # the lamp
put(tone(1175, 1.1, 4, (1, .3)), v(48.9), .055); put(tone(1568, 1.2, 4, (1, .3)), v(48.9) + .16, .045)  # his jacket
clack(v(51.3), .07); thud(v(52.1), .12)
for x in np.arange(v(54.9), v(55.85), .16): put(hiss(.05, 1500, 5000, 60), x, .10); clack(x, .03)
clack(v(55.9), .08)
s = v(58.62); n = np.arange(int(SR * 1.3)) / SR; put(band(rng.standard_normal(len(n)), 50, 420) * np.minimum(1, n / .1) * np.exp(-n * 2) / .3, s, .10); fx += .02 * noise(45, 150) * gate(s, v(68.2), .6)  # it starts
for i, x in enumerate((v(60.95), v(60.95) + .33)): put(tone((196, 147)[i], .6, 6, (1, .4, .2)), x, .11)  # the jam is back
for x in (63.8, 64.62, 65.44, 66.29, 66.62, 66.95, 67.28, 67.61, 67.94, 68.24): put(tone(784, .16, 16, (1, .3)), v(x), .06)
t0 = v(68.36)
for d, ln in ((0, 1.5), (.45, 1.7), (.9, 1.4)):  # fireworks, with the pictures
    for x in np.arange(t0 + d, END - .5, ln + .5):
        q = 1 if x < v(72) else .4; put(tone(70, .5, 9), x, .16 * q); put(hiss(.5, 200, 2500, 9), x, .09 * q); [put(hiss(.02, 3000, 9000, 150), x + .15 + .6 * rng.random(), .045 * q) for _ in range(9)]
for i in range(3):  # every horn in the jam, once per flash
    for f in (330, 392, 440, 523): horn(v(69.9) + i * .838 + .03 * rng.random(), .26, f, .022)
notes(v(47.5), v(57.3), RISE, .42, .036); notes(s, v(60.6), RISE, .25, .045); notes(t0, END - 1.2, RISE, .42, .045)
music *= gate(0, END, .8)

finish(fx + music, voice, sys.argv[2])
print('%.1f s, voice %.1f dB, song %.1f, loud song %.1f, notes %.1f, effects %.1f' % (END, r(voice, 0, v(80)), r(music, v(12), v(21)), r(music, v(21.8), v(23.1)), r(music, v(48), v(57)), r(fx, 0, v(80))))
