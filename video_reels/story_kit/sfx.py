# Sound effects and soft notes made in code, shared by every story film, so there is nothing to license (needs numpy and ffmpeg).
import subprocess
import numpy as np
SR = 44100
def start(end, voice_file):  # first call of every sound.py: the empty tracks and the voice
    global END, N, rng, fx, music
    END, N, rng = end, int(SR * end), np.random.default_rng(7); fx, music = np.zeros(N), np.zeros(N)
    return fx, music, rng, np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', voice_file, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4')

def band(x, lo, hi):
    f = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(f / (1 + (q / hi) ** 4) * (1 - 1 / (1 + (q / max(lo, 1)) ** 4)), len(x))
def put(x, t, vol, to=None):
    to = fx if to is None else to; i = int(t * SR); x = x[:max(0, N - i)]; to[i:i + len(x)] += vol * x
def gate(a, b, fade=.25):
    t = np.arange(N) / SR; return np.clip((t - a) / fade, 0, 1) * np.clip((b - t) / fade, 0, 1)
def clip(path, hit, t, vol, a=0, b=None, to=None, fade=.04):  # a recorded sound, peak 1: seconds a to b of the file, with its moment `hit` at film time t
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4')[int(a * SR):int(b * SR) if b else None].astype(float)
    n, k = len(x), int(fade * SR); x *= np.minimum(1, np.minimum(np.arange(n) / 90, (n - np.arange(n)) / k)) / np.abs(x).max(); put(x, t - hit + a, vol, to)
def tone(f, d, decay, harm=(1,)):
    t = np.arange(int(SR * d)) / SR; return sum(h * np.sin(2 * np.pi * f * (i + 1) * t) for i, h in enumerate(harm)) * np.exp(-t * decay) * np.minimum(1, t / .004)
def hiss(d, lo, hi, decay):
    n = int(SR * d); t = np.arange(n) / SR; x = band(rng.standard_normal(n), lo, hi); return x / np.abs(x).max() * np.exp(-t * decay)
noise = lambda lo, hi: (lambda x: x / x.std())(band(rng.standard_normal(N), lo, hi))
step = lambda t, vol: put(hiss(.16, 90, 900, 32), t, vol)
paper = lambda t, vol=.07: [put(hiss(.12, 1800, 8000, 22), t + d, vol * (1 - d)) for d in (0, .09, .2)]
clack = lambda t, vol=.12: [put(tone(f, .5, 14, (1, .5, .3)), t, vol * a) for f, a in ((1240, 1), (1910, .6), (2870, .35))]
thud = lambda t, vol=.3: (put(tone(82, .3, 16), t, vol), put(hiss(.1, 100, 900, 40), t, vol * .5))
def notes(a, b, seq, gap, vol):
    for i, t in enumerate(np.arange(a, b, gap)):
        f = 293.66 * 2 ** (seq[i % len(seq)] / 12); put(tone(f, 2.2, 2.6, (1, .22, .07)), t, vol, music)
        if i % 8 == 0: put(tone(f / 2 if seq[i % len(seq)] > 0 else f / 2, 3.4, 1.1, (1, .2)), t, vol * 1.1, music)
RISE = (0, 7, 12, 16, 14, 12, 7, 4, -3, 4, 9, 12, 11, 9, 4, 0, -7, 0, 5, 9, 7, 5, 0, -3, -5, 2, 7, 11, 9, 7, 2, -1)
r = lambda x, a, b: 20 * np.log10(np.sqrt(np.mean(x[int(a * SR):int(b * SR)] ** 2)) + 1e-9)
def finish(mix, voice, out):  # the voice starts at .3 s
    i = int(.3 * SR); mix[i:i + len(voice)] += voice[:N - i]; mix *= gate(0, END, .08)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'volume=2.2dB,alimiter=limit=0.84:level=false', '-ar', '48000', '-ac', '2', out], input=(mix * .9).astype('f4').tobytes(), check=True)
