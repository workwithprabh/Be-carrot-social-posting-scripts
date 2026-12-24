---
name: story-film
description: How to turn an approved story script into a finished cartoon reel, seen through the hero's eyes, with code animation, an ElevenLabs voice, captions and sound. Works for any brand. Load before making, changing or checking a story film.
---

# Story film: from approved script to finished reel

The kit is `video_reels/story_kit/` (another repo may keep it elsewhere). `do-tiffin/` and `recorded-call/` are full examples, about 2 minutes each.
The brand's own rules, facts and approvals always beat this file. The people, sets and sounds are drawn in code; only the voice costs credits.

## Order of work, with a stop at each yes

1. **Script.** The user says yes to the words before any credits are spent. Give an honest score, and say what is weak.
2. **Voice.** One take. Hindi in Devanagari, English in English. Keep the word times. The user listens and says yes.
3. **Pauses.** Add silence only where the voice is already silent (find it with ffmpeg `silencedetect`), after the worst moment and before the last line.
4. **Shot list.** For each voice line: which place, what the hero sees, which object. Write it in take seconds; `v(x)` turns those into film seconds.
5. **Stills.** At least one from every shot. Look at all of them and fix. Several rounds are normal.
6. **Full render** in the background: about 20 to 25 minutes for 2 minutes of film on 4 cores. Make the sound, cover and post text meanwhile.
7. **Check** a contact sheet of the whole film, the joins, the loudness and the length. Redo only the bad seconds and splice them in.
8. **Show the film.** Nothing is posted before a yes on the final video.

## The look the user chose (23 Dec 2026)

- We see through the hero's eyes: two hands in the frame, big round eyes on the others, black outlines, long shots, a head that is never quite still.
- From outside only in the first and the last picture. They match, and one thing has changed (a name badge, a tiffin).
- One accent colour, kept for the story's object and the offer card. Everything else is quieter.
- Turned down: side-on toy look, AI-made pictures or video, short skits that are ads with one joke.

## The files

- `kit.js`: shapes, outlines, `paint()` for screens and signs (`redraw()` changes them during a shot).
- `look.js`: people (`put`), the hero's hands (`mine`), where the hero looks (`gaze`), light, and `film({ shots, subs, ... })`.
- `sfx.py`: effects and soft notes made in code. Each film's `sound.py` places them.
- One folder per film: `world.js` (people, places, screens), `film.js` (shots, captions), `lips.js` (mouth, made from the voice), `sound.py`.
- The commands are in `video_reels/README.md`, section 7.

## Faults that came up, so look for them

| Look for | Fix |
|---|---|
| A caption on top of other text (a screen, a badge, a sign) | Move the head, not the caption. Captions sit at y 1150 to 1290 |
| Hands sinking into a desk or table | Fix them to a place in the room (`keys()` in `recorded-call/film.js`) or move them out of the frame |
| Something covering the object that matters most, above all in the last picture | Move the hand or the phone away |
| A face that smiles while the voice says something sad | Set `mood` for each part of the line |
| Lines through a flat picture that hangs in the air | Give it a thin box behind |
| Text or face cut in the profile grid | Cover: keep them between y 240 and 1680 |
| A cover or pinned comment that gives away the ending | Ask about the feeling, not the line |
| A new voice take louder or quieter than the last film | Compare the levels; aim for about -16 LUFS, peak below -3 dB |

## Honesty

- Say that the story is made up. No real customer, student or result unless that person agreed.
- Only facts and prices the brand confirmed. No other company's logo as if it were a partner.
- Tell the user what you could not judge: how it sounds, how the movement feels.
