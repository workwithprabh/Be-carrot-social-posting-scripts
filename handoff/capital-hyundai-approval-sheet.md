# Capital Hyundai client approval sheet: build notes

Status on 29 Nov 2026: built and tested. Two one-time "Allow access" clicks are still needed before it shows every
column, and it has not yet been shared with the client.

## The problem it solves

Reels and posts were sent to Capital Hyundai over WhatsApp. Changes came back in chats, and nobody could see how long
a video had been waiting with the client. Goals:

1. A Google Sheet for the client that lists every Capital reel and static waiting for approval, filled automatically
   from our master tracker.
2. A simple status dropdown (Pending / Approved / Changes required) and a Remarks column. Writing a remark sets the
   status to Changes required automatically.
3. A posting date assigned automatically when the client approves, following the rule: one post every second day,
   in the order Reel, Reel, Static.
4. Tracking: the date a video was sent to the client, when the client reviewed it, and how long it waited.

## Files

| Sheet | Id | Shared with |
|---|---|---|
| Master: "Social Posting Tracker" | `1bcx0yZ-5C7F6e_WLg9Kbw8FRQQ4jUaPQ_SRGnJts_NY` | team only |
| Feed: "Capital Hyundai feed (internal, do not share)" | `16xQn-oRaQWBkrBL1cQYu4zs2dn9-SfN71P8nEeqpE-U` | nobody |
| Client: "Capital Hyundai – Content approvals" | `1fzWIazZb653T-KI7oLaYWnEQYpPP-G4vgA5Nwi0jc0U` | the client (as Editor) |

Why a separate feed: once a sheet is allowed to IMPORTRANGE from the master, anyone who can edit it can import any
range of the master (other clients, internal notes). So the client sheet reads only from the feed, and the feed holds
nothing but Capital's rows.

## Feed sheet (private)

Time zone Asia/Calcutta, locale en_GB.

- `Videos!A2`:
  `=LET(d,IMPORTRANGE("<master id>","Videos!A2:O"),f,FILTER(d,INDEX(d,,3)="Capital Hyundai"),CHOOSECOLS(f,2,7,4,10,11,12,13,15))`
  gives ID, Status, Added to Drive, Thumbnail link, Post date, Instagram link, Facebook link, Topic.
- `Statics!A2`:
  `=LET(d,IMPORTRANGE("<master id>","Statics!A2:G"),f,FILTER(d,INDEX(d,,2)="Capital Hyundai"),CHOOSECOLS(f,6,7,1,3))`
  gives ID, Status, Date, Bucket.
- `Captions!A2`:
  `=LET(d,IMPORTRANGE("<master id>","Captions!A2:B"),FILTER(d,LEFT(INDEX(d,,1),3)="CH-",INDEX(d,,2)<>""))`
- `Videos!K1` is a plain `IMPORTRANGE(...,"Videos!B1")` "connect" cell. Click it and press "Allow access" once.
  The LET formulas show #VALUE! (not the Allow button) until then. Delete K1 and J1 afterwards.

## Client sheet

Settings: time zone Asia/Calcutta, locale en_GB, **iterative calculation ON, 5 iterations** (needed for the time
stamps). Tabs: `How to use` (first), `Content review`, `Posting plan`, `_data` (hidden, protected).

`_data`: A1 `=IMPORTRANGE(feed,"Videos!A1:H")`, J1 `=IMPORTRANGE(feed,"Statics!A1:D")`, O1
`=IMPORTRANGE(feed,"Captions!A1:B")`. `Posting plan!I1` is a temporary connect cell: click it, Allow access, then
delete H1:I1.

### Content review tab

Rows 1-3: title, one-line instructions, a colour band ("YOU FILL" yellow over H:I, "AUTOMATIC" grey, "BE CARROT" blue
over P). Row 4: headers. Data from row 5. Frozen: 4 rows, 2 columns.

| Col | Header | Content |
|---|---|---|
| A | Type | Reel or Static (typed) |
| B | Post ID | e.g. CH-2611-02 (typed) |
| C | What it's about | Reels: `XLOOKUP(B, _data!A:A, _data!H:H)` (master Topic). Statics: typed. |
| D | Watch / view | `HYPERLINK(Drive video link,"▶ Watch video")`, or the deck slide for statics (`...edit#slide=id.<slide>`) |
| E | Cover | Reels: HYPERLINK of the master Thumbnail link. Statics: "—" |
| F | Caption | Caption from `_data!O:P`, with any "Caption draft:" prefix removed (clipped) |
| G | Sent to you on | Reels: master "Added to Drive" (DATEVALUE). Statics: typed date |
| H | **Your status** (client) | Dropdown: Pending / Approved / Changes required. New rows start as Pending. |
| I | **Remarks** (client) | Free text |
| J | Current status | Formula (below) |
| K | Waiting on (hidden) | Capital Hyundai / Be Carrot team / Scheduled / Done |
| L | Reviewed on | Time of the client's last status change or remark |
| M | Days with client (hidden) | Days since sent (or since the updated version) while waiting; days taken once reviewed. Red at 3 or more. |
| N | Posting date | From the Posting plan |
| O | Live post | HYPERLINK of the Instagram link once posted |
| P | Updated version sent on | **Be Carrot fills this** when the editor uploads a corrected version |
| Q | (hidden) decision stamp | self-referencing time stamp |
| R | (hidden) remark stamp | self-referencing time stamp |
| S | (hidden) master status | Posted / Skip from the master |

Protection: the whole tab is locked to the owner except H5:I300 (the client's two columns).

**Time stamps (self-referencing, needs iterative calculation):**

- Q5: `=IF(OR(H5="",H5="Pending"),"",IF(IFERROR(REGEXEXTRACT(Q5,"^([^¦]*)¦"),"")=H5,Q5,H5&"¦"&TEXT(NOW(),"0.00000000")))`
- R5: `=IF(I5="","",IF(IFERROR(REGEXEXTRACT(R5,"(?s)^(.*)¦[^¦]*$"),"")=I5,R5,I5&"¦"&TEXT(NOW(),"0.00000000")))`

Each stamp keeps "value¦serial time". It changes only when the client's value changes, so it records when they did it.
The time is stored as a plain number because VALUE() could not parse "yyyy-mm-dd hh:mm:ss" in this locale.

**Current status (J5):** the stamps update one recalculation late, so the formula takes NOW() whenever the stored
value doesn't match the current cell yet:

```
=LET(ms,S5,
 dt,IF(OR(H5="",H5="Pending"),0,IF(IFERROR(REGEXEXTRACT(Q5,"^([^¦]*)¦"),"")=H5,IFERROR(VALUE(REGEXEXTRACT(Q5,"¦([^¦]*)$")),NOW()),NOW())),
 rt,IF(I5="",0,IF(IFERROR(REGEXEXTRACT(R5,"(?s)^(.*)¦[^¦]*$"),"")=I5,IFERROR(VALUE(REGEXEXTRACT(R5,"¦([^¦]*)$")),NOW()),NOW())),
 ct,MAX(rt,IF(H5="Changes required",dt,0)),up,N(P5),
 IF(B5="","",IF(ms="Posted","Posted",IF(ms="Skip","Dropped",
 IF(AND(H5="Approved",dt>=rt),"Approved",
 IF(ct>0,IF(up>=INT(ct),"Updated – please review","Changes required"),"Pending"))))))
```

How it plays out:

- Client writes a remark: Changes required.
- We enter a date in P on or after the remark day: Updated – please review.
- Client then chooses Approved (later than the remark): Approved.
- A new remark after approving: back to Changes required.
- The master says Posted or Skip: Posted or Dropped.

Colours: Approved green, Changes required red, Pending amber, Updated blue, Posted/Dropped grey (on J:K). H is also
coloured green or red.

**Adding a row:** copy row 5's formulas down with Paste formulas only, then type A, B and D (for statics also C, E "—",
G and P), and set H to Pending.

### Posting plan tab

- B3 first posting day (now Mon 30 Nov 2026), B4 days between posts (2). Calendar from row 9: 45 slots of date, day,
  type (slot n: Static when n mod 3 = 2, otherwise Reel), Post ID, topic, status ("Open" when nothing is assigned).
- Hidden J6 computes the queue: approved (or posted) items with a decision stamp, sorted by approval time, separately
  for reels and statics. Each item takes the first free slot of its type on or after the day after its approval, and
  never earlier than the previous item's slot (a SCAN over the queue):
  - reel ordinal k sits at slot n = 3·INT(k/2) + MOD(k,2)
  - static ordinal s sits at slot n = 3·s + 2
  - first slot on or after day D: n_min = ROUNDUP((D − start)/gap), then k0 = 2·INT(n_min/3) + MOD(n_min,3) for reels,
    s0 = MAX(0, ROUNDUP((n_min − 2)/3)) for statics
  - date = start + gap·n. Content review N looks the ID up in J:L.

```
=ARRAYFORMULA(LET(start,$B$3,gap,$B$4,ids,'Content review'!B5:B300,ty,'Content review'!A5:A300,
 stat,'Content review'!J5:J300,q,'Content review'!Q5:Q300,
 dt,IFERROR(VALUE(REGEXEXTRACT(q,"¦([^¦]*)$")),0),ok,((stat="Approved")+(stat="Posted"))*(dt>0),
 rq,SORT(FILTER(HSTACK(ids,dt),ty="Reel",ok>0),2,TRUE),sq,SORT(FILTER(HSTACK(ids,dt),ty="Static",ok>0),2,TRUE),
 rk,IFERROR(LET(nmin,IF(INT(INDEX(rq,,2))+1-start<0,0,ROUNDUP((INT(INDEX(rq,,2))+1-start)/gap,0)),
   kst,2*INT(nmin/3)+MOD(nmin,3),kk,SCAN(-1,kst,LAMBDA(acc,x,MAX(acc+1,x))),nn,3*INT(kk/2)+MOD(kk,2),
   HSTACK(INDEX(rq,,1),nn,start+gap*nn)),{"","",""}),
 sk,IFERROR(LET(nmin,IF(INT(INDEX(sq,,2))+1-start<0,0,ROUNDUP((INT(INDEX(sq,,2))+1-start)/gap,0)),
   sst,IF(nmin<=2,0,ROUNDUP((nmin-2)/3,0)),ss,SCAN(-1,sst,LAMBDA(acc,x,MAX(acc+1,x))),nn,3*ss+2,
   HSTACK(INDEX(sq,,1),nn,start+gap*nn)),{"","",""}),
 vv,VSTACK(rk,sk),IFERROR(FILTER(vv,INDEX(vv,,1)<>""),"")))
```

Posted items stay in the queue so they keep their slot and later dates don't shift.

## Content currently in the sheet (15 rows, all Pending)

Reels (Drive file ids in column D):
- CH-2610-09: choosing a Hyundai for daily life
- CH-2610-11: why the dealership matters
- CH-2611-02: BAYON first look to first drive
- CH-2611-05: Hyundai Promise pre-owned
- CH-2611-04: customer testimonial, son's accident and cashless claim
- CH-2611-06: BAYON smart features
- CH-2611-07: BAYON delivery celebration
- CH-2611-09: testimonial part 1
- CH-2611-10: testimonial part 2

Statics (slides in deck `1FK7izpT5cxSy2vNvQrNT2uobwQjMZBK6qjLkkDVpmEw`), sent 21 Nov, updated version 26 Nov:

| Post | Slide |
|---|---|
| CH-EMI-2611-01: Creta ₹797/day | p3 |
| CH-REV-2611-02: Anuradha | p4 |
| CH-BRD-2611-02: Creta King | ch21_s2 |
| CH-BRD-2611-03: Verna | ch21_s3 |
| CH-EMI-2611-02: Exter ₹403/day | ch21_s4 |
| CH-REV-2611-01: Lokesh | ch21_s5 |

## Tested (28 Nov)

- Approving a reel puts it on the first reel slot (Mon 30 Nov). Approving a static puts it on the first static slot
  (Fri 4 Dec).
- A remark changes the status to Changes required, and Waiting on to the Be Carrot team, straight away.
- A date in P turns it into "Updated – please review".
- Test entries were cleared afterwards; every row is back to Pending.

## Still to do

1. The two "Allow access" clicks (feed `Videos!K1`, client `Posting plan!I1`), then delete those helper cells and check
   that columns C, E, F and G fill in for the reels.
2. Decide whether Capital's cover images (private in the workwithprabh Drive "Claude drafts" folder) should be shared
   "anyone with the link can view" so the client can open "View cover".
3. Decide whether the reels already marked Approved in the master (CH-2610-09, CH-2610-11, CH-2611-02, CH-2611-04,
   CH-2611-05, CH-2611-06, CH-2611-07) start as Approved for the client.
4. Share the client sheet with Capital Hyundai as Editor (protection limits them to H and I).
5. Possible next steps:
   - Write the client's status back into the master (the master reading the client sheet's H/J through its own feed).
   - A "new videos not yet listed" check.
   - The same sheet for the other five clients.

## Things that broke while building (avoid)

- LET names like `R`, `T`, `n0`, `k0`, `s0` give #ERROR! (they look like cell references). Use words.
- Field masks in batchUpdate must be listed one by one (`userEnteredFormat.textFormat,userEnteredFormat.wrapStrategy`),
  not `userEnteredFormat(textFormat,wrapStrategy)`.
- Cells can't be merged across the frozen-column boundary.
- With one iteration, cells that depend on the stamps lag one recalculation. 5 iterations plus the NOW() fallback in J
  and L fixes it.
