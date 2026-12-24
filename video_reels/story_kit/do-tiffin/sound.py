# Sound for "Do Tiffin": every effect and the few soft notes are made here, so there is nothing to license.
# python3 sound.py <voice.mp3> <out.wav>   (needs numpy and ffmpeg)
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
END = 131.6
fx, music, rng, voice = start(END, sys.argv[1])
v = lambda x: x + .3 + (.9 if x > 58.6 else 0) + (.9 if x > 60 else 0) + (.4 if x > 112 else 0) + (1 if x > 123.9 else 0)  # same as film.js

# places
wind, room, dull, bright = noise(80, 500), noise(60, 220), noise(150, 1300), noise(2500, 9000)
park = gate(0, v(7.25)) + gate(v(75), v(91.64)) + gate(v(102.6), v(112.1)) + gate(v(125.45), END)
fx += .011 * wind * park + .01 * room * (1 - park)
out, roof, far = gate(v(45.58), 51.6, .4), gate(51.3, v(63.18), .4) + gate(v(65.66), v(75), .3), gate(v(63.18), v(65.66), .2)
hush = 1 - .45 * gate(58.9, 62, .5)  # the rain steps back for "Papa."
fx += dull * (.03 * out + .026 * roof * hush + .008 * far) + bright * (.012 * out + .005 * roof * hush)
for t in np.arange(.4, END, .55):  # birds
    if park[int(t * SR)] > .9 and rng.random() < .5:
        for k in range(rng.integers(2, 5)): n = np.arange(int(SR * .06)) / SR; put(np.sin(2 * np.pi * (3300 + 900 * rng.random()) * n + 9 * np.sin(2 * np.pi * 28 * n)) * np.hanning(len(n)), t + .09 * k, .012)
# steps, and the things people touch
for t in np.arange(v(4.7), v(7.2), .52): step(t, .05)
for i, t in enumerate(np.arange(v(47.64), 51.4, .314)): step(t, .2); put(hiss(.2, 1500, 6000, 20), t, .05)
for t in np.arange(51.6, 56.2, .56): step(t, .13)
n = np.arange(int(SR * 1.1)) / SR / 1.1; put(band(rng.standard_normal(len(n)), 200, 1500) * np.sin(np.pi * n) ** 3, v(3.75), .12)  # into his eyes
tick = lambda a, b: [put(hiss(.03, 1500, 6000, 160), t, .1) for t in np.arange(v(a), v(b), .5)]
for a, b in ((21.7, 23.1), (32.35, 33.4), (43.3, 45.5)): tick(a, b)
for t in (7.35, 8.8, 10.0, 23.7, 36.2, 36.9, 75.6, 76.6, 101.3): paper(v(t))
for t, f in ((33.9, 620), (34.5, 880), (35.05, 880)): put(tone(f, .18, 22), v(t), .12); put(tone(f * 1.5, .2, 22), v(t) + .07, .1)  # messages
put(tone(1500, .25, 24), v(39.2) + 1.45, .07); put(tone(2300, .2, 30), v(39.2) + 1.48, .04)  # the tear on the notes
clack(60.12, .1); clack(60.24, .06); clack(v(66.95)); clack(v(68.45)); thud(v(101.8), .2); thud(v(118.45), .4); clack(v(118.45), .06); clack(v(122.95), .09); clack(v(123.15), .09)
for t in np.arange(v(79.6), v(85.8), .13):
    if rng.random() < .75: put(hiss(.03, 900, 5000, 130), t, .04)  # typing
for k in range(2):  # the phone rings
    for j in range(8): put(tone(1318 if j % 2 else 1046, .09, 12, (1, .3)), v(90.02) + k * .62 + j * .06, .1)
# a few soft notes: the start, the work, the end. Nothing in the rain
notes(.4, v(7.0), RISE, .42, .035); notes(v(75.2), v(91.4), RISE, .36, .04); notes(v(102.7), v(111.8), RISE, .36, .035)
notes(v(119.9), v(123.3), (0, 7, 12, 7), .84, .035); notes(v(125.5), END - 1.6, RISE, .42, .045)
music *= gate(0, END, 1.2)

finish(fx + music, voice, sys.argv[2])
print('voice %.1f dB, effects %.1f, notes %.1f' % (r(voice, 0, 40), r(fx, 0, 40), r(music, v(76), v(90))))
print('rain %.1f under the voice at %.1f; rain in the silence %.1f' % (r(fx, 52, 57), r(voice, 52, 57), r(fx, 59, 60)))
