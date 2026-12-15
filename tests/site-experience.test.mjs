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
  test(`${page.language} homepage exposes the three experience paths`, () => {
    const html = readFileSync(page.path, 'utf8');
    assert.match(html, new RegExp(`href="#${page.story}"`));
    assert.match(html, new RegExp(`href="#${page.journey}"`));
    assert.match(html, new RegExp(`href="#${page.needs}"`));
    assert.match(html, /experience-path-card/g);
    const storySlug = page.language === 'es' ? 'historia' : 'story';
    for (let chapter = 1; chapter <= 5; chapter += 1) {
      assert.match(html, new RegExp('href="#' + storySlug + '-chapter-' + chapter + '"'));
      assert.match(html, new RegExp('id="' + storySlug + '-chapter-' + chapter + '"'));
    }
    assert.match(html, new RegExp(`id="${page.journey}"`));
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
  test(`${page.language} homepage explains the practical impact of all eight needs`, () => {
    const html = readFileSync(page.path, 'utf8');
    assert.equal((html.match(/class="need-impact"/g) || []).length, 8);
    assert.equal((html.match(/class="need-impact"><strong>/g) || []).length, 8);
  });
}

for (const page of pages) {
  test(`${page.language} homepage presents Bvelt as a separate product in production`, () => {
    const html = readFileSync(page.path, 'utf8');
    assert.match(html, /id="bvelt"/);
    assert.match(html, /href="https:\/\/bvelt\.app\//);
    assert.match(html, /target="_blank" rel="noopener noreferrer"/);
    assert.match(html, page.language === 'es' ? /EN PRODUCCIÓN/ : /IN PRODUCTION/);
    assert.match(html, page.language === 'es' ? /producto independiente de Paintcoder/ : /separate product from Paintcoder/);
    assert.match(html, page.language === 'es' ? /Hablar conmigo sobre Bvelt/ : /Talk with me about Bvelt/);
    assert.match(html, page.language === 'es' ? /Si tienes un negocio de servicios locales/ : /If you run a contracting or local service business/);
  });
}


test('homepage payment guidance matches the only published crypto routes', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  assert.match(en, /Bitcoin \(BTC\) on the Bitcoin network or USDT on BNB Smart Chain \(BEP-20\)/);
  assert.match(es, /Bitcoin \(BTC\) por la red Bitcoin o USDT por BNB Smart Chain \(BEP-20\)/);
  assert.doesNotMatch(en, /USDC/);
  assert.doesNotMatch(es, /USDC/);
  assert.match(en, /href="\/ways-to-help#money-options"/);
  assert.match(es, /href="\/es\/como-ayudar#money-options"/);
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


test('contact form separates Bvelt business inquiries from personal support messages', () => {
  const en = readFileSync('index.html', 'utf8');
  const es = readFileSync('es/index.html', 'utf8');
  assert.ok(en.includes('<option value="Bvelt business inquiry">Bvelt — business inquiry</option>'));
  assert.ok(es.includes('<option value="Consulta sobre Bvelt">Consulta sobre Bvelt / negocio</option>'));
  assert.equal((en.match(/id="contact-form"/g) || []).length, 1);
  assert.equal((es.match(/id="contact-form"/g) || []).length, 1);
  assert.ok(en.includes('action="https://forminit.com/f/ujh1gi1e8xa"'));
  assert.ok(es.includes('action="https://forminit.com/f/ujh1gi1e8xa"'));
});


test('private admin contact workflow keeps its JavaScript settings controls present', () => {
  const html = readFileSync('admin/index.html', 'utf8');
  const admin = readFileSync('js/admin.js', 'utf8');
  for (const id of ['whatsapp', 'telegram', 'email', 'settings-form']) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.match(html, /id="whatsapp" name="whatsapp"/);
  assert.match(admin, /\\$\\('whatsapp'\\)\\.value/);
});

test('private inbox guidance documents manual replies and internal follow-up', () => {
  const html = readFileSync('admin/index.html', 'utf8');
  const docs = readFileSync('docs/CONTACT_SETUP.md', 'utf8');
  assert.match(html, /bandeja privada de Forminit/);
  assert.match(html, /No se publica nada automáticamente/);
  assert.match(html, /notas privadas/);
  assert.match(docs, /in_progress/);
  assert.match(docs, /Bvelt business inquiry/);
  assert.match(docs, /Replies are manual/);
});
