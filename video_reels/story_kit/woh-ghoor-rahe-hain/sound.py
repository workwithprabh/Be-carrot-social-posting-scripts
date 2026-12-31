# Sound for "Woh uncle ghoor rahe hain": music and effects in audio/ were made with ElevenLabs (Creator plan, 31 Dec 2026); the rest is made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>   (needs numpy and ffmpeg)
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
GAPS = json.loads((Path(__file__).parent / 'gaps.js').read_text().split('default')[1].strip().rstrip(';'))  # the same pauses as the film
v = lambda x: x + .3 + sum(d for at, d in GAPS if x > at)
END = v(83.24) + 1.9  # same as film.js
fx, music, rng, voice = start(END, sys.argv[1]); parts, last = [], 0
for at, d in GAPS:
    cut = int(at * SR); assert np.abs(voice[cut - 1000:cut + 1000]).max() < .02, f'the pause at {at} s would cut into a word'
    parts += [voice[last:cut], np.zeros(int(d * SR), 'f4')]; last = cut
voice = 1.35 * even(np.concatenate([*parts, voice[last:]]))
A = Path(__file__).parent / 'audio'; snd = lambda name, *a, **k: clip(A / f'{name}.mp3', *a, **k); voice[int((v(29.35) - .3) * SR):int((v(30.4) - .3) * SR)] *= 2  # "Gaadi band" was swallowed
tune = lambda name, *a, **k: bed(A / f'{name}.mp3', *a, **k)

for t in np.arange(0, END, 24.5): snd('jam', 0, t, .04, fade=.5)  # the road at night
# the song in the car: heard through the windows, louder when Papa turns it up, gone with the battery
die = v(29.43); BAR = 4 * 60 / 110; song = np.zeros(len(music))
for i in (0, 1): snd('music-party', 0, v(9.8) + i * 6 * BAR, 1, b=6 * BAR if i == 0 else 9, to=song, fade=.01)
song = band(song, 60, 2200); song /= np.sqrt(np.mean(song[int(v(10) * SR):int(die * SR)] ** 2)); level = .028 * gate(v(9.8), v(21.7), .3) + .062 * gate(v(21.7), v(23.2), .15) + .022 * gate(v(23.2), die, .15)
for x in (28.07, 28.84): level *= 1 - .9 * gate(v(x), v(x) + .3, .04)  # the wire
for x in (28.07, 28.84): snd('tik', .45, v(x), .3); put(tone(150, .12, 30, (1, .6, .4)), v(x), .12)
snd('power-down', .1, die, .035)
for x in (31.75, 32.05, 32.3): snd('horn', .2, v(x), .16, a=.15, b=.5)
for i, t in enumerate(np.arange(v(32.45), v(35.0), .476)): snd('steps', .72, t, .10 + .03 * i, a=.65, b=1.0)
for t in (v(35.35), v(35.6), v(36.0)): put(tone(58, .3, 12), t, .22)  # his heart, or Papa's
snd('window', 0, v(36.4), .12)  # the window goes down
for x in np.arange(v(43.6), v(46.9), .27): put(hiss(.03, 2500, 7000, 90), x + .05 * rng.random(), .045)  # the lamp
put(tone(1175, 1.1, 4, (1, .3)), v(48.9), .045); put(tone(1568, 1.2, 4, (1, .3)), v(48.9) + .16, .035)  # his jacket
snd('bonnet', .1, v(51.3), .22); thud(v(52.1), .12)
for x in (54.95, 55.25, 55.55): snd('spanner', .5, v(x), .16, a=.42, b=.75)
clack(v(55.9), .08)
s = v(58.62); snd('engine-start', .35, s, .3, fade=.8); fx += .016 * noise(45, 150) * gate(s, v(68.2), .6)  # it starts
for i, x in enumerate((v(60.95), v(60.95) + .33)): put(tone((196, 147)[i], .6, 6, (1, .4, .2)), x, .11)  # the jam is back
for x in (63.8, 64.62, 65.44, 66.29, 66.62, 66.95, 67.28, 67.61, 67.94, 68.24): put(tone(784, .16, 16, (1, .3)), v(x), .06)
t0 = v(68.36); snd('fireworks', 0, t0, .18, fade=1); snd('fireworks', 4, t0 + 10, .14, a=4, b=END - t0 - 6.5, fade=1); snd('crowd', .4, t0 + .1, .2, fade=1); snd('crowd', .4, v(83.0), .14, fade=.6)
for i in range(3): snd('horns', .1, v(69.9) + i * .838, .07, a=.08, b=.36)  # every horn in the jam, once per flash
tune('music-sly', 0, -26, b=v(9.8) - .1, fade=.4); tune('music-sly', v(31.0), -25, a=10, b=10 + v(41.6) - v(31.0), fade=.3)  # it stops when he says what he was really looking at
tune('music-help', v(47.5), -25, b=v(57.3) - v(47.5), fade=.6); tune('music-help', s + .5, -25, a=10, b=10 + v(60.9) - s - .5, fade=.1); tune('music-help', v(62.0), -25, a=15, b=15 + t0 - v(62.0), fade=.1)
tune('music-midnight', t0, -21)
music *= 1 - .62 * speech(voice); music += song * level
music *= gate(0, END, .8)

finish(fx + music, voice, sys.argv[2])
print('%.1f s, voice %.1f dB, song %.1f, loud song %.1f, notes %.1f, effects %.1f' % (END, r(voice, 0, v(80)), r(music, v(12), v(21)), r(music, v(21.8), v(23.1)), r(music, v(48), v(57)), r(fx, 0, v(80))))
