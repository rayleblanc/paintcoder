> **Historical implementation record — current continuation:** the release, canonical sitemap, Search Console sitemap submission and IndexNow submission described in the final sections below are completed. The initial “Next SEO/GEO actions” list is historical and is superseded by `docs/PAINTCODER_WORLDWIDE_VISIBILITY_PLAN.md`. Remaining monitoring items are fresh Search Console indexing coverage and verified Bing Webmaster Tools ownership/AI Performance access. Do not repeat the completed sitemap/IndexNow implementation or claim all sitemap URLs are indexed.

# Paintcoder — SEO/GEO indexing check

## Verified Search Console state

Checked 2026-12-14 through the connected Google Search Console reporting connector for the exact property `https://paintcoder.raybg.workers.dev/`.

- Sitemap: `https://paintcoder.raybg.workers.dev/sitemap.xml`
- Submitted URLs reported by Search Console: **9**
- Sitemap errors: **0**
- Sitemap warnings: **0**
- Last submitted: **2026-12-14 08:36:48 UTC**
- Last downloaded by Google: **2026-12-14 09:38:20 UTC**
- Search Analytics, last 28 days: no query or page rows returned.

Interpretation:
- Google successfully fetched the sitemap. The earlier “Could not fetch” condition is no longer the current Search Console state.
- A successful sitemap fetch is not proof that its URLs have been indexed.
- The connector's `indexed` sitemap field is explicitly deprecated. Do not interpret its returned value as a current indexed-URL count.
- Empty Search Analytics rows mean no reportable rows were returned for this period; they do not prove that no URL is indexed or that no visitor exists.
- A prior URL Inspection check recorded the homepage as indexed and the manual request-indexing quota as exhausted. That prior result should be rechecked in Search Console after the next quota reset.

## Request-indexing status

No new Google URL Inspection request was submitted in this check. The connected Windsor.ai Search Console connector exposes read/report operations, not the URL Inspection “Request indexing” action. The manual request quota was previously exhausted. Do not claim that any URL was newly submitted for indexing unless the Search Console UI confirms it.

Google's supported workflow is to inspect the exact canonical URL, run the live test, then choose **Request indexing** if the URL is eligible. For multiple pages, submit a sitemap with accurate `lastmod` values. Requests are not guarantees of indexing.

## Repository and release findings

- Production Worker is still running the pre-PR #5 release.
- PR #5 CI run 12 completed successfully.
- The PR branch's dynamic sitemap uses extensionless canonical URLs, includes the Spanish updates archive, includes bilingual alternates, and adds `lastmod` to published post URLs using their actual update/publication timestamps.
- The currently deployed/main sitemap artifact still contains legacy `.html` paths in several entries. The PR branch corrects these to the extensionless routes.
- The PR branch's `robots.txt` disallows private admin routes and permits dedicated answer/search crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot). It blocks some model-training crawlers; that distinction is intentional and should not be confused with blocking search discovery.
- Do not merge or deploy PR #5 solely because its CI passed. Its owner-dependent Production admin setup, secrets activation, and final Android/mobile checks remain release gates. The owner must authorize the material production release.

## Bing / IndexNow

- Bing Webmaster Tools is not yet connected/verified for this property.
- IndexNow is a free discovery protocol supported by Bing and participating engines. It requires generating a key, hosting the exact UTF-8 key file at the site's root, and POSTing only URLs that are newly published, changed, or deleted.
- No IndexNow key has been generated or submitted. Do not claim Bing or IndexNow submission.
- Once Bing ownership is verified and the key is installed, submit the canonical URL set and wire future publish/update/delete events to IndexNow. Keep the implementation on the existing Worker/Cloudflare stack and avoid paid services.

## Next SEO/GEO actions

1. Complete the approved PR #5 release gates and deploy the clean canonical URL/sitemap changes.
2. Re-submit `/sitemap.xml` in Search Console after deployment; verify its fetched timestamp and errors.
3. After quota reset, use URL Inspection on the English and Spanish homepages and the primary help pages. Run live tests before requesting indexing; prioritize the homepage and the two language variants of the practical help guide.
4. Add and verify the site in free Bing Webmaster Tools; submit the sitemap and configure IndexNow.
5. Keep public page copy first-person, factual, specific, and consistent across HTML, JSON-LD, sitemap, and `llms.txt`. Keep personal-support identity distinct from a charity or commercial service. Never invent donation totals, proof, outcomes, urgency, or credentials.
6. Monitor Search Console page/query rows, Bing crawl/index reports, Cloudflare Web Analytics and qualified Forminit enquiries. Report actual results, not estimated ranking or AI citation claims.

## Live production crawl audit

A live fetch of the deployed site confirmed:

- English and Spanish homepages return directly and expose matching self-canonical URLs.
- The two bilingual post routes return directly and expose clean extensionless canonicals.
- The public help, updates and transparency pages resolve from their legacy `.html` URLs to extensionless routes, but the deployed HTML metadata still reports the old `.html` canonical. This creates a redirect/canonical mismatch that should be corrected by the PR #5 release.
- The currently served production sitemap contains 9 URLs, including 5 legacy `.html` page URLs that redirect. The PR branch's dynamic sitemap switches those to the final extensionless URLs and adds the Spanish updates route.
- Production `robots.txt` allows general crawlers and the major AI search/answer crawlers; private admin routes are disallowed. The PR branch keeps search/answer crawlers allowed while blocking selected model-training crawlers.

The live crawl was performed against the public production hostname; it is not a Search Console live URL test and does not establish Google's indexed state.

## IndexNow implementation prepared

A public 128-bit hexadecimal IndexNow key has been generated and committed as the root-level verification file `/2697781011f5d3094e4efc860f688afc.txt`. The key is intentionally public; IndexNow requires the site to host it so search engines can verify ownership.

A GitHub Actions workflow, `.github/workflows/indexnow.yml`, has been added on the PR branch. After the PR is merged and Cloudflare has deployed the key file, the workflow waits for that file to become publicly readable and POSTs the 10 canonical production URLs from the bilingual sitemap to `https://api.indexnow.org/indexnow`. It also supports manual `workflow_dispatch`.

Status: **prepared, not submitted**. The workflow has not run against Production because PR #5 is still a draft and Production has not been updated. The workflow currently submits the canonical core page set; future posts published directly through the D1-backed mobile admin do not trigger this GitHub workflow automatically. A future Worker-side notification can extend that path after the release is stable.

## PR Preview and structured-data QA

A fresh public fetch of the isolated PR preview confirmed:

- The dynamic sitemap contains **10 canonical production URLs**: English/Spanish homepages, help guides, updates archives, transparency pages, and the English/Spanish published-post routes.
- No legacy `.html` URLs appear in the PR sitemap.
- The preview's help guide has the correct extensionless production canonical and Open Graph URL.
- The preview sitemap advertises the production hostname, not the preview hostname.
- Preview `robots.txt` disallows private admin routes and selected training crawlers while allowing dedicated search/answer crawlers such as OAI-SearchBot, Claude-SearchBot and PerplexityBot. The preview remains noindex by its separate preview response policy; never submit the preview host.
- Static source validation parsed the homepage's `WebSite` and `Person` JSON-LD, and the bilingual help pages' `FAQPage` JSON-LD successfully. Their canonical and hreflang URLs point to the matching production routes.
- The dynamic post renderer emits `BlogPosting` JSON-LD and per-language canonical metadata.

This verifies the branch/preview implementation, not the deployed production site. The production canonical mismatch remains until an approved release.


## Final release and search submission — 2026-12-14

- PR #5 was marked ready, passed GitHub Actions QA run #17, and was squash-merged into `main` as commit `f2205d83d7d4feb15b121b369d220e4e637d6303`. The post-merge GitHub QA run #18 also completed successfully.
- Cloudflare Workers Build `00b06edd-bb53-4b3a-9890-53d83c2a5c30` completed successfully. Production deployment `a1373f62-3839-4dc0-8773-a5786c474863`, Worker version `186bdd05-87d5-4361-91b1-badd2ac7bed7`, now receives 100% traffic. Version metadata independently confirms the production D1 binding is `paintcoder-content` (`f65c5f13-5bf7-411f-9521-53489b583d71`), not Preview D1.
- Live Production now serves a 10-URL extensionless canonical sitemap, including `/es/novedades`; the old redirected `.html` aliases are no longer listed. The Spanish updates page returns successfully.
- The IndexNow verification key file is publicly readable at the root. GitHub Actions workflow run #1 (`Paintcoder IndexNow`) completed successfully: it verified the deployed key and submitted the 10 canonical URLs to IndexNow. This is a discovery notification, not proof of indexing.
- Google Search Console UI: sitemap resubmission for `/sitemap.xml` was accepted; status is “Correcto”. The current UI still reports 9 discovered pages and 0 videos while Google processes the new 10-URL sitemap.
- URL Inspection of the English homepage confirms it is already indexed; the live test passed and Google reports the URL is available and indexable. The manual “Request indexing” click was blocked by the daily quota (“Cuota superada”), so no new manual request was submitted. Retry after quota reset if useful.
- Production `/admin/api/status` still returns `setup_required: true`. The owner must complete the private first-run setup directly in `/admin/` with the one-time setup key, a password of at least 24 characters and an authenticator. Never retrieve or expose the key in chat or repository files.
- No photos or new personal stories were published. Preview photos remain excluded until third-party consent/redaction and owner approval.


## Current Search Console and production route verification — 2026-12-15

This section is the latest state and supersedes earlier historical route/deployment notes where they conflict.

- Authenticated Google Search Console property confirmed: https://paintcoder.raybg.workers.dev/.
- Sitemap /sitemap.xml is submitted. Google UI shows Sent: 14 Dec 2026; Last read: 14 Dec 2026; Status: Correcto; Discovered pages: 9; Discovered videos: 0. No sitemap errors or warnings.
- The sitemap itself currently exposes 10 canonical URLs (English/Spanish homepages, journal archives, help pages, transparency pages and the two language versions of the published post). Google's 9 discovered-page count is not an indexed-page count.
- Page indexing coverage is not yet available. Google UI says the data is being processed and to check again later. No indexed/excluded/error totals can be asserted yet.
- Windsor Search Console connector returned zero Paintcoder query rows and zero sitemap rows in this check. Use the authenticated GSC UI as the source for sitemap submission status; the connector result is not proof of de-indexing.
- A production crawl found /wall and /es/novedades returning 307. The cause was the Worker rewriting extensionless routes to .html assets while the Static Assets handler could redirect to the extensionless canonical URL. PR #33 removed those routes from run_worker_first and removed the rewrites. Post-merge QA #188 passed; IndexNow #28 succeeded.
- Cloudflare production deployment 0dca4043-e4f5-42db-b1a6-c79a459d615a, Worker version fef6fe8f-96a6-4e71-a0c0-56d7b3ce798c, is active at 100%. Live production fetches now return both archive pages with correct canonical and language metadata. Cloudflare active Worker issues: 0.
- IndexNow submission is only a crawl/discovery notification. It is not proof that Google or Bing indexed any page. Recheck Search Console coverage after processing completes.
