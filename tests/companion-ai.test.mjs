import test from 'node:test';
import assert from 'node:assert/strict';
import { companionAiInternals, generateCompanionAnswer } from '../src/companion-ai.mjs';

function fakeDb(options = {}) {
  return { prepare(sql) {
    return { bind() { return this; },
      async first() {
        if (sql.startsWith('SELECT value FROM pc_setup')) return null;
        if (options.exhausted) return null;
        return { value: '1' };
      },
      async run() { return { success: true }; }
    };
  } };
}

test('provider order can be configured without changing the public API', () => {
  assert.deepEqual(companionAiInternals.providerOrder({}), ['groq', 'cloudflare', 'gemini', 'openrouter']);
  assert.deepEqual(companionAiInternals.providerOrder({}, 'Please explain the international shipping and customs options in detail.'), ['gemini', 'groq', 'cloudflare', 'openrouter']);
  assert.deepEqual(companionAiInternals.providerOrder({ COMPANION_PROVIDER_ORDER: 'gemini,groq,invalid' }), ['gemini', 'groq']);
});

test('redacts common private contact details before provider dispatch', () => {
  const value = companionAiInternals.redact('Email me at person@example.com or call +1 (305) 555-0199');
  assert.ok(value.includes('[email omitted]'));
  assert.ok(value.includes('[phone omitted]'));
});

test('extracts text from Gemini and OpenAI-compatible provider responses', () => {
  assert.equal(companionAiInternals.extractText('gemini', { candidates: [{ content: { parts: [{ text: 'Hola' }] } }] }), 'Hola');
  assert.equal(companionAiInternals.extractText('groq', { choices: [{ message: { content: 'Hello' } }] }), 'Hello');
});

test('Workers AI is used as a free fallback when its binding is available', async () => {
  const env = { DB: fakeDb(), COMPANION_ENABLED: 'true', AI: { async run(model, input) {
    assert.equal(model, '@cf/zai-org/glm-4.7-flash');
    assert.equal(input.max_tokens, 180);
    return { response: 'You can contact Rainer through the form.' };
  } } };
  const result = await generateCompanionAnswer(env, 'How can I contact him?', 'en', { profile: {}, needs: {}, wallets: {} });
  assert.equal(result.provider, 'cloudflare');
  assert.match(result.reply, /contact Rainer/);
});

test('disabled feature flag never invokes a provider', async () => {
  const env = { DB: fakeDb(), COMPANION_ENABLED: 'false', AI: { async run() { throw new Error('must not run'); } } };
  assert.equal(await generateCompanionAnswer(env, 'A question', 'en', {}), null);
});

test('provider failure cools down and cascades to the next configured provider', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({ choices: [{ message: { content: 'I can help with that.' } }] }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  try {
    const env = { DB: fakeDb(), COMPANION_ENABLED: 'true', COMPANION_PROVIDER_ORDER: 'cloudflare,openrouter', COMPANION_OPENROUTER_API_KEY: 'test-only', AI: { async run() { throw new Error('simulated provider outage'); } } };
    const result = await generateCompanionAnswer(env, 'A question', 'en', {});
    assert.equal(result.provider, 'openrouter');
    assert.match(result.reply, /help with that/);
  } finally { globalThis.fetch = originalFetch; }
});

test('daily budget exhaustion skips a provider without sending a request', async () => {
  const env = { DB: fakeDb({ exhausted: true }), COMPANION_ENABLED: 'true', AI: { async run() { throw new Error('must not run'); } } };
  assert.equal(await generateCompanionAnswer(env, 'A question', 'en', {}), null);
});