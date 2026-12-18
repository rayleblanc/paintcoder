# Paintcoder — Search and indexing status

**Checked:** 18 December 2026  
**Search Console property:** `https://paintcoder.raybg.workers.dev/`

## Sitemap and crawler access

- Live sitemap: `https://paintcoder.raybg.workers.dev/sitemap.xml`
- It contains 12 canonical URLs: six English/Spanish pairs (home, Android-built story, updates archive, help guide, transparency page and the published first note).
- Each pair has reciprocal `hreflang="en"` and `hreflang="es"` alternates.
- Search Console reports last submitted `2026-12-14T14:30:53Z`, last downloaded `2026-12-14T09:38:20Z`, pending processing, 0 errors and 0 warnings.
- Live `robots.txt` returns HTTP 200, allows public crawling, disallows private admin routes and advertises the sitemap.
- A downloaded sitemap with no errors does not prove that every URL is indexed.

## URL Inspection

| URL | Google state | Last crawl |
|---|---|---|
| `/` | PASS — submitted and indexed | 2026-12-14 05:19:14 UTC |
| `/es/` | Unknown to Google; never crawled | None |
| `/ways-to-help` | Unknown to Google; never crawled | None |
| `/es/como-ayudar` | Unknown to Google; never crawled | None |

For the English homepage, Google and user canonicals match, robots are allowed and page fetch succeeded. The three unknown URLs are present in the sitemap and resolve in production; the inspection result does not report a robots block or fetch error. It means Google has not discovered or crawled them yet.

### Direct inspection links

- [Inspect the Spanish homepage](https://search.google.com/search-console/inspect?resource_id=https://paintcoder.raybg.workers.dev/&id=7KJMO-Rygn6l3depGxrAuw&utm_medium=link&utm_source=api)
- [Inspect the English help guide](https://search.google.com/search-console/inspect?resource_id=https://paintcoder.raybg.workers.dev/&id=RgitT1NqreXo9Pw2fwb7ew&utm_medium=link&utm_source=api)
- [Inspect the Spanish help guide](https://search.google.com/search-console/inspect?resource_id=https://paintcoder.raybg.workers.dev/&id=UULg7Kh7ygnfBeh7mHJSrg&utm_medium=link&utm_source=api)

The connected Search Console connector exposes read-only URL inspection and sitemap listing; it cannot press Google's manual **Request indexing** action. The owner can open an inspection link in the signed-in Search Console account, run the live test and use Request indexing if Google offers the control. A request is not a guarantee of indexing.

## Search Analytics

- Requested range: last 28 days, 18 Dec 2026.
- The connector returned four daily rows only: 13–16 Dec 2026.
- Returned totals: 2 impressions, 0 clicks, 0% aggregate CTR. Average position was 1.0 on this very small sample.
- Page breakdown: the English homepage had 2 impressions and 0 clicks.
- Query breakdown: one visible query, `site:workers.dev`, had 1 impression and 0 clicks. Google may suppress anonymized or low-volume queries, so the query list is incomplete.
- A 90-day request was rejected because the connected Windsor.ai trial exposes only the last 30 days of history.

Do not convert these tiny samples into a visitor count, meaningful ranking claim, or evidence that no one has visited the site. Search Analytics is not a page-view counter.

## IndexNow and Bing

- GitHub Actions IndexNow run `50212505358` completed successfully for the current canonical URL set.
- This is a discovery notification accepted by IndexNow, not proof of crawling or indexing.
- Bing Webmaster Tools ownership and indexing reports are not connected/verified in this workflow.

## Current release

- English and Spanish homepages and help pages resolve in production.
- The live sitemap and robots file are accessible.
- Latest Worker version: `dfd4fd81-b3d4-4ed5-879f-e6557df36080`, deployment `3d47a731-7eb4-47cd-bf6e-28096e99cb25`, 100% traffic.
- GitHub QA run `50213016951` succeeded.
- Cloudflare Workers Builds excludes documentation-only and test-only commits from deployment.

## Remaining owner-controlled work

1. Google must crawl and process the three unknown URLs. The sitemap is already submitted and downloaded; repeated code deployments will not force Google to crawl.
2. The owner may use the inspection links above to run a live test and request indexing in Search Console if the control is available.
3. The actual Android-device visual and interaction test remains owner-side; remote HTML inspection cannot certify the exact mobile layout.
4. Do not change Facebook/Pinterest account identities without explicit owner approval.


## Latest production and Search Console verification — 2026-12-18

- Release commit: `758cca3b8ce866e3c6ee775cd3fa16d4139dc98d`.
- GitHub QA run `50222375783`: success. IndexNow run `50222375760`: success.
- Cloudflare build `621db03b-18f4-40e5-96a3-b35a7a74844e`: success; Worker version `1ee00ece-6f72-4c92-9897-6103307dfbda`, deployment `dbef7369-bc94-4cab-b1bc-05b033e5603c`, 100% traffic.
- Live Google Search Console URL Inspection returned **URL is unknown to Google / never crawled** for `/es/`, `/es/como-ayudar`, `/es/el-proyecto-construido-en-android` and `/es/transparencia`. The submitted sitemap remains pending with zero errors and zero warnings; its last recorded download is 2026-12-14.
- This confirms a discovery/crawl delay, not a detected robots block or canonical conflict. The connector supports URL inspection and sitemap listing, not a Google indexing-request action. Do not claim the Spanish pages are indexed; the owner can request indexing manually from Search Console's URL Inspection interface if Google exposes that control.


## Search Console re-check after the latest content deployment — 2026-12-18

- `/es/`: **Discovered — currently not indexed**, still never crawled.
- `/es/como-ayudar`, `/es/el-proyecto-construido-en-android`, `/es/transparencia`: **URL is unknown to Google**, never crawled.
- Sitemap remains pending; last downloaded 2026-12-14; zero errors and zero warnings.
- The live sitemap was fetched directly and contains the canonical EN/ES URL pairs for the homepage, help page, Android story and optional-notes page. `robots.txt` allows public pages and references that sitemap.


## Final content release — 2026-12-18

- Code commit `2dd4fce2a372f1984c69ee06f8bad9b513faa58b`; QA run `50223288389` success; IndexNow run `50223288314` success.
- Cloudflare build `1246b5f4-c58f-4a62-ad51-377fac24ec2d` success; Worker version `f4db31a4-8e23-47a9-b526-ba04a52e9c10` at 100% traffic.
- Live Search Console re-check: Spanish homepage is **Discovered — currently not indexed**, never crawled; Spanish help, Android story and optional-notes page remain **URL is unknown to Google**, never crawled.
- Sitemap remains pending, last downloaded 2026-12-14, with zero errors and zero warnings. IndexNow acceptance does not guarantee Google crawl/indexing; no Search Console API action is available here to force indexing.
