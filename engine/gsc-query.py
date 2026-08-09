#!/usr/bin/env python3
# GSC search-analytics query for trainio.ai via the shared EducateMe service
# account (gsc-mcp-reader@educate-me-shauk.iam.gserviceaccount.com — granted
# siteFullUser on sc-domain:trainio.ai 2026-07-10). Key lives in the sibling
# EducateMe engine's credentials/ — deliberately NOT duplicated here.
#
#   python3 engine/gsc-query.py --start 2026-06-01 --end 2026-07-09 \
#       [--page /blog/nurse-onboarding] [--dim query|date|page] [--limit 25] \
#       [--property sc-domain:trainio.ai]
import json, base64, time, subprocess, urllib.request, urllib.parse, tempfile, os, glob, argparse

CREDS_DIR = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine EducateMe Blog/credentials'
if not glob.glob(CREDS_DIR + '/*.json'):
    CREDS_DIR = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio/credentials'

p = argparse.ArgumentParser()
p.add_argument('--start', required=True)
p.add_argument('--end', required=True)
p.add_argument('--page', help='substring filter on page URL')
p.add_argument('--dim', default='query', help='comma-separated: query,page,date')
p.add_argument('--limit', type=int, default=25)
p.add_argument('--property', default='sc-domain:trainio.ai')
a = p.parse_args()

keyfile = sorted(glob.glob(os.path.join(CREDS_DIR, '*.json')))[0]
d = json.load(open(keyfile))

def b64(x): return base64.urlsafe_b64encode(x).rstrip(b'=')
now = int(time.time())
si = b64(json.dumps({"alg": "RS256", "typ": "JWT"}).encode()) + b'.' + b64(json.dumps({
    "iss": d["client_email"], "scope": "https://www.googleapis.com/auth/webmasters.readonly",
    "aud": "https://oauth2.googleapis.com/token", "iat": now, "exp": now + 3600}).encode())
with tempfile.NamedTemporaryFile('w', suffix='.pem', delete=False) as f:
    f.write(d["private_key"]); kp = f.name
sig = subprocess.run(['openssl', 'dgst', '-sha256', '-sign', kp], input=si, capture_output=True).stdout
os.unlink(kp)
tok = urllib.parse.urlencode({"grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer",
                              "assertion": (si + b'.' + b64(sig)).decode()}).encode()
at = json.loads(urllib.request.urlopen(urllib.request.Request(
    "https://oauth2.googleapis.com/token", data=tok)).read())["access_token"]

dims = [x.strip() for x in a.dim.split(",")]
body = {"startDate": a.start, "endDate": a.end, "dimensions": dims, "rowLimit": a.limit}
if a.page:
    body["dimensionFilterGroups"] = [{"filters": [
        {"dimension": "page", "operator": "contains", "expression": a.page}]}]
url = f"https://www.googleapis.com/webmasters/v3/sites/{urllib.parse.quote(a.property, safe='')}/searchAnalytics/query"
req = urllib.request.Request(url, headers={"Authorization": "Bearer " + at, "Content-Type": "application/json"},
                             data=json.dumps(body).encode())
rows = json.loads(urllib.request.urlopen(req).read()).get("rows", [])
print(f"{' | '.join(dims):<80}{'clicks':>7}{'impr':>8}{'ctr':>7}{'pos':>7}")
for r in rows:
    print(f"{' | '.join(k[:48] for k in r['keys'])[:80]:<80}{r['clicks']:>7}{r['impressions']:>8}{r['ctr']*100:>6.1f}%{r['position']:>7.1f}")
if not rows:
    print("(no rows)")
