import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { matchCompanionIntent, normalizeCompanionText, buildCompanionResponse } from "../src/companion-core.mjs";

const intents = {
  trade: ["importers", "wholesale", "mayoristas", "compraventa"],
  access: ["vpn", "stripe", "upwork", "firebase", "online stores", "restricciones", "bloqueado"],
  story: ["who", "story", "historia", "quién"],
  needs: ["laptop", "power", "necesidades"],
  shipping: ["shipping", "battery", "envío", "aduana"],
  crypto: ["btc", "bitcoin", "usdt", "bep-20"],
  ways: ["help", "donate", "contribute", "ayudar", "donar", "compartir"],
  contact: ["contact", "mensaje", "formulario", "escribir", "escribirte", "reply", "replied", "respond", "not answering", "respuesta", "no responde", "tarda en responder"]
};

test("normalizes accents and punctuation", () => {
  assert.equal(normalizeCompanionText("¿Dónde está Rainer?"), "donde esta rainer");
});

test("matches English and Spanish intents", () => {
  assert.equal(matchCompanionIntent("Can I send a laptop?", intents), "needs");
  assert.equal(matchCompanionIntent("¿Cómo funciona el envío y la aduana?", intents), "shipping");
  assert.equal(matchCompanionIntent("USDT BEP-20", intents), "crypto");
  assert.equal(matchCompanionIntent("Why is Upwork blocked in Cuba?", intents), "access");
  assert.equal(matchCompanionIntent("¿Necesito VPN para usar Stripe desde Cuba?", intents), "access");
  assert.equal(matchCompanionIntent("Is Firebase available in Cuba?", intents), "access");
  assert.equal(matchCompanionIntent("Can I order from online stores in Cuba?", intents), "access");
  assert.equal(matchCompanionIntent("quiero leer tu historia", intents), "story");
  assert.equal(matchCompanionIntent("quiero escribirte", intents), "contact");
  assert.equal(matchCompanionIntent("Why has he not replied yet?", intents), "contact");
  assert.equal(matchCompanionIntent("¿Por qué no responde todavía?", intents), "contact");
  assert.equal(matchCompanionIntent("How can I help?", intents), "ways");
  assert.equal(matchCompanionIntent("¿Cómo puedo ayudar?", intents), "ways");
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

test("Spanish actions use the real translated anchors", () => {
  const knowledge = { answers: { es: { story: "Historia." } }, action_labels: { es: { story: "Historia", needs: "Necesidades" } } };
  const result = buildCompanionResponse("story", "es", knowledge);
  assert.deepEqual(result.actions.map(action => action.href), ["/es/#historia", "/es/#necesidades"]);
});

test("unknown intent returns a contact route, not an invented answer", () => {
  const result = buildCompanionResponse(null, "en", { answers: { en: {} }, action_labels: { en: { contact: "Contact" } } });
  assert.equal(result.intent, "unknown");
  assert.match(result.reply, /don't have a confirmed answer/i);
  assert.equal(result.actions[0].href, "/#contact");
});

test("public knowledge has bilingual answers and exact wallet networks", () => {
  const knowledge = JSON.parse(readFileSync(new URL("../data/companion-knowledge.json", import.meta.url), "utf8"));
  for (const locale of ["en", "es"]) {
    for (const intent of ["story", "needs", "ways", "shipping", "crypto", "contact", "access", "trade", "opportunity"]) {
      assert.ok(knowledge.answers[locale][intent], locale + " answer missing: " + intent);
    }
  }
  assert.equal(knowledge.wallets.btc.network, "Bitcoin (native only)");
  assert.equal(knowledge.wallets.usdt.network, "BNB Smart Chain BEP-20 only");
  assert.ok(knowledge.faq_intents.shipping.includes("aduana"));
  assert.ok(knowledge.faq_intents.contact.includes("no responde"));
  assert.match(knowledge.answers.en.contact, /Telegram.*email.*private contact form/i);
  assert.match(knowledge.answers.es.contact, /Telegram.*correo.*formulario privado/i);
  assert.match(knowledge.answers.en.contact, /power cuts.*internet.*mobile data/i);
  assert.match(knowledge.answers.es.contact, /cortes eléctricos.*conexión.*datos móviles/i);
  assert.ok(knowledge.faq_intents.access.includes("cloudflare"));
  assert.ok(knowledge.faq_intents.access.includes("online stores"));
  assert.match(knowledge.answers.en.access, /online stores may also restrict checkout/i);
  assert.match(knowledge.answers.en.access, /cannot change eligibility/i);
  assert.match(knowledge.answers.en.access, /no account dashboard or payment visibility/i);
  assert.match(knowledge.answers.es.access, /no cambia elegibilidad/i);
});

test("all four public entry points load the Companion stylesheet and script", () => {
  for (const path of ["../index.html", "../es/index.html", "../ways-to-help.html", "../es/como-ayudar.html"]) {
    const html = readFileSync(new URL(path, import.meta.url), "utf8");
    assert.match(html, /href="\/assets\/companion\.css"/, path + " must load Companion CSS");
    assert.match(html, /src="\/js\/companion\.js"/, path + " must load Companion JS");
  }
});

test("Companion restores keyboard focus when opened and closed", () => {
  const source = readFileSync(new URL("../js/companion.js", import.meta.url), "utf8");
  assert.match(source, /panel\.setAttribute\('tabindex', '-1'\)/);
  assert.match(source, /panel\.focus\(/);
  assert.match(source, /launcher\.focus\(\)/);
});

test("access intent gives factual bilingual guidance and safe navigation", () => {
  const knowledge = {
    answers: { es: { access: "Algunas plataformas restringen Cuba; una VPN no cambia la elegibilidad." } },
    action_labels: { es: { story: "Historia", contact: "Contactar" } }
  };
  const result = buildCompanionResponse("access", "es", knowledge);
  assert.match(result.reply, /VPN no cambia la elegibilidad/);
  assert.deepEqual(result.actions.map(action => action.href), ["/es/#historia-chapter-6", "/es/#contacto"]);
});

test("ways intent provides direct participation and personal-contact routes", () => {
  const knowledge = {
    answers: { en: { ways: "There are several voluntary ways to participate." } },
    action_labels: { en: { help: "Ways to help", contact: "Contact Rainer" } }
  };
  const result = buildCompanionResponse("ways", "en", knowledge);
  assert.match(result.reply, /voluntary ways/i);
  assert.deepEqual(result.actions.map(action => action.href), ["/ways-to-help", "/#contact"]);
});

test("Companion copy distinguishes its automated guide from Rainer's personal replies", () => {
  const source = readFileSync(new URL("../js/companion.js", import.meta.url), "utf8");
  assert.match(source, /Telegram, email and the private form/i);
  assert.match(source, /Telegram, correo y el formulario privado/i);
  assert.match(source, /power cuts, intermittent internet and limited mobile data/i);
  assert.match(source, /reply as soon as conditions allow/);
  assert.match(source, /cortes eléctricos, la conexión intermitente y la disponibilidad limitada de datos móviles/i);
  assert.match(source, /en cuanto las condiciones se lo permitan/);
  assert.match(source, /There is no single right way to participate/);
  assert.match(source, /No hay una sola forma correcta de participar/);
});


test("opportunity intent detects job and collaboration offers and provides a human handoff", () => {
  const knowledge = {
    answers: { en: { opportunity: "Share the role, Cuba eligibility, compensation and payment details." } },
    action_labels: { en: { contact: "Share an opportunity", help: "Ways to help" } }
  };
  const intent = matchCompanionIntent("I have a paid work opportunity for you", {
    opportunity: ["paid work opportunity", "collaboration"]
  });
  assert.equal(intent, "opportunity");
  const response = buildCompanionResponse(intent, "en", knowledge);
  assert.match(response.reply, /Cuba eligibility/);
  assert.deepEqual(response.actions.map(action => action.href), ["/#contact", "/ways-to-help"]);
});

test("opportunity knowledge is bilingual and asks for Cuba eligibility and payment details", () => {
  const knowledge = JSON.parse(readFileSync(new URL("../data/companion-knowledge.json", import.meta.url), "utf8"));
  assert.ok(knowledge.faq_intents.opportunity.includes("paid work"));
  assert.ok(knowledge.faq_intents.opportunity.includes("oportunidad de trabajo"));
  assert.match(knowledge.answers.en.opportunity, /Cuba eligibility/);
  assert.match(knowledge.answers.es.opportunity, /elegibilidad por ubicación \(incluido si aceptan candidatos residentes en Cuba\)/);
});


test("Cuba import and wholesale idea is secondary, exploratory and never presented as an active business", () => {
  const knowledge = JSON.parse(readFileSync(new URL("../data/companion-knowledge.json", import.meta.url), "utf8"));
  assert.equal(matchCompanionIntent("Can I connect you with a wholesaler importing goods to Cuba?", knowledge.faq_intents), "trade");
  assert.equal(matchCompanionIntent("¿Conoces importadores y mayoristas para compraventa en Cuba?", knowledge.faq_intents), "trade");
  assert.match(knowledge.answers.en.trade, /not an active import business/i);
  assert.match(knowledge.answers.es.trade, /no un negocio de importación activo/i);
  const response = buildCompanionResponse("trade", "es", knowledge);
  assert.match(response.reply, /solo una idea/i);
  assert.deepEqual(response.actions.map(action => action.href), ["/es/#contacto", "/es/como-ayudar"]);
});


test("visitor guide exposes the optional trade topic but never interrupts with an unsolicited popup", () => {
  const source = readFileSync(new URL("../js/companion.js", import.meta.url), "utf8");
  const knowledge = JSON.parse(readFileSync(new URL("../data/companion-knowledge.json", import.meta.url), "utf8"));
  assert.match(source, /trade: 'Explore a possible trade collaboration'/);
  assert.match(source, /trade: 'Explorar una posible colaboración comercial'/);
  assert.match(source, /kind === 'opportunity' \|\| kind === 'trade'/);
  assert.match(knowledge.answers.en.trade, /not an active import business/i);
  assert.match(knowledge.answers.es.trade, /no un negocio de importación activo/i);
  assert.doesNotMatch(source, /showProactive|pc-comp-proactive-open|labels\.proactive|addEventListener\('mouseout'/);
  assert.ok(knowledge.rules.some(rule => /No unsolicited popup/.test(rule)));
});
