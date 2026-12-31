# Sound for "Pehli chaabi": music and effects in audio/ were made with ElevenLabs (Creator plan, 31 Dec 2026); footsteps, thuds and room tone are made in ../sfx.py.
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
voice *= 1 + .5 * gate(v(23.4) - .3, v(27.1) - .3, .15)[:len(voice)]  # "Chaabi humne di" to "aapne khole" was 5 dB quieter than the rest

A = Path(__file__).parent / 'audio'; snd = lambda name, *a, **k: clip(A / f'{name}.mp3', *a, **k)
fx += .003 * noise(60, 400)  # the quiet room
snd('key-rattle', 0, .1, .08, b=3.3, fade=.5)  # the key shakes in the hand
for t in (.5, 1.35, 2.2, 3.05): thud(t, .1); thud(t + .2, .06)  # a heartbeat
snd('key-palm', .6, v(5.05), .15)  # she takes it
snd('evening', 0, v(5.84) - .5, .08, b=v(11.68) - v(5.84), fade=.8)
put(hiss(.5, 200, 1200, 5), v(11.7), .05)  # the door
snd('people', 1.2, v(12.6), .15, fade=.8)
for a, b in ((11.7, 13.0), (12.8, 14.1), (13.3, 15.0)): [step(t, .06) for t in np.arange(v(a), v(b), .393)]
for i in range(17): snd('key-palm', .6, v(16.35) + (i + 1.2) / 18 * .94 * (v(18.9) - v(16.35)), .07, a=.35, b=.75)  # one light jingle per key on the road
for x in (20.84, 21.2, 22.1, 22.55): snd('pop', 0, v(x), .2)
snd('key-palm', .6, v(24.72), .22); thud(v(24.72), .1)  # the key lands in the palm
snd('doors', .4, v(26.15), .4)  # the doors swing open
for f0 in (30.2, 31.3, 32.7, 34.0): snd('car-pass', 2.2, v(f0) + 3.4, .13, fade=.4)
snd('cheer', 0, v(40.4), .22, fade=.6)
snd('music', 0, 0, .46, to=music, fade=.5)
N = len(music); speech = np.zeros(N); o = int(.3 * SR); m = min(len(voice), N - o); speech[o:o + m] = np.abs(voice[:m]) > .02
w = SR // 2; c = np.cumsum(np.pad(speech, (w, w))); speech = np.minimum(1, 6 * (c[2 * w:] - c[:-2 * w]) / (2 * w))  # 1 while someone speaks, with half a second of slope
music *= (1 - .4 * gate(-1, v(3.4), .6)) * (1 - .62 * speech) * (1 - .75 * gate(v(25.0), v(26.4), .35))  # softer under the voice, almost gone while the doors are shut
finish(fx + music, voice, sys.argv[2])
print('%.1f s, voice %.1f dB, notes %.1f, effects %.1f' % (END, r(voice, 0, v(40)), r(music, v(12), v(23)), r(fx, 0, v(40))))
