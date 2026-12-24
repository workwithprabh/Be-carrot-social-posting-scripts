# Sound for "Recorded Call": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
END = 115.8
fx, music, rng, voice = start(END, sys.argv[1]); voice = 1.6 * voice  # this take is 4 dB quieter than Do Tiffin's
v = lambda x: x + .3 + (.6 if x > 52.2 else 0) + (.5 if x > 97.7 else 0) + (1 if x > 109 else 0)  # same as film.js

# places: a busy call centre, a quiet house. The call centre goes silent after "Khana kha liya?"
N = len(fx); t = np.arange(N) / SR
hall = gate(0, v(34.36)) + gate(v(40.5), v(49.95)) + .12 * gate(v(52.1), v(57.8), .1) + gate(v(57.8), v(61.15)) + .6 * gate(v(110.68), END)
talkers = sum(np.clip(np.sin(2 * np.pi * f * t + p) + .5 * np.sin(2 * np.pi * f * .37 * t + p), 0, 1) for f, p in ((2.7, 0), (3.3, 2), (3.9, 4))) / 2
fx += hall * (.010 * noise(60, 220) + .010 * noise(280, 1100) * talkers) + .008 * noise(60, 220) * (1 - np.clip(hall, 0, 1))
key = lambda x, vol=.04: put(hiss(.03, 900, 5000, 130), x, vol)
def typing(a, b, vol=.04, gap=.13):
    for x in np.arange(v(a), v(b), gap):
        if rng.random() < .75: key(x, vol)
typing(0, 4, .035); typing(17, 20.4, .025); typing(48.4, 49.3, .05)
for x in (9.2, 23.9, 45.4):  # other phones in the room
    for j in range(6): put(tone(1318 if j % 2 else 1046, .09, 12, (1, .3)), v(x) + j * .06, .018)
n = np.arange(int(SR * 1.1)) / SR / 1.1; put(band(rng.standard_normal(len(n)), 200, 1500) * np.sin(np.pi * n) ** 3, v(6.0), .1)  # into her eyes
n = np.arange(int(SR * .6)) / SR / .6; put(band(rng.standard_normal(len(n)), 500, 3500) * np.sin(np.pi * n) ** 2, v(13.35), .09)  # the next name slides in
key(v(26.98), .16)  # she presses CALL
for x in (27.4, 28.4): put(tone(425, .55, .6, (1, .25)) * np.hanning(int(SR * .55)) ** .3, v(x), .035)  # it rings
put(tone(1400, .16, 14), v(29.35), .06)  # the recording starts
line = gate(v(34.36), v(40.5), .05) + gate(v(49.95), v(52.1), .05); fx += .008 * line * noise(400, 2800)  # his end of the line
for x in np.arange(v(58.0), v(59.7), .3): put(hiss(.08, 700, 3500, 55), x, .13)  # the supervisor claps
put(tone(784, .3, 9, (1, .2)), v(57.95), .06); put(tone(1175, .4, 8, (1, .2)), v(57.95) + .12, .06)  # 50 / 50
clack(v(62.3), .035); clack(v(64.2), .03); put(hiss(.1, 300, 2200, 40), v(66.6), .12)  # dinner, and the roti lands
paper(v(68.1), .04); thud(v(71.35), .22)  # the badge goes away
typing(77.55, 79.1, .05, .09); typing(86.6, 88.0, .07)
for i in range(10): put(hiss(.1, 1500, 6500, 26), v(84.9) + i / 8, .09)  # ten lines crossed out
put(tone(880, .2, 18), v(104.25), .05); put(tone(1320, .22, 18), v(104.25) + .08, .05)  # the ad arrives
put(tone(1175, .3, 10, (1, .2)), v(109.3), .1); put(tone(1568, .4, 9, (1, .2)), v(109.3) + .1, .09)  # Papa's comment

# soft notes: the photo, the work, the end. Nothing during the call
SAD = (0, 3, 7, 12, 10, 7, 3, 2)
notes(v(22.5), v(25.4), SAD, .7, .03); notes(v(61.4), v(71.2), SAD, .7, .032)
notes(v(71.9), v(97.6), RISE, .36, .04); notes(v(103.7), v(109), (0, 7, 12, 7), .72, .035); notes(v(110.7), END - 1.2, RISE, .42, .045)
music *= gate(0, END, 1)
print('voice %.1f dB, call centre %.1f, silence after the question %.1f, notes %.1f' % (r(voice, 0, 40), r(fx, 10, 24), r(fx, 52.7, 53.6), r(music, v(76), v(90))))
finish(fx + music, voice, sys.argv[2])
