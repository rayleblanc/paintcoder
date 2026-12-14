import test from "node:test";
import assert from "node:assert/strict";
import { matchCompanionIntent, normalizeCompanionText, buildCompanionResponse } from "../src/companion-core.mjs";

const intents = {
  story: ["who", "story", "historia", "quién"],
  needs: ["laptop", "power", "necesidades"],
  shipping: ["shipping", "battery", "envío", "aduana"],
  crypto: ["btc", "bitcoin", "usdt", "bep-20"],
  contact: ["contact", "mensaje", "formulario"]
};

test("normalizes accents and punctuation", () => {
  assert.equal(normalizeCompanionText("¿Dónde está Rainer?"), "donde esta rainer");
});

test("matches English and Spanish intents", () => {
  assert.equal(matchCompanionIntent("Can I send a laptop?", intents), "needs");
  assert.equal(matchCompanionIntent("¿Cómo funciona el envío y la aduana?", intents), "shipping");
  assert.equal(matchCompanionIntent("USDT BEP-20", intents), "crypto");
  assert.equal(matchCompanionIntent("quiero leer tu historia", intents), "story");
  assert.equal(matchCompanionIntent("quiero escribirte", intents), "contact");
});

test("does not guess unknown questions", () => {
  assert.equal(matchCompanionIntent("What is the weather tomorrow?", intents), null);
});

test("returns localized, allowlisted navigation actions", () => {
  const knowledge = {
    answers: { es: { shipping: "Confirma primero el envío." } },
    action_labels: { es: { contact: "Contactar" } }
  };
  const result = buildCompanionResponse("shipping", "es", knowledge);
  assert.equal(result.reply, "Confirma primero el envío.");
  assert.ok(result.actions.every(action => action.href.startsWith("/es/")));
});
