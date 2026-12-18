# Paintcoder — short-form video, stock media, voice and captions system

**Owner request:** 2026-12-18  
**Status:** Operating specification and connector audit. No videos generated, stock downloaded, credits spent, or posts published by this document.  
**Parent strategy:** `AGENTS.md` and `docs/PAINTCODER_DAILY_CONTENT_ENGINE.md`.  
**Primary outcome:** high-volume, attention-worthy Reels/Shorts that bring relevant people to Paintcoder and make the personal message memorable.

## 1. Creative direction: attention first, message always

Paintcoder can use broad-interest visuals. Every clip does not need to show a house painter, a developer, Cuba, or a phone. Space, stars, planets, oceans, storms, animals, sport, cities, machines, satisfying processes, science, technology, and cinematic abstract footage can all be visual hooks.

However, the voiceover and editorial idea must connect the visual to a real human point and then to Paintcoder. Do not make unrelated viral compilations whose only connection is a final URL. The viewer should feel that the narration belongs with the image.

**Creative rule:** the footage earns attention; the narration earns meaning; the CTA gives the viewer somewhere real to go.

Use broad-interest visual metaphors:
- Stars, galaxies, planets: scale, possibility, distance, and the ordinary wish for a better life.
- Sport: persistence, setbacks, practice, teamwork, and another attempt. Do not imply Rainer is an athlete or use protected broadcast clips.
- Nature and oceans: change, resilience, time, and perspective.
- Cities, transport, work, tools: daily life, opportunity, mobility, and practical needs.
- Technology, robots, code, machines: building with limited resources, curiosity, and learning.
- Unexpected facts and visual curiosities: a strong question followed by a concise human reflection.

A topic may be completely different from the owner's work, but it must not make false claims, fake a personal experience, or mislead the viewer about what is documentary footage.

### Message hierarchy
1. A strong hook or surprising question in the first 1–2 seconds.
2. One clear idea, not a list of unrelated facts.
3. A short voiceover that makes the visual relevant to the human message.
4. A memorable line: “I paint houses. I build software. I want the world to help me live better.”
5. One CTA, preferably the relevant Paintcoder page.

Use the direct ask confidently. Do not turn every video into a sad story, charity appeal, generic motivational quote, or Bvelt promotion.

## 2. Repeatable Reel formats

Build a varied series, not one identical template repeated with new footage.

1. **Visual wonder → human perspective:** striking space/nature/sport footage; a short observation about how people take ordinary opportunities for granted; bridge to the owner's wish for a better life.
2. **Question → reveal → ask:** open with a compelling question; reveal a surprising fact or visual; end with a truthful Paintcoder line.
3. **One sentence worth hearing twice:** strong narration over cinematic B-roll; kinetic emphasis captions; short ending.
4. **Expectation vs. reality:** contrast a common assumption with a verified fact about building, working, or accessing technology from Cuba. Do not overgeneralize to all Cubans.
5. **A tool changes the day:** footage of computers, electricity, connectivity, transport or tools; explain what a suitable resource could make easier without promising income or success.
6. **The work behind the dream:** one real detail about painting, software, or learning; use authentic assets only when available.
7. **Micro-story:** setup, obstacle, choice, payoff in 20–35 seconds.
8. **Myth / truth:** correct one common misconception with a sourced fact; keep the personal story distinct from external evidence.
9. **Silent-first Reel:** text and visual hook work with sound off; narration and music add a second layer.
10. **Two-language adaptation:** separate English and Spanish versions with natural voice and captions, not tiny bilingual paragraphs on one screen.

### Script architecture (20–35 seconds)
- 0–2 s: hook; image, on-screen text and spoken line complement each other.
- 2–7 s: visual development or first reveal.
- 7–18 s: voiceover connects the visual to one idea.
- 18–27 s: Paintcoder message / truthful personal detail.
- Final 2–4 s: one CTA and readable URL.

Do not force a 30-second duration if the idea resolves sooner. Do not pad clips to meet a quota.

## 3. Hook and narration principles

- Start with the strongest sentence. No greeting, logo animation, channel intro or “wait until the end”.
- Use curiosity, contrast, specificity, surprise, or a useful question—not false urgency or fake controversy.
- Keep the script conversational, concrete and easy to understand on first listen.
- One idea per breath. Use pauses before important lines.
- Narration should explain what the image cannot; it should not simply describe what is already visible.
- Avoid fake statistics, unattributed “facts”, fabricated quotes, invented stories and celebrity impersonation.
- Use an original voice or a licensed synthetic voice. Never clone a real person's voice without explicit consent.
- Prefer a consistent English narrator and a separately adapted Spanish narrator. Keep voice selection consistent across a short series unless a deliberate change is justified.

## 4. Music and sound

Sound is a primary creative asset, not decoration.

- Voice is the lead. Music stays clearly below narration and is ducked under speech.
- Use music to create rhythm, tension, wonder, energy or relief. Do not default to generic “inspirational corporate” music.
- Use a brief opening sound only if it strengthens the hook. Silence can make the key line land harder.
- Use only music that is licensed for the intended commercial/social use, or original music. Check the specific track's license and platform terms.
- Do not use famous songs, ripped chart music, film soundtracks or platform-trending audio as a reusable master. A platform's in-app music license may not permit cross-posting to other platforms.
- Never use lyrics as a substitute for original narration or reproduce copyrighted song lyrics.

## 5. Captions and on-screen text

Captions are mandatory whenever a spoken voice is used.

- Burn in accurate captions for Reels/Shorts; do not rely only on auto-captions.
- Use large, high-contrast sans-serif type, with a stroke or shadow that survives bright and dark footage.
- Keep captions in the lower-middle safe area, away from faces, important action, UI controls and platform overlays.
- Break by meaning, not by arbitrary word count. Use short phrases and one highlighted word at most per caption card.
- The first caption is the hook and must appear from frame one.
- Keep punctuation and line breaks natural. Check names, URLs, numbers, and negations against the actual audio.
- Use a consistent visual system; avoid excessive bouncing, emoji clutter, tiny text or full-paragraph subtitles.
- Include the destination URL as a separate final card, not buried inside dense captions.
- For translated versions, adapt phrasing and retime the captions; do not paste literal machine translations.
- Keep a clean transcript and, when possible, an SRT/VTT sidecar in the campaign record.

## 6. CTA and Paintcoder destination

Every Paintcoder video or its accompanying caption must give viewers a clear way to find the project.

Primary destination for general story/awareness:
- https://paintcoder.raybg.workers.dev/

For direct practical support:
- English: https://paintcoder.raybg.workers.dev/ways-to-help
- Spanish: https://paintcoder.raybg.workers.dev/es/como-ayudar

Contact where the platform/caption allows:
- Telegram: https://t.me/Rainer90
- Email: brainer397@gmail.com

Use one primary CTA per video. Example: “See the real story and ways to help: paintcoder.raybg.workers.dev”. Use the relevant help page when the narration explicitly asks for practical help. Do not promise an outcome, pressure viewers, or imply that sharing guarantees support.

## 7. Stock media sources, access and rights

### Connector audit

No native ChatGPT connector was found for Pexels, Pixabay, Mixkit or Coverr. They are external libraries, not currently connected accounts. The connected InVideo editor has its own stock library and accepts public media URLs through `add_media`.

| Source | Direct link | API / connector status | Use and rights notes |
|---|---|---|---|
| Pexels | https://www.pexels.com/videos/ | No ChatGPT connector. New API key issuance is paused as of 2026-12-18. | Free stock; modification and commercial use allowed under its license. No implying endorsement; no redistribution as a stock library. |
| Pixabay | https://pixabay.com/videos/ | No ChatGPT connector. Free API available after account/key setup. | API video endpoint and search; default 100 requests/60 seconds, 24-hour caching required, human-request use, no systematic mass downloads. Display a prominent Pixabay link when using API search. |
| Mixkit | https://mixkit.co/free-stock-video/ | No ChatGPT connector; no verified public search API for this workflow. | Use only clips explicitly marked **Video Free License** for commercial/social marketing. **Restricted License** is not suitable for Paintcoder promotion. |
| Coverr | https://coverr.co/ | No ChatGPT connector; Coverr advertises an API, but it has not been connected or tested. | License permits commercial use and editing subject to its full terms; review API terms before integrating. |

### Account and API links

- Pexels account: https://www.pexels.com/join/
- Pexels API page: https://www.pexels.com/api/
- Pexels API key issuance notice: https://help.pexels.com/hc/en-us/articles/900004904026-How-do-I-get-an-API-key
- Pixabay account: https://pixabay.com/accounts/register/
- Pixabay API docs: https://pixabay.com/api/docs/
- Pixabay API service: https://pixabay.com/service/about/api/
- Mixkit license: https://mixkit.co/license/
- Mixkit Free video license: https://mixkit.co/license/modal/videoFree/
- Mixkit Restricted video license: https://mixkit.co/license/modal/videoRestricted/
- Coverr license: https://coverr.co/license

### Recommended source order

1. InVideo stock search can be used to discover previews for free, but adding stock to a project incurs credits. Do not add stock until its cost is known and approved.
2. Pixabay is the best candidate for an API-based workflow because it has a documented free video API. Use normal human-scale searches and cache results for at least 24 hours.
3. Pexels is a strong manual source while new API keys are paused.
4. Mixkit is a manual source; verify each clip's individual license label.
5. Coverr is a secondary source; verify the clip and full license.

### Best future access path for Pixabay

The owner can create a Pixabay account and obtain an API key using the links above. Never ask the owner to paste an API key or password into chat. If automated access is later implemented, store the key as a Cloudflare Worker secret (not in GitHub, public code, chat, query strings or browser-visible JavaScript). The Worker should:
- expose only a narrow search endpoint, not the raw API key;
- validate and limit search terms and request volume;
- cache results for 24 hours or longer;
- respect Pixabay's human-request and no-bulk-download rules;
- return attribution/source links and direct media URLs;
- avoid proxying large video files through the Worker unless separately designed for streaming and limits.

This is a future integration task, not a currently working connector. The current practical route is to use the InVideo editor's public `media_url` import when a verified direct video file URL is available, or manually select/download a licensed clip if necessary. Do not ask the owner to upload large video files over their slow connection.

### Copyright and identity rule

A viral clip is not automatically reusable. Do not download and repost celebrity footage, sports broadcasts, film/TV scenes, music videos, or another creator's Reel/TikTok simply because it attracts views. Use properly licensed stock, public-domain material whose status is verified, original visuals, or material with permission. Do not remove watermarks. Do not imply a depicted celebrity, athlete, brand, or stock model endorses Paintcoder.

## 8. Verified connected creative tools and current constraints

Status checked on 2026-12-18 using connected account tools. These values can change; re-check before each generation or export.

| Tool | Current verified state | Best role / constraint |
|---|---|---|
| InVideo | Free plan; 0 generation credits; generation not included. Workspace: https://invideo.io/@ray-952417 | Primary editor. Timeline editing is free. It can import public HTTP(S) media URLs, add captions, edit audio, mix/duck music, and export MP4. Stock library search/preview is free; adding stock costs credits. AI transcripts/descriptions and generation consume credits. |
| HeyGen | Free plan. Standard video allowance: 0/3 remaining; Video Agent: 2/3 remaining; digital twin: 1/1. | Connected HeyGen Voice supports English and Spanish TTS and can return word/character timestamps for captions. Speech generation consumes speech quota; its remaining balance is not exposed by the account check. Check limits/errors before relying on daily volume. |
| Synthesia | Free workspace; Syren available. Syren free credits left: 0; workspace credits: 30. | Keep for selective high-value tests only; do not assume the earlier 1,000-credit figure remains current. |
| ZSky | Free plan; unlimited images and 5-second HD Fast videos, one generation at a time; ZSky wordmark on outputs. | Best available no-cost source for occasional animated visual inserts, within current plan limits. |
| Leonardo.Ai | Connected Personal workspace; no teams returned. | Use for image assets only after checking current balance/cost. Do not assume video generation is included. |
| Runway | Authenticated Free workspace; 125 credits. Current model availability reports no available video-generation models; image models are available. | Do not plan video production around Runway until availability changes. |
| Pika | Connected personal workspace; 0 credits. | Not a current generation option. |
| Canva | Connected; no Brand Kits returned. AI video generation can use a substantial part or all of the AI limit and requires the connector's explicit pre-generation warning/approval. | Use for design/layout only when it adds value; do not assume free video generation. |
| vidIQ | Connected/available. | Use for Shorts/Reels inspiration, trend research, hook analysis, YouTube packaging and channel performance. Research trends; adapt the underlying mechanism, never copy a clip. |
| Metricool | Connected brand and social profiles exist. | Do not assume a connected profile grants publishing permission. Follow the current canonical distribution plan and confirm each destination before publishing. |
| TinyFish | Connected browser automation. | Can assist with manual stock-library browsing after an authorized browser session; no Pexels/Pixabay native connector is created by this. |

### No new video connector required yet

The existing InVideo, HeyGen, Synthesia, ZSky and vidIQ tools cover editing, TTS, short generated inserts and trend research. No new editor plugin is currently necessary to begin a no-cost test. Some other editor plugins surfaced in discovery, but they were recently suggested and are not being suggested again here. Do not install a new paid tool just to duplicate capabilities already available.

## 9. Production workflow: stock + voice + music + captions

### Phase A — concept and research
1. Choose a broad-interest visual lane (space, sport, nature, technology, curiosity, city, satisfying process).
2. Use vidIQ Shorts Inspiration / Trend Radar to study hooks, pacing, reveal and payoff from current examples.
3. Extract the mechanism only. Do not copy the video, narration, editing sequence, music or creator identity.
4. Define one human message and one Paintcoder CTA.
5. Write the English script and a separately adapted Spanish script if useful.

### Phase B — footage
1. Search InVideo stock library first; preview is free. Do not add any stock until its credit cost is quoted and the owner approves it.
2. If InVideo stock is unaffordable, find a clip from Pixabay/Pexels/Mixkit/Coverr with a verified license.
3. Prefer vertical clips or footage that can be reframed to 9:16 without losing the subject.
4. Import via InVideo `add_media(media_url=...)` only when a stable, public direct file URL is available. The tool also supports user-attached files and uploads, but do not make large uploads a prerequisite.
5. Keep a source manifest: provider, clip page URL, creator, download URL, license label, date accessed and intended platforms.

### Phase C — voice
1. Use HeyGen Voice TTS as the first connected option to evaluate. Choose an active public voice and inspect the preview before production.
2. Generate one agreed script per language, with timestamps if needed for subtitle timing. Do not create alternate takes without user approval.
3. If the free speech quota blocks generation, do not retry or silently switch to paid generation. Fall back to text-led video or owner-recorded narration.
4. Avoid synthetic voices that sound like a real celebrity or named person.

### Phase D — edit and sound
1. Build the video in InVideo Edit: footage, voice, music and effects on separate tracks.
2. Keep the narration intelligible; duck music beneath it and remove music at the strongest emotional line when appropriate.
3. Use original or licensed music only. Check the license for the exact track and all intended platforms.
4. Add captions from verified timestamps or manually timed script. Transcription-generated captions consume credits; manual captions are the no-credit fallback.
5. Use kinetic type sparingly to emphasize one or two words, not every word.
6. Add a final branded CTA card with the correct Paintcoder URL.

### Phase E — quality assurance
- Watch the complete export at phone size.
- Verify the first frame works with sound off.
- Listen on a phone speaker; every word must be clear.
- Check music level, ducking, clipping, abrupt cuts and silence.
- Check caption timing, spelling, safe areas and contrast.
- Confirm the CTA URL is correct and readable.
- Confirm stock license, music license and source attribution requirements.
- Remove any accidental platform watermark, but never remove a stock provider's watermark by unauthorized means.
- Verify that no stock scene is presented as Rainer's real life.
- Keep the master clean and create platform-specific versions as needed.

## 10. Volume strategy without quality collapse

The target is frequent short-form publishing, not indiscriminate spam.

- Aim for one strong original Reel/Short per day when the concept, rights and production quality support it.
- Batch scripts and narration in groups to reduce overhead.
- Produce a small set of distinct visual formats and rotate them; do not reuse the exact same footage, hook and caption every day.
- Create one English master and a separately adapted Spanish version when there is a meaningful audience reason.
- Reuse a clean master across Instagram, Facebook, TikTok and YouTube Shorts only after adapting the opening, caption, CTA and music rights to each platform.
- Supporting story, carousel or Pin placements should add a different detail; they are not a substitute for a strong Reel.
- Review retention, completion, shares, saves, profile visits, link clicks and qualified conversations. Do not optimize only for raw views.
- If a format gets views but no meaningful engagement or website activity, treat it as awareness only and revise the bridge to Paintcoder.
- Do not claim a daily cadence is guaranteed; electricity, connectivity, quotas and review time may interrupt production.

## 11. Example hooks and concepts

These are starting points, not final scripts. Verify any factual claim before production.

| Visual lane | Hook idea | Bridge to Paintcoder |
|---|---|---|
| Deep space / stars | “The universe is enormous. Your next step can still be small.” | A small practical opportunity can matter in one person's life. |
| Ocean / waves | “Some things move slowly. That doesn't mean nothing is changing.” | Building a better life takes repeated practical steps. |
| Stadium / sport stock | “Nobody sees the practice behind one visible moment.” | Painting for today's needs while learning and building software. |
| Aerial city | “A city can look full of opportunity from above. Access is another question.” | Distinguish opportunity from actual access to tools, power and payments. |
| Phone / circuit board | “A phone can be a tool. It can also be the only computer available.” | Real Android-first software work, without pretending it is easy. |
| Nature macro | “Small things can change the whole picture.” | Small help can make a practical difference; no guilt or pressure. |
| Stars / night sky | “I don't need the whole universe to change. I need a chance to live better.” | Direct Paintcoder ask and page. |
| Construction / tools | “Some people build with machines. I build with what I have.” | Real work and the practical value of better tools. |

Do not use fake “NASA facts”, fake athlete quotes, invented science claims or unrelated clickbait.

## 12. Approval, cost and publication controls

- No paid credits, subscription, plan upgrade, ad spend or paid stock purchase without explicit approval.
- Before any InVideo stock addition, AI generation, transcript generation or other credit-bearing operation: inspect the exact cost, state it, and wait for approval if any credit is consumed.
- TTS uses a separate quota; do not assume it is unlimited or free merely because the workspace is on a Free plan.
- A generated asset is not automatically approved for publication.
- Public posting remains subject to the exact content, platform destinations and approval requirements in `AGENTS.md` and the current daily content engine.
- Never create fake social accounts, scrape private contacts, mass-DM or post copyrighted viral clips.
- No CapCut. Use the connected InVideo editor or another owner-approved option.

## 13. Next implementation steps

1. Use vidIQ to research a bounded set of current short-form patterns and create 10 original Paintcoder concepts.
2. Test HeyGen Voice with one approved short script only after confirming the speech quota and voice.
3. Build one InVideo project using a licensed external clip URL or a free ZSky visual; do not add paid stock.
4. Use manual captions if transcription credits are unavailable.
5. Export and inspect one 9:16 master; record file size, duration, quality and the exact workflow.
6. If Pixabay automation is still valuable, design a protected Cloudflare Worker API proxy with a secret stored only as a Worker secret; do not deploy until its authentication and abuse controls are reviewed.
7. Record the first completed video, platform adaptations and actual results in the daily content engine. Do not mark the video system operational until a real export has passed QA.

## 14. Research references

- Pexels API: https://www.pexels.com/api/
- Pexels API key issuance paused: https://help.pexels.com/hc/en-us/articles/900004904026-How-do-I-get-an-API-key
- Pexels license: https://www.pexels.com/license/
- Pixabay API docs: https://pixabay.com/api/docs/
- Pixabay API terms and limits: https://pixabay.com/service/about/api/
- Mixkit free video license: https://mixkit.co/license/modal/videoFree/
- Mixkit restricted video license: https://mixkit.co/license/modal/videoRestricted/
- Coverr license: https://coverr.co/license
- InVideo stock library/editing: https://invideo.io/
- HeyGen Voice: https://app.heygen.com/
- ZSky: https://zsky.ai/
- vidIQ: https://vidiq.com/
- Paintcoder: https://paintcoder.raybg.workers.dev/
- Contact: https://t.me/Rainer90 · brainer397@gmail.com


## 15. Live InVideo stock-library check — 2026-12-18

A read-only stock search was performed inside the existing project [Paintcoder — Photo Story 01](https://invideo.io/@ray-952417/paintcoder-photo-story-01-i-paint-houses-i-build-software). Search and preview did not spend credits.

- Search `stock_video: space stars galaxy nebula vertical` returned a 12-second, 3840×2160 “Space nebula” result priced at **0.5 credits** to add. Other space results included items priced at 0.5 credits or one iStock license.
- Search `stock_music: cinematic ambient atmospheric instrumental no vocals` returned several tracks priced at **0.5 credits** to add.
- The InVideo account is on Free with **0 generation credits**. Therefore the stock is discoverable but not currently addable without a credit balance or paid stock entitlement. No stock item was added, no credit was spent and no purchase is recommended.
- This confirms that the existing InVideo connection can search and preview stock, but its built-in stock library is not a zero-cost production path for this account today.
