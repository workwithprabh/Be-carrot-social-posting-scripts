# Sound for "Roz Paanch Baje": every effect and the few soft notes are made in ../sfx.py and here, so there is nothing to license.
# python3 sound.py <voice.mp3> <out.wav>   (needs numpy and ffmpeg)
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
GAPS = json.loads((Path(__file__).parent / 'gaps.js').read_text().split('default')[1].strip().rstrip(';'))  # the same pauses as the film
v = lambda x: x + .3 + sum(d for at, d in GAPS if x > at)
END = v(69.2) + 2  # same as film.js
fx, music, rng, voice = start(END, sys.argv[1]); parts, last = [], 0
for at, d in GAPS:
    cut = int(at * SR); assert np.abs(voice[cut - 1000:cut + 1000]).max() < .02, f'the pause at {at} s would cut into a word'
    parts += [voice[last:cut], np.zeros(int(d * SR), 'f4')]; last = cut
voice = 1.35 * np.concatenate([*parts, voice[last:]])

# places: the showroom, the evening he doesn't come, outside, the old days on the road. They fade into each other like the pictures
night, day25, inside2, old, back, out = v(36.7) + .25, v(37.7) - .6, v(44.0) - .3, v(51.0) - .6, v(53.8) - .4, v(62.05) - .5
show = gate(0, night + .4, .5) + gate(inside2, old + .5, .5) + gate(back, out + .5, .5); air = gate(day25, inside2 + .4, .6) + gate(out, END, .5); road = gate(old, back + .5, .5)
fx += .008 * noise(60, 220) + .007 * noise(280, 1100) * show + .010 * noise(400, 2600) * air + .03 * noise(50, 180) * road + .012 * noise(300, 1200) * road + .018 * noise(50, 170) * gate(v(62.0), END, 1)
tick = lambda t, vol: put(hiss(.03, 2500, 7000, 120), t, vol)  # the clock
for x in np.arange(.5, v(6.6), 1): tick(x, .035)
for x in np.linspace(v(6.95), v(8.2), 16): tick(x, .05)  # it runs round
for x in np.arange(v(32.9), v(36.6), 1): tick(x, .05)
for x in np.arange(night + .1, day25 - .2, .5): tick(x, .09)  # nothing else in the silence
put(hiss(.35, 900, 5000, 6), v(10.4), .06); clack(v(10.95), .13)  # the seat belt
for x in (*np.arange(v(15.9), v(17.0), .32), *np.arange(v(33.95), v(34.9), .36)): step(x, .05)
put(tone(1900, .1, 45), v(18.35), .03); paper(v(26.0) - .4)
for x in (v(29.95), v(45.75), v(47.75)): clack(x, .06); put(tone(3300, .2, 22, (1, .4)), x + .05, .03)  # the key
for i in range(3): put(tone(440, .5, 1.5, (1, .5)) * (1 + np.sin(2 * np.pi * 22 * np.arange(int(SR * .5)) / SR)) * .5, v(35.3) + i * .75, .022)  # the phone rings
put(hiss(.5, 200, 1800, 5), v(39.3), .1); put(tone(1320, .9, 5, (1, .3)), v(39.4), .05); put(tone(1056, 1.1, 5, (1, .3)), v(39.4) + .28, .05)  # the door
for x in (*np.arange(v(39.8), v(41.2), .35), *np.arange(v(41.9), v(43.0), .35)): step(x, .05)
paper(v(49.3)); put(tone(1175, .8, 5, (1, .3)), v(49.9), .06)  # the licence
for x in (v(61.3) + .12,): put(tone(196, .5, 7, (1, .4, .2)), x, .12); put(tone(147, .8, 5, (1, .4, .2)), x + .32, .12)  # her look
n = np.arange(int(SR * 1.4)) / SR; put(band(rng.standard_normal(len(n)), 60, 420) * np.minimum(1, n / .3) * np.exp(-n * 1.2), v(62.0), .22)  # they drive off
bell = lambda t, vol: [put(hiss(.09, 5000, 12000, 45), t, vol), put(tone(4200, .12, 30), t, vol * .3)]
for t in [*np.arange(.3, v(3.4), .42), *np.arange(day25, v(39.2), .42), *np.arange(out, END - 1.2, .42)]: bell(t, .03)  # sleigh bells
# soft notes. None from the moment she keeps the key to the door on the 25th, so that the silence is felt
notes(.4, v(20.0), RISE, .42, .035); notes(v(42.6), v(58.6), RISE, .42, .04); notes(v(61.95), END - 1.4, RISE, .42, .045)
music *= gate(0, END, 1.2)

quiet = r(fx + music, night + .2, day25 - .1); finish(fx + music, voice, sys.argv[2])
print('voice %.1f dB, effects %.1f, notes %.1f; the silence %.1f' % (r(voice, 0, v(60)), r(fx, 0, v(60)), r(music, v(43), v(58)), quiet))
