# Sound for "Ek Dabba Extra": every effect and the few soft notes are made in ../sfx.py and here, so there is nothing to license.
# python3 sound.py <voice.mp3> <out.wav>   (needs numpy and ffmpeg)
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
GAPS = json.loads((Path(__file__).parent / 'gaps.js').read_text().split('default')[1].strip().rstrip(';'))  # the same pauses as the film
v = lambda x: x + .3 + sum(d for at, d in GAPS if x > at)
END = v(79.6) + 1.9  # same as film.js
fx, music, rng, voice = start(END, sys.argv[1]); parts, last = [], 0
for at, d in GAPS:
    cut = int(at * SR); assert np.abs(voice[cut - 1000:cut + 1000]).max() < .02, f'the pause at {at} s would cut into a word'
    parts += [voice[last:cut], np.zeros(int(d * SR), 'f4')]; last = cut
voice = 1.35 * np.concatenate([*parts, voice[last:]])

# places: the street in the evening, inside the car, home, the workshop. They fade into each other like the pictures
road = [(6.0, 9.4), (72.04 - .6, 74.3)]; street = gate(0, v(9.5), .4) + gate(v(11.1), v(19.1), .4) + gate(v(28.9), v(32.2), .4) + gate(v(35.2), v(36.9), .4) + gate(v(40.1), v(41.5), .3) + gate(v(71.6), v(74.4), .5)
shed = gate(v(36.9), v(40.1), .4) + gate(v(41.5), v(44.6), .4) + gate(v(53.0), v(57.4), .4) + gate(v(74.3), END, .5)
fx += .008 * noise(60, 220) + .010 * noise(400, 2600) * street + .009 * noise(280, 1300) * shed
fx += .022 * noise(50, 180) * (sum(gate(v(a), v(b), .5) for a, b in road) + gate(v(9.3), v(11.2), .3) + gate(v(27.7), v(29.0), .3)) + .02 * noise(50, 170) * gate(v(36.9), v(39.4), .6)
tick = lambda t, vol: put(hiss(.03, 2500, 7000, 120), t, vol)
ting = lambda t, vol=.05, f=1320: (put(tone(f, .9, 5, (1, .3)), t, vol), put(tone(f * 1.26, 1.1, 5, (1, .3)), t + .14, vol))
paper(v(3.4)); thud(v(4.8), .16); ting(v(4.8), .04, 990)  # one box too many
for x in np.arange(v(9.4), v(11.0), .5): tick(x, .06)
for x in (v(13.96), v(14.15)): put(tone(880 if x < v(14.1) else 698, .8, 5, (1, .3)), x, .05)  # the door bell
thud(v(15.35), .1); [step(v(x), .05) for x in np.arange(15.7, 17.2, .24)]  # the children jump
for x in np.arange(v(20.0), v(21.1), .22): put(hiss(.12, 2500, 7000, 24), x, .03)  # crayons
for x in np.arange(v(27.7), v(29.0), .5): tick(x, .08)
[put(tone(523 if i else 659, 1.3, 3, (1, .3)), v(28.1) + .35 * i, .05) for i in (0, 1)]  # eight o'clock
thud(v(31.15), .12); ting(v(32.2), .035, 1760)  # the last box; the shop's bell
ting(v(36.12), .05, 1175)  # he remembers
for i in range(2): put(tone(440, .4, 1.5, (1, .5)) * (1 + np.sin(2 * np.pi * 22 * np.arange(int(SR * .4)) / SR)) * .5, v(40.15) + i * .62, .025)  # it rings
for x in (42.3, 44.9, 56.7): clack(v(x), .035)  # a spanner somewhere
put(hiss(.5, 300, 2500, 5), v(48.0), .09); paper(v(48.15), .06); paper(v(49.2), .04); paper(v(50.95)); paper(v(59.0) - .1, .04)
for x in np.arange(v(55.3), v(56.1), .34): step(x, .05)  # the advisor walks up
for x in np.linspace(v(63.35), v(64.5), 9): put(hiss(.11, 1800, 6000, 20), x, .05)  # Guddi writes his name
put(hiss(.2, 200, 1500, 14), v(66.35), .08); ting(v(66.4), .05)  # the cap
bell = lambda t, vol: [put(hiss(.09, 5000, 12000, 45), t, vol), put(tone(4200, .12, 30), t, vol * .3)]
for t in [*np.arange(.3, v(3.2), .42), *np.arange(v(15.9), v(17.4), .21), *np.arange(v(71.6), END - 1.2, .42)]: bell(t, .03)  # sleigh bells
# soft notes. They stop while he wonders, and again at the drawing, so that "Raju tha" lands in silence
notes(.4, v(27.4), RISE, .42, .035); notes(v(45.0), v(52.6), RISE, .42, .035); notes(v(61.0), END - 1.4, RISE, .42, .045)
music *= gate(0, END, 1.2) * (1 - gate(v(53.2), v(60.8), .6))

quiet = r(fx + music, v(59.7), v(60.8)); finish(fx + music, voice, sys.argv[2])
print('voice %.1f dB, effects %.1f, notes %.1f; the silence %.1f' % (r(voice, 0, v(60)), r(fx, 0, v(60)), r(music, v(62), v(72)), quiet))
