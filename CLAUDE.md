# Social posting: working notes

This repo backs the posting of edited client reels to Instagram and Facebook. Read README.md for the flow.

## Where things are

- **Tracker sheet:** "Social Posting Tracker", Google Sheet id `1bcx0yZ-5C7F6e_WLg9Kbw8FRQQ4jUaPQ_SRGnJts_NY`
  in the workwithprabh@gmail.com Drive. Tab `Videos`, columns A-O: Planned date, Video ID, Client, Added to
  Drive (the video file's Drive upload date, India time), Month, Video file (HYPERLINK to Drive), Status (Pending /
  Approved / Not approved / Posted / Skip; the Dashboard counts these exact words), Platforms (IG + FB / IG only /
  FB only), Caption (Done/Pending, an ARRAYFORMULA in I2 that looks up the `Captions` tab: never type in column I),
  Thumbnail (the thumbnail's Drive link when done, else "Pending"), Post date, Instagram post link, Facebook post
  link, Notes, and O Topic (user, 28 Nov 2026: what the reel is about, in one line, e.g. "Service: 4 dashboard warning
  lights and what to do"; fill it for every new reel when Claude watches it to check it or make its cover). A filter
  (A-O) hides Posted and Skip rows: lift it before bulk copies or clears, because copies and clears
  skip hidden rows. **Row numbers (21 Nov 2026: wrong rows were overwritten three times by counting rows by eye):** never count rows
  in a read by eye. Read the ID column (Videos B, Statics F, Captions A) and work out each row as start row + index
  in code, write, then read the written rows back with their ID column and fix at once if one doesn't match. Never reset `textFormat` over the link columns (F, J, L, M): that removes the hyperlinks. A URL
  written through the API stays plain text until its cell gets `textFormat.link`, so set it whenever writing a link.
  Tab `Captions`: ID, Caption (caption text for every video and static, looked up by ID).
  **Tab `Review` (sheetId 1805251212, first tab; user, 12 Dec 2026: "simplify the sheet, not many columns"):** one
  row per reel or static waiting for the user. Claude writes only B ID, G Claude check (starts "Pass:", "Fix:" or
  "Ask:" plus one plain line), M the cover's Drive file id and N the reel's Drive link; the daily sync adds new video
  IDs (B, N). A Preview (IMAGE of M), C client, D cover link, E topic, F caption, J planned date, K status, L live link
  and O boost are formulas (row 2 ARRAYFORMULAs): never type in them. H "Your decision" (Approve / Changes) and I
  remarks are the user's. A filter hides "✅ Posted" and "Skipped" in K. Approve in H does not replace the chat yes
  until the user says so: still ask "Should I post X on Y?" before every upload. The Preview tiles need the image viewable
  by link (Sheets fetches it signed out): the user agreed on 12 Dec 2026, so share every cover or post whose id goes
  into M as "anyone with the link, viewer" (Drive `share_file`, `anyoneWithLink`, reader), and nothing else in the
  drafts folder. Layout (12 Dec 2026, user: tiles, spacing, short caption cells): rows 200 px, Preview column 130 px,
  caption column F clipped and top-aligned, the rest wrapped and centred vertically; keep it when adding rows.
  Statics H Instagram link, I Facebook link (added 12 Dec 2026): write post links there, not in Topic. In Videos,
  D, E, H, I, K and P:AA are hidden (still there; formulas and scripts read them), and `Clients` is hidden.
  Dashboard I3:J7 "Automation": J4 Autopost ON/OFF (OFF: nothing posts on a schedule), J5 posts waiting for the
  user, J6 boost cap per client per month (Rs 3,000 = about 10 reels at Rs 300), J7 boost spent this month (M10:M16).
  Tab `Statics`: the static-post calendar (see `statics/CONTENT_BUCKETS.md`). Tab `Dashboard` (formulas only; don't type into it except the blue inputs): "Ready to post, by client" (approved
  videos and statics against the posts needed until the plan date, at a post every second day and 2 videos per static,
  and the date the ready content lasts until) and "Posted in the month" (from Post date in Videos and Date in Statics;
  it moves to the new month on the 1st). Client names in Videos C and Statics B must match the `Clients` tab exactly
  ("Arav Mahindra", "Car and Bike"), or the Dashboard won't count them; fill Post date whenever a video is posted.
  Tab `Clients`: code, client, Drive folder. Tab ids (sheetId): `Videos` 589291894, `Dashboard` 1646150369,
  `Clients` 1351693519, `Statics` 1271969579 (was `Calendar`), `Reviews` 1119077801 (A-O, layouts in
  `statics/CONTENT_BUCKETS.md`), `Captions` 777001, `Review` 1805251212.
  Rows are sorted by Added to Drive (oldest first); never change a Video ID once given.
  Today's date: Dashboard!B4 is `=TODAY()`; the sheet's time zone is Asia/Kolkata (it was America/Los_Angeles,
  which showed the previous day until 12:30 pm IST; fixed 13 Nov 2026). Read B4 to know today's date in India.
  Read and write it with the Google Sheets connector (`get_values`, `get_spreadsheet`, `update_values`,
  `update_formulas`, `update_spreadsheet`); the Drive and Sheets connectors are signed in as workwithprabh@gmail.com.
  Without them, read it with the Drive connector (`download_file_content`, `exportMimeType: text/csv`) and the user
  updates the sheet by hand.
- **Daily sync:** a scheduled task adds new videos and Dee Emm Hyundai reviews to the sheet every day at 8:45 IST.
  What it does, its ID and its full prompt: `ops/DAILY_SYNC.md` (update that file whenever the prompt changes, and
  update the prompt whenever a tab's columns change).
- **Posting reminder (user, 10 Dec 2026):** scheduled task `trig_01GC6F6RtNjCQh1HHTdxehF3` runs every second day at
  10:47 IST (cron `*/2` day of month, so 31st and 1st run back to back), reads the last Instagram post of AM, DEM, DEH
  and MRH (read-only, Meta tokens) and pushes a "POST DUE / OK" table to the user's phone. No connectors; it never posts.
- **Edited videos:** owned by becarrotsocial@gmail.com, one root folder per client, one subfolder per month
  ("Nov 2026", "Sept 2026", ...), shared "Anyone with the link can view". Root folder ids are in
  `scripts/list_videos.py`, which finds the month folders by name.
- **Thumbnails:** Drive folder `1u6J5NUVc51ZufYb6n5AmO7JXd1QL2Y_D`, one subfolder per client, files named by
  Video ID. `scripts/fetch_thumbnail.py <ID>` copies one into `thumbnails/`; its raw GitHub URL on `main` is the
  Instagram `cover_url`.

## Rules the user set

- **Capital Hyundai is no longer a client (user, 6 Dec 2026).** Don't check, caption, make covers for, post, boost
  or schedule anything for Capital Hyundai (CH-...), and ignore the Capital rules below unless the user brings the
  client back. On 12 Dec 2026 its unposted rows were set to Skip (not deleted, so they can't come back) and the daily
  sync stopped reading its Drive folder.
- **Post only after the user's explicit approval in this chat (user, 11 Dec 2026).** Before any upload, show the
  final image or video and ask in so many words "Should I post X on Y?"; post only after a clear yes to that exact
  question in the chat. Remarks like "good to go", "looks fine" or "the other one is fine" are not a go-ahead to
  post: ask first. (On 11 Dec 2026 a corrected DEH offer post went to Instagram on "good to go" and had to be
  deleted.) A later "don't post" or "hold" cancels any earlier yes. When the user says not to post for now, post
  nothing until they say otherwise.
- Post only when the user says to upload specific Video IDs. The Post date column is not a schedule.
- **No reposts (user, 17 Nov 2026).** The sheet's Status isn't enough: the team sometimes posts a reel from the app
  without marking it Posted (AM-2610-07 was on Instagram since 23 Oct, still "Approved", and was posted again on
  17 Nov). Before showing a batch, run `python scripts/check_reposts.py <CLIENT> <video.mp4>` for every reel; it
  compares frames with the account's last 45 reels. If it says ALREADY POSTED, don't post: set Status to Posted with
  that post's date and link, and tell the user. Reels Instagram won't hand out (licensed music) are listed to check by
  eye against their covers and captions. When the team posts a reel themselves, they mark it Posted in the sheet.
- Approving videos (user, 14 Nov 2026): when Claude makes a reel's thumbnail and finds everything in the video good,
  Claude may set its Status to Approved itself, for every client except Capital Hyundai (the team marks CH reels by
  hand). "Good" means Claude has checked the whole reel: the facts, prices and specs said or shown are right; the
  dealer name, phone numbers and locations on screen and on the end card belong to that client; on-screen text and
  subtitles are spelled right; no other dealer's or brand's name is shown; no cut-off audio, glitches or black frames.
  If anything is doubtful, leave it Pending and tell the user what is wrong. Note the check in Notes ("video checked
  and approved by Claude"). Approving is not posting: posting still needs the user's yes on the batch.
- Claude drafts captions and thumbnails; the team approves them. Covers follow `cover/PLAYBOOK.md`
  (Mahindra style; Hyundai and Car & Bike use the same rules in their own colours, refs in `cover/refs/`),
  updated by the cover rules below (rules 9 and 10 win wherever they differ).
- **Reel cover rules.** The presenter-face covers of 9-11 Nov 2026 (old rules 1-8: expression edits, skin tone,
  Car & Bike presenters) were replaced on 15 Nov by rule 9 below; they are kept in `cover/README.md` "Retired:
  presenter-face covers" for reference only. Current rules:
  9. **Reel covers = the static-post design at 9:16, no presenter faces, every client (user, 15 Nov 2026).** Each
     client's static look at 1080x1920: Mahindra (Anton caps, red label, chips, red pill) for Dee Emm Mahindra and Arav,
     the @hyundaiindia look (sentence case, Active Blue label, outline pills) for the three Hyundai dealers, black and
     gold for Car & Bike. No logo and no phone numbers (the account shows the brand, the end card has the numbers).
     The picture is the reel's own car or scene, brightened with the glow-up (cover/README.md "Scene covers"); AI only
     for the setting, never the car. Keep headline, picture, pill and chips inside the middle 3:4 area (y 240-1680),
     because the profile grid crops to it. Template: statics/review_card/reelcover.html (mahindra, carbike) and
     reelcover_hy.html (Hyundai), data in cards_reel.json, `node render_reel.js [ID]` (see the README there).
     Capital Hyundai too, once the team approves the reel. Change a style on one cover first; replicate only after the
     user approves it. Notes say "background edited with AI" when it was.
  10. **High-CTR covers (user, 17 Nov 2026: the static-look covers were "very basic", "not catchy", low CTR).** Every
     cover is built to stop the scroll: one hook taken from the reel's own story (curiosity, urgency or the payoff,
     e.g. "Don't book your Creta yet!"), very big and very bold (Montserrat 900, ~130 px), a big bright cut-out hero
     (rembg isnet + `cover/hero_glow.py`: shadows opened, clarity, sheen, white-blue rim and halo) on an energetic
     background, a sticker with the payoff number, and bold pills. Readable at profile-grid size; text in y 240-1680.
     Template `statics/review_card/reelcover_ctr.html` (`tpl` in cards_reel.json). With every cover Claude shares an
     estimated CTR range (a judgment, not a measurement) and an impact score out of 10 with a one-line reason per
     criterion: hook, subject, grid readability, emotion, brand fit. Reference: CH-2611-03 (17 Nov 2026).
     **Hero photo (user, 17 Nov 2026: the reel's Creta "looked dirty"):** if the reel's own shot isn't clean and sharp,
     use a photo from the internet instead; prefer the brand's official images (e.g. hyundai.com/in `content/dam/...`
     gallery shots on a studio background cut out cleanly), the same model as the reel, no registration plates. This
     replaces "AI only for the setting, never the car" for the hero image; AI still never draws the car.
     **No floating cars, no fake shadows (user, 17 Nov 2026):** a cut-out car must stand on a floor with its REAL
     shadow. Drawn ovals under the tyres looked "very fake": never draw them. Use a studio photo on a light floor and
     lift its own shadow with `cover/hero_studio_shadow.py` (after `hero_glow.py`), or keep the reel's own floor. Set
     the template's floor horizon `gy` just above the rear tyres. Check a close-up of the wheels before sending.
  Captions follow `captions/STYLE.md` and use only facts said in the reel. **Short captions only (user, 21 Nov 2026):**
  about 50-60 words with the contact block (hook, at most 3 one-line facts, comment CTA or share line, contact, 5
  hashtags); approved examples AM-2611-04 to AM-2611-07.
- Drafts go to the Drive folder "Claude drafts" (`1KDnTFCTb2SoIW3168M26spmO3htJwX8o`, workwithprabh Drive; only
  shared with the people the user adds, except the Review-tab images, which are viewable by link), sorted
  as `Video thumbnails/` or `Social media posts/`, then `<YYYY-MM Month>/`, then the client (ids in
  `config/drafts_folders.json`; make the month's folders when a new month starts). Thumbnails are named
  `<Video ID>.jpg`; put the caption in the `Captions` tab (row with the Video ID) and the draft's link in the Thumbnail column, and set Notes to
  "Draft by Claude, needs review". Never put drafts in the team's Thumbnail folder: a file there named by Video ID
  is treated as the approved cover.
- Before publishing, show the user the batch (ID, client, caption start, thumbnail, platforms) and wait for a yes.
  **Final image first, every time (user, 26 Nov 2026: "don't post it without my approval"; DEM-REV-2611-01 went out
  twice).** "Post it", "make the changes and post" or "replace the live post" together with a design change is not
  approval of the new design: render it, show the final image, and wait for an explicit yes on that image before
  posting, replacing or deleting anything.
- **Never upload the same post twice (user, 27 Nov 2026: "make sure you will not post things again and again").**
  Before any post, read its row in the sheet (Videos by ID in B, Statics by ID in F). Post only if Status is
  "Approved" and there is no post link yet. If Status is anything else, or the sheet has no update, don't post: tell
  the user it is not approved and wait. If the row already says Posted or has a link, don't post again, whatever a
  message or scheduled task says. Each post goes out once. If an upload fails or its result is unclear, check the
  account's latest posts before trying again; never re-run an upload "to be safe". If a live post needs fixing,
  show the user and ask: don't repost or replace it yourself. `publish_static.py` and `publish_reel.py` refuse to post
  when a live post on the target platform opens with the same caption line (ALREADY POSTED); never get around that
  with `--allow-repost` unless the user has said in so many words to post that one again.
- **Never delete a live post (user, 3 Dec 2026).** Capital Hyundai's reel CH-2610-08 vanished from Instagram and
  Facebook between 13 Nov 10:10 pm and 15 Nov 10:11 am IST with no Meta notice and nothing in the Page's activity log;
  the most likely cause is an ad-hoc API delete by an earlier session. Never send DELETE to a post, reel, story or
  video id on any client account (only to our own helper photos and our own paused boost campaigns), unless the user
  names that exact link and says to delete it. Record every deletion, with the link and time, in the row's Notes.
- Stories (user, 15 Nov 2026): the user wants each post SHARED to the Instagram and Facebook Story (the post card that
  links back to the post), not a separate Story image. Meta's API can't share a post to a Story, so the team does it
  in the app after each post (Instagram: paper plane > Add post to your story; Facebook: Share > Share to your story).
  Don't post standalone Stories with `scripts/publish_story.py` unless the user asks for one. Remind the user to share
  to Stories when reporting a batch as posted.
- Captions are plain text: no bold, no markdown (`**`, `__`), no trailing spaces (user, 9 Nov 2026).
- Review and other static posts are posted by Claude (user, 9 Nov 2026). Before posting each one, check that the
  caption, the image and the footer numbers belong together (same customer, staff, car, branch; showroom vs service
  numbers per `statics/BRAND_SOURCES.md`), and post only the text after "Caption draft:" in the Captions tab.
- Hyundai static posts (user, 9 Nov 2026) follow @hyundaiindia's own look, not ours for Mahindra: sentence-case type,
  big photography, a small Active Blue (#00AAD2) label, thin outline pills; black (like the BAYON series), light studio
  or full photo, mixed so each dealer's feed varies. No heavy red boxes or condensed caps (that is the Mahindra look),
  and no all-over blue gradient (the user found it looked very bad). Template `statics/review_card/hyundai.html`.
- Logo colours (user, 24 Nov 2026): Hyundai dealer logos only in black, white or Hyundai blue, never recoloured to match
  a design (text colours can change). On light or sky backgrounds use black or blue.
- **Google search bar top right on every static post (user, 12 Dec 2026).** A Maps-style location pin, then an
  outline pill with a magnifier, the client's name and a mic, so people know what to search: Dee Emm Mahindra,
  Mahindra Arav, Dee Emm Hyundai, M R Hyundai, Dee Emm Car & Bike. It replaces the old top-right tag pill (and the
  stars on review cards). `card.html`, `hyundai.html`, `emi.html` and `spotlight.html` draw it from
  `statics/review_card/searchbar.js`; for team designs and finished images use `node stamp_search.js in.jpg out.jpg
  "<name>"` (`--fill <background colour>` to cover an old pill). Not on reel covers. Gurpurab-style greetings keep
  their empty top-right corner unless the user says otherwise.
- **Capital Hyundai statics, v2 house style (client feedback via the user, 25 Nov 2026: "too AI").** Flat paper, navy, a yellow marker highlight, handwritten notes; no glows, haze or glass. Google review posts look like a Google review (G logo, stars, the customer's exact words with key phrases highlighted), with no "Straight from our Google reviews" line. Logo 63 px. Same plain paper on every post (no texture). EMI headline: "Own a Creta from Capital Hyundai for", Capital Hyundai larger. EMI posts lead with the per-day cost (monthly EMI × 12 ÷ 365, rounded up, assumptions in the fine print). Template `statics/review_card/ch2.html` (see the README there).
- **Capital Hyundai client approval sheet (user, 28 Nov 2026: stop sending videos over WhatsApp).** Client sheet
  "Capital Hyundai – Content approvals" (`1fzWIazZb653T-KI7oLaYWnEQYpPP-G4vgA5Nwi0jc0U`, shared with the client) reads
  only from the private feed "Capital Hyundai feed (internal, do not share)" (`16xQn-oRaQWBkrBL1cQYu4zs2dn9-SfN71P8nEeqpE-U`),
  which IMPORTRANGEs Capital's rows from the master (never point the client sheet at the master: anyone who can edit
  it could import any range of the master). Tab `Content review`: one row per reel or static (A type, B ID; C topic,
  E cover, F caption, G sent-for-review date come from the master by ID; D is the static preview link: the editor's
  Drive video, or the approval-deck slide). The client fills only H "Your status" (Pending / Approved / Changes required; new rows start as Pending)
  and I remarks (a remark makes it Changes required). J Current status (Pending, Approved, Changes required, Updated –
  please review, Posted), L Reviewed on and N Posting date are formulas; K Waiting on and M Days with client are
  hidden (user, 28 Nov 2026: keep it simple for the client). P "Updated version sent on" is ours: set it when the
  editor uploads a corrected version (status becomes "Updated – please review").
  Q and R (hidden) are self-referencing time stamps (iterative calculation on, 5 passes): never clear or retype
  them. `Posting plan`: B3 first posting day, B4 days between posts; approved posts take the next free slot of their
  type after the approval day, in the order Reel, Reel, Static. When a new Capital reel or static is ready for the
  client, add a row: copy the last row's formulas down (copyPaste PASTE_FORMULA), then set A, B and D (and for
  statics C, E "—", G and P). Post Capital content only when its row here says Approved, on its planned date.
- **Mahindra Arav has two numbers (user, 11 Dec 2026): 88600 86639 (Manesar, Sector 83) and 98734 35712 (Sector 95).** Either one on an Arav reel or post is correct; anything else is wrong. **Sector 95 is 98734 35712 (user, 9 Dec 2026)** in every new post and reel; the old 88601 03798
  must not be used again (`statics/clients.json` `phone_sector95`). Instagram captions can't be edited through the API
  ("Unknown method"); Facebook post captions can (POST the post id with `message`).
- Capital Hyundai Dadri showroom number is 72900 77273 everywhere (user, 9 Nov 2026; matches the reel end card).
- Boosting: rules and ad accounts are in `config/boost.json` (Instagram only, Advantage+ audience, all of India, goal profile visits (user, 2 Dec 2026), Rs 100/day for
  72 hours from the moment the boost starts, Rs 300 per reel (user, 11 Dec 2026: "stick to the 3 day rule", no 5-day boosts; was 48 hours from 27 Nov, 65 hours from 13 Nov). Capital Hyundai and M R Hyundai always use their own ad account; Car & Bike always uses the Dee Emm Hyundai
  ad account only (user, 13 Nov 2026); every client's boost targets all of India (user, 13 Nov 2026; `country` in boost.json); Mahindra Arav and Dee Emm Mahindra fall
  back to the Dee Emm Hyundai / Car & Bike account only when their own can't cover the boost. Create boosts paused,
  show the batch, and activate only after the user says yes. `python scripts/check_ads.py` checks access and balances;
  `python scripts/boost_reel.py plan|create|activate|delete` makes the boost (create = paused, no spend);
  `boost_reel.py results <campaign_id> ...` reads spend, reach, profile visits, likes, comments, shares, saves (read-only).
  **Profile visits for every boost from 2 Dec 2026 (user: "engagement ads are just getting more views but not profile
  followers").** OUTCOME_TRAFFIC / VISIT_INSTAGRAM_PROFILE, the script's default; `--goal engagement` only if the user
  asks. Meta has no goal that optimises for follows, so profile visits is the closest; judge boosts on cost per follow
  (Ads Manager's "Instagram follows" column: spend / follows), not views. Earlier data (18 Nov 2026): engagement gave
  ~Rs 0.10 per like and 2.4x the reach but ~4 profile visits per Rs 100, against 147 with the visits goal. Engagement
  was the default from 15 Nov to 2 Dec 2026. Enquiry reels keep the comment-for-reply call to action in the caption
  (`captions/STYLE.md`).
- Posting rhythm and static-post rules: `statics/BRAND_SOURCES.md` (a post every second day, cycling 2 videos then 1
  static, flexible when videos are short). Client contacts and logos: `statics/clients.json`.
- Static content buckets and the Calendar/Reviews tabs: `statics/CONTENT_BUCKETS.md`. Google reviews come from
  `scripts/gbp_reviews.py` (setup in `statics/GBP_SETUP.md`; needs GBP_CLIENT_ID, GBP_CLIENT_SECRET, GBP_REFRESH_TOKEN).
- Static footers: service posts show service numbers, showroom posts showroom numbers, general posts both.
  Dee Emm Mahindra uses its EV logo only for EV posts; every other post uses the twin-peaks logo
  (`statics/BRAND_SOURCES.md`, ids in `statics/clients.json`).
- Review posts: whatever goes on social media is in correct English. Column M "Text for post" holds the review with
  its grammar corrected or rephrased in our words, keeping the customer's meaning and facts (names, car, branch,
  what happened) and adding nothing; column G keeps the original. Details in `statics/CONTENT_BUCKETS.md`.
- No presenters or models in static posts (user, 21 Nov 2026: the Sector 132 showroom post was dropped because the
  reel's presenter was in it). Use the showroom, cars or official brand photos instead. Customers in review photo
  testimonials are fine (the user liked those, 8 Nov 2026).
- **Service staff wear safety gear (user, 23 Dec 2026).** A technician or service person shown near a car, in any
  post or cover, must wear gloves (and a helmet or cap where Mahindra's norms call for one). Mahindra's own banner
  `statics/review_card/m_service.jpg` shows bare hands: don't use it. Without a compliant photo, use one with no people,
  e.g. the Dee Emm service centre facade `dem_service_centre.png` (from deeemmmahindra.com).
- **Dee Emm Mahindra has 4 service centres (user, 23 Dec 2026, from deeemmmahindra.com):** Sector 16 99106 97032,
  Sector 61 93193 95913, Sector 35 Narsinghpur 92890 32858, Daulatabad 88269 91006. Mention all four on DEM service
  posts (`statics/clients.json`; `DEM_SVC` footer in `spotlight.html`). The website lists 95995 58379 for Sector 61.
- Festival greetings (user, 21 Nov 2026): not the same design for every client. Wait for the user's references and
  give each client its own design; the shared `greeting.html` draft (Guru Nanak Jayanti) was put on hold.
  Gurpurab posts (`gurpurab.html`, user 24 Nov 2026): nothing in the top-right corner (no tag pill), logo 20% smaller
  than on other statics, no "Guru Nanak Dev Ji's teaching" label; the Punjabi wish in Gurmukhi.
- Both CH-2610-07 and CH-2610-08 (Reel 3 offer and Reel 3) are meant to be posted.

## Video handling

Exports are 1080x1920 H.264 at about 45 Mbps and 95 MB to 1.3 GB, above Instagram's Reels limits. Download with
`drive_folder.download`, then re-encode before upload:
`ffmpeg -i in.mp4 -c:v libx264 -preset medium -crf 22 -maxrate 6M -bufsize 12M -pix_fmt yuv420p -c:a aac -b:a 160k -ar 48000 -movflags +faststart out.mp4`
Keep the result small: uploads from the cloud session fail above a size that varies (a 61 MB file never
finished on Instagram; 34 and 41 MB files went through in Oct, but on 11 Nov 2026 a 27 MB file failed twice with
ProcessingFailedError while 17 MB went through). If Instagram fails, re-encode smaller with `-crf 25 -maxrate 3M
-bufsize 6M -b:a 128k` (about 15-20 MB for a 50 s reel) and retry. Car & Bike's Instagram rejected 1080p files of every size; a 720p
encode (`-vf scale=720:1280 -r 30 -crf 28 -maxrate 1500k -bufsize 3000k -b:a 96k`, about 8 MB) went through for
CB-2611-03 on 13 Nov 2026. CB-2611-02 still fails even at 720p (same settings), so that one is posted from the app.
On 13 Nov 2026 1080p also failed for M R Hyundai and Arav Mahindra (15 MB, 8 MB) while Capital and Dee Emm
Hyundai went through (but on 15 Nov 2026 Capital's 14 MB 1080p failed too and 720p at crf 28, 5 MB, went through): AM worked at 720p; MRH-2610-03 needed `-vf scale=720:1280,fps=30 -profile:v main -level 4.0
-crf 30 -maxrate 1200k -g 60 -ar 44100` (9 MB). Simplest: `publish_reel.py --source <export.mp4>`. **1080p first (user, 17 Dec 2026: the 720p DEM-2612-10 looked blurry):** it encodes at 1080p crf 22 / 4.5 Mbps and, only if Instagram processing fails, checks nothing went live and retries at 720p crf 28, then crf 30 / 1200k; Facebook always gets the 1080p file. Collaborators: `--collaborators <username>` (professional accounts only; a personal one fails with 'Invalid user id' before anything uploads, then invite from the app). If Instagram fails at 1080p, go straight to 720p (17 Nov 2026: all six clients posted at 720p crf 28; Dee Emm Hyundai's failed once and went through at crf 30, -maxrate 1200k, 5 MB). Without `--cover-url`, `publish_reel.py` makes the
cover link itself from `--cover-file` (an unpublished Page photo, deleted afterwards). Publish with `scripts/publish_reel.py`; for clients on the
system user token add `--system-user` so Facebook gets the Page token.

## Meta access

One system user token for every client, read from the `META_SYSTEM_USER_TOKEN` environment variable: since Dec 2026
it reaches all six Pages with CREATE_CONTENT (Dee Emm Mahindra and M R Hyundai also with MANAGE, so it can delete
their posts, which the old DEM Page token could not). Post with `--system-user` for every client. The older
non-expiring Page tokens `META_PAGE_TOKEN_DEM` and `META_PAGE_TOKEN_MRH` (the user's personal access) are only a
fallback: they stop working if the user changes their Facebook password or loses access to the Page (then the user
regenerates them in Graph API Explorer). The system user posted to Dee Emm Mahindra (DEM-OFR-2612-01) and M R Hyundai (MRH-2612-01),
Instagram and Facebook, on 12 Dec 2026, so the Page tokens are no longer needed for posting.

Google Business Profile (reviews for all clients): `GBP_CLIENT_ID`, `GBP_CLIENT_SECRET`, `GBP_REFRESH_TOKEN`, the
OAuth client in Google Cloud project `erudite-variety-404318` (same client as the Dee Emm Hyundai website's GitHub
jobs; see `statics/GBP_SETUP.md`).

The tokens are environment variables in the "BC Social Automation" environment. Never print, log or commit any
token. When the user says "Check Meta access", run `python scripts/check_access.py` (GET requests only) and report
each client's Page and Instagram account, or what is missing, before any posting code is written or run.
