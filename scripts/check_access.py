"""Read-only check of which Facebook Pages and Instagram accounts the Meta system user token can reach, and which clients are missing.

Usage: python scripts/check_access.py

Reads META_SYSTEM_USER_TOKEN from the environment; the clients are those in config/boost.json.
Makes GET requests only and never prints a token.
"""
import json
import os
import urllib.error
import urllib.parse
import urllib.request

GRAPH = "https://graph.facebook.com"
CLIENTS = json.load(open(os.path.join(os.path.dirname(__file__), "..", "config", "boost.json")))["clients"]
IG_FIELDS = "instagram_business_account{id,username}"


def get(path, token, **params):
    url = f"{GRAPH}/{path}?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"Authorization": f"OAuth {token}"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        err = json.load(e).get("error", {})
        raise RuntimeError(f"{err.get('type', 'Error')} {err.get('code', '')}: {err.get('message', e.reason)}")


def show_page(page):
    ig = page.get("instagram_business_account")
    ig_text = f"Instagram @{ig.get('username')} ({ig['id']})" if ig else "NO linked Instagram account"
    print(f"  - {page['name']} (Page {page['id']}): {ig_text}")


def check_system_user(token):
    me = get("me", token, fields="id,name")
    print(f"System user: {me.get('name')} ({me['id']})")
    pages = get("me/accounts", token, fields=f"id,name,{IG_FIELDS}", limit=100).get("data", [])
    if not pages:
        print("  No Pages assigned. Check Assign assets for the system user.")
    for page in pages:
        show_page(page)
    reached = {page.get("instagram_business_account", {}).get("id") for page in pages}
    for c in CLIENTS.values():
        if c["ig_user"] not in reached:
            print(f"  MISSING: {c['name']} (Page {c['page_id']}, Instagram @{c['ig_username']})")


token = os.environ.get("META_SYSTEM_USER_TOKEN", "").strip()
if not token:
    print("META_SYSTEM_USER_TOKEN: not set in this session")
else:
    try:
        check_system_user(token)
    except RuntimeError as e:
        print(f"META_SYSTEM_USER_TOKEN: failed. {e}")
