# Sound for "Apni gaadi": music and effects in audio/ were made with ElevenLabs (Creator plan, 31 Dec 2026); the rest is made in ../sfx.py and here.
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
voice = 1.35 * even(np.concatenate([*parts, voice[last:]]))
A = Path(__file__).parent / 'audio'; snd = lambda name, *a, **k: clip(A / f'{name}.mp3', *a, **k); tune = lambda name, *a, **k: bed(A / f'{name}.mp3', *a, **k)

home = gate(0, v(13.95), .4) + gate(v(21.9), v(25.5), .4) + gate(v(44.1), v(58.0), .5)
fx += .004 * noise(60, 400) * home + .004 * noise(200, 2500) * (1 - np.clip(home, 0, 1))  # the quiet room, or the day outside
for t in np.arange(.5, END, 1.0):  # the wall clock
    if home[int(t * SR)] > .5: put(hiss(.02, 1500, 5000, 180), t, .035)
page = lambda x: snd('page', .7, v(x) + .1, .15, a=.4)
strike = lambda t, vol=.13: snd('strike', .2, t, vol, a=.15, b=.6)
for x in (7.3, 8.2, 9.1, 46.35, 65.1): page(x)
for x in (12.6, 13.08, 22.65, 23.08): strike(v(x))
snd('bicycle', 0, v(14.05), .12); snd('bus', .2, v(15.95), .10); snd('stamp', .1, v(18.3), .30)
for i, f in enumerate((523, 659, 784)): put(tone(f, .8, 5, (1, .2)), v(17.1) + .1 * i, .035)  # the laptop wakes
for i, t in enumerate(np.arange(v(25.5) + .15, v(27.3), .462)): step(t, .11)
snd('writing', .3, v(35.05), .11)
for x in (41.2, 41.9, 42.6, 43.25): snd('message', 0, v(x), .11)
t0 = v(44.6)
for i in range(4): snd('midnight', .2, t0 + i * .8, .10, a=.15, b=3, fade=1)  # twelve
snd('fireworks-far', 0, t0, .20, fade=1.5)  # behind the window
clack(v(53.2), .02); thud(v(55.65), .22)  # the pen, his hand on Papa's
snd('birds', 0, v(57.95) - .5, .07, fade=1.5)  # morning
clip(A.parent.parent / 'pehli-chaabi/audio/key-palm.mp3', .6, v(62.55), .16)  # the key
a = v(68.5); strike(a, .14); strike(a + .29, .16)  # the tick, stroke by stroke as in the film
snd('drive', 0, v(69.3), .14, fade=.8)  # their car

tune('music-diary', 0, -23.5, b=v(21.7), fade=.8); music *= 1 - .8 * gate(v(12.4), v(13.9), .3)  # hushed while he crosses it out
tune('music-showroom', v(25.4), -22.5, b=v(43.8) - v(25.4), fade=.6)
tune('music-diary', v(45.4), -23.5, b=v(52.7) - v(45.4), fade=.6)  # the same tune for the new diary; it stops when he lifts the pen
tune('music-morning', a + .6 - 12, -21.5)  # its strings open up at 12 s: on the tick
music *= 1 - .62 * speech(voice)
music *= gate(0, END, .8)

finish(fx + music, voice, sys.argv[2])
print('%.1f s, voice %.1f dB, notes %.1f, effects %.1f' % (END, r(voice, 0, v(76)), r(music, v(58), v(68)), r(fx, 0, v(76))))
