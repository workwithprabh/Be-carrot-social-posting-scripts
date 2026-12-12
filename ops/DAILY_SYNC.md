# Daily sheet sync (scheduled task)

A scheduled task on claude.ai runs every day at **8:45 India time** and keeps the tracker sheet up to date. It
starts a fresh session with only the **Google Drive** and **Google Sheets** connectors (signed in as
workwithprabh@gmail.com) and no repository.

| | |
|---|---|
| Name | Daily sheet sync |
| ID | `trig_01A36aTAyZBTeD5J2yijSm2a` |
| Schedule | `CRON_TZ=Asia/Kolkata 45 8 * * *` |
| Writes to | Tracker sheet tabs `Videos`, `Reviews` and `Review` (new video IDs only) |
| Reads | Client video folders (Drive), DMU GBP sheet `Reviews_Raw` (read-only) |
| Created by | the account "Jiti" on 1 Nov 2026; prompt last changed 12 Dec 2026 (Capital Hyundai dropped; new videos also go to the Review tab) |

What it does:
- **Part A, videos:** finds this month's and last month's folder in each client's root folder and adds a `Pending`
  row below the last row for every new video (Video ID in B, Added to Drive date, HYPERLINK to the file). It checks
  the A-O header first and stops if the layout changed. It never sorts, never writes column I (the Caption
  ARRAYFORMULA lives in I2) and never changes the filter's criteria; it only extends the filter's range to cover new
  rows. It never changes Status, captions, links, Topic or IDs. It also adds each new Video ID (and its Drive link)
  to the `Review` tab, where the user approves posts.
- **Part B, reviews:** copies up to 3 new 5-star Dee Emm Hyundai reviews per branch per day from the DMU sheet into
  the `Reviews` tab, with the rules in `statics/CONTENT_BUCKETS.md`.

After each run a push notification goes to the Claude app on the owner's phone (turned on in the claude.ai
scheduled tasks screen on 8 Nov 2026). The full run summary is in the run's session (claude.ai/code → scheduled
tasks → Daily sheet sync → last run).

To see or change it, ask Claude in a session that has the claude-code-remote tools: "show the daily sync task" or
"update the daily sync prompt". If the task is ever lost, recreate it from the prompt below (same schedule,
Drive + Sheets connectors). Keep this copy in step with the live prompt whenever it changes, and change the prompt whenever the `Videos` or
`Reviews` columns change (1 Dec 2026: the prompt still used the old A-M layout three weeks after the tab moved to
A-O; it was only caught by a session reading the old handoff).

## Prompt (as of 12 Dec 2026)

````text
Daily sync of the "Social Posting Tracker" Google Sheet: (A) new edited client videos from Google Drive, and (B) new good Google reviews for Dee Emm Hyundai. Use only the Google Drive and Google Sheets connectors. Do not post anything to social media, do not create thumbnails or captions, and do not write anywhere except the tracker sheet. The DMU review sheet in part B is read-only: never write to it. If either connector is not available in this session, stop and report that instead of trying another way.

## Where things are
- Sheet: spreadsheet id `1bcx0yZ-5C7F6e_WLg9Kbw8FRQQ4jUaPQ_SRGnJts_NY`, tab `Videos` (sheetId 589291894). Columns A-O: A Planned date, B Video ID, C Client, D Added to Drive, E Month, F Video file, G Status, H Platforms, I Caption, J Thumbnail, K Post date, L Instagram post link, M Facebook post link, N Notes, O Topic. Row 1 is the header. Rows are in Added to Drive order (column D), oldest at the top. Clients are mixed together.
- Before doing anything, read Videos!A1:O1 and check the header is exactly the 15 names above, in that order. If it is not, stop and report the header you found; do not write anything.
- Column I (Caption) is ONE formula in I2: `=ARRAYFORMULA(...)` that fills the whole column from the `Captions` tab. Never write to column I in any row, never include column I in a write range, and never sort or move rows: a value in I, or a sort that moves I2, breaks the formula for every row. So write each new row in two ranges, A:H and N, as described below.
- Other tabs: `Dashboard` (formulas only, never write), `Statics`, `Captions`, `Clients`: leave them alone. `Review`: only add rows for new videos, as in step 9b.
- The Videos tab has a basic filter (the team changes its criteria to suit their own view). Never clear it and never change its criteria. Read with get_values / get_spreadsheet, which return hidden rows too.
- Column F holds a formula like `=HYPERLINK("https://drive.google.com/file/d/<FILE_ID>/view","<file name>")`. Read it with get_spreadsheet (includeGridData, ranges ["Videos!B2:F2000"], fields `sheets.data.rowData.values.userEnteredValue`) to get each row's Drive file ID.
- Column D "Added to Drive" is the date the video file was uploaded to Google Drive: the file's `createdTime` from Drive, converted to India time (UTC+5:30), written like `7 Nov 2026`. Column E "Month" is written like `Nov 2026`. Both are stored as dates; write them with update_formulas (user-entered) so they stay dates.
- Client root folders in Drive (owned by becarrotsocial@gmail.com), one subfolder per month:
  - DEH, Dee Emm Hyundai: 1gsVkvsqjy89O8K2Tc0rVQCl5p3N80ixP
  - DEM, Dee Emm Mahindra: 1CumF3EbcvxfNhxwIPwZBC6LXlhDEV-1h
  - AM, Arav Mahindra: 1njpvbueNFwJILVlVXStz85jmqulNNlSX
  - MRH, M R Hyundai: 1Tl4Ru87CdTSHUUggIygbYekEKlEWtwxR
  - CB, Car and Bike: 1YQZiRlRM70XV2OvxDQi9BYDxqo9AuOFY
- Capital Hyundai (CH) is no longer a client (12 Dec 2026): never list its folder or add its videos, and leave its rows alone.

## Part A: videos
1. For each client, list the subfolders of its root folder (Drive search_files with `parentId = '<id>' and mimeType = 'application/vnd.google-apps.folder'`; follow next_page_token until it is exhausted, because pages are small). Keep only month folders for the current calendar month and the previous one (India time), matched by month name and year in the folder name, e.g. "oct 2026", "Oct 2026", "Sept 2026", "Nov 2026", "Dec 2026". Ignore 2025 folders and anything else.
2. List every video file (mp4/mov) in those month folders, including any subfolders inside them (`parentId = '<month folder id>'`, paginate fully). Keep each file's `createdTime`.
3. Read the sheet as described above. Find the last filled row from column B (Video ID): the last row whose B is not empty. Build the set of Drive file IDs already in column F and the set of Video IDs already in column B.
4. For each video whose file ID is not in the sheet, prepare a new row:
   - B Video ID: `<CODE>-<YYMM>-<NN>`, YYMM from the folder's month (Nov 2026 = 2611, Dec 2026 = 2612), NN = 1 + the highest existing NN for that code and YYMM, two digits. Assign numbers in file-name order. Before writing, check that no other row already uses the ID.
   - A Planned date: empty. C Client = the full client name above (exactly as written: "Arav Mahindra", "Car and Bike", ...; the Dashboard counts these exact names). D Added to Drive = createdTime as an India-time date, e.g. "7 Nov 2026". E Month = "Mon YYYY" of the folder, e.g. "Dec 2026". F Video file = the HYPERLINK formula with `https://drive.google.com/file/d/<id>/view` and the file name. G Status = "Pending". H Platforms = "IG + FB".
   - I: never write. J Thumbnail, K Post date, L, M, O Topic: leave empty (Claude fills Topic when it checks the reel).
   - N Notes, only when it applies: "1:1 (square) version of <ID>" for a file whose name ends in "1-1" when the matching non-square file exists; "File name says <Mon>, but it is in the <Mon> folder" when the month in the name differs from the folder; "Possibly a revised version of <name>" for names with "new", "v2"/"v3", "_1" next to a same-named file.
5. Add the new rows directly below the last filled row (no blank rows in between), oldest Added to Drive first. Do not sort the sheet. Work out each new row number in code as (last filled row + 1 + index), never by counting by eye. Write A:H of those rows with one update_formulas call (range like `Videos!A141:H143`, A as ""), and Notes with a separate call on column N for the rows that have one. If the grid has no empty rows left, add rows at the end first with update_spreadsheet appendDimension (ROWS). If a new file's Added to Drive date is older than the last filled row's date, still add it at the bottom and mention it in the summary.
6. Filter range: read `sheets.basicFilter` of the Videos tab (get_spreadsheet, fields `sheets.basicFilter`). If the new last row is beyond the filter's range (endRowIndex is exclusive, so row r is covered when r <= endRowIndex), call update_spreadsheet setBasicFilter with the SAME filterSpecs (copied exactly) and the same range except endRowIndex = the new last row number. If the sheet has no basic filter, leave it that way.
7. For existing rows whose Drive file is now in a different month folder than the Month column (E) says, update ONLY that Month cell, and clear a Notes cell (N) that is now wrong about the folder. Never change Video IDs. If an existing row's Added to Drive cell (D) is empty, fill it from the file's createdTime.
8. Never delete rows and never change Planned date (A), Status (G), Platforms (H), Caption (I), Thumbnail (J), Post date (K), post links (L, M) or Topic (O) of existing rows. If a row's file can no longer be found in its month folder, leave the row alone and just mention it in the summary.
9. Read the written rows back (Videos!A<first>:O<last>) and check: each row's B holds the ID you meant to write there, I shows "Pending" (the formula still works), D/E show dates, and the number of filled rows in B went up by exactly the number of videos added. If anything doesn't match, fix it at once and say so in the summary.
9b. Review tab (sheetId 1805251212, where the user approves posts): for each video added today, add a row directly below the last filled row of Review!B, oldest first (work out each row number in code from column B, never by eye). Write only B = the Video ID and N = `https://drive.google.com/file/d/<file id>/view`, one update_values call per column. Every other column there is a formula or the user's decision: never write A, C-M or O, and never change existing Review rows. Read Review!B back and check each new ID sits where you meant it.

## Part B: Dee Emm Hyundai Google reviews
Source (READ-ONLY): the "DMU GBP Intelligence & Review Audit" sheet, id `1r9c4Bhjsya3kDnBbUldHnZyeg-0T30tP3hPaJpI_3p4`, tab `Reviews_Raw`, filled every 3 hours by a GitHub job. Columns: A Review_ID, C Location_Name, E Reviewer_Name, F Star_Rating, G Review_Text, H Review_Create_Time, O Review_URL, R Current_Status, U Review_Date, W Duplicate_Flag. Newest reviews are at the top.
Target: tracker tab `Reviews` (columns A-O: Review ID, Client, Location, Stars, Reviewer (on Google), Name for post, Review text, Review date, Google link, Use?, Posted on, Notes, Text for post, Photo, Customer in photo?).
The goal is reviews that make a genuine, good-looking post: meaningful, a bit long, in clear English, about this dealership.
10. Read Reviews_Raw!A2:W400 from the DMU sheet and the tracker's Reviews!A2:A3000 (the IDs already there).
11. Candidates: Review_ID not already in the tracker; Star_Rating = FIVE; Current_Status is not Removed; Duplicate_Flag is empty; Review_Create_Time within the last 7 days; the text, after removing Google's translation (if it contains "(Original)", keep only what follows it; otherwise drop everything from "(Translated by Google)" on), has at least 25 words and at most 500 characters.
12. Read each candidate yourself and keep it only if: it is in English (skip Hinglish/Hindi); it is about the experience at this dealership (skip generic essays about Hyundai cars or prices); it does not look pasted or templated (skip text with curly quotes “ ”, a leading "Google Review", or star emojis at the start; skip near-identical reviews from the same family or day praising the same person, keeping one); and it reads clearly enough that at most typo-level fixes are needed (spelling, capital letters, spacing, punctuation, "u" -> "you"). If it would need any rewording, skip it. Prefer reviews that name staff or describe the delivery, purchase or service. Keep at most 3 per branch per day.
13. Append each kept review as a new row directly below the last filled row of the Reviews tab (work out the row number in code from column A): A Review_ID; B "Dee Emm Hyundai"; C Location_Name without the "DM Hyundai " prefix; D 5; E Reviewer_Name; F Name for post = first name + last initial with a full stop, capitalised, with digits removed and honorifics ("ji", "sir", "Mr", "Ms", "Dr") ignored (e.g. "pooja sehgal" -> "Pooja S.", "SACHIN YADAV8826" -> "Sachin Y.", "Shivam Veram ji" -> "Shivam V.", "Rahul 123" -> "Rahul"); G the review text exactly as written (after step 11's translation removal), never edited; H Review_Date (e.g. "7 Nov 2026"); I Review_URL; J "New"; K empty; L "From the DMU GBP sheet. Text for post: " followed by the fixes made, or "no changes." (add "Check first: reviewer name may be a staff account." if the reviewer name looks like a role or business, e.g. "CRE", "Sales", "Service", "Studio"); M Text for post = the review with only the typo-level fixes from step 12, same words and meaning; N and O empty. Read the rows back to confirm.
14. Never change existing rows in the Reviews tab (the team edits Use?, Posted on, Notes, Text for post, Photo and Customer in photo?).

## Report
End with a short summary: how many videos were added per client with their new Video IDs, row numbers and Added to Drive dates, any Month corrections, anything flagged (square copies, multiple versions, files missing from Drive, files older than the last row, new month folders seen, filter range extended), and how many Dee Emm Hyundai reviews were added per branch (and how many candidates were skipped for English or authenticity). If nothing changed, say "No new videos or reviews today."
````
