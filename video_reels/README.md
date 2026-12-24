# Animated explainer reels with Claude + ElevenLabs

Notes from the 13–14 Dec 2026 session: how the reference reel (@theagentbro_, "Comment CALLS… One prompt. A hundred
thousand numbers") is made, what we connected, what we built, what it cost, and how to move this work to another repo.

---

## 1. What the reference reel is made of

57 s, 9:16. Five layers:

| Layer | What it is | Likely tool |
|---|---|---|
| Script | Hook with a big number → step-by-step demo (call 1, 2, 3, sheet fills, WhatsApp) → scale (100,000 / 7,500 / 3,000) → money maths → recap → "Comment CALLS". ~2.7 words/s, a new visual every 2–3 s. | Written with an AI |
| Voice | One fast, energetic narrator, not a real person | ElevenLabs (likely; can't be proven by ear) |
| Graphics | Black background, glowing ray burst, headline with one orange keyword, flat mock-ups (Claude chat box, call cards, sheet, WhatsApp), cartoon face grid, counters rolling up | Code-built animation (Claude Motion / Remotion style): sharp text and exact numbers, so not AI video |
| Presenter | 2D cartoon man at a desk, lip-synced, cut in every 5–8 s | AI avatar tool: Higgsfield, HeyGen or Hedra (a guess) |
| Captions | 1–3 words at a time, the spoken word in an orange box | Word timings from the voice tool or Whisper |
| CTA | "Comment CALLS and I'll send you the link" | ManyChat (Instagram auto-DM) |

The numbers in that reel are made up. For clients, use real facts only.

## 2. The tools and what each one does

| Tool | Use | Status / notes |
|---|---|---|
| **Claude Motion** (`/motion` in claude.ai) | Prompt → animated explainer as editable code → MP4 | Beta, **Team and Enterprise plans only**, admin turns it on (Organization settings > Artifacts). No voice. Not available in Claude Code. |
| **Code animation (what we use)** | `scene.html` + `render.js` here: an HTML page with a `render(t)` function, Playwright screenshots every frame, ffmpeg makes the MP4 | Works in Claude Code with nothing extra. Same idea as Claude Motion. For bigger projects, Remotion (`npx skills add remotion-dev/skills`; check its licence: free only for small companies). |
| **ElevenLabs** (plugin) | Voiceover, with the time of every word | ✅ Installed and signed in. Starter plan. |
| **HeyGen** | Talking cartoon presenter from one illustration | Official connector exists: add a custom connector at claude.ai with URL `https://mcp.heygen.com/mcp/v1/` (needs a paid HeyGen plan). Not connected yet. |
| **Higgsfield** | Talking avatar / AI video | No connector or public API found; web app only. |
| **Canva** (connector) | Finishing edits; it also imports Claude Motion videos | ✅ Connected (account level) |
| **Google Drive** (connector) | Drafts | ✅ Connected (account level) |

## 3. What we built: the demo clip

- Silent 5 s test first, then a 6.6 s version with a Hinglish voiceover.
- Look: copies the reference reel's opening. Headline "100,000 calls. One prompt.", green ray burst, a Claude-style
  box that types "Call every number in my sheet and offer a free test drive.", a counter rolling to 100,000, 48
  cartoon faces lighting up green, karaoke captions.
- Voiceover script: **"Sirf ek prompt... 'Call every number in my sheet' — aur ho gayi... ek lakh calls!"**
- Voice: **Mayank – Energetic Hinglish Explainer**, voice_id `39m7C2CL9vJqXNRnEBUD`, model `eleven_v4`, with the
  `[excited]` tag. Hindi words were written in Devanagari for natural pronunciation, English words in English.
- Other Hinglish male voices to try: Ankit Pareek `6yz4wHBAqMwI7DS1tiJ9` (expressive, documentary), Raunak M
  `oHxj8sUpVpscBK7Mmroq` (funny, meme-style reel).
- ElevenLabs returned the start time of every word; the animation and the captions are timed to those (typing during
  the English line, the counter hits 100,000 on "ek lakh calls!").
- ElevenLabs canvas with both takes: https://elevenlabs.io/app/flows/LDZlTRLMLsr8BWwqJjF4

### Files in this folder

- `scene.html`: the animation. Every timing is a number in `render(t)`; captions are the `W` (word, start second) and
  `G` (which words show together) lists at the bottom.
- `render.js`: renders it. Usage:

```bash
node render.js scene.html silent.mp4 6.6 30
```

```bash
ffmpeg -y -i silent.mp4 -i voice.mp3 -af "apad,afade=t=out:st=6.3:d=0.3" -c:v copy -c:a aac -b:a 160k -ar 48000 -t 6.6 -movflags +faststart final.mp4
```

Rendering takes about 3 s of computer time per second of video at 1080x1920.

## 4. Cost

| Item | ElevenLabs credits | ₹ |
|---|---|---|
| Voiceover take 1 (not used) | 45 | 0.79 |
| Voiceover take 2 (used) | 45 | 0.79 |
| **Total** | **90** | **≈ 1.58** |

- The animation and rendering cost nothing (code).
- ElevenLabs makes 2 takes per request by default; ask for 1 take to halve it.
- Prices include a 50% launch discount for using ElevenLabs through Claude, while it lasts.
- Starter plan: 40,000 credits a month, resets around 13 Jan 2027. Rough estimate: a 60 s Hinglish voiceover ≈ 450
  credits per take, so about 80 a month.

## 5. ElevenLabs setup (how it was done)

Commands from ElevenLabs' guide (github.com/elevenlabs/plugin, INSTALL.md):

```bash
claude plugin marketplace add elevenlabs/plugin
```

```bash
claude plugin install elevenlabs@elevenlabs
```

```bash
claude mcp login --no-browser plugin:elevenlabs:elevenlabs
```

- **Sign-in in a cloud session:** there is no browser in the container, so the sign-in runs with `--no-browser`.
  Claude gives you a link. You approve it in your browser, which then shows "localhost refused to connect". Copy that
  `http://localhost:…/callback?code=…` address from the browser bar and paste it back to Claude. Then type
  `/reload-plugins` (or start a new session) so the tools load.
- **Every session:** the setup script of the "Be Carrot Social Posting & Scripts" environment installs the plugin
  automatically. The sign-in is lost when a session ends, so it is needed once per session: just ask Claude to "sign
  in to ElevenLabs".

## 6. Moving the video work to another repo

What carries over and what doesn't:

| Thing | Carries over? | What to do |
|---|---|---|
| Account connectors (Canva, Drive, Gmail, Sheets, Meta) | ✅ Yes | Nothing: they belong to your claude.ai account |
| HeyGen connector (once added) | ✅ Yes | Add once at claude.ai > Connectors |
| ElevenLabs plugin | ⚠️ Only if that repo's environment installs it | See below |
| ElevenLabs sign-in | ❌ Never | Sign in once per session (paste-back step above) |
| `scene.html`, `render.js`, this README | ❌ Not until committed | Copy the `video_reels/` folder into the new repo and commit it |
| Meta / Google Business tokens | ❌ They live on this environment | Only needed if the new repo will also post; otherwise leave them here |
| Rules in this repo's CLAUDE.md | ❌ | Give the new repo its own CLAUDE.md with the video rules (real facts only, voice, style, approval before posting) |

**Installing the ElevenLabs plugin in the new repo (pick one):**

1. **Tested way:** start the new repo's sessions on an environment whose setup script has these lines (already in
   "Be Carrot Social Posting & Scripts"):

```bash
if command -v claude >/dev/null; then
  claude plugin marketplace add elevenlabs/plugin >/dev/null 2>&1 \
    || claude plugin marketplace update elevenlabs >/dev/null 2>&1
  claude plugin install elevenlabs@elevenlabs --scope user >/dev/null 2>&1 || true
fi
true
```

2. **Travels with the repo (not yet tested in a cloud session):** commit `.claude/settings.json` in the new repo:

```json
{
  "extraKnownMarketplaces": {
    "elevenlabs": { "source": { "source": "github", "repo": "elevenlabs/plugin" } }
  },
  "enabledPlugins": { "elevenlabs@elevenlabs": true }
}
```

**Network:** this environment has unrestricted internet. If the new repo's environment is limited, it needs
`api.us.elevenlabs.io`, `elevenlabs.io`, `elevenlabsusercontent.com` and `storage.googleapis.com` (voice samples).
GitHub is needed for the plugin install. Playwright and ffmpeg are already in every cloud container.

## 7. Story films (`story_kit/`)

3D cartoon people for story reels, copied on 24 Dec 2026 from `workwithprabh/New-Projects-Prabh-Jiti`. How to write the
story: `.claude/skills/client-stories`. How to film it: `.claude/skills/story-film`. `kit.js` draws, `look.js` holds
people, light and the edit, and each film has its own folder (`do-tiffin/` and `recorded-call/` are examples from another
brand, not for posting: `world.js` places and props, `film.js` shots and subtitles, `lips.js` mouth movement).

- First time: `cd video_reels/story_kit && npm ci` (don't commit `node_modules`)
- Stills: `node render.js 'film.html?do-tiffin' <out folder> --at 1 20 60.6` (seconds). Check these before a full render.
- **Through the hero's eyes:** the hero is only two hands. In `film.js`, `eyes([...])` is where they look over time (made
  with `gaze()` in `look.js`), `hands({ l, r })` and the prop functions are what they hold. Outside shots only at the start and the end.
- **End card and accent:** `film.html` has a placeholder card and a gold accent. Each client film sets its own from
  `film.js`, e.g. `document.querySelector('#card h1').textContent = ...`.
- Full render (keep it in the background): `node render.js 'film.html?do-tiffin' silent.mp4 131.6 30 4`; redo only some seconds with a start time at the end: `node render.js 'film.html?do-tiffin' part.mp4 2.8 30 1 21.9`
- Sound: `python3 do-tiffin/sound.py <voice.mp3> mix.wav` (effects and soft notes made in code in `sfx.py`, nothing to license), then
  `bash pack.sh silent.mp4 mix.wav out.mp4`
- **Paper-cut** (`paper.html`, `paper/`, `do-tiffin-paper/shed.js`): cut paper lit from behind. Several times slower to render.
  The paper engine is from [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) (MIT).

## 8. Next steps

1. Choose the voice (Mayank / Ankit / Raunak).
2. First real client reel (15–20 s), e.g. "What a Creta really costs you per day", with figures the client confirms.
3. Optional: add the HeyGen connector for a talking cartoon presenter.
4. Optional: set up ManyChat for "Comment X" auto-DMs.
