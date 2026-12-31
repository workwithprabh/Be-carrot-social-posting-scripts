# Sound for "Apni gaadi": every effect and the soft notes are made in ../sfx.py and here, so there is nothing to license.
# python3 sound.py <voice.mp3> <out.wav>   (needs numpy and ffmpeg)
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
GAPS = json.loads((Path(__file__).parent / 'gaps.js').read_text().split('default')[1].strip().rstrip(';'))  # the same pauses as the film
v = lambda x: x + .3 + sum(d for at, d in GAPS if x > at)
END = v(77.5) + 1.9  # same as film.js
fx, music, rng, voice = start(END, sys.argv[1]); parts, last = [], 0
for at, d in GAPS:
    cut = int(at * SR); assert np.abs(voice[cut - 1000:cut + 1000]).max() < .02, f'the pause at {at} s would cut into a word'
    parts += [voice[last:cut], np.zeros(int(d * SR), 'f4')]; last = cut
voice = 1.35 * np.concatenate([*parts, voice[last:]])

home = gate(0, v(13.95), .4) + gate(v(21.9), v(25.5), .4) + gate(v(44.1), v(58.0), .5)
fx += .004 * noise(60, 400) * home + .006 * noise(200, 2500) * (1 - np.clip(home, 0, 1))  # the quiet room, or the day outside
for t in np.arange(.5, END, 1.0):  # the wall clock
    if home[int(t * SR)] > .5: put(hiss(.02, 1500, 5000, 180), t, .035)
def scratch(a, b, vol=.05):  # a pen on paper
    n = int(SR * (b - a)); k = np.arange(n) / n; put(band(rng.standard_normal(n), 1800, 6500) * np.sin(np.pi * k) ** .5 * (.6 + .4 * np.sin(k * 40)), a, vol)
for x in (7.3, 8.2, 9.1): paper(v(x), .08)
for a, b in ((12.6, 13.04), (13.08, 13.5), (22.65, 23.04), (23.08, 23.45)): scratch(v(a), v(b))
for d in (0, .16): put(tone(2093, .7, 7, (1, .4, .2)), v(14.05) + d, .035)  # the bicycle bell
for f in (311, 392): put(band(tone(f, .4, 2, (1, .6, .4)), 200, 2400), v(15.95), .035)  # the bus
for i, f in enumerate((523, 659, 784)): put(tone(f, .8, 5, (1, .2)), v(17.1) + .1 * i, .035)  # the laptop wakes
thud(v(18.3), .2)  # PAID
for i, t in enumerate(np.arange(v(25.5) + .15, v(27.3), .462)): step(t, .11)
for i in range(4): scratch(v(35.05) + i * .525, v(35.05) + i * .525 + .3, .03)
for x in (41.2, 41.9, 42.6, 43.25): put(tone(1175, .5, 9, (1, .3)), v(x), .045); put(tone(1568, .5, 9, (1, .3)), v(x) + .08, .04)  # messages
t0 = v(44.6)
for i in range(4): put(tone(523, 1.6, 2.6, (1, .35, .2, .1)), t0 + i * .8, .03)  # twelve
for d, ln in ((0, 1.5), (.5, 1.7), (1, 1.4)):  # fireworks behind the window, with the pictures
    for x in np.arange(t0 + d, v(56.4), ln + .5): put(tone(65, .5, 9), x, .07); put(hiss(.5, 200, 1600, 9), x, .035); [put(hiss(.02, 2500, 6000, 150), x + .15 + .6 * rng.random(), .015) for _ in range(6)]
paper(v(46.35), .08); clack(v(53.2), .02); thud(v(55.65), .22)  # the diary, the pen, his hand on Papa's
for d in (0, .07, .15, .24): put(tone(2600 + 900 * rng.random(), .3, 16, (1, .5)), v(62.55) + d, .035)  # the key
paper(v(65.1), .08); a = v(68.5); scratch(a, a + .28, .07); scratch(a + .29, a + .75, .08)  # the tick, stroke by stroke as in the film
n = np.arange(int(SR * 3.4)) / SR; put(band(rng.standard_normal(len(n)), 50, 380) * np.minimum(1, n / .4) * np.minimum(1, (3.4 - n) / .8) / .3, v(69.3), .05)  # their car
for f in (293.66, 369.99, 440, 587.33): put(tone(f, 3.2, 1.2, (1, .2)), a + .8, .04, music)  # and the whole chord

notes(.4, v(13.4), RISE, .62, .030); notes(v(14.0), v(21.7), RISE, .42, .040); notes(v(25.5), v(43.8), RISE, .42, .036); notes(t0 + .3, v(52.6), RISE, .55, .032); notes(v(58.2), v(68.2), RISE, .5, .040); notes(a + 1.6, END - 1.2, RISE, .4, .050)  # no notes while he crosses it out, reads it, or is stopped
music *= gate(0, END, .8)

finish(fx + music, voice, sys.argv[2])
print('%.1f s, voice %.1f dB, notes %.1f, effects %.1f' % (END, r(voice, 0, v(76)), r(music, v(58), v(68)), r(fx, 0, v(76))))
