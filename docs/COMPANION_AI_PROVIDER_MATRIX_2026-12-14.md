# Paintcoder Companion — AI provider matrix and cascade
**Research checked:** 2026-12-14. Recheck provider dashboards before changing caps; published free-tier limits can be account-, model-, project- and capacity-dependent.

## Objective
Turn Companion from a deterministic FAQ into a useful bilingual visitor concierge that can answer non-FAQ questions, explain practical ways to help, guide visitors to verified needs and contribution routes, and hand off complex/private questions to direct contact. The AI may explain and guide; it must never invent facts, claim a donation arrived, promise shipping, or impersonate the owner.

## Current verified provider envelope

| Provider | Current free envelope / caveat | Best role in Paintcoder | Routing behavior |
|---|---|---|---|
| Groq | Free-plan limits are model/org specific and the account Limits page is authoritative. Responses expose rate-limit headers; 429 includes retry-after. Public tables also show Developer-tier examples, not a universal Free quota. | Fast default text concierge; short bilingual answers. | Primary external provider. Read rate-limit headers, cool down on 429, do not assume fixed RPD. |
| Gemini Developer API | Free tier has limited model access and free input/output tokens; quota is per Google Cloud project, measured in RPM, input TPM and RPD; RPD resets midnight Pacific. Current docs recommend Gemini 3.5 Flash-Lite for high-volume cost-sensitive tasks and Gemini 3.8 Flash for harder reasoning. Free-tier content may be used to improve Google products. | High-quality fallback/reasoning, language quality, future image understanding for user-approved photos. | Secondary; only public visitor questions, never credentials/private donor data. Use stateless requests; no stored conversation. Check active project/model quota in AI Studio. |
| OpenRouter | Free model variants ending in :free: 20 RPM and 50 RPD unless account has purchased at least $10 in credits (then 1,000 RPD). Failed requests count toward daily cap. Capacity and model availability vary. | Model diversity and alternate provider pool; model selection can change without code deploy. | Third fallback; reserve quota with a conservative internal daily cap. Use openrouter/free or pinned free model IDs; validate model availability and errors. |
| Cloudflare Workers AI | 10,000 Neurons/day free, resets 00:00 UTC. Text generation default 300 RPM unless the model requires Workers Paid. GLM-4.7-Flash is listed as available on Workers Free; GLM-5.2/5.3 family models may require Paid. Neurons are shared account-wide. | No-key fallback for short bilingual answers and structured output. | Second provider in the default cascade; reserve daily neurons with a strict local request/token ceiling. Do not select models marked Paid-only. |

## Source documentation (official)
- Groq rate limits: https://console.groq.com/docs/rate-limits
- Groq supported models: https://console.groq.com/docs/models
- Groq deprecations: https://console.groq.com/docs/deprecations
- Gemini rate limits: https://ai.google.dev/gemini-api/docs/rate-limits
- Gemini pricing / data-use distinction: https://ai.google.dev/gemini-api/docs/pricing
- Gemini model overview: https://ai.google.dev/gemini-api/docs
- OpenRouter free models: https://openrouter.ai/collections/free-models
- OpenRouter rate limits: https://openrouter.ai/docs/api-reference/limits
- Cloudflare Workers AI pricing: https://developers.cloudflare.com/workers-ai/platform/pricing/
- Cloudflare Workers AI limits: https://developers.cloudflare.com/workers-ai/platform/limits/
- Cloudflare model catalog: https://developers.cloudflare.com/workers-ai/models/
- Cloudflare GLM-4.7-Flash: https://developers.cloudflare.com/workers-ai/models/glm-4.7-flash/

## Model choices (2026-12-14)
- Groq: openai/gpt-oss-20b as the fast text default. Avoid deprecated Llama IDs and qwen/qwen3.6-27b; successor qwen/qwen3.8-27b is Preview on Groq, so do not make it the only production path.
- Gemini: gemini-3.5-flash-lite for cost-sensitive high-volume fallback; gemini-3.8-flash for complex reasoning only when its project quota is actually available.
- OpenRouter: dynamically select a current :free model from the live free catalog; use a pinned model only when it passes a capability check. Do not assume a free model stays free or online.
- Workers AI: @cf/zai-org/glm-4.7-flash (multilingual, 131k context, function calling/reasoning; currently shown as available on Workers Free). Keep output short; 10k Neurons/day is the account-wide free ceiling.

## Cascade design
1. Deterministic knowledge first. Existing intent matcher handles known facts at zero inference cost.
2. Groq for ordinary free-text questions.
3. Cloudflare Workers AI as the no-key second provider fallback, preserving the Google/OpenRouter daily pools.
4. Gemini Flash-Lite for questions needing stronger multilingual synthesis; Gemini 3.8 Flash reserved for high-complexity requests, not routine FAQ.
5. OpenRouter free as final external diversity pool. Its 50/day free limit is scarce and failed requests count.
6. If all providers fail, return a useful bilingual static fallback with the correct contact/help route. Never show a raw provider error.

The order is a policy, not a hard-coded assumption: providers can be reordered by environment variables without changing the public API. Each provider has its own daily internal cap and circuit breaker. A single visitor turn can try at most two providers, with a strict end-to-end deadline. No parallel fan-out that burns multiple quotas for one question.

## Reliability and budget controls
- Keep the existing per-IP request limit and add global daily budgets per provider using D1 atomic counters.
- Use conservative internal caps below published provider limits; actual account quotas are read from response headers/dashboard when available.
- Handle 401/403 as configuration/access failures (cool down provider; don't retry); 429 as quota/capacity cooldown using Retry-After and reset headers; 5xx/network/timeout as temporary failures.
- Circuit breaker per provider: open after repeated failures, exponential cooldown, half-open single probe.
- Never retry the same provider in a loop. At most one request per provider per visitor turn.
- Use short context, no conversation history by default, 150–220 output-token ceiling, 8–10 second provider deadline.
- Store only aggregate counts/provider status and quota counters. Never store raw questions, IPs, donor data or chat transcripts.
- Cache only deterministic public FAQ answers. Do not cache personal questions.
- Provider secrets stay in Cloudflare Worker secrets; no keys in GitHub, D1 plaintext, source or browser.
- Add a public, concise notice before free-text submission that visitors should not send passwords, wallet seed phrases, payment details or sensitive personal information; questions may be processed by external AI providers. Keep deterministic chips usable without AI.

## Task specialization roadmap
- Visitor Concierge: Groq fast generation; deterministic facts remain source of truth.
- Complex explanation / language quality: Gemini 3.5 Flash-Lite; 3.8 Flash for rare hard questions.
- Fallback / availability: Workers AI GLM-4.7-Flash.
- Model diversity and provider outages: OpenRouter free catalog.
- Photo intake (future): vision-capable model only after visitor explicitly uploads a photo; classify what the photo depicts and suggest which need category it may relate to, never infer ownership, condition, price or authenticity.
- Admin content assistant (future): draft bilingual captions, alt text, summaries and replies; owner reviews and approves before publication.
- Donation concierge (future): explain BTC native vs USDT BEP-20, show exact copy buttons, guide to contact. Never claim on-chain receipt without independently verified transaction data.
- Trust assistant (future): explain personal-support status, transparency log, shipping caveats and what evidence exists.

## Acceptance for C3
- All known FAQ intents still bypass model calls.
- Unknown questions reach the provider cascade only after explicit submit.
- No AI call on page load or passive visitor behavior.
- Tests cover provider success, provider unavailable, 429, timeout, invalid output, budget exhausted, circuit open, second-provider fallback and all-provider fallback.
- The AI response is bounded, bilingual, factual, sanitized, with no untrusted links/actions.
- No provider can make an external payment, edit content, send messages or take actions.
- C3 remains feature-flagged until provider credentials and the public processing notice are configured.

## Production binding and smoke-test status — 2026-12-15

- Production Worker `paintcoder` has `AI` (Workers AI), `COMPANION_ENABLED=true`, and secret bindings named `COMPANION_GROQ_API_KEY`, `COMPANION_GEMINI_API_KEY`, and `COMPANION_OPENROUTER_API_KEY`.
- Owner confirms Groq and Gemini key values have been entered. Cloudflare's API exposes secret binding names but not values; no key values were read, copied or printed. OpenRouter's binding exists, but its value/validity is not confirmed.
- A controlled browser test reached `POST /api/companion` twice, but Cloudflare telemetry recorded HTTP 403 for both requests. The browser sent a same-origin `Referer` and `Sec-Fetch-Site: same-origin` but omitted the `Origin` header. The existing `sameOrigin()` check rejected the request before rate limiting or provider selection; no provider counters were incremented. This test does **not** establish that Groq/Gemini keys are invalid.
- Fix: allow a missing `Origin` only when the `Referer` origin matches the request origin, or as a last fallback when `Sec-Fetch-Site` is exactly `same-origin`; continue rejecting mismatched Origin/Referer and cross-site requests. Regression coverage is added in `scripts/companion-smoke.mjs`.
- Next: deploy the origin-validation fix, repeat one simple Groq-path and one complex Gemini-path request on the public production origin, then inspect only provider counters/cooldowns (never raw visitor messages or IPs).


## Production provider-attempt diagnosis — 2026-12-15

- After the same-origin fix, two browser-origin Companion POSTs returned HTTP 200. Aggregate D1 counters recorded Groq=2 and Gemini=1 with 90-second cooldown entries.
- This proves attempted calls only. The generic cooldown is not proof of invalid keys or an HTTP authentication/quota response.
- PR #48's first diagnostic patch was closed without merge; do not describe it as deployed.
- The active diagnostic patch is in `fix/companion-safe-provider-diagnostics`. It records only provider, HTTP status, text-presence boolean, elapsed milliseconds and exception class. It excludes prompts, IPs, response bodies, headers, secrets and stack traces.
- Keep the configured provider/model names, order, timeout and quotas unchanged until the diagnostics identify the failure class.
- After merge and production deployment, run only one simple and one complex question from the public UI. Inspect safe logs and aggregate counters only. Never use a Preview URL or inspect raw D1 visitor data.
