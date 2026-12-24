# Sound for "Ek Seat": every effect and the few soft notes are made in ../sfx.py and here, so there is nothing to license.
# python3 sound.py <voice.mp3> <out.wav>   (needs numpy and ffmpeg)
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
END, GAP = 65.8, 2.2  # same as film.js
fx, music, rng, voice = start(END, sys.argv[1]); cut = int(58.2 * SR)
assert np.abs(voice[cut - 2000:cut + 2000]).max() < .02, 'the added silence would cut into a word'
voice = 1.7 * np.concatenate([voice[:cut], np.zeros(int(GAP * SR), 'f4'), voice[cut:]])
v = lambda x: x + .3 + (GAP if x > 58.2 else 0)

# places: a quiet house, a street at dawn, a showroom, a car on the road
street = gate(v(36.3), v(39.75)) + gate(v(47.1), v(50.0)); road = gate(v(55.55), v(58.4)); show = gate(v(40.9), v(44.05)); ride = gate(v(50.0), v(55.55)) + gate(v(58.4), END)
fx += .009 * noise(60, 220) + .012 * noise(80, 500) * street + .007 * noise(280, 1100) * show + .03 * noise(50, 180) * road + .012 * noise(300, 1200) * road + .014 * noise(50, 180) * ride
for t in np.arange(v(47.2), v(50), .5):  # birds at dawn
    for k in range(rng.integers(2, 5)): n = np.arange(int(SR * .06)) / SR; put(np.sin(2 * np.pi * (3300 + 900 * rng.random()) * n + 9 * np.sin(2 * np.pi * 28 * n)) * np.hanning(len(n)), t + .09 * k, .014)
# people and things
for x in (.1, 5.5, 29.5, 34.6, 44.0): paper(v(x))
for x in np.arange(47.2, 48.5, .17): step(v(x), .05)
for x in (12.75, 14.5): put(hiss(.18, 600, 5000, 18), v(x) - .05, .09)  # the season changes
n = np.arange(int(SR * 1.1)) / SR / 1.1; put(band(rng.standard_normal(len(n)), 150, 1200) * np.sin(np.pi * n) ** 2, v(26.75), .16)  # the bag slides out
clack(v(28.35), .09); thud(v(28.75), .2)
for k in range(2): put(tone(425, .4, .6, (1, .25)) * np.hanning(int(SR * .4)) ** .3, v(39.95) + k * .5, .04)  # it rings
for i in range(5): put(tone(587 * 2 ** (i * 2 / 12), .22, 16, (1, .2)), v(44.35) + .42 * i, .06)  # one to five
clack(v(46.4), .1); put(tone(1175, .8, 5, (1, .3)), v(46.4), .1)  # six
bell = lambda t, vol: [put(hiss(.09, 5000, 12000, 45), t, vol), put(tone(4200, .12, 30), t, vol * .3)]
for t in [*np.arange(v(47.3), v(49.9), .42), *np.arange(v(55.6), END - 1.2, .42)]: bell(t, .03)  # sleigh bells
# soft notes: the letter to Santa, the call, the trip. Nothing while he reads last year's letter
notes(.4, v(11), RISE, .42, .035); notes(v(40.9), v(46.3), RISE, .36, .035); notes(v(47.1), END - 1.4, RISE, .42, .045)
music *= gate(0, END, 1.2)

quiet = r(fx + music, v(33), v(34.2)); finish(fx + music, voice, sys.argv[2])
print('voice %.1f dB, effects %.1f, notes %.1f; his silence %.1f' % (r(voice, 0, 60), r(fx, 0, 60), r(music, v(41), v(46)), quiet))
