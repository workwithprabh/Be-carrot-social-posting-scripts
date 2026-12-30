# Sound for "Barah Baje Se Pehle": every effect and the few soft notes are made in ../sfx.py and here, so there is nothing to license.
# python3 sound.py <voice.mp3> <out.wav>   (needs numpy and ffmpeg)
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
GAPS = json.loads((Path(__file__).parent / 'gaps.js').read_text().split('default')[1].strip().rstrip(';'))  # the same pauses as the film
v = lambda x: x + .3 + sum(d for at, d in GAPS if x > at)
END = v(59.52) + 2.4  # same as film.js
fx, music, rng, voice = start(END, sys.argv[1]); parts, last = [], 0
for at, d in GAPS:
    cut = int(at * SR); assert np.abs(voice[cut - 1000:cut + 1000]).max() < .02, f'the pause at {at} s would cut into a word'
    parts += [voice[last:cut], np.zeros(int(d * SR), 'f4')]; last = cut
voice = 1.35 * np.concatenate([*parts, voice[last:]])

# places: the showroom, test drives outside, the night she is alone, the morning. They fade into each other like the pictures
car1, day31, night, late, name, seen, car2, out = v(3.48) - .35, v(6.1) - .45, v(18.48) - .6, v(24.84) - .35, v(35.0), v(36.44) - .3, v(38.06) - .3, v(41.48) - .6
show = gate(0, car1 + .4, .4) + gate(day31, late + .6, .6) + gate(seen, car2 + .4, .4); air = gate(car1, day31 + .4, .4) + gate(car2, END, .5); road = gate(car1, day31 + .4, .4) + gate(car2, out + .3, .4)
fx += .007 * noise(60, 220) + .007 * noise(280, 1100) * show + .010 * noise(400, 2600) * air + .022 * noise(50, 180) * road + .02 * noise(50, 170) * gate(v(54.7), END, .8)
tick = lambda t, vol: put(hiss(.03, 2500, 7000, 120), t, vol)
for x in np.arange(late + .6, v(30.6), .5): tick(x, .075)  # only the clock, until the form comes out
for x in (1.45, v(20.45), v(20.95), v(53.2)): clack(x, .06); put(tone(3300, .2, 22, (1, .4)), x + .05, .03)  # the key, three times
paper(v(6.1) - .3); paper(v(11.4)); paper(v(28.1)); paper(v(31.0)); paper(v(35.0))  # calendar, envelope, form
for x in np.arange(v(18.3), v(20.4), .33): step(x, .05)  # they leave
for x in (v(23.0), v(23.35)): put(tone(196, .3, 9, (1, .4, .2)), x, .035)  # no
put(tone(1175, 1.1, 4, (1, .3)), v(35.45), .06); put(tone(1568, 1.2, 4, (1, .3)), v(35.45) + .16, .045)  # her name
for i, x in enumerate((v(52.76) + .15, v(52.76) + .5)): put(tone((196, 147)[i], .6, 6, (1, .4, .2)), x, .12)  # her look
n = np.arange(int(SR * 1.4)) / SR; put(band(rng.standard_normal(len(n)), 60, 420) * np.minimum(1, n / .3) * np.exp(-n * 1.2), v(54.55), .2)  # she drives off, slowly
for i, x in enumerate((v(56.72) - .4, v(56.72) - .1, v(58.46))): put(hiss(.25, 300, 6000, 14), x, .16)  # confetti
notes(.4, v(16.6), RISE, .42, .035); notes(v(35.4), v(47.6), RISE, .42, .042); notes(v(53.0), END - 1.4, RISE, .42, .045)  # none from her fear until her name
music *= gate(0, END, 1.2)

finish(fx + music, voice, sys.argv[2])
print('%.1f s, voice %.1f dB, effects %.1f, notes %.1f; the silence %.1f' % (END, r(voice, 0, v(56)), r(fx, 0, v(56)), r(music, v(36), v(47)), r(fx + music, late + 1, v(30))))
