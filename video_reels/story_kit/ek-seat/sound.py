# Sound for "Ek Seat": every effect and the few soft notes are made in ../sfx.py and here, so there is nothing to license.
# python3 sound.py <voice.mp3> <out.wav>   (needs numpy and ffmpeg)
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
END, GAP = 63.2, 3  # same as film.js
fx, music, rng, voice = start(END, sys.argv[1]); cut = int(54.5 * SR)
assert np.abs(voice[cut - 2000:cut + 2000]).max() < .02, 'the added silence would cut into a word'
voice = 1.35 * np.concatenate([voice[:cut], np.zeros(int(GAP * SR), 'f4'), voice[cut:]])
v = lambda x: x + .3 + (GAP if x > 54.6 else 0)

# places: the showroom, a quiet house, the street, the road
show = gate(0, v(15.26)) + gate(v(36.36), v(52)); road = gate(v(52), v(54.61)); ride = gate(v(54.65), END)
fx += .009 * noise(60, 220) + .007 * noise(280, 1100) * show + .012 * noise(80, 500) * gate(v(32.15), v(36.36)) + .03 * noise(50, 180) * road + .012 * noise(300, 1200) * road + .014 * noise(50, 180) * ride
# people and things
for x in (.1, 2.15, 13.0, 14.0, 25.7, 30.2, 41.95): paper(v(x))
for x in (*np.arange(36.5, 39.2, .18), *np.arange(49.5, 50.6, .16)): step(v(x), .05)
for x in (17.0, 18.85): put(hiss(.18, 600, 5000, 18), v(x) - .05, .09)  # the season changes
n = np.arange(int(SR * 1.0)) / SR; put(band(rng.standard_normal(len(n)), 150, 1200) * np.sin(np.pi * n) ** 2, v(23.1), .16)  # the bag slides out
clack(v(24.6), .09); thud(v(25.02), .2); thud(v(41.05), .22)  # the bag opens; Dadi sits down
for i in range(5): put(tone(587 * 2 ** (i * 2 / 12), .22, 16, (1, .2)), v(42.3) + .36 * i, .06)  # one to five
clack(v(44.28), .1); put(tone(1175, .8, 5, (1, .3)), v(44.28), .1)  # six
for d, k in ((0, 1), (.09, .7)): put(hiss(.05, 1500, 9000, 70), v(51.15) + d, .22 * k)  # the camera
bell = lambda t, vol: [put(hiss(.09, 5000, 12000, 45), t, vol), put(tone(4200, .12, 30), t, vol * .3)]
for t in [*np.arange(.3, v(5), .42), *np.arange(v(44.9), v(49.3), .42), *np.arange(v(52), END - 1.2, .42)]: bell(t, .03)  # sleigh bells
# soft notes: the letter, the family at the showroom, the trip. Nothing while Papa reads last year's letter
notes(.4, v(15), RISE, .42, .035); notes(v(36.4), v(44.2), RISE, .36, .035); notes(v(44.8), END - 1.4, RISE, .42, .045)
music *= gate(0, END, 1.2)

quiet = r(fx + music, v(29.2), v(30)); finish(fx + music, voice, sys.argv[2])
print('voice %.1f dB, effects %.1f, notes %.1f; his silence %.1f' % (r(voice, 0, 57), r(fx, 0, 57), r(music, v(38), v(44)), quiet))
