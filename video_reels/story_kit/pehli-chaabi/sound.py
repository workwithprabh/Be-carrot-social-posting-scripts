# Sound for "Pehli chaabi": every effect and the soft notes are made in ../sfx.py and here, so there is nothing to license.
# python3 sound.py <voice.mp3> <out.wav>   (needs numpy and ffmpeg)
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
GAPS = json.loads((Path(__file__).parent / 'gaps.js').read_text().split('default')[1].strip().rstrip(';'))  # the same pauses as the film
v = lambda x: x + .3 + sum(d for at, d in GAPS if x > at)
END = v(41.36) + 2.3  # same as film.js
fx, music, rng, voice = start(END, sys.argv[1]); parts, last = [], 0
for at, d in GAPS:
    cut = int(at * SR); assert np.abs(voice[cut - 1000:cut + 1000]).max() < .02, f'the pause at {at} s would cut into a word'
    parts += [voice[last:cut], np.zeros(int(d * SR), 'f4')]; last = cut
voice = 1.35 * np.concatenate([*parts, voice[last:]])

def jingle(t, vol): [put(tone(2600 + 900 * rng.random(), .3, 16, (1, .5)), t + d, vol) for d in (0, .07, .15)]
def pop(t, vol=.06): put(tone(520, .14, 22, (1, .3)), t, vol); put(tone(1040, .5, 8, (1, .3)), t + .05, vol * .8)
out = gate(v(5.84) - .5, v(11.68) - .6, .5); fx += .003 * noise(60, 400) + .006 * noise(150, 900) * out  # the quiet room; the empty evening road
for t in np.arange(.25, v(3.3), .24): put(tone(2500 + 1100 * rng.random(), .16, 26, (1, .4)), t, .012 + .008 * rng.random())  # the key shakes in the hand
for t in (.5, 1.35, 2.2, 3.05): thud(t, .1); thud(t + .2, .06)  # a heartbeat
clack(v(5.05), .035); jingle(v(5.05), .035)  # she takes it
put(hiss(.5, 200, 1200, 5), v(11.7), .05)  # the door
for a, b in ((11.7, 13.0), (12.8, 14.1), (13.3, 15.0)): [step(t, .09) for t in np.arange(v(a), v(b), .393)]
for i in range(17): t = v(16.35) + (i + 1.2) / 18 * .94 * (v(18.9) - v(16.35)); put(tone(880 * 2 ** (RISE[i % 8] / 12), .3, 12, (1, .4)), t, .022)  # one soft note per key
for x in (20.84, 21.2, 22.1, 22.55): pop(v(x))
jingle(v(24.72), .04); thud(v(24.72), .1)  # the key lands in the palm
n = np.arange(int(SR * 1.1)) / SR; put(band(rng.standard_normal(len(n)), 120, 700) * np.sin(np.pi * n / 1.1) ** 2 / .3, v(26.15), .035); thud(v(26.15), .16)  # the doors swing open
for f in (293.66, 440, 587.33, 739.99): put(tone(f, 3.4, 1.1, (1, .2)), v(26.45), .035, music)
for f0 in (30.2, 31.3, 32.7, 34.0): n = np.arange(int(SR * 1.8)) / SR; put(band(rng.standard_normal(len(n)), 60, 500) * np.sin(np.pi * n / 1.8) ** 2 / .3, v(f0) + 2.6, .03)  # the cars go by
for d in np.arange(0, 2.2, .37): put(tone(1175 * 2 ** (rng.choice([0, 4, 7, 12]) / 12), .8, 5, (1, .3)), v(40.4) + d, .02)  # the confetti
for f in (293.66, 369.99, 440, 587.33): put(tone(f, 3.2, 1.0, (1, .2)), v(40.4), .04, music)

notes(v(4.9), v(5.7), RISE, .42, .034); notes(v(5.9), v(10.9), RISE, .84, .030); notes(v(11.68), v(23.2), RISE, .42, .038); notes(v(23.7), v(25.6), RISE, .62, .030); notes(v(26.9), v(30.6), RISE, .5, .038); notes(v(30.9), v(36.6), RISE, .36, .040); notes(v(36.9), END - 1.2, RISE, .42, .044)  # no notes while the hands tremble or the doors are shut
music *= gate(0, END, .8)

finish(fx + music, voice, sys.argv[2])
print('%.1f s, voice %.1f dB, notes %.1f, effects %.1f' % (END, r(voice, 0, v(40)), r(music, v(12), v(23)), r(fx, 0, v(40))))
