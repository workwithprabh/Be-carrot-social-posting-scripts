---
name: client-stories
description: How to find, write, frame and judge story reels for our car-dealer clients (Dee Emm Hyundai, M R Hyundai, Arav Mahindra, Dee Emm Mahindra, Car & Bike). Load before writing, rewriting or reviewing any client story script or cartoon film, together with storytelling-hooks for hook patterns and story-film for making the film.
---

# Client stories

First read `CLAUDE.md` (rules), `captions/STYLE.md` (each client's voice and contact block) and `statics/BRAND_SOURCES.md` with
`statics/clients.json` (facts, numbers, logos). **They win over this file.** For hook patterns see `storytelling-hooks`, but skip
its "stop scrolling" and "nobody talks about" lines.

## What the user likes and rejects

The first four verdicts are from story reels for another brand (Dec 2026); the rest are from the two Christmas films, "Ek Seat"
(Dee Emm Mahindra) and "Roz Paanch Baje" (Dee Emm Hyundai), 24 Dec 2026.

- **Rejected, "very bad scripts":** short skits that were ads with one joke. Nobody was in trouble, nothing got worse, and the end
  was easy to guess. Claude had rated them 7.5 to 8.5, so **our own rating proves nothing**.
- **Asked for:** interesting stories that hook, human psychology, good framing.
- **Approved:** a calm narrator telling one person's trouble step by step, one repeated excuse, one absurd line, then the lesson.
- **Approved:** the film seen through the hero's eyes. The side-on toy look and AI-made pictures were turned down.
- **Asked for (Mahindra, from the client):** "can we make it a bit more dealer centric". The dealer's own person does the kind thing.
- **Asked for (both):** the dealer's real showroom look with its logo, and for Hyundai a cartoon of the real car (a Creta).
- **Rejected (Mahindra):** subtitles that were "not centrally aligned", and cuts that felt "a bit abrupt, it feels like scenes are
  jumping". Use pauses and soft scene changes; "we can extend the length that is not a problem".
- **Rejected (Hyundai):** heads or hair coming out of a car's roof. Look at every in-car scene close up, from the front and the side.
- **Asked for (Hyundai):** Santa and a Christmas tree outside the showroom in the closing wish.
- **Rejected (Dee Emm Hyundai, 31 Dec 2026, after the film was made):** "Barah Baje Se Pehle". "She is working with [the dealer] and she doesn't know how to drive a
  car. So it shows bad thing, and you just copied Christmas script as is." Never give the dealer's staff a weakness in their own trade, and never reuse a line, a
  joke or the people of an earlier film. Before a film is made, show the storyline in plain steps, not only the voice lines.
- **Rejected (all, 30 Dec 2026):** the same cartoon for every client ("for every client, we are creating the same sort of cartoons"). M R Hyundai now has
  cut paper (`story_kit/cut.js`), Mahindra Arav pen and watercolour (`story_kit/ink.js`); both run on `story_kit/flat.js`. Dee Emm Hyundai, Dee Emm
  Mahindra and Car & Bike keep the 3D cartoon (`kit.js`, `look.js`). Also: a voice of its own per film, no two dealers of one brand alike.
- **Rejected (Mahindra):** a jump from "he finds the letter" to "he goes for the car". The hero must be seen and heard understanding his mistake before he acts on it ("there is no narration where he realized").

- **New Year ideas (user, 30 Dec 2026):** every story must reach 9 out of 10 in our own check before it is shown. Doubtful about M R Hyundai's
  "husband hides a warning light from his wife". Car & Bike's story in Hinglish, not English.

- **Voice (user, 30 Dec 2026):** the Viraj voice of the Christmas films is "okay", but "everybody is using this same voice" on Instagram. Use a
  different voice for each client, women's voices too, and send short samples of the story's own lines before recording the full voice.
- **Dee Emm Mahindra, 31 Dec 2026 ("Apni gaadi"):** the user's own outline (a father gives up his dream for his son, the son fulfils it). "This is nice", but never
  have staff or customers call a car expensive ("do not mention mehngi gaadi"): say the car is right for the customer's budget and usage.
- **Rejected (Hyundai jam film, 31 Dec 2026):** subtitles "not middle line" and the service advisor "overlapping the car". Subtitles: one text size, centred in one box on
  one fixed line, never over a face (`woh-ghoor-rahe-hain/film.js`). People walk beside a car, never through its corner: check every scene for body parts inside a car, neighbours' cars too.

- **Asked for (Dee Emm Mahindra, 31 Dec 2026):** no selling card on a greeting film: "just write happy new year in the end and remove the test drive thing".
- **Asked for (Mahindra Arav, 31 Dec 2026):** instead of the horn story, "something different": the dealer thanks Gurgaon for its trust, from one showroom to three.

Add every new verdict here in the user's own words, with the client. It beats everything below.

## Why people stay, and why they send

| What works | Use | Evidence |
|---|---|---|
| **Suspense narrows attention** | The viewer knows a danger the character does not | Lab studies: people missed more side signals when suspense was high (Bezdek and Gerrig, 2015 and 2017) |
| **An open question** | Two facts that cannot both be true, by second 5 | Information-gap idea (Loewenstein, 1994). An idea, not a promise about reels |
| **Strong feelings get shared; plain sadness does not** | Never end sad. Turn it into a laugh, awe or relief | New York Times articles and experiments (Berger and Milkman, 2012) |
| **A small shame said aloud** | "Warning light teen hafte se jal rahi hai", hiding a dent, not understanding the EMI and nodding | Our judgement |
| **Seeing it again differently** | A twist that changes the meaning of earlier scenes, so people replay | Our judgement |

None of this was tested on our clients' pages. Results from those pages beat this table.

## The four steps

Check every script against these first.

| Step | What it means | Test |
|---|---|---|
| 1. **Stakes** | Someone to root for, something at risk, **and urgency**. Not life or death, only personal to our viewer ("baraat ki gaadi, kal subah 7 baje") | Can you say what is lost, and by when? |
| 2. **Big question** | Few facts, so the viewer asks it in their own head | Write the exact question a stranger would ask by second 10 |
| 3. **Head fake** | Stakes and question make them expect A; the story goes to B. One detail changes everything | Did we make them guess wrong on purpose, and fairly? |
| 4. **Re-hook** | As soon as one question closes, open the next. Good stories have one loop, great ones have several | After the twist, what are they still waiting for? |

Never say "wait for the end"; let an unanswered question do it. A story without a deadline failed before (the first version of
`do-tiffin`): once its secret was out, nobody was waiting for anything.

## The shape

**Length:** our client reels run 30 to 60 s (`script_review/START_PROMPT.md`), and this shape was made for 60 to 120 s. Aim for about
60 s. If a story needs more, say how long and why when you show the script, and let the user decide.

1. **0 to 3 s, the clash.** An ordinary fact, then the fact that breaks it. No name card, no greeting, no dealer name, no moral.
2. **In the first eighth (by 15 s at most), the want and the lie.** What the person wants, and what they hide. The viewer now knows more than the family does.
3. **Tighten three times.** Each scene makes it harder. Each ends on a small unanswered thing.
4. **The worst moment, about 60%.** The one person who must not know, or the one place they must not be. Then silence, 1 to 1.5 s.
5. **The turn.** It must explain an earlier scene. If the first half still means the same, it is not a turn.
6. **Relief**, small and a little funny.
7. **Client link, one or two lines**, growing out of the story's own problem.
8. **The last picture is an object from the first five seconds**, now meaning something else. It comes **after** the client link starts, so people stay.

## Framing

- Tell it in the narrator's voice, past tense, short sentences. Characters get few lines, only ones people will repeat.
- **One object carries the story** (key ring, bill, warning light, service booklet). It is in the first frame and in the last.
- First frame: the odd thing, large, readable with the sound off.
- Show the hidden thing before anyone speaks of it. Never explain a joke or a feeling the picture has just shown.
- Close on hands and objects when someone lies; wide when they are alone; same angle for the repeated scene, so the change is seen.
- Few places. Each place gets one clear look and colour. No jumps back in time.
- Cut the music at the turn. Bring one ordinary sound back first.

## The clients

Capital Hyundai is no longer a client (user, 6 Dec 2026): no stories for it unless the user says so.

| Client | Voice | Look (accent on the object, the captions and the end card) | Stories that belong to it |
|---|---|---|---|
| **Dee Emm Hyundai** (Gurgaon) | Hinglish, clear and helpful | Hyundai: sentence case, Active Blue `#00AAD2` with `#002C5F`, thin outline pills, no red boxes, no condensed caps | Service, first car, exchange, test drive |
| **M R Hyundai** (Ghaziabad) | Hinglish, playful, a wink at the end | Hyundai, as above, but its own places and people, so the two dealers never look alike | Service and car care first |
| **Arav Mahindra** (Gurgaon, Manesar) | Hinglish, friendly; "sir" fits | Mahindra: Anton caps, red `#E31837`, dark `#0B0B0D` | SUVs, service, and pickups for business (only this client sells pickups) |
| **Dee Emm Mahindra** (Gurgaon) | Hinglish; the name is written DEE EMM MAHINDRA | Mahindra, as above, but its own places and people | XUV 3XO ZNG, electric SUVs, family trips |
| **Car & Bike** (Sector 18, Gurgaon) | Hinglish for films (user, 30 Dec 2026), plain English captions; no emojis | Black and yellow/gold | Buying or selling a used car, trust, papers |

- Take phone numbers, locations and the logo from `captions/STYLE.md` and `statics/clients.json` every time, never from memory or from this file.
  A service story shows the service contacts, a sales story the showroom's. Dee Emm Mahindra uses its EV logo only for EV stories.
- `film.html` has a gold accent and a placeholder end card: every film sets its client's own.
- Voice text: Hindi in Devanagari, English in English. On-screen captions in Roman script.

## Brand check

A script needs all of these:

- **The client's own work solves part of it** (a service check, an honest exchange price, a test drive). A happy ending that has
  nothing to do with the dealer is not enough.
- **The hero thinks and decides.** The dealer helps; it is not a superhero.
- **Useful without buying:** the viewer learns one true thing they can do today.
- **Brand fence:** only that client's brand and models. No other dealer, brand or logo, and no running down a rival.
- **Never look down on the customer** for not knowing about cars.
- **No repeat:** compare the topic with column O of the tracker's `Videos` tab (read only) and with the client's recent posts. A topic already
  posted needs a clearly new story, and tell the user it was done before.

## Facts and offers

- Only facts and prices the client confirmed, or that are on the brand's own site today. List each one with its source under the script;
  mark anything unconfirmed "to confirm" and don't record the voice until it is settled.
- Prices in `statics/BRAND_SOURCES.md` have a date. Re-read the site, and label them "ex-showroom, T&C apply".
- Every price, EMI or offer shows "T&C apply" on screen while it is mentioned, and an offer shows its last date.
- Car advice (warning lights, service gaps, CNG, fog) is checked against the owner's manual or the brand's site before the script is shown.

## Cars in the pictures

- Pictures are drawn in code only: no AI image or video models.
- The kit has no cars yet. Draw a simple cartoon car: no brand logo, no model name on it, no real number plate.
- It stands for "a car". Never present it as the real model: when the voice names a model or a spec, show the person, the object or
  a text card, not the cartoon car as proof.
- Show the user a still of any new car before using it in a film.

## Stops

One yes at a time: **script, voice, final video.** No voice credits before the script is approved. Nothing is posted, boosted or
written to the tracker as part of writing or making a story; posting has its own rules in `CLAUDE.md`. The film's post caption follows `captions/STYLE.md`.
The cover rules in `CLAUDE.md` were made for real-car reels, so ask the user before making a cartoon cover.

## Before showing an idea

Give three. For each: what is at risk and by when, the question that keeps people watching, the twist, the object in the first and last
picture, and an honest score out of 10 with what is weak.

## Before showing a script, write these down

0. The four steps: what is lost and by when, each question and where it is answered, the wrong guess. No gap longer than about 15 s without an open question.
1. What does the viewer know that someone does not?
2. What gets worse, three times?
3. Which earlier scene means something new after the turn?
4. Which object comes back?
5. Who will send it, to whom, and what will they write with it?
6. Could another dealer, a bank or a phone company post this with two words changed? Then the client link is weak.
7. Every fact, price and phone number, with its source.

Any blank answer: not ready. Read each line alone, aloud: would someone at home say it?

## Honesty

- The story is made up: never call it a real customer or a review.
- No deaths, injuries, scams or shaming. A crash is never the joke or the threat. Drivers wear seat belts and don't use a phone while driving.
- Don't promise what the client can't: no "never breaks down", no guaranteed resale price, mileage or loan approval.
