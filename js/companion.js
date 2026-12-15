/*!
 * Paintcoder Companion — presence layer (C1+)
 * Deterministic host first. No LLM on load.
 * Canonical plan: docs/PAINTCODER_COMPANION_SPEC.md
 */
(function () {
  'use strict';

  var BTC = 'bc1q39rtf7w2jm5c2ttag28rykxvgt6p6l4q86etqj';
  var USDT = '0x533Fb6fb014421852184DB97e6b6E5Ae2f08D207';
  var STORAGE_KEY = 'pc_companion_v1';

  function isEs() {
    return (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0 ||
      location.pathname.indexOf('/es') === 0;
  }

  function pageKind() {
    var p = location.pathname.replace(/\/+$/, '') || '/';
    if (p === '/' || p === '/es' || p === '/es/') return 'home';
    if (p.indexOf('ways-to-help') !== -1 || p.indexOf('como-ayudar') !== -1 || p.indexOf('apoyar') !== -1) return 'help';
    if (p.indexOf('wall') !== -1 || p.indexOf('novedades') !== -1) return 'wall';
    if (p.indexOf('log') !== -1 || p.indexOf('transparencia') !== -1) return 'log';
    return 'other';
  }

  function loadState() {
    try {
      return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}') || {};
    } catch (_) {
      return {};
    }
  }

  function saveState(state) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  /* Copy: calm, specific, agency-preserving. No pity, no pressure. */
  var copy = {
    en: {
      launcher: 'Guide',
      launcherAria: 'Open Paintcoder guide',
      title: 'Paintcoder guide',
      close: 'Close',
      intro: 'I can explain the story, show practical needs and point to ways to take part. For a personal answer, I can connect you with Rainer through the private form.',
      chips: {
        story: 'The short story',
        ways: 'Ways to take part',
        needs: 'What helps most',
        opportunity: 'Offer work or an opportunity',
        shipping: 'Shipping to the island',
        crypto: 'Crypto (BTC / USDT)',
        opportunity: 'Offer work or an opportunity',
        contact: 'Contact Rainer'
      },
      answers: {
        story: "I'm Rainer, 36, in Nueva Gerona, Isla de la Juventud, Cuba. I paint houses to support myself and teach myself software, often from an Android phone. Like many people, I hope to have a home of my own, build a family and live with greater stability and dignity. Paintcoder shares that real journey and welcomes voluntary participation; it is not a registered charity.",
        needs: "Rainer currently works from an Android phone and does not own a laptop or desktop computer. A suitable complete computer is the primary equipment need. Compatible RAM, SSD/HDD, monitor and peripherals may help after checking the system they fit. A power station (EcoFlow or alternative), compatible solar charging and connectivity are complementary because grid electricity is available for only a few hours on a typical day. Confirm the exact item and delivery before buying or shipping.",
        shipping: 'Before buying or sending anything to Nueva Gerona, please contact me so we can confirm the exact item, carrier, battery rules, customs, total cost and final delivery to the Isle of Youth. I will share recipient details privately; I do not publish my home address.',
        crypto: 'Bitcoin on the native Bitcoin network only, and USDT on BNB Smart Chain (BEP-20 only). Always double-check the asset and network before sending — most transfers cannot be reversed. A small test transfer is a good idea.',
        ways: "There is no single right way to participate: financial help, a verified local purchase, food, clothes, shoes, data, equipment, a repair, a service, expertise, an introduction, an opportunity, a question or sharing. There is no minimum and no pressure. Only confirmed receipts and delivered goods or services count as support.",
        contact: "You can reach Rainer through the contact section, which lists Telegram, email and the private form. A submitted form reaches his existing private inbox and notification route; the Companion does not forward a chat message automatically. Power cuts, intermittent internet and limited mobile data in Cuba can prevent continuous monitoring. He will reply as soon as conditions allow; an immediate response cannot be guaranteed.",
        opportunity: "If you can offer work, a paid project, mentoring, a professional introduction or collaboration, please use the private form. Include the role, skills, whether Cuba-based candidates are eligible, compensation and payment method, timing and a public link. Rainer will review the details and reply when conditions allow; no opportunity is considered verified until checked.",
      },
      actions: {
        needs: 'See needs',
        help: 'Ways to help',
        contact: 'Contact form',
        copyBtc: 'Copy BTC address',
        copyUsdt: 'Copy USDT (BEP-20)',
        story: 'Read the story'
      },
      proactive: {
        home: 'A real person, an ordinary goal and several ways to take part — only if you choose.',
        help: 'Not sure where to start? I can point you to the highest-impact options or the crypto details.',
        exit: 'If you want it later: the practical help guide is one click away.'
      },
      openGuide: 'Open guide',
      dismiss: 'Not now',
      copied: 'Copied',
      copyFail: 'Select and copy manually',
      placeholder: 'Ask a short question…',
      send: 'Send',
      asking: 'Thinking…',
      freeTextHint: 'Questions may be processed by external AI providers. Do not send passwords, wallet recovery phrases, payment details or sensitive personal information. For private matters, use the contact form.',
      networkBtc: 'Bitcoin network only',
      networkUsdt: 'BEP-20 · BNB Smart Chain only',
      noMatch: 'I can answer the common questions with the chips above. For anything more specific, the contact form is the reliable path.',
      apiUnavailable: 'The question service is temporarily unavailable. The guide buttons still work, or you can contact Rainer directly.'
    },
    es: {
      launcher: 'Guía',
      launcherAria: 'Abrir la guía de Paintcoder',
      title: 'Guía Paintcoder',
      close: 'Cerrar',
      intro: 'Puedo guiarte por la historia, las prioridades reales o las formas más seguras de ayudar — a tu ritmo.',
      chips: {
        story: 'La historia breve',
        ways: 'Formas de participar',
        needs: 'Qué ayuda más',
        opportunity: 'Ofrecer trabajo u oportunidad',
        shipping: 'Envíos a la Isla',
        crypto: 'Crypto (BTC / USDT)',
        opportunity: 'Ofrecer trabajo u oportunidad',
        contact: 'Contactar a Rainer'
      },
      answers: {
        story: "Soy Rainer, tengo 36 años y vivo en Nueva Gerona, Isla de la Juventud, Cuba. Pinto casas para mantenerme y aprendo desarrollo de software por mi cuenta, a menudo desde un móvil Android. Como tantas personas, espero tener una casa propia, formar una familia y vivir con más estabilidad y dignidad. Paintcoder comparte ese camino real e invita a participar voluntariamente; no es una organización benéfica registrada.",
        needs: "Rainer trabaja actualmente desde un móvil Android y no tiene laptop ni computadora de escritorio propia. Una computadora completa y adecuada es la necesidad principal de equipo. RAM, SSD/disco, monitor y periféricos pueden servir después de comprobar con qué sistema son compatibles. Una estación de energía (EcoFlow o alternativa), carga solar compatible y conexión son necesidades complementarias porque normalmente solo hay unas pocas horas de corriente al día. Confirma el artículo y la entrega antes de comprar o enviar.",
        shipping: 'Antes de comprar o enviar algo a Nueva Gerona, escríbeme para confirmar el artículo exacto, la agencia, las reglas para baterías, aduana, coste total y entrega final en la Isla de la Juventud. Los datos del destinatario se coordinan en privado; no publico mi dirección particular.',
        crypto: 'Bitcoin solo en la red Bitcoin nativa, y USDT en BNB Smart Chain (solo BEP-20). Verifica siempre el activo y la red antes de enviar: casi ninguna transferencia se puede revertir. Una prueba pequeña tiene sentido.',
        ways: "No hay una sola forma correcta de participar: ayuda económica, compra local verificada, comida, ropa, zapatos, datos, equipos, reparación, servicios, conocimientos, contactos, oportunidades, preguntas o compartir. No hay mínimo ni presión. Solo cuentan los aportes confirmados y los bienes o servicios realmente recibidos.",
        contact: "Puedes escribirle a Rainer desde la sección de contacto, donde encontrarás Telegram, correo y el formulario privado. Un formulario enviado llega a su bandeja privada y a la notificación que ya utiliza; la Guía no reenvía automáticamente el contenido de un chat. Los cortes eléctricos, la conexión intermitente y los datos móviles limitados pueden impedirle revisar los mensajes de forma continua. Te responderá en cuanto las condiciones se lo permitan.",
        opportunity: "Si puedes ofrecer trabajo, un proyecto remunerado, mentoría, un contacto profesional o colaboración, utiliza el formulario privado. Incluye el puesto, habilidades, si aceptan candidatos residentes en Cuba, remuneración y método de pago, plazo y un enlace público. Rainer revisará la información y responderá cuando pueda; ninguna oportunidad se considera verificada hasta comprobarla.",
      },
      actions: {
        needs: 'Ver necesidades',
        opportunity: 'Compartir una oportunidad',
        help: 'Cómo ayudar',
        contact: 'Formulario',
        copyBtc: 'Copiar dirección BTC',
        copyUsdt: 'Copiar USDT (BEP-20)',
        story: 'Leer la historia'
      },
      proactive: {
        home: 'Una persona real, un objetivo cotidiano y varias formas de participar, solo si lo deseas.',
        help: '¿No sabes por dónde empezar? Puedo señalarte las opciones de mayor impacto o los datos de crypto.',
        exit: 'Si quieres volver más tarde: la guía práctica está a un clic.'
      },
      openGuide: 'Abrir guía',
      dismiss: 'Ahora no',
      copied: 'Copiado',
      copyFail: 'Copia manualmente',
      placeholder: 'Escribe una pregunta breve…',
      send: 'Enviar',
      asking: 'Un momento…',
      freeTextHint: 'Las preguntas pueden procesarse mediante proveedores externos de IA. No envíes contraseñas, frases de recuperación de wallets, datos de pago ni información personal sensible. Para asuntos privados, usa el formulario de contacto.',
      networkBtc: 'Solo red Bitcoin',
      networkUsdt: 'Solo BEP-20 · BNB Smart Chain',
      noMatch: 'Puedo responder las preguntas habituales con los botones de arriba. Para algo más específico, el formulario de contacto es el camino seguro.',
      apiUnavailable: 'El servicio de preguntas no está disponible temporalmente. Los botones de la guía siguen funcionando y también puedes contactar directamente a Rainer.'
    }
  };

  function t() {
    return isEs() ? copy.es : copy.en;
  }

  function el(tag, className, attrs) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (key === 'text') node.textContent = attrs[key];
        else node.setAttribute(key, attrs[key]);
      });
    }
    return node;
  }

  async function copyText(value, button, labels) {
    var original = button.textContent;
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = labels.copied;
    } catch (_) {
      button.textContent = labels.copyFail;
    }
    window.setTimeout(function () {
      button.textContent = original;
    }, 2000);
  }

  function buildActions(kind, labels) {
    var row = el('div', 'pc-comp-actions');
    function linkBtn(href, text) {
      var a = el('a', 'pc-comp-action', { href: href, text: text });
      row.appendChild(a);
    }
    function copyBtn(label, value) {
      var b = el('button', 'pc-comp-action pc-comp-action-copy', { type: 'button', text: label });
      b.addEventListener('click', function () {
        copyText(value, b, labels);
      });
      row.appendChild(b);
    }
    if (kind === 'story') {
      linkBtn(isEs() ? '/es/#historia' : '/#story', labels.actions.story);
      linkBtn(isEs() ? '/es/#necesidades' : '/#needs', labels.actions.needs);
    } else if (kind === 'needs') {
      linkBtn(isEs() ? '/es/#necesidades' : '/#needs', labels.actions.needs);
      linkBtn(isEs() ? '/es/como-ayudar' : '/ways-to-help', labels.actions.help);
    } else if (kind === 'ways') {
      linkBtn(isEs() ? '/es/como-ayudar' : '/ways-to-help', labels.actions.help);
      linkBtn(isEs() ? '/es/#contacto' : '/#contact', labels.actions.contact);
    } else if (kind === 'shipping') {
      linkBtn(isEs() ? '/es/como-ayudar' : '/ways-to-help', labels.actions.help);
      linkBtn(isEs() ? '/es/#contacto' : '/#contact', labels.actions.contact);
    } else if (kind === 'crypto') {
      copyBtn(labels.actions.copyBtc, BTC);
      copyBtn(labels.actions.copyUsdt, USDT);
      row.appendChild(el('p', 'pc-comp-wallet-address', { text: 'BTC: ' + BTC }));
      row.appendChild(el('p', 'pc-comp-wallet-address', { text: 'USDT (BEP-20): ' + USDT }));
      var note = el('p', 'pc-comp-net-note');
      note.innerHTML = '<span>' + labels.networkBtc + '</span> · <span>' + labels.networkUsdt + '</span>';
      row.appendChild(note);
      linkBtn(isEs() ? '/es/como-ayudar' : '/ways-to-help', labels.actions.help);
    } else if (kind === 'opportunity') {
      linkBtn(isEs() ? '/es/#contacto' : '/#contact', labels.actions.contact);
      linkBtn(isEs() ? '/es/como-ayudar' : '/ways-to-help', labels.actions.help);
    } else if (kind === 'contact') {
      linkBtn(isEs() ? '/es/#contacto' : '/#contact', labels.actions.contact);
    }
    return row;
  }

  function showAnswer(panelBody, kind, labels) {
    var existing = panelBody.querySelector('.pc-comp-answer');
    if (existing) existing.remove();
    var box = el('div', 'pc-comp-answer');
    var p = el('p', '', { text: labels.answers[kind] || labels.noMatch });
    box.appendChild(p);
    if (labels.answers[kind]) {
      box.appendChild(buildActions(kind, labels));
    }
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    panelBody.appendChild(box);
    if (box.scrollIntoView) {
      try { box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (_) {}
    }
  }

  function setActiveChip(panelBody, activeKey) {
    var chips = panelBody.querySelectorAll('.pc-comp-chip');
    for (var i = 0; i < chips.length; i++) {
      if (chips[i].getAttribute('data-kind') === activeKey) {
        chips[i].classList.add('is-active');
      } else {
        chips[i].classList.remove('is-active');
      }
    }
  }

  function showApiAnswer(panelBody, payload, labels) {
    var existing = panelBody.querySelector('.pc-comp-answer');
    if (existing) existing.remove();
    var box = el('div', 'pc-comp-answer');
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    box.appendChild(el('p', '', { text: payload.reply || labels.noMatch }));
    var actions = Array.isArray(payload.actions) ? payload.actions : [];
    if (actions.length) {
      var row = el('div', 'pc-comp-actions');
      actions.forEach(function (action) {
        if (!action || action.type !== 'navigate' || typeof action.href !== 'string' ||
            action.href.charAt(0) !== '/' || action.href.indexOf('//') === 0 ||
            typeof action.label !== 'string') return;
        row.appendChild(el('a', 'pc-comp-action', { href: action.href, text: action.label }));
      });
      if (row.childNodes.length) box.appendChild(row);
    }
    panelBody.appendChild(box);
    if (box.scrollIntoView) {
      try { box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (_) {}
    }
  }

  function openPanel(root, state) {
    root.classList.add('is-open');
    var panel = root.querySelector('.pc-comp-panel');
    if (panel) panel.setAttribute('aria-hidden', 'false');
    var launcher = root.querySelector('.pc-comp-launcher');
    if (launcher) {
      launcher.setAttribute('aria-expanded', 'true');
      launcher.classList.remove('pc-comp-attention');
    }
    var proactive = root.querySelector('.pc-comp-proactive');
    if (proactive) proactive.remove();
    state.opened = true;
    state.proactiveDismissed = true;
    saveState(state);
    if (panel) {
      try { panel.focus({ preventScroll: true }); } catch (_) { panel.focus(); }
    }
  }

  function closePanel(root) {
    root.classList.remove('is-open');
    var panel = root.querySelector('.pc-comp-panel');
    if (panel) panel.setAttribute('aria-hidden', 'true');
    var launcher = root.querySelector('.pc-comp-launcher');
    if (launcher) {
      launcher.setAttribute('aria-expanded', 'false');
      launcher.focus();
    }
  }

  function showProactive(root, text, labels, state) {
    if (state.proactiveDismissed || state.opened) return;
    if (root.querySelector('.pc-comp-proactive')) return;

    var bubble = el('div', 'pc-comp-proactive');
    bubble.setAttribute('role', 'dialog');
    bubble.setAttribute('aria-label', labels.title);

    var p = el('p', 'pc-comp-proactive-text', { text: text });
    bubble.appendChild(p);

    var actions = el('div', 'pc-comp-proactive-actions');
    var openBtn = el('button', 'pc-comp-proactive-open', { type: 'button', text: labels.openGuide });
    var dismissBtn = el('button', 'pc-comp-proactive-dismiss', { type: 'button', text: labels.dismiss });
    actions.appendChild(openBtn);
    actions.appendChild(dismissBtn);
    bubble.appendChild(actions);
    root.appendChild(bubble);
    state.proactiveDismissed = true;
    saveState(state);

    openBtn.addEventListener('click', function () {
      bubble.remove();
      openPanel(root, state);
    });
    dismissBtn.addEventListener('click', function () {
      bubble.remove();
      state.proactiveDismissed = true;
      saveState(state);
    });
  }


  function mount() {
    if (document.getElementById('pc-companion-root')) return;

    var labels = t();
    var state = loadState();
    var kind = pageKind();

    var root = el('div', 'pc-companion');
    root.id = 'pc-companion-root';

    var launcher = el('button', 'pc-comp-launcher', {
      type: 'button',
      text: labels.launcher,
      'aria-label': labels.launcherAria,
      'aria-expanded': 'false',
      'aria-controls': 'pc-comp-panel'
    });

    var panel = el('div', 'pc-comp-panel');
    panel.id = 'pc-comp-panel';
    panel.setAttribute('aria-hidden', 'true');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', labels.title);
    panel.setAttribute('tabindex', '-1');

    var head = el('div', 'pc-comp-head');
    head.appendChild(el('div', 'pc-comp-title', { text: labels.title }));
    var closeBtn = el('button', 'pc-comp-close', { type: 'button', text: labels.close });
    head.appendChild(closeBtn);
    panel.appendChild(head);

    var body = el('div', 'pc-comp-body');
    body.appendChild(el('p', 'pc-comp-intro', { text: labels.intro }));

    var chips = el('div', 'pc-comp-chips');
    var chipKeys = kind === 'help' ? ['needs', 'shipping', 'crypto', 'opportunity', 'ways'] :
      kind === 'home' ? ['story', 'needs', 'opportunity', 'ways', 'contact'] :
      ['story', 'needs', 'shipping', 'crypto', 'opportunity', 'contact'];
    chipKeys.forEach(function (key) {
      var chip = el('button', 'pc-comp-chip', {
        type: 'button',
        text: labels.chips[key],
        'data-kind': key
      });
      chip.addEventListener('click', function () {
        setActiveChip(body, key);
        showAnswer(body, key, labels);
      });
      chips.appendChild(chip);
    });
    body.appendChild(chips);

    body.appendChild(el('p', 'pc-comp-hint', { text: labels.freeTextHint }));

    var form = el('form', 'pc-comp-form');
    var input = el('input', 'pc-comp-input', {
      type: 'text',
      placeholder: labels.placeholder,
      maxlength: '500',
      autocomplete: 'off',
      'aria-label': labels.placeholder
    });
    var send = el('button', 'pc-comp-send', { type: 'submit', text: labels.send });
    form.appendChild(input);
    form.appendChild(send);
    body.appendChild(form);

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var q = (input.value || '').trim();
      if (!q || send.disabled) return;
      input.value = '';
      send.disabled = true;
      send.textContent = labels.asking;
      try {
        var response = await fetch('/api/companion', {
          method: 'POST',
          credentials: 'omit',
          cache: 'no-store',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: q, locale: isEs() ? 'es' : 'en', page: kind })
        });
        var payload = await response.json();
        if (!response.ok || !payload || !payload.ok) throw new Error('Companion unavailable');
        setActiveChip(body, payload.intent || '');
        showApiAnswer(body, payload, labels);
      } catch (_) {
        setActiveChip(body, '');
        showApiAnswer(body, {
          reply: labels.apiUnavailable,
          actions: [{
            type: 'navigate',
            label: labels.actions.contact,
            href: isEs() ? '/es/#contacto' : '/#contact'
          }]
        }, labels);
      } finally {
        send.disabled = false;
        send.textContent = labels.send;
      }
    });

    panel.appendChild(body);
    root.appendChild(launcher);
    root.appendChild(panel);
    document.body.appendChild(root);

    launcher.addEventListener('click', function () {
      if (root.classList.contains('is-open')) closePanel(root);
      else openPanel(root, state);
    });
    closeBtn.addEventListener('click', function () {
      closePanel(root);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('is-open')) {
        closePanel(root);
      }
    });

    if (kind === 'home' || kind === 'help') {
      var proactiveReady = false;
      var delay = kind === 'home' ? 20000 : 25000;
      window.setTimeout(function () {
        proactiveReady = true;
        if (state.proactiveDismissed || state.opened) return;
        showProactive(root, kind === 'help' ? labels.proactive.help : labels.proactive.home, labels, state);
      }, delay);

      var scrolledDeep = false;
      window.addEventListener('scroll', function () {
        if (!proactiveReady || scrolledDeep || state.proactiveDismissed || state.opened) return;
        var doc = document.documentElement;
        var depth = (window.scrollY + window.innerHeight) / Math.max(doc.scrollHeight, 1);
        if (depth > 0.55) {
          scrolledDeep = true;
          showProactive(root, kind === 'help' ? labels.proactive.help : labels.proactive.home, labels, state);
        }
      }, { passive: true });

      document.addEventListener('mouseout', function (e) {
        if (!proactiveReady || state.proactiveDismissed || state.opened) return;
        if (e.clientY > 12 || e.relatedTarget || e.toElement) return;
        showProactive(root, labels.proactive.exit, labels, state);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
