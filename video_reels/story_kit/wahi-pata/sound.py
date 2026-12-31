# Sound for "Wahi pata": music and effects in audio/ were made with ElevenLabs (Creator plan, 31 Dec 2026); a few come from the other New Year films, the rest is made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>   (needs numpy and ffmpeg)
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
GAPS = json.loads((Path(__file__).parent / 'gaps.js').read_text().split('default')[1].strip().rstrip(';'))  # the same pauses as the film
v = lambda x: x + .3 + sum(d for at, d in GAPS if x > at)
END = v(34.5) + 2.5; T1, T2, T3, BACK = v(7.97) - 1, v(10.94) - 1.15, v(13.74) - 1.15, v(18.34) - 1.05; G1, G4 = v(7.05), v(17.0)  # same as film.js
fx, music, rng, voice = start(END, sys.argv[1]); parts, last = [], 0
for at, d in GAPS:
    cut = int(at * SR); assert np.abs(voice[cut - 1000:cut + 1000]).max() < .02, f'the pause at {at} s would cut into a word'
    parts += [voice[last:cut], np.zeros(int(d * SR), 'f4')]; last = cut
voice = 1.35 * even(np.concatenate([*parts, voice[last:]]))
A = Path(__file__).parent; snd = lambda name, *a, **k: clip((A / name if '/' in name else A / 'audio' / name).with_suffix('.mp3'), *a, **k)
DEM, DEH, ARAV = '../apni-gaadi/audio/', '../woh-ghoor-rahe-hain/audio/', '../pehli-chaabi/audio/'

for t in np.arange(0, T2, 7.0): snd(DEM + 'birds', 0, t, .05, b=min(8, T2 - t + .5), fade=1)  # quiet mornings, before the town grew
for a, b in ((1.2, 2.7), (v(4.1), v(5.9)), (v(14.6), v(15.0)), (v(24.0), v(24.85))):  # walking in
    for i, t in enumerate(np.arange(a + .15, b, .33)): step(t, .10)
for t in (G1 - .15, G4 + .1, v(34.2) + .35): snd('bell', .15, t, .22)  # the bell: he, his daughter, and once more at the end
snd('giggle', .2, G4 + .12, .16)
for t in (G1 + .72, v(25.05)): thud(t, .2)  # the two handshakes
for t, vol in ((T1, .13), (T2 + .1, .13), (T3 + .1, .13), (BACK, .18), (v(19.0), .08), (v(19.9), .08), (v(20.4), .08)): snd('sheet', .9, t + .4, vol)  # time moves on, like a page
for t in (T1 + .75, T2 + 1.15, T2 + 1.28, T3 + .75, T3 + .9, v(26.83) + .1): paper(t, .04)  # people turn into view
snd('old-car', 0, T1 + .05, .15, b=2.6, fade=.8); snd(DEM + 'drive', 1, T2 + .45, .08, a=.4, b=2.2, fade=.7)
snd(DEM + 'drive', 1, T2 + 1.1, .11, a=.4, b=1.8, fade=.5); snd(DEM + 'drive', 1, T3 + .5, .11, a=.4, b=2.4, fade=.8)
for i in range(3): snd('old-car' if i < 2 else DEM + 'drive', .8, v(18.34) + .75 + .62 * i, .11, a=.2, b=1.7, fade=.6)  # the cars change
for t in (v(9.95), v(12.9)): snd(ARAV + 'key-palm', .6, t, .13)
snd(DEH + 'fireworks', 0, v(31.9), .11, b=min(14, END - v(31.9)), fade=1.2); snd(DEH + 'crowd', .4, v(33.9), .13, fade=1)

bed(A / 'audio/music.mp3', 0, -21.5, a=.6, b=.6 + END, fade=.4)  # it builds up to "Happy New Year"
music *= 1 - .62 * speech(voice)
music *= gate(0, END, .8)

finish(fx + music, voice, sys.argv[2])
print('%.1f s, voice %.1f dB, notes %.1f, effects %.1f' % (END, r(voice, 0, v(34)), r(music, 0, END), r(fx, 0, END)))
