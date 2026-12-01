"""One-time content import from the browser-collected local inventory.

No LinkedIn login, cookie, or API access is used. The downloader only requests
the exact media URLs observed in the user's posts, with ordinary image headers.
"""
import concurrent.futures
import datetime as dt
import hashlib
import io
import json
from pathlib import Path
import re
import urllib.parse
import urllib.request
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
raw = json.loads((ROOT / '.design/linkedin-import.raw.json').read_text(encoding='utf-8'))
editorial = json.loads((ROOT / '.design/linkedin-editorial.json').read_text(encoding='utf-8'))
cover_alts = json.loads((ROOT / '.design/linkedin-cover-alts.json').read_text(encoding='utf-8'))
originals = ROOT / '.design/linkedin-originals'
originals.mkdir(exist_ok=True)

def asset_key(url):
    match = re.search(r'/image/(?:sync/)?v2/([^/]+)/', url)
    return match.group(1) if match else urllib.parse.urlparse(url).path

def public_source(post):
    if post.get('source'):
        urn = post['source'].split('/post-summary/')[1].rstrip('/')
    elif post.get('boost'):
        urn = urllib.parse.parse_qs(urllib.parse.urlparse(post['boost']).query)['content'][0]
    else:
        urn = next(link['href'].split('/update/')[1].rstrip('/') for link in post['links'] if '/feed/update/' in link['href'])
    return f'https://www.linkedin.com/feed/update/{urn}/', urn.split(':')[-1]

def fetch_image(job):
    slug, sequence, url, alt = job
    folder = ROOT / 'public/blog' / slug
    folder.mkdir(parents=True, exist_ok=True)
    backup = originals / f'{slug}-{sequence:02d}.bin'
    if backup.exists():
        data = backup.read_bytes()
    else:
        request = urllib.request.Request(url, headers={
            'User-Agent': 'Mozilla/5.0',
            'Referer': 'https://www.linkedin.com/',
            'Accept': 'image/avif,image/webp,image/*,*/*;q=0.8',
        })
        with urllib.request.urlopen(request, timeout=18) as response:
            if not response.headers.get('Content-Type', '').startswith('image/'):
                raise ValueError('Expected an image response')
            data = response.read()
        backup.write_bytes(data)
    with Image.open(io.BytesIO(data)) as original:
        original.seek(0)
        image = ImageOps.exif_transpose(original).convert('RGB')
        image.thumbnail((1800, 1800))
        width, height = image.size
        relative = f'/blog/{slug}/{sequence:02d}.webp'
        image.save(ROOT / 'public' / relative.lstrip('/'), 'WEBP', quality=90, method=6)
    return slug, sequence, {
        'src': relative, 'alt': alt, 'width': width, 'height': height,
        'caption': 'Original image shared with this LinkedIn post.',
        'assetId': asset_key(url), 'sha256Original': hashlib.sha256(data).hexdigest(),
    }

records = []
jobs = []
for entry in editorial:
    post = raw['posts'][entry['index']]
    assert not post['repost']
    source, identifier = public_source(post)
    # LinkedIn's timestamp-bearing post identifier, recorded separately from
    # event dates mentioned in the prose. No exact event date is inferred.
    posted_at = dt.datetime.fromtimestamp((int(identifier) >> 22) / 1000, dt.timezone.utc).isoformat().replace('+00:00', 'Z')
    album = raw['albums'].get(str(entry['index'])) or [image['src'] for image in post['images']]
    feed_urls = {asset_key(image['src']): image['src'] for image in post['images']}
    urls = []
    seen = set()
    for url in album:
        key = asset_key(url)
        if key in seen:
            continue
        seen.add(key)
        urls.append(feed_urls.get(key, url))
    record = {**entry, 'source': source, 'postedAt': posted_at, 'originalText': post['text'], 'images': []}
    records.append(record)
    for sequence, url in enumerate(urls, 1):
        alt = f'{entry["title"]} — original LinkedIn image {sequence}'
        if sequence == 1:
            alt = cover_alts[str(entry['index'])]
        jobs.append((entry['slug'], sequence, url, alt))

failures = []
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
    futures = {pool.submit(fetch_image, job): job for job in jobs}
    for future in concurrent.futures.as_completed(futures):
        job = futures[future]
        try:
            slug, sequence, image = future.result()
            record = next(record for record in records if record['slug'] == slug)
            record['images'].append((sequence, image))
        except Exception as error:
            failures.append({'slug': job[0], 'sequence': job[1], 'error': str(error)})

manifest = []
for record in records:
    record['images'] = [image for _, image in sorted(record['images'])]
    if not record['images']:
        continue
    clean = lambda image: {key: value for key, value in image.items() if key not in ['assetId', 'sha256Original']}
    frontmatter = {
        'title': record['title'], 'description': record['description'],
        'pubDate': record['postedAt'], 'slug': record['slug'],
        'tags': record['tags'], 'draft': False,
        'source': {'url': record['source'], 'label': 'Original LinkedIn post'},
        'cover': clean(record['images'][0]),
        'gallery': [{key: value for key, value in clean(image).items() if key != 'caption'} for image in record['images'][1:]],
    }
    # JSON is valid YAML frontmatter and avoids ambiguous colons, dates, and
    # quotation marks when editing imported titles.
    text = '---\n' + json.dumps(frontmatter, ensure_ascii=False, indent=2) + '\n---\n\n' + record['body'] + '\n'
    (ROOT / 'src/content/blog' / f'{record["slug"]}.md').write_text(text, encoding='utf-8')
    manifest.append({key: value for key, value in record.items() if key != 'body'})

(ROOT / '.design/linkedin-import-manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding='utf-8')
(ROOT / '.design/linkedin-import-failures.json').write_text(json.dumps(failures, indent=2), encoding='utf-8')
print(f'Imported {len(manifest)} authored posts with {sum(len(record["images"]) for record in manifest)} original images; {len(failures)} image failures.')
if failures:
    print(json.dumps(failures, indent=2))
    raise SystemExit(1)
