// QA rerun marker: validate the final atomic homepage/story bundle on main.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const pages = [
  { path: 'index.html', story: 'story', journey: 'journey', needs: 'needs', language: 'en' },
  { path: 'es/index.html', story: 'historia', journey: 'camino', needs: 'necesidades', language: 'es' }
];

function ids(html) {
  return [...html.matchAll(/id=["']([^"']+)["']/g)].map((match) => match[1]);
}

for (const page of pages) {
  test(`${page.language} homepage prioritizes the help path and retains the story navigation`, () => {
    const html = readFileSync(page.path, 'utf8');
    assert.match(html, new RegExp(`href="#${page.story}"`));
    assert.match(html, new RegExp(`href="#${page.journey}"`));
    assert.match(html, new RegExp(`href="#${page.needs}"`));
    assert.doesNotMatch(html, /experience-path-card/);
    const storySlug = page.language === 'es' ? 'historia' : 'story';
    for (let chapter = 1; chapter <= 5; chapter += 1) {
      assert.match(html, new RegExp('href="#' + storySlug + '-chapter-' + chapter + '"'));
      assert.match(html, new RegExp('id="' + storySlug + '-chapter-' + chapter + '"'));
    }
    assert.match(html, new RegExp(`id="${page.journey}"`));
    const heroEnd = html.indexOf('</header>');
    const needsStart = html.indexOf(`<section id="${page.needs}"`);
    assert.ok(needsStart > heroEnd, 'Needs should follow the hero immediately');
    assert.ok(needsStart < html.indexOf(page.language === 'es' ? 'id="fotos"' : 'id="photos"'), 'Needs should appear before the photo/story sections');
  });

  test(`${page.language} homepage has no duplicate element IDs`, () => {
    const html = readFileSync(page.path, 'utf8');
    const all = ids(html);
    const duplicates = all.filter((id, index) => all.indexOf(id) !== index);
    assert.deepEqual(duplicates, []);
  });
}

test('homepage updates target remains unique for the existing site script', () => {
  for (const page of pages) {
    const html = readFileSync(page.path, 'utf8');
    assert.equal((html.match(/id="latest-list"/g) || []).length, 1);
  }
});

for (const page of pages) {
  test(`${page.language} homepage explains the practical impact of all eight grouped needs`, () => {
    const html = readFileSync(page.path, 'utf8');
    assert.equal((html.match(/class="need-impact"/g) || []).length, 6);
    assert.equal((html.match(/class="need-impact"><strong>/g) || []).length, 6);
    assert.equal((html.match(/class="need-group"/g) || []).length, 3);
    assert.equal((html.match(/class="need-card/g) || []).length, 8);
    const needNumbers = [...html.matchAll(/<span class="need-number">(\d{2})<\/span>/g)].map((match) => match[1]);
    assert.deepEqual(needNumbers, Array.from({ length: 8 }, (_, index) => String(index + 1).padStart(2, "0")));
    assert.equal((html.match(/<details class="need-group" open>/g) || []).length, 3);
    const groups = [...html.matchAll(/<details class="need-group"(?: open)?>([\s\S]*?)<\/details>/g)];
    assert.equal(groups.length, 3);
    assert.equal((groups[0][1].match(/class="need-card/g) || []).length, 2);
    assert.equal((groups[1][1].match(/class="need-card/g) || []).length, 3);
    assert.equal((groups[2][1].match(/class="need-card/g) || []).length, 3);
    assert.match(groups[0][1], page.language === 'es' ? /<h3>Necesidades cotidianas<\/h3>/ : /<h3>Everyday essentials<\/h3>/);
    assert.match(groups[0][1], page.language === 'es' ? /Dinero flexible para la vida diaria/ : /Flexible money for everyday life/);
    assert.match(groups[1][1], page.language === 'es' ? /<h3>Laptop o computadora de escritorio<\/h3>/ : /<h3>Laptop or desktop computer<\/h3>/);
    assert.match(html, page.language === 'es' ? /no representan un orden fijo de prioridad/ : /not a fixed ranking/);
  });
}

for (const page of pages) {
  test(`${page.language} homepage mentions Bvelt as a personal project, not a sales offer`, () => {
    const html = readFileSync(page.path, 'utf8');
    assert.match(html, /id="bvelt"/);
    assert.match(html, /href="https:\/\/bvelt\.app\//);
    assert.match(html, /target="_blank" rel="noopener noreferrer"/);
    assert.match(html, page.language === 'es' ? /PROYECTO PERSONAL/ : /A PERSONAL PROJECT/);
    assert.match(html, page.language === 'es' ? /Todavía no tiene clientes que paguen/ : /no paying customers so far/);
    assert.doesNotMatch(html, page.language === 'es' ? /Hablar conmigo sobre Bvelt/ : /Talk with me about Bvelt/);
    assert.match(html, page.language === 'es' ? /El producto está separado de esta petición de apoyo personal/ : /The product is separate from this personal support request/);
  });
}

test('homepage makes direct money and goods support actionable with only approved receiving routes', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  const enHelp = readFileSync('ways-to-help.html', 'utf8');
  const esHelp = readFileSync('es/como-ayudar.html', 'utf8');
  for (const html of [en, es]) {
    assert.match(html, /id="money-options"/);
    assert.match(html, /data-wallet-address/);
    assert.match(html, /Copy BTC address|Copiar dirección BTC/);
    assert.match(html, /Copy USDT address|Copiar dirección USDT/);
    assert.match(html, /BNB Smart Chain.*BEP-20/);
    assert.match(html, /contact me before buying or shipping|escríbeme antes de comprar o enviar/i);

  }
  assert.match(enHelp, /Bitcoin \(BTC\)/);
  assert.match(enHelp, /USDT on BNB Smart Chain \(BEP-20\)/);
  assert.match(esHelp, /Bitcoin \(BTC\)/);
  assert.match(esHelp, /USDT.*BNB Smart Chain \(BEP-20\)/);
});

test('bilingual help pages expose clearly labeled BTC and USDT wallets at a stable anchor', () => {
  for (const path of ['ways-to-help.html', 'es/como-ayudar.html']) {
    const html = readFileSync(path, 'utf8');
    assert.match(html, /id="money-options"/);
    assert.match(html, /Bitcoin \(BTC\)/);
    assert.match(html, /Tether \(USDT\)/);
    assert.match(html, /BNB Smart Chain/);
    assert.match(html, /BEP-20/);
    assert.match(html, /data-wallet-address/);
  }
});


test('contact form keeps the visitor focused on personal conversation, not Bvelt sales', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  assert.ok(en.includes('<option value="Software work question">A question about my software work</option>'));
  assert.ok(es.includes('<option value="Pregunta sobre mi trabajo de software">Una pregunta sobre mi trabajo de software</option>'));
  assert.equal((en.match(/id="contact-form"/g) || []).length, 1);
  assert.equal((es.match(/id="contact-form"/g) || []).length, 1);
  assert.ok(en.includes('action="https://forminit.com/f/ujh1gi1e8xa"'));
  assert.ok(es.includes('action="https://forminit.com/f/ujh1gi1e8xa"'));
});

 
test('admin settings form includes the hidden field expected by the settings loader', () => {
  const html = readFileSync('admin/index.html', 'utf8');
  const admin = readFileSync('js/admin.js', 'utf8');
  assert.match(html, /id="whatsapp" name="whatsapp"/);
  assert.ok(admin.includes("$('whatsapp').value"));
  assert.match(html, /id="telegram"/);
  assert.match(html, /id="email"/);
});


test('private admin inbox guidance requires verified replies and keeps Bvelt separate', () => {
  const html = readFileSync('admin/index.html', 'utf8');
  assert.match(html, /bandeja privada de Forminit/);
  assert.match(html, /bandeja privada de Forminit/);
  assert.match(html, /notas privadas/);
  assert.match(html, /no se reenvían automáticamente conversaciones del chat|ni se reenvían automáticamente conversaciones del chat/);
  assert.match(html, /No se transfieren automáticamente a Bvelt/);
});


test('journal archive routes use native static-asset HTML handling without Worker redirect loops', () => {
  const worker = readFileSync('src/index.js', 'utf8');
  const config = JSON.parse(readFileSync('wrangler.jsonc', 'utf8'));
  const first = config.assets.run_worker_first;
  assert.ok(first.includes('/favicon.ico'));
  assert.ok(!first.includes('/wall*'));
  assert.ok(!first.includes('/es/novedades*'));
  assert.ok(!worker.includes("url.pathname === '/wall'"));
  assert.ok(!worker.includes("url.pathname === '/es/novedades'"));
  assert.ok(worker.includes('var assetResponse = await env.ASSETS.fetch(request);'));
  assert.ok(worker.includes('Let Workers Static Assets resolve extensionless HTML routes'));
  assert.ok(first.includes('/the-android-built-project'));
  assert.ok(first.includes('/es/el-proyecto-construido-en-android'));
  assert.ok(worker.includes("assetContentType.includes('text/html')"));
  assert.ok(worker.includes("assetHeaders.set('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')"));
  assert.ok(worker.includes("assetHeaders.set('Cloudflare-CDN-Cache-Control', 'no-store')"));
  assert.match(readFileSync('wall.html', 'utf8'), /Updates from the journey/);
  assert.match(readFileSync('es/novedades.html', 'utf8'), /Novedades de mi camino/);
  const icon = readFileSync('assets/favicon.svg', 'utf8');
  assert.match(icon, /<svg/);
  assert.match(icon, /viewBox="0 0 64 64"/);
});



test('Android-built project editorial pages are bilingual, indexable and explicit about Bvelt status', () => {
  const en = readFileSync('the-android-built-project.html', 'utf8');
  const es = readFileSync('es/el-proyecto-construido-en-android.html', 'utf8');
  const worker = readFileSync('src/index.js', 'utf8');
  assert.match(en, /<html lang="en">/);
  assert.match(es, /<html lang="es">/);
  assert.match(en, /rel="canonical" href="https:\/\/paintcoder\.raybg\.workers\.dev\/the-android-built-project"/);
  assert.match(es, /rel="canonical" href="https:\/\/paintcoder\.raybg\.workers\.dev\/es\/el-proyecto-construido-en-android"/);
  assert.match(en, /hreflang="es"/);
  assert.match(es, /hreflang="en"/);
  assert.match(en, /"@type":"Article"/);
  assert.match(es, /"@type":"Article"/);
  assert.match(en, /Bvelt has no paying customers yet/);
  assert.match(es, /Bvelt aún no tiene clientes que paguen/);
  assert.match(en, /I want the world to help me live better/);
  assert.match(es, /quiero que el mundo me ayude a vivir mejor/);
  assert.match(en, /I'm asking directly for practical help/);
  assert.match(es, /Pido ayuda práctica directamente/);
  assert.match(en, /Help me directly/);
  assert.match(es, /Ayúdame directamente/);
  assert.doesNotMatch(en + es, /\$49\/month|49 dólares al mes/);
  assert.match(worker, /the-android-built-project/);
  assert.match(worker, /el-proyecto-construido-en-android/);
});

test('editing a story preserves, reorders and removes existing photos without replacing the whole gallery', () => {
  const admin = readFileSync('js/admin.js', 'utf8');
  const html = readFileSync('admin/index.html', 'utf8');
  const worker = readFileSync('src/index.js', 'utf8');
  assert.match(html, /las fotos existentes se conservan/i);
  assert.match(admin, /selected=\(p\.images\|\|\[\]\)\.map/);
  assert.match(admin, /entry\.existing/);
  assert.match(admin, /image_manifest/);
  assert.match(admin, /selected\.length/);
  assert.match(worker, /image_manifest/);
  assert.match(worker, /UPDATE post_images SET alt_en = \?, alt_es = \?, sort_order = \?/);
  assert.match(worker, /DELETE FROM post_images WHERE id = \? AND post_id = \?/);
  assert.match(worker, /imageManifest\.length > 4/);
});


test('bilingual practical explainers are interactive without JavaScript and avoid outcome promises', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  for (const html of [en, es]) {
    assert.equal((html.match(/class="need-explainer"/g) || []).length, 2);
    assert.equal((html.match(/<details class="need-explainer">/g) || []).length, 2);
    assert.match(html, /These examples are not forecasts, supplier quotes or guarantees|Estos ejemplos no son pronósticos, presupuestos de proveedores ni garantías/i);
    assert.match(html, /contact me before|hablar conmigo antes/i);
  }
  assert.match(en, /Build a workable computer setup/);
  assert.match(es, /Crear un entorno viable para desarrollar software/);
  assert.match(en, /Solar and connectivity/);
  assert.match(es, /carga solar compatible/);
});

test('bilingual homepage tells the bold, voluntary story without hiding ordinary needs', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  const enHero = en.slice(en.indexOf('<header class="help-hero">'), en.indexOf('</header>'));
  const esHero = es.slice(es.indexOf('<header class="help-hero">'), es.indexOf('</header>'));
  assert.match(enHero, /I'm 36. I'd like a better life. Is that too much to ask?/);
  assert.match(enHero, /I want more than just getting through the day: better conditions/i);
  assert.match(esHero, /Tengo 36 años\. Quiero vivir mejor\. ¿Es mucho pedir\?/);
  assert.match(esHero, /quiero algo más que llegar al final del día: mejores condiciones/i);
  assert.match(en, /electricity that stays on/i);
  assert.match(es, /electricidad que no se vaya/i);
  assert.match(en, /A modest home of my own/i);
  assert.match(es, /Una vivienda modesta propia/i);
  assert.match(en, /A small starter fund to try a business/i);
  assert.match(es, /Un pequeño fondo para probar un negocio/i);
  const knowledge = JSON.parse(readFileSync('data/companion-knowledge.json', 'utf8'));
  assert.doesNotMatch(knowledge.answers.en.story, /vibecoder/i);
  assert.doesNotMatch(knowledge.answers.es.story, /vibecoder/i);
});

test('bilingual story explains Cuba-specific access barriers without making them the whole story', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  assert.match(en, /id="story-chapter-6"/);
  assert.match(en, /online stores and AI\/developer services restrict Cuban residents or addresses/);
  assert.match(en, /a VPN does not change those eligibility rules/);
  assert.match(es, /id="historia-chapter-6"/);
  assert.match(es, /tiendas en línea y servicios de IA\/desarrollo restringen a residentes o direcciones cubanas/);
  assert.match(es, /una VPN no cambia esas reglas de elegibilidad/);
});

test('machine-readable public facts include the real needs and only approved payment routes', () => {
  const llms = readFileSync('llms.txt', 'utf8');
  assert.match(llms, /Rainer directly asks for money for food and daily expenses, clothes and shoes, a suitable laptop, reliable electricity\/solar power, internet\/data, and a motorina/i);
  assert.match(llms, /Bitcoin \(BTC\): native Bitcoin network only/);
  assert.match(llms, /USDT\): BNB Smart Chain \(BEP-20\) only/);
  assert.doesNotMatch(llms, /USDC/);
  assert.match(llms, /not a registered charity/);
});

test('Companion offers a deterministic ways-to-participate path in both languages', () => {
  const core = readFileSync('src/companion-core.mjs', 'utf8');
  const ui = readFileSync('js/companion.js', 'utf8');
  const knowledge = JSON.parse(readFileSync('data/companion-knowledge.json', 'utf8'));
  assert.match(core, /ways: \[\["help", "\/ways-to-help"/);
  assert.match(ui, /kind === 'ways'/);
  assert.match(ui, /Ways to take part/);
  assert.match(ui, /Formas de participar/);
  assert.ok(knowledge.answers.en.ways);
  assert.ok(knowledge.answers.es.ways);
});


test('temporary holiday food appeal is absent from both public homepages', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  for (const html of [en, es]) {
    assert.doesNotMatch(html, /data-seasonal-campaign="holiday-2026"/);
    assert.doesNotMatch(html, /fried egg|huevo frito|Christmas Eve|Nochebuena/i);
  }
});

test('bilingual public pages accurately state that no computer is currently owned', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  const enHelp = readFileSync('ways-to-help.html', 'utf8');
  const esHelp = readFileSync('es/como-ayudar.html', 'utf8');
  const knowledge = JSON.parse(readFileSync('data/companion-knowledge.json', 'utf8'));
  const llms = readFileSync('llms.txt', 'utf8');
  assert.match(en, /Android phone/);
  assert.match(en, /I do not own a laptop or desktop/);
  assert.match(es, /móvil Android/i);
  assert.match(es, /no tengo laptop ni computadora de escritorio/);
  assert.match(en, /I do not currently own a computer/);
  assert.match(es, /Actualmente no tengo laptop ni computadora de escritorio/i);
  assert.doesNotMatch([en, es, enHelp, esHelp, llms, JSON.stringify(knowledge)].join('\n'), /HP laptop|existing HP laptop|has an HP laptop|ya tengo una laptop/i);
  assert.match(knowledge.profile.conditions_note, /does not own a laptop or desktop computer/i);
  assert.match(knowledge.answers.es.story, /no tiene laptop ni computadora de escritorio propia/);
  assert.match(llms, /does not currently own a laptop or desktop computer/);
});

test('bilingual story chapters are scannable, illustrated and preserve the real documentary photo gallery', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  const css = readFileSync('design-2026.css', 'utf8');
  for (const [html, prefix] of [[en, 'story'], [es, 'historia']]) {
    assert.equal(html.split('class="life-card').length - 1, 6);
    assert.equal(html.split('class="story-chapter story-chapter-fold').length - 1, 6);
    assert.equal((html.match(/class="story-chapter-visual(?:\s[^"]*)?"/g) || []).length, 6);
    assert.ok(html.includes('<details class="story-chapter story-chapter-fold" id="' + prefix + '-chapter-1" open>'));
    for (let chapter = 1; chapter <= 6; chapter += 1) {
      assert.ok(html.includes('id="' + prefix + '-chapter-' + chapter + '"'));
      assert.ok(html.includes('href="#' + prefix + '-chapter-' + chapter + '"'));
    }
    const hs = html.indexOf('<header class="help-hero">');
    const he = html.indexOf('</header>', hs);
    const hero = html.slice(hs, he);
    assert.ok(hero.includes('/assets/photos/03-paint-shirt.jpg'));
    assert.match(hero, /Portrait of Rainer alone|Retrato de Rainer solo/i);
    for (const photo of ['01-stone-floor.jpg','02-interior-scaffold.jpg','05-phone.jpg','06-brigade-lunch.jpg','07-family.jpg','08-portrait-gallery.jpg']) {
      assert.ok(html.includes('/assets/photos/' + photo));
    }
  }
  assert.ok(css.includes('scroll-snap-type:x mandatory'));
  assert.ok(css.includes('story-chapter-fold'));
  assert.ok(css.includes('@media(max-width:680px)'));
});

test('bilingual help pages contain one authoritative Open Graph type, title and description', () => {
  for (const path of ['ways-to-help.html', 'es/como-ayudar.html']) {
    const html = readFileSync(path, 'utf8');
    for (const field of ['type', 'title', 'description']) {
      assert.equal((html.match(new RegExp('property="og:' + field + '"', 'g')) || []).length, 1, path + ' og:' + field);
    }
  }
});


test('Companion handoff, consent and opportunity intake are explicit and bilingual', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  const knowledge = JSON.parse(readFileSync('data/companion-knowledge.json', 'utf8'));
  const companion = readFileSync('js/companion.js', 'utf8');
  assert.match(en, /fi-checkbox-progress_updates/);
  assert.match(es, /fi-checkbox-progress_updates/);
  assert.match(en, /occasional email updates/);
  assert.match(es, /novedades ocasionales/);
  assert.match(en, /Job, collaboration or professional opportunity/);
  assert.match(es, /Trabajo, colaboración u oportunidad profesional/);
  assert.ok(knowledge.answers.en.opportunity);
  assert.ok(knowledge.answers.es.opportunity);
  assert.match(companion, /Offer work or an opportunity/);
  assert.match(companion, /Ofrecer trabajo u oportunidad/);
  assert.match(companion, /does not own a laptop or desktop computer/);
});

test('Cuba geography stays in factual story text but the inaccurate schematic map is not rendered', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  assert.doesNotMatch(en, /06-cuba-island-map\.svg/);
  assert.doesNotMatch(es, /06-cuba-island-map-es\.svg/);
  assert.match(en, /Isla de la Juventud/);
  assert.match(es, /Isla de la Juventud/);
  assert.match(en, /additional transport connection/);
  assert.match(es, /conexión de transporte adicional/);
});

test('C6 and C10 private append-only records are tested and owner-only controls exist', () => {
  const migration = readFileSync('migrations/0004_companion_evidence_outcomes.sql', 'utf8');
  const evidence = readFileSync('src/companion-evidence.mjs', 'utf8');
  const worker = readFileSync('src/index.js', 'utf8');
  const admin = readFileSync('admin/index.html', 'utf8');
  const adminJs = readFileSync('js/admin.js', 'utf8');
  assert.match(migration, /CREATE TABLE IF NOT EXISTS pc_owner_evidence/);
  assert.match(migration, /CREATE TABLE IF NOT EXISTS pc_outcome_events/);
  assert.match(migration, /append-only/);
  assert.match(evidence, /validateEvidenceInput/);
  assert.match(evidence, /validateOutcomeInput/);
  assert.match(worker, /\/admin\/api\/evidence/);
  assert.match(worker, /\/admin\/api\/outcomes/);
  assert.match(worker, /consent_scope='companion_public'/);
  assert.match(admin, /owner-memory-panel/);
  assert.match(admin, /outcome-learning-panel/);
  assert.match(adminJs, /loadEvidence/);
  assert.match(adminJs, /loadOutcomes/);
});


test('home, everyday needs and a possible business remain honest personal ambitions', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  const llms = readFileSync('llms.txt', 'utf8');
  const knowledge = JSON.parse(readFileSync('data/companion-knowledge.json', 'utf8'));
  assert.match(en, /I want a modest home of my own/i);
  assert.match(es, /Quiero una vivienda modesta propia/i);
  assert.match(en, /food, clothes and shoes/i);
  assert.match(es, /comida, ropa y zapatos/i);
  assert.match(en, /A small starter fund to try a business/i);
  assert.match(es, /Un pequeño fondo para probar un negocio/i);
  assert.doesNotMatch(en + es + llms + JSON.stringify(knowledge), /US\$7,000|7\.000–10\.000 USD|US\$20,000|20\.000 USD/);
  assert.match(knowledge.answers.en.story, /wants a better life/i);
  assert.match(knowledge.answers.es.story, /quiere vivir mejor/i);
  assert.match(llms, /not a fixed-cost campaign/i);
});

test('Paintcoder 2026 design system removes orange across legacy, Companion and new styles', () => {
  const css = readFileSync('design-2026.css', 'utf8');
  const legacy = readFileSync('style.css', 'utf8');
  const companion = readFileSync('assets/companion.css', 'utf8');
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  for (const sheet of [css, legacy, companion]) {
    assert.doesNotMatch(sheet, /#e56b4f|#b94f35|#995239|#c84f36|#a9422c|#b96a19|#fff0df|#fff1e8/i);
  }
  assert.match(css, /--terra:#245bff/);
  assert.match(css, /--gold:#d9ff59/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(en, /design-2026\.css/);
  assert.match(es, /design-2026\.css/);
});



test('homepage visuals keep Android truth and label future laptop equipment as illustrative', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  const css = readFileSync('design-2026.css', 'utf8');
  for (const html of [en, es]) {
    assert.equal((html.match(/class="need-visual(?:\s[^"]*)?"/g) || []).length, 6);
    assert.equal((html.match(/class="story-chapter-visual(?:\s[^"]*)?"/g) || []).length, 6);
    assert.equal((html.match(/phone-reality-visual/g) || []).length, 0);
    assert.equal(html.split('class="life-card').length - 1, 6);
    const generated = html.split('<img').slice(1).map(tag => tag.slice(0, tag.indexOf('>'))).filter(tag => tag.includes('cdn.leonardo.ai'));
    assert.equal(generated.length, 11);
    assert.equal((html.match(/cdn\.leonardo\.ai/g) || []).length, 11);
    for (const image of generated) assert.ok(/illustrative|ilustrativ/i.test(image), 'Approved concept visuals must be labelled illustrative');
    const imageTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
    const laptopConcepts = imageTags.filter((image) => /laptop workspace|espacio de trabajo.*laptop/i.test(image));
    assert.equal(laptopConcepts.length, 2);
    assert.ok(laptopConcepts.every((image) => /illustrative|ilustrativa/i.test(image)));
    assert.match(html, /Android phone|móvil Android/i);
  }
  assert.ok(css.includes('.need-visual'));
  assert.ok(css.includes('.story-chapter-visual'));
  assert.ok(css.includes('.phone-reality-visual'));
});



test('mobile navigation wraps and approved Leonardo artwork remains in the bilingual homepage', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  const css = readFileSync('style.css', 'utf8');
  const designCss = readFileSync('design-2026.css', 'utf8');
  for (const html of [en, es]) {
    assert.equal((html.match(/cdn\.leonardo\.ai/g) || []).length, 11);
    assert.match(html, /laptop workspace|espacio de trabajo.*laptop/i);
    assert.ok(!html.includes('1f1f8d13-0de3-6bc0-866d-20e106734625'));
  }
  assert.match(css, /@media\(max-width:680px\)\{[\s\S]*?\.site-nav\{[^}]*flex-wrap:wrap/);
  assert.match(css, /\.nav-links\{flex-wrap:wrap/);
  assert.match(css, /overflow-wrap:anywhere/);
  assert.ok(!css.includes('cdn.jsdelivr.net'));
  assert.match(designCss, /overflow-wrap:anywhere/);
});

test('the owner is introduced with a clear solo portrait and the long-term home goal is visible before the story chapters', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  for (const [html, phrase] of [[en, 'a modest home of my own'], [es, 'una vivienda modesta propia']]) {
    assert.ok(html.includes('/assets/photos/03-paint-shirt.jpg'));
    assert.match(html, /class="hero-portrait"/);
    assert.match(html, /Portrait of Rainer alone|Retrato de Rainer solo/i);
    assert.ok(html.includes(phrase));
    assert.equal((html.match(/assets\/photos\/03-paint-shirt\.jpg/g) || []).length, 1);
    assert.equal((html.match(/class="life-card/g) || []).length, 6);
  }
});

test('internal public pages load the shared 2026 design system', () => {
  for (const path of ['wall.html', 'log.html', 'ways-to-help.html', 'es/novedades.html', 'es/transparencia.html', 'es/como-ayudar.html']) {
    const html = readFileSync(path, 'utf8');
    assert.match(html, /href="\/design-2026\.css"/, path + ' must load the current design system');
    assert.match(html, /theme-color" content="#f4f7ff"/, path + ' must use the current theme color');
  }
});

test('approved Leonardo concept images have visible illustrative labels in both languages', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  const css = readFileSync('design-2026.css', 'utf8');
  assert.equal((en.match(/class="illustrative-image-label"/g) || []).length, 11);
  assert.equal((es.match(/class="illustrative-image-label"/g) || []).length, 11);
  assert.equal((en.match(/<figcaption class="illustrative-image-label">Illustrative image<\/figcaption>/g) || []).length, 11);
  assert.equal((es.match(/<figcaption class="illustrative-image-label">Imagen ilustrativa<\/figcaption>/g) || []).length, 11);
  assert.match(css, /\.illustrative-image-label\{[^}]*background:#edf2ff[^}]*color:#1742a5/);
});


test('bilingual homepage hero is concise and the portrait/reality cards have compact responsive layouts', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  const css = readFileSync('design-2026.css', 'utf8');
  const enDeck = en.match(/class="hero-deck">([\s\S]*?)<\/p>/)?.[1] || '';
  const esDeck = es.match(/class="hero-deck">([\s\S]*?)<\/p>/)?.[1] || '';
  assert.ok(enDeck.length < 650);
  assert.ok(esDeck.length < 650);
  assert.match(en, /<h1>I'm 36. I'd like a better life. Is that too much to ask\?<\/h1>/);
  assert.match(es, /<h1>Tengo 36 años\. Quiero vivir mejor\. ¿Es mucho pedir\?<\/h1>/);
  assert.match(enDeck, /build software from an Android phone/i);
  assert.match(esDeck, /desarrollo software desde un móvil Android/i);
  assert.doesNotMatch(enDeck + esDeck, /tablet|computadora de escritorio/i);
  assert.match(css, /@media\(min-width:981px\)/);
  assert.match(css, /\.support-first \.hero-visual\{grid-template-columns:minmax\(0,1fr\) minmax\(0,1fr\)/);
  assert.match(css, /\.support-first \.reality-card\{grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(css, /\.support-first \.reality-card>\.small\{display:none\}/);
});


test('Spanish homepage and help navigation stays on Spanish routes', () => {
  const home = readFileSync('es/index.html', 'utf8');
  const help = readFileSync('es/como-ayudar.html', 'utf8');
  for (const href of ['/es/como-ayudar', '/es/novedades', '/es/transparencia']) assert.ok(home.includes('href="' + href + '"'));
  assert.match(home, /id="money-options"/);
  for (const wrong of ['href="/ways-to-help"', 'href="/wall"', 'href="/log"']) assert.ok(!home.includes(wrong));
  assert.ok(help.includes('href="/es/#contacto"'));
  assert.ok(help.includes('href="/es/transparencia"'));
  assert.ok(help.includes('href="/ways-to-help" hreflang="en"'));
  assert.ok(!help.includes('href="/es/#contact"'));
});


test('homepage retains the approved Leonardo concept illustrations for practical needs', () => {
  for (const path of ['index.html', 'es/index.html']) {
    const html = readFileSync(path, 'utf8');
    assert.equal((html.match(/cdn\.leonardo\.ai/g) || []).length, 11);
    assert.match(html, /portable backup power station and solar panel|estación portátil de energía y un panel solar/i);
    assert.match(html, /laptop workspace|espacio de trabajo.*laptop/i);
    assert.match(html, /Illustrative image|Imagen ilustrativa|ilustrativa/i);
    assert.doesNotMatch(html, /tablet/i);
  }
});


test('bilingual needs keep everyday essentials clear and the solar energy system unified', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  const enHelp = readFileSync('ways-to-help.html', 'utf8');
  const esHelp = readFileSync('es/como-ayudar.html', 'utf8');
  assert.doesNotMatch(en + es, /headphones|audífonos/i);
  assert.match(en, /Integrated solar energy system/);
  assert.match(es, /Sistema integrado de energía solar/);
  assert.match(enHelp, /integrated power-and-solar system/);
  assert.match(esHelp, /sistema integrado de energía y paneles solares/);
  assert.match(enHelp, /can be bought as a bundle or separately/);
  assert.match(esHelp, /pueden comprarse en un paquete o por separado/i);
  assert.doesNotMatch(en + es, /<h3>Solar panel<\/h3>|<h3>Panel solar<\/h3>/);
});

test('public housing story does not publish unverified price estimates or market comparisons', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  const llms = readFileSync('llms.txt', 'utf8');
  assert.doesNotMatch(en + es + llms, /US\$7,000–\$10,000|7\.000–10\.000 USD|US\$20,000|20\.000 USD/);
  assert.doesNotMatch(en + es + llms, /November 2026|noviembre de 2026|409,400|662,124|409\.400|662\.124/);
});

test('larger personal ambitions remain explicitly exploratory and uncosted', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  assert.match(readFileSync('ways-to-help.html', 'utf8'), /US\$5,000–10,000/);
  assert.match(readFileSync('es/como-ayudar.html', 'utf8'), /US\$5\.000–10\.000/);
  assert.match(readFileSync('ways-to-help.html', 'utf8'), /not a verified budget or a guaranteed outcome/i);
  assert.match(readFileSync('es/como-ayudar.html', 'utf8'), /no un presupuesto verificado ni un resultado garantizado/i);

});

test('bilingual support-note pages explain that entries are optional', () => {
  const en = readFileSync('log.html', 'utf8');
  const es = readFileSync('es/transparencia.html', 'utf8');
  assert.match(en, /No optional support note has been published/);
  assert.match(en, /No optional expense note has been published/);
  assert.match(es, /Todavía no hay notas voluntarias de apoyo publicadas/);
  assert.match(es, /Todavía no hay notas voluntarias de gastos publicadas/);
  assert.match(en, /no fixed schedule/i);
  assert.match(es, /no tienen un calendario fijo/i);
});

test('contact form confirmation does not promise a reply', () => {
  const script = readFileSync('js/contact.js', 'utf8');
  assert.match(script, /may reply when conditions allow/i);
  assert.match(script, /puedo responder cuando las condiciones lo permitan/i);
  assert.doesNotMatch(script, /I will reply personally|Te responderé personalmente/i);
});

test('contact copy explains that a reply may be delayed or may not arrive', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  assert.match(en, /Power cuts, intermittent internet and limited mobile data/);
  assert.match(en, /I may reply when I can/);
  assert.match(es, /apagones, la conexión intermitente y los datos móviles limitados/);
  assert.match(es, /Puedo responder cuando me sea posible/);
});

test('all static public pages have unique IDs and every same-page anchor resolves', () => {
  for (const path of ['index.html', 'es/index.html', 'ways-to-help.html', 'es/como-ayudar.html', 'wall.html', 'es/novedades.html', 'log.html', 'es/transparencia.html']) {
    const html = readFileSync(path, 'utf8');
    const allIds = ids(html);
    assert.equal(new Set(allIds).size, allIds.length, path + ' contains duplicate IDs');
    const anchors = [...html.matchAll(/href="#([^\"]+)"/g)].map((match) => match[1]);
    for (const anchor of anchors) assert.ok(allIds.includes(anchor), path + ' has a broken #' + anchor + ' link');
  }
});


test('AI discovery guidance is available while crawler privacy choices remain explicit', () => {
  const llms = readFileSync('llms.txt', 'utf8');
  const robots = readFileSync('robots.txt', 'utf8');
  assert.match(llms, /United States, Canada, the United Kingdom, Australia and Europe broadly/);
  assert.match(llms, /Asian countries and all other regions remain welcome/);
  assert.match(llms, /not a registered charity/);
  assert.match(llms, /Ways to help/);
  assert.match(llms, /Transparency/);
  assert.ok(robots.includes('User-agent: *'));
  assert.ok(robots.includes('Allow: /'));
  assert.ok(robots.includes('Disallow: /admin/'));
  assert.ok(robots.includes('Disallow: /admin/api/'));
  for (const blockedAgent of ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot']) {
    assert.ok(!robots.includes('User-agent: ' + blockedAgent), blockedAgent + ' must not be blocked');
  }
  for (const allowedAgent of ['OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User']) {
    assert.ok(!robots.includes('User-agent: ' + allowedAgent), allowedAgent + ' must inherit the public allow policy');
  }
});


test('privacy-conscious conversion tracking is wired only to approved actions and routes', () => {
  const worker = readFileSync('src/index.js', 'utf8');
  const script = readFileSync('js/analytics-events.js', 'utf8');
  const migration = readFileSync('migrations/0006_expand_conversion_event_coverage.sql', 'utf8');
  for (const path of ['index.html', 'es/index.html', 'ways-to-help.html', 'es/como-ayudar.html']) {
    assert.ok(readFileSync(path, 'utf8').includes('/js/analytics-events.js'));
  }
  for (const event of ['help_cta', 'contact_click', 'payment_options_click', 'wallet_copy']) {
    assert.ok(script.includes(event));
    assert.ok(worker.includes(event));
    assert.ok(migration.includes(event));
  }
  assert.ok(worker.includes('contact_form_success'));
  assert.ok(migration.includes('contact_form_success'));
  assert.ok(script.includes('contact_form_success'));
  assert.ok(script.includes("form.id==='contact-form'"));
  assert.ok(script.includes("var allowed=['help_cta','contact_click','payment_options_click','wallet_copy','contact_form_success']"));
  assert.ok(!script.includes('share_click'));
  assert.ok(worker.includes('[data-share-tools] button,[data-share-tools] a'));
  assert.ok(worker.includes('event:"share_click"'));
  assert.ok(migration.includes('share_click'));
  assert.ok(worker.includes('sameOrigin(request)'));
  assert.ok(worker.includes("rateLimit(env, request, 'comment_rate_limits', 60, 600, 'analytics-events')"));
  assert.ok(migration.includes('source_host'));
  assert.ok(migration.includes('country_code'));
  assert.ok(migration.includes('INSERT INTO pc_conversion_events_new'));
  assert.ok(migration.includes('FROM pc_conversion_events;'));
  assert.ok(!migration.includes('page_path TEXT NOT NULL CHECK'));
  assert.ok(!script.includes('document.cookie'));
  assert.ok(!script.includes('navigator.userAgent'));
  assert.ok(!migration.includes('email TEXT'));
  assert.ok(!migration.includes('ip_address TEXT'));
  assert.ok(!migration.includes('user_agent TEXT'));
});

test('Worker-served home and editorial pages stay synchronized with canonical HTML files', () => {
  const moduleSource = readFileSync('src/paintcoder-pages.mjs', 'utf8');
  const worker = readFileSync('src/index.js', 'utf8');
  const pages = [
    ['PAINTCODER_HOME_EN', 'index.html'],
    ['PAINTCODER_HOME_ES', 'es/index.html'],
    ['ANDROID_PROJECT_EN', 'the-android-built-project.html'],
    ['ANDROID_PROJECT_ES', 'es/el-proyecto-construido-en-android.html']
  ];
  for (const [exportName, filePath] of pages) {
    const canonicalHtml = readFileSync(filePath, 'utf8');
    assert.ok(moduleSource.includes('export const ' + exportName + ' = ' + JSON.stringify(canonicalHtml) + ';'), exportName + ' must match ' + filePath);
    assert.ok(worker.includes(exportName), 'Worker must serve ' + exportName);
  }
});


test('English and Spanish homepages lead with the direct practical support request', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  assert.ok(en.includes("I'm 36. I'd like a better life. Is that too much to ask?"));
  assert.ok(en.includes('Even a small contribution can help with food or an everyday expense today'));
  assert.ok(en.includes('direct-support-panel'));
  assert.ok(en.includes('Copy BTC address'));
  assert.ok(en.includes('Copy USDT address'));
  assert.ok(en.includes('Bitcoin network · Native BTC'));
  assert.ok(en.includes('BNB Smart Chain · BEP-20'));
  assert.ok(es.includes('Tengo 36 años. Quiero vivir mejor. ¿Es mucho pedir?'));
  assert.ok(es.includes('Incluso una aportación pequeña puede ayudar hoy con comida u otro gasto cotidiano'));
  assert.ok(es.includes('direct-support-panel'));
  assert.ok(es.includes('Copiar dirección BTC'));
  assert.ok(es.includes('Copiar dirección USDT'));
  assert.ok(es.includes('Red Bitcoin · BTC nativo'));
  assert.ok(es.includes('BNB Smart Chain · BEP-20'));
});


test('English and Spanish help pages lead with a direct practical support request', () => {
  const en = readFileSync('ways-to-help.html', 'utf8');
  const es = readFileSync('es/como-ayudar.html', 'utf8');
  assert.ok(en.includes("I'm 36. I'd like a better life. Here's how you can help."));
  assert.ok(en.includes('A small contribution can help with food or an everyday expense today.'));
  assert.ok(en.includes('US$5,000–10,000'));
  assert.ok(en.includes('href="#money-options"'));
  assert.ok(es.includes('Tengo 36 años. Quiero vivir mejor. Así puedes ayudar.'));
  assert.ok(es.includes('Una pequeña aportación puede servirme hoy para comida u otro gasto cotidiano.'));
  assert.ok(es.includes('US$5.000–10.000'));
  assert.ok(es.includes('href="#money-options"'));
  assert.ok(en.includes('id="money-options"'));
  assert.ok(es.includes('id="money-options"'));
});


test('public Android-built story does not pitch paid Google Places/Maps APIs', () => {
  const en = readFileSync('the-android-built-project.html', 'utf8');
  const es = readFileSync('es/el-proyecto-construido-en-android.html', 'utf8');
  assert.doesNotMatch(en, /Google Places|Google Maps|my cousin/i);
  assert.doesNotMatch(es, /Google Places|Google Maps|mi primo/i);
  assert.match(en, /free and open data sources/i);
  assert.match(es, /fuentes de datos libres y abiertas/i);
});


test('Android-built story metadata makes the practical support request discoverable', () => {
  const en = readFileSync('the-android-built-project.html', 'utf8');
  const es = readFileSync('es/el-proyecto-construido-en-android.html', 'utf8');
  assert.match(en, /asks directly for practical help to live better/i);
  assert.match(es, /pide ayuda práctica para vivir mejor/i);
});


test('navigation uses accessible labels and the story uses visual reading cards in both languages', () => {
  const enHome = readFileSync('index.html', 'utf8');
  const esHome = readFileSync('es/index.html', 'utf8');
  const enStory = readFileSync('the-android-built-project.html', 'utf8');
  const esStory = readFileSync('es/el-proyecto-construido-en-android.html', 'utf8');
  const css = readFileSync('design-2026.css', 'utf8');
  assert.match(enHome, /nav class="site-nav" aria-label="Main navigation"/);
  assert.match(esHome, /nav class="site-nav" aria-label="Navegación principal"/);
  assert.match(enStory, /class="editorial-grid"/);
  assert.match(esStory, /class="editorial-grid"/);
  assert.match(enStory, /No paying customers yet/);
  assert.match(esStory, /Sin clientes de pago todavía/);
  assert.match(css, /mobile horizontal chip rail/);
  assert.match(css, /\.editorial-card/);
});

test('deployed HTML includes responsive pill navigation and editorial cards', () => {
  const enHome = readFileSync('index.html', 'utf8');
  const esHome = readFileSync('es/index.html', 'utf8');
  const enStory = readFileSync('the-android-built-project.html', 'utf8');
  const esStory = readFileSync('es/el-proyecto-construido-en-android.html', 'utf8');
  assert.match(enHome, /id="paintcoder-mobile-navigation-and-editorial"/);
  assert.match(esHome, /id="paintcoder-mobile-navigation-and-editorial"/);
  assert.match(enStory, /class="editorial-grid"/);
  assert.match(esStory, /class="editorial-grid"/);
  assert.match(enStory, /No paying customers yet/);
  assert.match(esStory, /Sin clientes de pago todavía/);
  assert.match(enStory, /id="paintcoder-mobile-navigation-and-editorial"/);
  assert.match(esStory, /id="paintcoder-mobile-navigation-and-editorial"/);
});

test('share controls appear on both homepages and both Android-built story pages', () => {
  const files = ['index.html', 'es/index.html', 'the-android-built-project.html', 'es/el-proyecto-construido-en-android.html'];
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    assert.match(html, /data-share-native/);
    assert.match(html, /data-share-copy/);
    assert.match(html, /data-share-network="whatsapp"/);
    assert.match(html, /data-share-network="facebook"/);
    assert.match(html, /data-share-network="telegram"/);
    assert.match(html, /aria-live="polite"/);
  }
  const module = readFileSync('src/paintcoder-pages.mjs', 'utf8');
  assert.match(module, /data-share-native/);
  assert.match(module, /data-share-copy/);
});


test('bilingual homepage offers a direct contact action from the first screen', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  assert.match(en, /href="#contact">Message me directly<\/a>/);
  assert.match(es, /href="#contacto">Escríbeme directamente<\/a>/);
  assert.match(en, /connectivity is not always reliable/);
  assert.match(es, /no siempre puedo conectarme con regularidad/);
  assert.doesNotMatch(en, /Power cuts and connectivity can delay or prevent a response/);
  assert.doesNotMatch(es, /los apagones y la conexión pueden retrasar o impedir una respuesta/);
});

test('conversion tracking includes direct email, Telegram and WhatsApp contact links', () => {
  const tracking = readFileSync('js/analytics-events.js', 'utf8');
  assert.match(tracking, /href\.indexOf\('#contacto'\)/);
  assert.match(tracking, /mailto:/);
  assert.ok(tracking.includes('t\\.me'));
  assert.ok(tracking.includes('wa\\.me'));
  assert.ok(readFileSync('src/index.js', 'utf8').includes("'share_click'"));
});


test('generated homepage module exactly mirrors canonical HTML', async () => {
  const { PAINTCODER_HOME_EN, PAINTCODER_HOME_ES, ANDROID_PROJECT_EN, ANDROID_PROJECT_ES } = await import('../src/paintcoder-pages.mjs');
  assert.equal(PAINTCODER_HOME_EN, readFileSync('index.html', 'utf8'));
  assert.equal(PAINTCODER_HOME_ES, readFileSync('es/index.html', 'utf8'));
  assert.equal(ANDROID_PROJECT_EN, readFileSync('the-android-built-project.html', 'utf8'));
  assert.equal(ANDROID_PROJECT_ES, readFileSync('es/el-proyecto-construido-en-android.html', 'utf8'));
});


test('personal support is framed as a voluntary gift, not an investment or obligation', () => {
  const en = readFileSync('ways-to-help.html', 'utf8');
  const es = readFileSync('es/como-ayudar.html', 'utf8');
  assert.ok(en.includes('id="personal-gift"'));
  assert.ok(en.includes('not a loan, investment or purchase of a promised result'));
  assert.ok(en.includes('not a reporting schedule or a condition of your help'));
  assert.ok(es.includes('id="regalo-personal"'));
  assert.ok(es.includes('no un préstamo, una inversión ni la compra de un resultado prometido'));
  assert.ok(es.includes('No es un calendario de informes ni una condición de tu ayuda'));
});


test('homepage welcomes voluntary gift support in both languages without repeating legal disclaimers', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  assert.ok(en.includes('A little help is still help.'));
  assert.ok(en.includes('href="/ways-to-help#personal-gift"'));
  assert.ok(es.includes('Una pequeña ayuda también es ayuda.'));
  assert.ok(es.includes('href="/es/como-ayudar#regalo-personal"'));
  assert.ok(en.includes('basic personal items and dental care'));
  assert.ok(es.includes('artículos personales básicos y atención dental'));
  assert.doesNotMatch(en + es, /not a registered charity|not tax-deductible|no es una organización benéfica registrada|no son deducibles de impuestos/i);
  assert.ok(en.includes('full terms of this personal support request'));
  assert.ok(es.includes('condiciones completas de esta petición personal'));
});

test('Android-built stories keep personal details factual without using dental hardship as an emotional appeal', () => {
  const en = readFileSync('the-android-built-project.html', 'utf8');
  const es = readFileSync('es/el-proyecto-construido-en-android.html', 'utf8');
  assert.doesNotMatch(en, /very few teeth/i);
  assert.doesNotMatch(es, /muy pocos dientes/i);
  assert.ok(en.includes('full terms of this personal support request') && en.includes('href="/ways-to-help#personal-gift"'));
  assert.ok(es.includes('condiciones completas de esta petición personal') && es.includes('href="/es/como-ayudar#regalo-personal"'));
});

test('Worker Static Assets config contains only the canonical transparency route', () => {
  const config = JSON.parse(readFileSync('wrangler.jsonc', 'utf8'));
  const routes = config.assets.run_worker_first;
  assert.ok(routes.includes('/log'));
  assert.ok(routes.includes('/log.html'));
  assert.ok(!routes.includes('/transparency'));
  assert.ok(!routes.includes('/transparency.html'));
});


test('optional-notes pages link to the complete support terms instead of repeating the legal disclaimer', () => {
  const en = readFileSync('log.html', 'utf8');
  const es = readFileSync('es/transparencia.html', 'utf8');
  assert.ok(en.includes('href="/ways-to-help#personal-gift"'));
  assert.ok(es.includes('href="/es/como-ayudar#regalo-personal"'));
  assert.doesNotMatch(en, /not a registered charity|not tax-deductible/i);
  assert.doesNotMatch(es, /no es una organización benéfica registrada|no son deducibles de impuestos/i);
});

test('detailed help pages include dental care as a practical everyday need', () => {
  const en = readFileSync('ways-to-help.html', 'utf8');
  const es = readFileSync('es/como-ayudar.html', 'utf8');
  assert.ok(en.includes('personal essentials and dental care'));
  assert.ok(es.includes('artículos personales o atención dental'));
});


test('complete personal-support terms are centralized on the help pages', () => {
  const enHome = readFileSync('index.html', 'utf8');
  const esHome = readFileSync('es/index.html', 'utf8');
  const enStory = readFileSync('the-android-built-project.html', 'utf8');
  const esStory = readFileSync('es/el-proyecto-construido-en-android.html', 'utf8');
  const enHelp = readFileSync('ways-to-help.html', 'utf8');
  const esHelp = readFileSync('es/como-ayudar.html', 'utf8');
  assert.doesNotMatch(enHome + enStory, /My priorities may change|I decide my priorities|not a registered charity|not tax-deductible/i);
  assert.doesNotMatch(esHome + esStory, /Mis prioridades pueden cambiar|Yo decido mis prioridades|no es una organización benéfica registrada|no son deducibles de impuestos/i);
  assert.ok(enHome.includes('href="/ways-to-help#personal-gift"'));
  assert.ok(esHome.includes('href="/es/como-ayudar#regalo-personal"'));
  assert.ok(enStory.includes('href="/ways-to-help#personal-gift"'));
  assert.ok(esStory.includes('href="/es/como-ayudar#regalo-personal"'));
  assert.ok(enHelp.includes('I will decide my priorities'));
  assert.ok(esHelp.includes('Yo decido mis prioridades'));
  assert.ok(enHelp.includes('not a loan, investment or purchase of a promised result'));
  assert.ok(esHelp.includes('no un préstamo, una inversión ni la compra de un resultado prometido'));
  assert.ok(enHelp.includes('See the personal-gift section above for the full terms'));
  assert.ok(esHelp.includes('Consulta la sección del regalo personal de arriba para conocer las condiciones completas'));
});

test('bilingual homepage uses the age-and-better-life positioning while keeping small help meaningful', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  assert.match(en, /I'm 36\. I'd like a better life\. Is that too much to ask\?/);
  assert.match(es, /Tengo 36 años\. Quiero vivir mejor\. ¿Es mucho pedir\?/);
  assert.match(en, /Even a small contribution can help with food or an everyday expense today/);
  assert.match(es, /Incluso una aportación pequeña puede ayudar hoy con comida u otro gasto cotidiano/);
  assert.match(en, /A little help is still help/);
  assert.match(es, /Una pequeña ayuda también es ayuda/);
  assert.match(en, /I paint houses to cover daily expenses/);
  assert.match(es, /Pinto casas para cubrir los gastos diarios/);
});
