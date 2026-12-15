const PRIORITY = ["crypto", "shipping", "access", "trade", "opportunity", "needs", "ways", "story", "contact"];

export function normalizeCompanionText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function matchCompanionIntent(message, faqIntents) {
  const query = normalizeCompanionText(message);
  if (!query) return null;
  for (const intent of PRIORITY) {
    const terms = Array.isArray(faqIntents && faqIntents[intent]) ? faqIntents[intent] : [];
    for (const rawTerm of terms) {
      const term = normalizeCompanionText(rawTerm);
      if (!term) continue;
      if ((" " + query + " ").includes(" " + term + " ")) return intent;
    }
  }
  return null;
}

const ACTIONS = {
  story: [["story", "/#story", "/es/#historia"], ["needs", "/#needs", "/es/#necesidades"]],
  access: [["story", "/#story-chapter-6", "/es/#historia-chapter-6"], ["contact", "/#contact", "/es/#contacto"]],
  trade: [["contact", "/#contact", "/es/#contacto"], ["help", "/ways-to-help", "/es/como-ayudar"]],
  opportunity: [["contact", "/#contact", "/es/#contacto"], ["help", "/ways-to-help", "/es/como-ayudar"]],
  needs: [["needs", "/#needs", "/es/#necesidades"], ["help", "/ways-to-help", "/es/como-ayudar"]],
  ways: [["help", "/ways-to-help", "/es/como-ayudar"], ["contact", "/#contact", "/es/#contacto"]],
  shipping: [["contact", "/#contact", "/es/#contacto"], ["help", "/ways-to-help", "/es/como-ayudar"]],
  crypto: [["help", "/ways-to-help", "/es/como-ayudar"]],
  contact: [["contact", "/#contact", "/es/#contacto"]]
};

export function buildCompanionResponse(intent, locale, knowledge) {
  const lang = locale === "es" ? "es" : "en";
  const answers = knowledge && knowledge.answers && knowledge.answers[lang];
  const reply = answers && answers[intent] || (lang === "es"
    ? "No tengo una respuesta confirmada para eso. Puedes escribirme mediante el formulario de contacto."
    : "I don't have a confirmed answer for that. You can reach me through the contact form.");
  const labels = knowledge && knowledge.action_labels && knowledge.action_labels[lang] || {};
  const paths = ACTIONS[intent] || [["contact", "/#contact", "/es/#contacto"]];
  const actions = paths.map(([key, enHref, esHref]) => ({
    type: "navigate",
    label: labels[key] || (lang === "es" ? "Contactar" : "Contact"),
    href: lang === "es" ? esHref : enHref
  }));
  return { reply, intent: intent || "unknown", actions };
}
