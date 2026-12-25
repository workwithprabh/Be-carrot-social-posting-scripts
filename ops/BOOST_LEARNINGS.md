# Boost learnings: getting followers

Collected 22 Dec 2026 from the ad accounts, read-only. This file is the evidence; the rules themselves are in
`CLAUDE.md` ("Boosting") and `config/boost.json`, updated from it on 22 Dec 2026. "Follows" is Meta's "Instagram follows" metric (follows credited to the ad), not
the account's total growth.

## What was checked

| Ad account | Read? | Notes |
|---|---|---|
| Arav Mahindra's own, "APMP Motors LLP" (394722466230373) | **No** | Listed and active, but Meta has not switched on the Meta Ads connector for it yet |
| "Arav Mahindra (Read-Only)" (2795106690843214) | Yes | Only an automatic WhatsApp entry, no reel boosts |
| Dee Emm Mahindra's own (213796001764883) | Yes | |
| Dee Emm Hyundai (768739352110216) | Yes | Also ran many Dee Emm Mahindra, Arav and Car & Bike boosts |
| M R Hyundai's (180067875407208) | Yes | Also ran Arav, Dee Emm Mahindra and Dee Emm Hyundai boosts in 2025: the best results of all |

Arav's own account can be read by `scripts/check_ads.py` / `boost_reel.py results` in a session that has the system
user token, or from an Ads Manager export.

## Main finding: follows per boost collapsed in September 2025, for every client

Profile-visit boosts on the M R Hyundai account (13 ads without caption data left out):

| Boosts created | Boosts | Spend | Follows | Rs per follow | Follows per 100 visits | Rs per visit |
|---|---|---|---|---|---|---|
| Apr to 19 Sep 2025 | 57 | 16,201 | 4,429 | 3.7 | 20 | 0.74 |
| 20 Sep 2025 to Jan 2026 | 35 | 8,259 | 237 | 35 | 1.8 | 0.64 |
| Feb to Dec 2026 | 59 | 16,148 | 128 | 126 | 1.4 | 1.82 |

- Daily numbers: 49-81 follows a day until 6 Sep 2025 on most days, about 15-43 until 15 Sep, mostly under 10 from 20 Sep.
- Goal, button, India-wide audience, age, placements and budget were the same before and after. Visits stayed as
  cheap; people stopped following after visiting (or Meta stopped crediting the follows).
- So no setting we can copy explains the 2025 numbers. **Cause not known.** A web search found no Meta announcement
  that explains it. Whether those 2025 followers were real, active people was not checked.

## Best boosts by follows

Arav Mahindra (own account not included):

| Created | Reel | Spend | Follows | Rs per follow |
|---|---|---|---|---|
| 1 May 2025 | XUV 3XO EMI | 256 | 93 | 3 |
| 23 Apr 2025 | (no caption) | 258 | 92 | 3 |
| 27 Jun 2025 | (no caption) | 259 | 55 | 5 |
| 17 Sep 2026 | Buying a Mahindra should feel exciting | 278 | 8 | 35 |
| 2 Sep 2026 | Scorpio-N Facelift | 286 | 7 | 41 |

Dee Emm Mahindra:

| Created | Reel | Spend | Follows | Rs per follow |
|---|---|---|---|---|
| 2 Jul 2025 | (no caption) | 172 | 55 | 3 |
| 11 May 2025 | Happy Mother's Day | 171 | 41 | 4 |
| 10 Apr 2026 | Call Dee Emm Mahindra | 473 | 31 | 15 |
| 10 Nov 2025 | Book Yours at Dee Emm Mahindra | 180 | 27 | 7 |
| 20 Apr 2025 | Munna bda pyara | 172 | 26 | 7 |

## Settings the best boosts shared

Boost button in the Instagram app (confirmed in the logs of the ones checked); goal Instagram profile visits; button
"Visit Instagram profile"; all India; age 18-65+; all genders; automatic placements, with most of the money going to
Reels; automatic bidding; about Rs 70-95 a day for 2-5 days; Advantage+ audience not set.

## What the numbers support

1. **Profile visits is the goal to use for followers**, not Instagram's automatic goal: automatic gave 15 follows from
   21 boosts, Rs 376 each (Oct 2026).
2. **Engagement buys likes.** Dee Emm Mahindra, 20 Dec 2026: Rs 198, 2,175 likes, 1 follow. One engagement boost did
   get 9 follows (17 Nov), so it is not always zero.
3. **Lead and awareness ads bring almost no followers.**
4. **Length and budget are not the lever:** before the drop, 2, 3, 4 and 5 day boosts all cost Rs 3-4 per follow.
5. **India-wide is fine.** Two older NCR-only boosts cost Rs 141 per follow.
6. **Meta's own 1% lookalike audience made no difference** (Rs 3.9 with it, Rs 3.3 without, before the drop).

## Not proven

- Advantage+ audience on (ours) against off (the old boosts): the old results are from before the drop, so it isn't a
  fair comparison.
- Instagram app against Ads Manager: app boosts fell by the same amount, so the app alone isn't the answer.
- Short against long captions, and which reel topics bring followers: mixed with the date and the client.

## Applied to the rules (user, 22 Dec 2026)

Profile visits as the default goal, Rs 300 over 72 hours, boosts judged on cost per follow against 2026 results.
Not changed: Advantage+ audience stays on until a test (same reel, same budget and days, on against off) says otherwise.

## Open

- Read Arav's own account.
- Compare each account's real follower count before and after a boost, to see if Meta is under-counting follows.
  First check done: see below.

## Real follower count against Meta's "follows" (Arav, 22-25 Dec 2026)

Two old app-made boosts were resumed on 22 Dec, about 9:30-9:50 am IST: EV charging (Arav's own account) and Scorpio-N
Facelift (Dee Emm Hyundai account). The user set both to Rs 100/day until 5 Jan 2027, an exception to the 72-hour rule.
- By 25 Dec, 10:10 am IST: followers 14,962 -> 15,070 (+108) for Rs 580, about Rs 5 per net follower. New followers were
  48 and 41 on the first two days, against about 4-9 a day before.
- Meta credited the Scorpio-N ad with 8 follows. The EV ad's credit can't be read (connector not enabled on Arav's
  account), so under-counting is likely but not proven: judge boosts on the account's real count as well.
- Likely the EV ad did most of it: 208 likes and 79 visits, against 51 likes and 701 visits for Scorpio-N. In Arav's
  Jul-Dec 2026 boosts, about 0.75 likes per visit or more went with follower gains; about 0.2 or less mostly did not.
- Reading daily follows from the API (`follows_and_unfollows`): a full 24 h window returns two daily buckets, so adding
  such windows up double counts. Use a 6 h window starting 06:30 UTC for each day.
