# Sound for "Ek Seat": every effect and the few soft notes are made in ../sfx.py and here, so there is nothing to license.
# python3 sound.py <voice.mp3> <out.wav>   (needs numpy and ffmpeg)
import json, subprocess, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
GAPS = json.loads((Path(__file__).parent / 'gaps.js').read_text().split('default')[1].strip().rstrip(';'))  # the same pauses as the film
v = lambda x: x + .3 + sum(d for at, d in GAPS if x > at)
END, T2 = v(57.73) + 1.9, v(36.25) + 1.65  # same as film.js
fx, music, rng, voice = start(END, sys.argv[1]); parts, last = [], 0
for at, d in GAPS:
    cut = int(at * SR); assert np.abs(voice[cut - 1000:cut + 1000]).max() < .02, f'the pause at {at} s would cut into a word'
    parts += [voice[last:cut], np.zeros(int(d * SR), 'f4')]; last = cut
voice = np.concatenate([*parts, voice[last:]])
papa = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(Path(__file__).parent / 'voice-papa.mp3'), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4')  # his three lines, in the long pause
i = int((T2 - .3) * SR); assert np.abs(voice[i:i + len(papa)]).max() < .02, 'the new lines would cover a word'
voice[i:i + len(papa)] += papa; voice *= 1.35

# places: the showroom, a quiet house, the street, the road. They fade into each other like the pictures
home, night, away, bring, there, trip, wish = v(15.67) - .5, v(20.98) - 1, v(32.31) - .6, T2 + 6.95, v(36.53) - .5, v(52.25) - .5, v(54.69) - .5
show = gate(0, home + .5, .5) + gate(T2 + 3.6, T2 + 5.5, .4) + gate(there, trip + .5, .5); road = gate(trip, wish + .5, .5); leaving = gate(v(36.25) - .3, T2 + .2, .9); ride = gate(wish, END, .5)
fx += .009 * noise(60, 220) + .007 * noise(280, 1100) * show + .012 * noise(80, 500) * (gate(away, T2 + .25, .5) + gate(bring, there + .5, .5)) + .03 * noise(50, 180) * (road + .8 * leaving) + .012 * noise(300, 1200) * (road + .8 * leaving) + .014 * noise(50, 180) * ride
# people and things
run = v(49.5) + .1
for x in (v(.1), v(2.15), v(13.0), v(14.0), v(25.44) + .15, v(30.2), T2 + .1, v(41.92) + 1.5, v(44.9) + .5): paper(x)
for x in (*np.arange(there + .1, v(39.2), .26), *np.arange(run, run + 1.9, .2)): step(x, .05)
for x in (16.9, 18.8): put(hiss(.3, 600, 5000, 10), v(x), .06)  # the season changes
n = np.arange(int(SR * 1.0)) / SR; put(band(rng.standard_normal(len(n)), 150, 1200) * np.sin(np.pi * n) ** 2, v(23.1), .16)  # the bag slides out
clack(v(24.62), .09); thud(v(25.02), .2); thud(v(41.05), .22)  # the bag opens; Dadi sits down
for i in range(5): put(tone(587 * 2 ** (i * 2 / 12), .22, 16, (1, .2)), v(42.3) + .36 * i, .06)  # one to five
clack(v(44.28), .1); put(tone(1175, .8, 5, (1, .3)), v(44.28), .1)  # six
for d, k in ((0, 1), (.09, .7)): put(hiss(.05, 1500, 9000, 70), v(51.55) + d, .22 * k)  # the camera
bell = lambda t, vol: [put(hiss(.09, 5000, 12000, 45), t, vol), put(tone(4200, .12, 30), t, vol * .3)]
for t in [*np.arange(.3, v(5), .42), *np.arange(v(45.157) - .4, v(49.3), .42), *np.arange(trip, END - 1.2, .42)]: bell(t, .03)  # sleigh bells
# soft notes: the letter, then from the morning Dadi comes along to the end. Nothing from the door to the old car, so that the silence is felt
notes(.4, home - .2, RISE, .42, .035); notes(bring + .2, v(44.2), RISE, .42, .04); notes(v(45.157) - .4, END - 1.4, RISE, .42, .045)
music *= gate(0, END, 1.2)

quiet = r(fx + music, v(29.2), v(29.2) + .9); finish(fx + music, voice, sys.argv[2])
print('voice %.1f dB, effects %.1f, notes %.1f; his silence %.1f' % (r(voice, 0, v(54)), r(fx, 0, v(54)), r(music, v(38), v(44)), quiet))
