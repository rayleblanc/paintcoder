const BASE = process.env.COMPANION_BASE_URL || "http://127.0.0.1:8787";
const endpoint = BASE + "/api/companion";

for (const [path, marker] of [
  ["/wall", "Updates from the journey"],
  ["/es/novedades", "Novedades de mi camino"]
]) {
  const response = await fetch(BASE + path, { redirect: "manual" });
  assert(response.status === 200, path + " should serve HTTP 200 without a redirect; got " + response.status);
  assert((response.headers.get("content-type") || "").includes("text/html"), path + " should return HTML");
  const html = await response.text();
  assert(html.includes(marker), path + " should render the expected archive page");
}

async function request(message, options = {}) {
  const headers = {
    "Content-Type": options.contentType || "application/json",
    "CF-Connecting-IP": options.ip || "198.51.100.20"
  };
  if (!options.omitOrigin) headers.Origin = options.origin || BASE;
  if (options.referer) headers.Referer = options.referer;
  if (options.fetchSite) headers["Sec-Fetch-Site"] = options.fetchSite;
  return fetch(endpoint, {
    method: options.method || "POST",
    headers,
    body: options.rawBody !== undefined ? options.rawBody : JSON.stringify({
      message,
      locale: options.locale || "en"
    })
  });
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const english = await request("bitcoin");
assert(english.status === 200, "English FAQ should return HTTP 200; got " + english.status);
const englishBody = await english.json();
assert(englishBody.ok && englishBody.intent === "crypto", "English crypto intent was not matched");
assert(Array.isArray(englishBody.actions), "English response must include actions");

const spanish = await request("¿Cómo funciona el envío y la aduana?", { locale: "es", ip: "198.51.100.21" });
assert(spanish.status === 200, "Spanish FAQ should return HTTP 200; got " + spanish.status);
const spanishBody = await spanish.json();
assert(spanishBody.intent === "shipping", "Spanish shipping intent was not matched");
assert(spanishBody.actions.every(action => action.href.startsWith("/es/")), "Spanish actions must use localized routes");

const opportunity = await request("I have a paid work opportunity and would like to collaborate.", { ip: "198.51.100.31" });
assert(opportunity.status === 200, "Opportunity inquiry should return HTTP 200; got " + opportunity.status);
const opportunityBody = await opportunity.json();
assert(opportunityBody.intent === "opportunity", "Job or collaboration offer should be classified as opportunity");
assert(opportunityBody.actions.some(action => action.href === "/#contact"), "Opportunity should expose the verified human contact route");

const privateEvidence = await fetch(BASE + "/admin/api/evidence");
const privateEvidenceBody = await privateEvidence.text();
assert(privateEvidence.status === 401 || privateEvidence.status === 403, "Owner evidence must remain private without an admin session; got " + privateEvidence.status + ": " + privateEvidenceBody);
const privateOutcomes = await fetch(BASE + "/admin/api/outcomes");
const privateOutcomesBody = await privateOutcomes.text();
assert(privateOutcomes.status === 401 || privateOutcomes.status === 403, "Outcome learning must remain private without an admin session; got " + privateOutcomes.status + ": " + privateOutcomesBody);

const unknown = await request("What will the weather be tomorrow?", { ip: "198.51.100.22" });
assert(unknown.status === 200, "Unknown question should degrade gracefully with HTTP 200");
const unknownBody = await unknown.json();
assert(unknownBody.intent === "unknown" && unknownBody.degraded === true, "Unknown question must use the honest fallback");

const rejectedOrigin = await request("bitcoin", { origin: "https://attacker.example", ip: "198.51.100.23" });
assert(rejectedOrigin.status === 403, "Cross-origin request must be rejected; got " + rejectedOrigin.status);

const sameOriginWithoutOrigin = await request("bitcoin", { omitOrigin: true, referer: BASE + "/", fetchSite: "same-origin", ip: "198.51.100.29" });
assert(sameOriginWithoutOrigin.status === 200, "Same-origin browser request without Origin but with same-origin Referer must pass; got " + sameOriginWithoutOrigin.status);
const crossOriginWithoutOrigin = await request("bitcoin", { omitOrigin: true, referer: "https://attacker.example/", fetchSite: "cross-site", ip: "198.51.100.30" });
assert(crossOriginWithoutOrigin.status === 403, "Cross-origin request without Origin must still be rejected; got " + crossOriginWithoutOrigin.status);

const wrongContentType = await request("bitcoin", { contentType: "text/plain", ip: "198.51.100.24" });
assert(wrongContentType.status === 415, "Non-JSON request must be rejected; got " + wrongContentType.status);

const invalidJson = await request("", { rawBody: "{", ip: "198.51.100.25" });
assert(invalidJson.status === 400, "Invalid JSON must be rejected; got " + invalidJson.status);

const oversized = await request("", { rawBody: JSON.stringify({ message: "x".repeat(5000) }), ip: "198.51.100.26" });
assert(oversized.status === 413, "Oversized request must be rejected; got " + oversized.status);

const overlong = await request("x".repeat(501), { ip: "198.51.100.27" });
assert(overlong.status === 400, "Messages over 500 characters must be rejected; got " + overlong.status);

const limitedIp = "198.51.100.28";
for (let i = 0; i < 8; i++) {
  const response = await request("bitcoin", { ip: limitedIp });
  assert(response.status === 200, "Request " + (i + 1) + " of 8 should pass; got " + response.status);
}
const rateLimited = await request("bitcoin", { ip: limitedIp });
assert(rateLimited.status === 429, "Ninth request in the rate window must return HTTP 429; got " + rateLimited.status);


const analyticsHeaders = { "Content-Type": "application/json", Origin: BASE, "CF-Connecting-IP": "198.51.100.70" };
const tracked = await fetch(BASE + "/api/analytics/event", {
  method: "POST",
  headers: analyticsHeaders,
  body: JSON.stringify({ event: "help_cta", pagePath: "/", sourceHost: "chatgpt.com" })
});
assert(tracked.status === 202, "Valid first-party analytics event should return HTTP 202; got " + tracked.status);
assert((await tracked.json()).ok === true, "Analytics event should be accepted");
const invalidEvent = await fetch(BASE + "/api/analytics/event", {
  method: "POST",
  headers: { ...analyticsHeaders, "CF-Connecting-IP": "198.51.100.71" },
  body: JSON.stringify({ event: "donation_amount", pagePath: "/", sourceHost: "" })
});
assert(invalidEvent.status === 400, "Unapproved analytics events must be rejected; got " + invalidEvent.status);
const crossOriginEvent = await fetch(BASE + "/api/analytics/event", {
  method: "POST",
  headers: { ...analyticsHeaders, Origin: "https://attacker.example", "CF-Connecting-IP": "198.51.100.72" },
  body: JSON.stringify({ event: "help_cta", pagePath: "/", sourceHost: "" })
});
assert(crossOriginEvent.status === 403, "Cross-origin analytics events must be rejected; got " + crossOriginEvent.status);
const analyticsGet = await fetch(BASE + "/api/analytics/event");
assert(analyticsGet.status === 405, "Analytics endpoint must reject non-POST requests; got " + analyticsGet.status);

console.log("Public route and Companion HTTP smoke tests passed: EN, ES, unknown fallback, origin, content type, JSON, size, message length, rate limit, opportunity handoff, private owner evidence/outcomes and journal archives.");
