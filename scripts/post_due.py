"""Which posts are safe to publish today? Reads the tracker as the Sheets connector returns it; posts nothing.

Usage:
  python scripts/post_due.py --videos videos.json --statics statics.json --review review.json [--capital capital.json]
      [--date 2026-12-12]

Each file is the JSON a get_values call returns ({"values": [...]}), read from row 1 so the header is included:
  Videos!A1:O400, Statics!A1:I400, Review!A1:L300, and the Capital client sheet's 'Content review'!A1:P200.
With --review, a post is only due or ready when the user picked Approve for it in the Review tab (column H).
--date is today in India (Dashboard!B4); default: today's date on this machine.

Prints {"due": [...], "ready": [...], "blocked": [...]}:
  due      safe to post today (planned date is today)
  ready    passes every check but isn't planned for today (no date, or the date passed)
  blocked  Approved but something is wrong; never post these without the user
The publish scripts still run their own live checks (same caption already posted, frame repost check).
"""
import argparse
import datetime as dt
import json
import re
from collections import Counter

VIDEOS = ['Planned date', 'Video ID', 'Client', 'Added to Drive', 'Month', 'Video file', 'Status', 'Platforms',
          'Caption', 'Thumbnail', 'Post date', 'Instagram post link', 'Facebook post link', 'Notes', 'Topic']
STATICS = ['Date', 'Client', 'Bucket', 'Caption', 'Topic', 'Asset link', 'Status']
CAPITAL = 'Capital Hyundai'
REVIEW = ['Preview', 'ID', 'Client', 'Cover / post', "What it's about (▶ watch)", 'Caption', 'Claude check',
          'Your decision']
LIVE_LINK = re.compile(r'(instagram\.com|facebook\.com)/', re.I)


def table(path, header):
    rows = json.load(open(path))['values']
    if [h.strip() for h in rows[0][:len(header)]] != header:
        raise SystemExit(f'{path}: header changed, stopping. Found {rows[0]}')
    width = len(rows[0])
    return [dict(zip(rows[0], r + [''] * (width - len(r)))) | {'_row': 2 + i} for i, r in enumerate(rows[1:])]


def parse_date(s):
    s = s.strip()
    for f in ('%a, %d %b %Y', '%d %b %Y', '%Y-%m-%d', '%a, %d %B %Y', '%d %B %Y'):
        try:
            return dt.datetime.strptime(s, f).date()
        except ValueError:
            pass
    return None


def capital_status(capital):
    return {r['Post ID'].strip(): r['Current status'].strip() for r in capital} if capital else {}


def judge(item, today, reasons, warnings, out):
    when = parse_date(item.pop('date_text'))
    entry = item | ({'warnings': warnings} if warnings else {})
    if reasons:
        out['blocked'].append(entry | {'reasons': reasons})
    elif when == today:
        out['due'].append(entry)
    else:
        note = 'no planned date' if when is None else f'planned {when}' + (' (passed)' if when < today else '')
        out['ready'].append(entry | {'note': note})


def check_capital(client, pid, cap, reasons):
    if client == CAPITAL:
        st = cap.get(pid)
        if st != 'Approved':
            reasons.append('not in the Capital client sheet' if st is None else f'Capital client sheet says "{st}"')


def check_review(pid, review, reasons):
    if review is not None and review.get(pid) != 'Approve':
        reasons.append('not approved in the Review tab' if pid in review else 'not in the Review tab')


def run(videos, statics, capital, today, review=None):
    """review: {ID: 'Your decision'} from the Review tab, or None to skip that check."""
    out = {'due': [], 'ready': [], 'blocked': []}
    cap = capital_status(capital)
    ids = Counter(r['Video ID'].strip() for r in videos) + Counter(r['Asset link'].strip() for r in statics)
    for r in videos:
        if r['Status'].strip() != 'Approved':
            continue
        vid, reasons, warnings = r['Video ID'].strip(), [], []
        if r['Instagram post link'].strip() or r['Facebook post link'].strip():
            reasons.append('already has a post link')
        if r['Caption'].strip() != 'Done':
            reasons.append('caption not done')
        if not r['Thumbnail'].strip().startswith('http'):
            reasons.append('no cover link')
        if ids[vid] > 1:
            reasons.append('ID used on more than one row')
        check_capital(r['Client'].strip(), vid, cap, reasons)
        check_review(vid, review, reasons)
        if 'needs review' in r['Notes'].lower():
            warnings.append('Notes still say the draft needs review')
        judge({'id': vid, 'kind': 'reel', 'client': r['Client'].strip(), 'row': r['_row'],
               'platforms': r['Platforms'].strip(), 'date_text': r['Planned date']}, today, reasons, warnings, out)
    for r in statics:
        if r['Status'].strip() != 'Approved':
            continue
        pid, reasons = r['Asset link'].strip(), []
        if not pid:
            reasons.append('no post ID in Asset link')
        if r['Caption'].strip() != 'Done':
            reasons.append('caption not done')
        if r.get('Instagram link', '').strip() or r.get('Facebook link', '').strip():
            reasons.append('already has a post link')
        # Older rows wrote post links into Topic; "posted" there means it went out before.
        if LIVE_LINK.search(r['Topic']) or re.search(r'\bposted\b', r['Topic'], re.I):
            reasons.append('Topic says it was posted before')
        if pid and ids[pid] > 1:
            reasons.append('ID used on more than one row')
        check_capital(r['Client'].strip(), pid, cap, reasons)
        check_review(pid, review, reasons)
        judge({'id': pid, 'kind': 'static', 'client': r['Client'].strip(), 'row': r['_row'],
               'date_text': r['Date']}, today, reasons, [], out)
    return out


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--videos', required=True)
    p.add_argument('--statics', required=True)
    p.add_argument('--capital')
    p.add_argument('--review', help='Review!A1:L JSON; strongly recommended')
    p.add_argument('--date', type=dt.date.fromisoformat, default=dt.date.today())
    a = p.parse_args()
    capital = table(a.capital, ['Type', 'Post ID']) if a.capital else None
    review = {r['ID'].strip(): r['Your decision'].strip() for r in table(a.review, REVIEW)} if a.review else None
    print(json.dumps(run(table(a.videos, VIDEOS), table(a.statics, STATICS), capital, a.date, review), indent=1,
                     ensure_ascii=False))


if __name__ == '__main__':
    main()
