# Social posting: session handoff (29 Nov 2026)

This file brings a new session up to date. The standing rules are in `CLAUDE.md`; read that first. This file covers
what happened in the long session from 24 to 29 Nov 2026 and what is still open.

Repo: `workwithprabh/social-posting`, branch `claude/eager-ride-ggb7oh` (everything below is committed and pushed).
Tracker sheet: "Social Posting Tracker" `1bcx0yZ-5C7F6e_WLg9Kbw8FRQQ4jUaPQ_SRGnJts_NY`.

## Rules added in this session (all in CLAUDE.md)

- **Final image first (26 Nov).** A design change plus "post it" / "replace the live post" is not approval. Render
  it, show the final image, and wait for an explicit yes before posting, replacing or deleting anything.
  DEM-REV-2611-01 went out twice because of this.
- **Never upload the same post twice (27 Nov).** Post only if the sheet row says Approved and has no post link. If it
  isn't approved, tell the user and wait. Never re-run an upload "to be safe". `publish_static.py` and
  `publish_reel.py` now refuse to post when a live post on the target platform opens with the same caption line
  ("ALREADY POSTED"). `--allow-repost` is only for when the user explicitly says to post that one again.
- **Boosts: 48 hours, Rs 200 per reel (27 Nov).** Rs 100/day, engagement goal, Instagram only, all of India.
  `config/boost.json` has `hours: 48`, `per_reel_inr: 200`. Create boosts paused and activate only on the user's yes.
- **Videos tab column O "Topic" (28 Nov).** One line on what the reel is about. Fill it for every new reel when
  checking it or making its cover. The 19 reels that were Approved or Pending on 28 Nov are filled.
- **Capital Hyundai client approval sheet (28 Nov).** See `handoff/capital-hyundai-approval-sheet.md`. Post Capital
  content only when its row there says Approved, on its planned date.
- **Short replies, no fluff.** The user asked for the rule above "in memory" and does not want repeated
  requests to reconnect things. GitHub access was restored on 28 Nov; posting never depends on GitHub (it uses the
  Meta tokens).

## Done in this session

- **Capital Hyundai statics redesign (v2 "designer" house style):** Google-review look, EMI shown per day, logo 10%
  smaller, "from Capital Hyundai" with the name larger, plain paper, Creta King and Verna as spec sheets, EMI
  maths typeset. Six posts in the client deck "Capital Hyundai posts for approval"
  (`1FK7izpT5cxSy2vNvQrNT2uobwQjMZBK6qjLkkDVpmEw`): CH-EMI-2611-01 (Creta ₹797/day), CH-REV-2611-02 (Anuradha),
  CH-BRD-2611-02 (Creta King), CH-BRD-2611-03 (Verna), CH-EMI-2611-02 (Exter ₹403/day), CH-REV-2611-01 (Lokesh).
  Awaiting client approval.
- **Dee Emm Mahindra review post DEM-REV-2611-01:** Mahindra colours, plus a tilted photo card of a technician
  servicing an XUV 3XO (Mahindra's own service banner from auto.mahindra.com). Posted 27 Nov at 9:31 am, once:
  https://www.instagram.com/p/DgOxlOzFMeK/ and https://www.facebook.com/1558588012956163/posts/1577544711060493
  (the two earlier copies were deleted by the user).
- **Reels posted 26 Nov:** CH-2610-10, DEH-2610-08, MRH-2611-05 (IG + FB). AM-2611-04 and AM-2611-05 went to
  Facebook only, because Arav's Instagram rejects every API reel upload (ProcessingFailedError / 2207076).
- **CH-2611-03 (November offers, re-edited card valid until 30 Nov)** posted 28 Nov:
  https://www.instagram.com/reel/DgSXYJ6oV5M/ and https://www.facebook.com/reel/4361917917448190/
- **Boosts running (48 h, Rs 200 each):** CH-2610-10 (campaign 120253090014230203), DEH-2610-08
  (120249441368680464), MRH-2611-05 (52549783572443), all ending about 29 Nov 10:45 pm; CH-2611-03
  (120253119132710203) ends 30 Nov 7:23 pm.
- **Topics** written in Videos column O for all 19 Approved/Pending reels (from the transcripts, notes and the
  team's shoot/script Google Docs for Aug to Nov 2026).
- **Capital client approval sheet** built and tested (details in the other handoff file).

## Open items

1. **Capital client sheet:** the user must click "Allow access" once in the feed sheet (cell K1) and once in the client
   sheet (Posting plan, cell I1). Then check that the reels' topic, cover, caption and date fill in, and delete those two
   helper cells. Open questions for the user: make Capital's cover files viewable by link (they are private now)?
   Should the 7 reels already Approved in the master start as Approved in the client sheet? Share the sheet with
   the client as Editor.
2. **DEM-2611-06 shows "Approved" in the master, but it is the older, uncorrected copy of DEM-2611-04 (already
   posted).** It should be Skip. Do not post it.
3. **Arav AM-2611-04 and AM-2611-05:** post them on Instagram from the app (approved covers on Drive, captions in the
   Captions tab), add the IG links to the sheet, then boost.
4. **M R Hyundai MRH-2611-04 (fog driving), MRH-2611-06 (dashboard warning lights), MRH-2611-07 (showroom and service
   at one place):** the videos are checked; covers and captions still need to be made, then they can be approved.
5. **Arav AM-2611-08 (pickups for business) and AM-2611-09 (CNG on the highway):** Pending; still to check, cover
   and caption.
6. **Capital CH-2611-09 / CH-2611-10:** customer testimonial (boot-lock fix) parts 1 and 2, Pending with the team.
   CH-2611-08 (the full 2:35 version) is marked Skip ("we will not post it").
7. **Capital approved reels waiting for slots:** CH-2610-09, CH-2610-11, CH-2611-02, CH-2611-04 (check the name
   "Mehas" vs "Mehta" in the subtitle), CH-2611-05, CH-2611-06 (says "Siri"), CH-2611-07. They are now scheduled
   through the client sheet.
8. **Approved statics not yet posted:** AM-EMI-2611-01, AM-REV-2611-01, DEH-REV-2611-01, CH-EMI-2611-01,
   CH-REV-2611-02 (the last two now go through the client sheet). A DEH service-tip static is still to be made.
9. Car & Bike CB-2611-01 is "Not approved". The Car & Bike Gurpurab post was skipped.
10. Remind the user to share every new post to the Instagram and Facebook Stories from the app.

## Useful ids

- Drafts folders (Social media posts / 2026-11): Capital `1oV7pGCO-_8iiOM70CKty3enELBK9Nwb4`, Dee Emm Mahindra
  `1-Vk-TpLDKOiorG3H9FtteXFm7aYN1HxP`.
- Client drive roots (editor's folders, public by link): CH `150lMiEOdNYDFoTrGrQN_t58GWPEXBFX_`, DEH
  `1gsVkvsqjy89O8K2Tc0rVQCl5p3N80ixP`, DEM `1CumF3EbcvxfNhxwIPwZBC6LXlhDEV-1h`, AM
  `1njpvbueNFwJILVlVXStz85jmqulNNlSX`, MRH `1Tl4Ru87CdTSHUUggIygbYekEKlEWtwxR`, CB
  `1YQZiRlRM70XV2OvxDQi9BYDxqo9AuOFY`. `scripts/drive_folder.py` `walk()` lists them (Nov folders included).
- Shoot/script docs (team): Capital Nov Scripts `1IC65gFJ1eB4GsCWaMCCKJU4hld1alrUaD--syooYDGY`, Capital Nov shoot
  `1VttpRkLfpvHWEdxDzmzSwznAn5CX0a0p4UJdy0QsSH0`, Capital Reel Changes 15 Nov
  `1gVJwbFtSnFOcFQ7p6aFire0hQx9QUHQWsS_l8Ba3Drw`, Arav Nov `1yMX00zh7LQ8o9hANWgetZ5LwZgS9eviBAqAJ3yTA8ZU`, MR Hyundai
  Nov `1zXtQOT-QWU-PSqzzf_oBQQqdSp4PT8GPjrZqBGB4NOc`, Dee Emm Mahindra Nov `1ZQNM-dVSehOsqy5B9aLwcU1gP5ADiSTDEvUnBtpV724`.
- Meta: Capital page 1796813873933984 / IG 17841404103430378; Dee Emm Mahindra page 1143134585858524 / IG
  17841415265612306 (token META_PAGE_TOKEN_DEM; this token cannot delete Instagram posts).

## Technical notes from this session

- Whisper on Hindi audio gives rough Devanagari; read it for the gist and check against the script docs and frames.
- Google Sheets API field masks must list fields separately (`userEnteredFormat.textFormat,userEnteredFormat.wrapStrategy`);
  the grouped form `userEnteredFormat(a,b)` is rejected.
- In Sheets LET formulas, don't use names like `R`, `T`, `n0`, `k0` (they read as cell references); use words.
