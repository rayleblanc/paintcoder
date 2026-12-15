const base = "https://paintcoder.raybg.workers.dev";

const cases = [
  {
    label: "simple-groq-priority",
    expectedProvider: "groq",
    message: "What is the difference between a website loading and being eligible to use its services?"
  },
  {
    label: "complex-gemini-priority",
    expectedProvider: "gemini",
    message: "Compare the practical roles of connectivity, developer tools and payment infrastructure when trying to work remotely from a country with regional restrictions."
  }
];

let failures = 0;
for (const test of cases) {
  let response;
  let body = {};
  try {
    response = await fetch(base + "/api/companion", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Origin": base
      },
      body: JSON.stringify({ message: test.message, locale: "en" })
    });
    body = await response.json();
  } catch (error) {
    console.log(JSON.stringify({
      label: test.label,
      transportError: error && error.name ? String(error.name) : "Error"
    }));
    failures++;
    continue;
  }

  const provider = typeof body.provider === "string" ? body.provider : null;
  const replyLength = typeof body.reply === "string" ? body.reply.length : 0;
  const degraded = body.degraded === true;
  const result = {
    label: test.label,
    status: response.status,
    provider,
    expectedProvider: test.expectedProvider,
    expectedProviderMatched: provider === test.expectedProvider,
    degraded,
    replyLength
  };
  console.log(JSON.stringify(result));
  if (!response.ok || !provider || degraded || replyLength === 0) failures++;
}

if (failures) {
  console.log(JSON.stringify({ outcome: "failed", failures }));
  process.exitCode = 1;
} else {
  console.log(JSON.stringify({ outcome: "provider_response_confirmed", cases: cases.length }));
}
