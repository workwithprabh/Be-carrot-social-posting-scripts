"""python3 scripts/test_post_due.py: checks post_due's rules on a made-up sheet."""
import datetime as dt
import post_due as pd

V = dict.fromkeys(pd.VIDEOS, '')
S = dict.fromkeys(pd.STATICS, '')
today = dt.date(2026, 12, 12)
ok = V | {'Video ID': 'DEH-2612-01', 'Client': 'Dee Emm Hyundai', 'Status': 'Approved', 'Caption': 'Done',
          'Thumbnail': 'https://drive.google.com/x', 'Planned date': 'Sat, 12 Dec 2026', '_row': 2}
videos = [
    ok,
    ok | {'Video ID': 'DEH-2612-02', 'Planned date': '', '_row': 3},                        # ready, no date
    ok | {'Video ID': 'DEH-2612-03', 'Instagram post link': 'https://instagram.com/x', '_row': 4},
    ok | {'Video ID': 'DEH-2612-04', 'Thumbnail': 'Pending', '_row': 5},
    ok | {'Video ID': 'CH-2612-01', 'Client': 'Capital Hyundai', '_row': 6},                # not in client sheet
    ok | {'Video ID': 'CH-2612-02', 'Client': 'Capital Hyundai', '_row': 7},                # client approved
    ok | {'Video ID': 'DEH-2612-05', 'Status': 'Pending', '_row': 8},                       # ignored
]
statics = [
    S | {'Asset link': 'AM-REV-2612-01', 'Client': 'Arav Mahindra', 'Status': 'Approved', 'Caption': 'Done',
         'Date': 'Sat, 12 Dec 2026', '_row': 2},
    S | {'Asset link': 'AM-REV-2612-02', 'Client': 'Arav Mahindra', 'Status': 'Approved', 'Caption': 'Done',
         'Date': 'Sat, 12 Dec 2026', 'Topic': 'Posted 1 Dec: https://www.instagram.com/p/x', '_row': 3},
]
capital = [{'Post ID': 'CH-2612-02', 'Current status': 'Approved'}]
out = pd.run(videos, statics, capital, today)
ids = {k: [e['id'] for e in v] for k, v in out.items()}
assert ids['due'] == ['DEH-2612-01', 'CH-2612-02', 'AM-REV-2612-01'], ids
assert ids['ready'] == ['DEH-2612-02'], ids
assert ids['blocked'] == ['DEH-2612-03', 'DEH-2612-04', 'CH-2612-01', 'AM-REV-2612-02'], ids
# the same ID twice blocks both rows
out = pd.run([ok, ok | {'_row': 3}], [], None, today)
assert not out['due'] and len(out['blocked']) == 2
# Review tab: only rows the user approved there go through; a static with a link in H is blocked
review = {'DEH-2612-01': 'Approve', 'DEH-2612-02': 'Changes', 'AM-REV-2612-01': 'Approve'}
out = pd.run([ok, ok | {'Video ID': 'DEH-2612-02', '_row': 3}, ok | {'Video ID': 'DEH-2612-06', '_row': 4}],
             [statics[0], statics[0] | {'Asset link': 'AM-REV-2612-03', 'Instagram link': 'https://instagram.com/p/y'}],
             None, today, review)
assert [e['id'] for e in out['due']] == ['DEH-2612-01', 'AM-REV-2612-01'], out
assert [e['reasons'][-1] for e in out['blocked']] == ['not approved in the Review tab', 'not in the Review tab',
                                                      'not in the Review tab'], out
assert 'already has a post link' in out['blocked'][2]['reasons']
print('all checks passed')
