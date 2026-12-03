"""Publish 2-10 images as one carousel post on Instagram and one multi-photo post on the Facebook Page.
Usage:
  python scripts/publish_carousel.py --images a.jpg b.jpg --caption-file caption.txt --token-env META_SYSTEM_USER_TOKEN \
      --system-user --page-id 111768271764481 --ig-user 17841457116100505 [--platforms ig,fb]
Same helpers and no-repost guard as publish_static.py (user, 3 Dec 2026: two Arav posts belonged in one carousel).
Prints one JSON line with the post links; never the token.
"""
import argparse
import json
import os
import tempfile
import time

from PIL import Image

from publish_reel import GRAPH, already_posted, call, post_form
from publish_static import page_token, upload_photo


def wait_ready(cid, token):
    for _ in range(30):
        s = call('GET', f'{GRAPH}/{cid}', token, {'fields': 'status_code,status'})
        if s.get('status_code') == 'FINISHED':
            return
        if s.get('status_code') in ('ERROR', 'EXPIRED'):
            raise RuntimeError(f'Instagram processing failed: {s.get("status")}')
        time.sleep(4)
    raise RuntimeError('Instagram processing timed out')


def publish_instagram(a, token, ptoken, caption):
    helpers, children = [], []
    try:
        for path in a.images:
            ig_copy = os.path.join(tempfile.mkdtemp(), 'ig.jpg')
            Image.open(path).convert('RGB').resize((1080, 1350), Image.LANCZOS).save(ig_copy, quality=95, subsampling=0)
            h = upload_photo(a.page_id, ptoken, ig_copy, {'published': 'false'})['id']
            helpers.append(h)
            url = max(call('GET', f'{GRAPH}/{h}', ptoken, {'fields': 'images'})['images'], key=lambda i: i['width'])['source']
            c = post_form(f'{GRAPH}/{a.ig_user}/media', token, {'image_url': url, 'is_carousel_item': 'true'})
            wait_ready(c['id'], token)
            children.append(c['id'])
        c = post_form(f'{GRAPH}/{a.ig_user}/media', token,
                      {'media_type': 'CAROUSEL', 'children': ','.join(children), 'caption': caption})
        wait_ready(c['id'], token)
        media = post_form(f'{GRAPH}/{a.ig_user}/media_publish', token, {'creation_id': c['id']})
        info = call('GET', f'{GRAPH}/{media["id"]}', token, {'fields': 'permalink'})
        return {'ig_media_id': media['id'], 'ig_link': info.get('permalink')}
    finally:
        for h in helpers:
            try:
                call('DELETE', f'{GRAPH}/{h}', ptoken)
            except RuntimeError:
                pass


def publish_facebook(a, ptoken, caption):
    ids = [upload_photo(a.page_id, ptoken, p, {'published': 'false'})['id'] for p in a.images]
    fields = {'message': caption}
    fields.update({f'attached_media[{i}]': json.dumps({'media_fbid': x}) for i, x in enumerate(ids)})
    pid = post_form(f'{GRAPH}/{a.page_id}/feed', ptoken, fields)['id']
    info = call('GET', f'{GRAPH}/{pid}', ptoken, {'fields': 'permalink_url'})
    return {'fb_post_id': pid, 'fb_link': info.get('permalink_url')}


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--images', nargs='+', required=True)
    p.add_argument('--caption-file', required=True)
    p.add_argument('--token-env', required=True)
    p.add_argument('--page-id', required=True)
    p.add_argument('--ig-user')
    p.add_argument('--platforms', default='ig,fb')
    p.add_argument('--system-user', action='store_true', help='token is the system user token; fetch the Page token')
    p.add_argument('--allow-repost', action='store_true',
                   help='skip the no-repost check; only when the user has said in so many words to post it again')
    a = p.parse_args()
    assert 2 <= len(a.images) <= 10, 'a carousel takes 2 to 10 images'
    token = os.environ[a.token_env].strip()
    caption = open(a.caption_file, encoding='utf-8').read().strip()
    ptoken = page_token(a, token)
    if not a.allow_repost:
        dup = already_posted(token, caption, a.ig_user, a.page_id, ptoken, a.platforms)
        if dup:
            print(json.dumps({'error': 'ALREADY POSTED: not posting again', 'matches': dup}))
            return
    result = {}
    for plat in a.platforms.split(','):
        try:
            result.update(publish_instagram(a, token, ptoken, caption) if plat == 'ig' else publish_facebook(a, ptoken, caption))
        except RuntimeError as e:
            result[f'{plat}_error'] = str(e)
    print(json.dumps(result))


if __name__ == '__main__':
    main()
