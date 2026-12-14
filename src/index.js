const JSON_HEADERS = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
const MAX_IMAGE_BYTES = 1800000;
const SESSION_SECONDS = 7 * 24 * 60 * 60;
function json(data, status, extra) { return new Response(JSON.stringify(data), { status: status || 200, headers: Object.assign({}, JSON_HEADERS, extra || {}) }); }
function html(value) { return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
function paragraphs(value) { return String(value || '').split(/\n{2,}/).map(function (p) { return '<p>' + html(p).replace(/\n/g, '<br>') + '</p>'; }).join(''); }
function slugify(value) { return String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70) || 'story'; }
function randomId() { return crypto.randomUUID().replace(/-/g, ''); }
function base64url(bytes) { var s = ''; for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, ''); }
function fromBase64url(value) { var s = value.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var raw = atob(s), out = new Uint8Array(raw.length); for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i); return out; }
async function hmac(secret, value) { var key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']); return new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value))); }
async function secretValue(env, key) { var row = await env.DB.prepare('SELECT value FROM pc_setup WHERE key = ?').bind(key).first(); return row && row.value ? row.value : ''; }
async function sha256hex(value) { var bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))); var out = ''; for (var i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, '0'); return out; }
async function passwordHash(password, saltText) { var salt = fromBase64url(saltText); var key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']); var bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: salt, iterations: 210000, hash: 'SHA-256' }, key, 256)); return 'pbkdf2-sha256$210000
function constantTimeEqual(a, b) { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; var diff = 0; for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i); return diff === 0; }
function cookie(request, name) { var raw = request.headers.get('Cookie') || ''; var parts = raw.split(';'); for (var i = 0; i < parts.length; i++) { var p = parts[i].trim(); if (p.indexOf(name + '=') === 0) return p.slice(name.length + 1); } return ''; }
function sameOrigin(request) { var origin = request.headers.get('Origin'); return !!origin && origin === new URL(request.url).origin; }
async function verifyAdmin(request, env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) return false; var token = cookie(request, 'pc_admin'); var split = token.split('.'); if (split.length !== 2) return false; try { var payload = new TextDecoder().decode(fromBase64url(split[0])); var data = JSON.parse(payload); if (!data.exp || data.exp < Math.floor(Date.now() / 1000)) return false; var expected = base64url(await hmac(sessionSecret, split[0])); return constantTimeEqual(expected, split[1]); } catch (_) { return false; } }
function sessionCookie(token) { return 'pc_admin=' + token + '; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=' + SESSION_SECONDS; }
async function issueSession(env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) throw new Error('Admin session secret is not configured'); var payload = base64url(new TextEncoder().encode(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS }))); return payload + '.' + base64url(await hmac(sessionSecret, payload)); }
function ipAddress(request) { return request.headers.get('CF-Connecting-IP') || 'unknown'; }
async function ipKey(env, request, prefix) { var secret = await secretValue(env, 'rate_key') || await secretValue(env, 'sess_key') || 'paintcoder-rate-limit-v1'; return base64url(await hmac(secret, prefix + ':' + ipAddress(request))); }
async function rateLimit(env, request, table, maxHits, windowSeconds) {
  var key = await ipKey(env, request, table), now = Math.floor(Date.now() / 1000);
  var row = await env.DB.prepare('SELECT hits, window_started_at FROM ' + table + ' WHERE ip_hash = ?').bind(key).first();
  if (row && now - row.window_started_at < windowSeconds && row.hits >= maxHits) return false;
  if (!row || now - row.window_started_at >= windowSeconds) await env.DB.prepare('INSERT INTO ' + table + ' (ip_hash, window_started_at, hits) VALUES (?, ?, 1) ON CONFLICT(ip_hash) DO UPDATE SET window_started_at = excluded.window_started_at, hits = 1').bind(key, now).run();
  else await env.DB.prepare('UPDATE ' + table + ' SET hits = hits + 1 WHERE ip_hash = ?').bind(key).run();
  return true;
}
async function publicSettings(env) {
  var rows = await env.DB.prepare("SELECT key, value FROM site_settings WHERE key IN ('contact_whatsapp','contact_telegram','contact_email')").all(), values = {};
  (rows.results || []).forEach(function (r) { values[r.key] = r.value; });
  return { whatsapp: values.contact_whatsapp || '', telegram: values.contact_telegram || '', email: values.contact_email || '' };
}
async function postList(env, limit) {
  var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.excerpt_en,p.excerpt_es,p.category,p.published_at,(SELECT i.id FROM post_images i WHERE i.post_id=p.id ORDER BY i.sort_order LIMIT 1) AS cover_image_id,(SELECT COUNT(*) FROM post_images i2 WHERE i2.post_id=p.id) AS image_count FROM posts p WHERE p.status='published' ORDER BY p.published_at DESC LIMIT ?").bind(limit || 50).all();
  return rows.results || [];
}
async function getPost(env, slug) {
  var post = await env.DB.prepare("SELECT * FROM posts WHERE slug = ? AND status = 'published'").bind(slug).first();
  if (!post) return null;
  var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(post.id).all();
  var comments = await env.DB.prepare("SELECT c.id,c.display_name,c.message,c.created_at,r.message AS reply_text,r.created_at AS replied_at FROM comments c LEFT JOIN comment_replies r ON r.comment_id=c.id WHERE c.post_id = ? AND c.status = 'approved' ORDER BY c.created_at ASC LIMIT 100").bind(post.id).all();
  post.images = images.results || []; post.comments = comments.results || [];
  return post;
}
function contactLinks(settings, lang) {
  var items = [];
  if (settings.whatsapp) items.push('<a class="contact-link" href="https://wa.me/' + html(settings.whatsapp.replace(/\D/g, '')) + '" target="_blank" rel="noopener">WhatsApp</a>');
  if (settings.telegram) items.push('<a class="contact-link" href="' + html(settings.telegram) + '" target="_blank" rel="noopener">Telegram</a>');
  if (settings.email) items.push('<a class="contact-link" href="mailto:' + html(settings.email) + '">Email</a>');
  return items.length ? items.join('') : '<span class="muted">' + (lang === 'es' ? 'Añade tus vías directas desde el panel privado.' : 'Add your direct contact links from the private panel.') + '</span>';
}
async function renderPost(env, slug, lang) {
  var post = await getPost(env, slug);
  if (!post) return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  var isEs = lang === 'es', title = isEs ? (post.title_es || post.title_en) : post.title_en;
  var excerpt = isEs ? (post.excerpt_es || post.excerpt_en) : post.excerpt_en, body = isEs ? (post.body_es || post.body_en) : post.body_en;
  var images = post.images.map(function (img) { var alt = isEs ? (img.alt_es || img.alt_en) : (img.alt_en || img.alt_es); return '<figure><img src="/media/' + html(img.id) + '" alt="' + html(alt || title) + '" loading="lazy" decoding="async"><figcaption>' + html(alt) + '</figcaption></figure>'; }).join('');
  var comments = post.comments.map(function (c) { var reply = c.reply_text ? '<div class="comment-reply"><b>' + (isEs ? 'Respuesta de Rainer' : 'Reply from Rainer') + '</b>' + (c.replied_at ? '<time datetime="' + html(c.replied_at) + '">' + html(c.replied_at.slice(0, 10)) + '</time>' : '') + '<p>' + html(c.reply_text).replace(/\n/g, '<br>') + '</p></div>' : ''; return '<article class="comment"><b>' + html(c.display_name) + '</b><time datetime="' + html(c.created_at) + '">' + html(c.created_at.slice(0, 10)) + '</time><p>' + html(c.message).replace(/\n/g, '<br>') + '</p>' + reply + '</article>'; }).join('');
  var path = (isEs ? '/es/posts/' : '/posts/') + post.slug, description = excerpt || title, pageTitle = title + ' — Paintcoder', alternatePath = (isEs ? '/posts/' : '/es/posts/') + post.slug, journalPath = isEs ? '/es/novedades.html' : '/wall.html';
  var copy = isEs ? { back: 'Volver a las novedades', conversation: 'Conversación', form: 'Deja un comentario', name: 'Tu nombre', message: 'Comentario', submit: 'Enviar para revisión', note: 'Los comentarios se revisan antes de aparecer públicamente.', empty: 'Todavía no hay comentarios publicados.', home: 'Inicio', journal: 'Novedades' } : { back: 'Back to updates', conversation: 'Conversation', form: 'Leave a comment', name: 'Your name', message: 'Comment', submit: 'Send for review', note: 'Comments are reviewed before they appear publicly.', empty: 'No comments have been published yet.', home: 'Home', journal: 'Updates' };
  var structured = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description: description, datePublished: post.published_at, dateModified: post.updated_at, mainEntityOfPage: 'https://paintcoder.raybg.workers.dev' + path, author: { '@type': 'Person', name: 'Rainer' }, image: post.images.map(function (i) { return 'https://paintcoder.raybg.workers.dev/media/' + i.id; }) }).replace(/</g, '\\u003c');
  var settings = await publicSettings(env);
  var page = '<!doctype html><html lang="' + (isEs ? 'es' : 'en') + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + html(pageTitle) + '</title><meta name="description" content="' + html(description) + '"><link rel="canonical" href="https://paintcoder.raybg.workers.dev' + path + '"><link rel="alternate" hreflang="' + (isEs ? 'en' : 'es') + '" href="https://paintcoder.raybg.workers.dev' + alternatePath + '"><meta property="og:type" content="article"><meta property="og:site_name" content="Paintcoder"><meta property="og:title" content="' + html(pageTitle) + '"><meta property="og:description" content="' + html(description) + '"><meta name="theme-color" content="#F6F3EC"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">' + structured + '</script></head><body><div class="site-shell support-first"><nav class="site-nav"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="nav-links"><a href="' + (isEs ? '/es/' : '/') + '">' + copy.home + '</a><a href="' + (isEs ? '/es/como-ayudar.html' : '/ways-to-help.html') + '">' + (isEs ? 'Cómo ayudar' : 'Ways to help') + '</a><a href="' + journalPath + '">' + copy.journal + '</a><a href="' + (isEs ? '/posts/' + post.slug : '/es/posts/' + post.slug) + '" hreflang="' + (isEs ? 'en' : 'es') + '">' + (isEs ? 'English' : 'Español') + '</a></div></nav><main class="article-main"><a class="back-link" href="' + journalPath + '">← ' + copy.back + '</a><p class="eyebrow">' + html(post.category) + ' · ' + html((post.published_at || '').slice(0, 10)) + '</p><h1 class="article-title">' + html(title) + '</h1><p class="article-deck">' + html(description) + '</p><div class="article-body">' + images + paragraphs(body) + '</div><section class="comments-section"><h2>' + copy.conversation + '</h2><div id="comments-list">' + (comments || '<p class="muted">' + copy.empty + '</p>') + '</div><form id="comment-form" class="comment-form" data-slug="' + html(post.slug) + '"><h3>' + copy.form + '</h3><label>' + copy.name + '<input name="name" maxlength="60" required></label><label>' + copy.message + '<textarea name="message" maxlength="1200" required></textarea></label><label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><button class="button" type="submit">' + copy.submit + '</button><p id="comment-status" class="muted" role="status">' + copy.note + '</p></form></section></main><footer class="site-footer"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="contact-links">' + contactLinks(settings, lang) + '</div><p>© Paintcoder · ' + (isEs ? 'Petición personal de apoyo y registro transparente.' : 'A personal support request and transparency record.') + '</p></footer></div><script src="/js/post.js" defer></script><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"e5ce9297b1714a8cab73292cdc87c9bb"}\'></script></body></html>';
  return new Response(page, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=60' } });
}
async function setupAdmin(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  if (await secretValue(env, 'pw_hash')) return json({ error: 'Admin setup has already been completed' }, 409);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var supplied = String(body.setup_token || ''), expected = await secretValue(env, 'setup_key');
  if (!expected || !constantTimeEqual(supplied, expected)) return json({ error: 'Invalid one-time setup key' }, 403);
  var password = String(body.password || '');
  if (password.length < 24 || password.length > 160) return json({ error: 'Use a password with at least 24 characters.' }, 400);
  var saltBytes = crypto.getRandomValues(new Uint8Array(16)), sessionBytes = crypto.getRandomValues(new Uint8Array(32)), rateBytes = crypto.getRandomValues(new Uint8Array(32));
  var salt = base64url(saltBytes), session = base64url(sessionBytes), rate = base64url(rateBytes), hash = await passwordHash(password, salt);
  await env.DB.batch([
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_hash',hash),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_salt',salt),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('sess_key',session),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('rate_key',rate),
    env.DB.prepare("DELETE FROM pc_setup WHERE key = 'setup_key'")
  ]);
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function login(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  var storedHash = await secretValue(env, 'pw_hash'), salt = await secretValue(env, 'pw_salt');
  if (!storedHash || !salt || !await secretValue(env, 'sess_key')) return json({ error: 'Admin access is not configured yet' }, 503);
  if (!await rateLimit(env, request, 'admin_login_attempts', 10, 900)) return json({ error: 'Too many attempts. Try again later.' }, 429);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var password = String(body.password || ''), validPassword = await verifyPassword(password, storedHash, salt);
  if (!validPassword) return json({ error: 'Incorrect password' }, 401);
  if (storedHash.indexOf('pbkdf2-sha256
  var key = await ipKey(env, request, 'admin_login_attempts');
  await env.DB.prepare('DELETE FROM admin_login_attempts WHERE ip_hash = ?').bind(key).run();
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function adminApi(request, env, url) {
  var path = url.pathname;
  if (path === '/admin/api/status' && request.method === 'GET') return json({ setup_required: !(await secretValue(env, 'pw_hash')) });
  if (path === '/admin/api/setup' && request.method === 'POST') return setupAdmin(request, env);
  if (path === '/admin/api/login' && request.method === 'POST') return login(request, env);
  if (path === '/admin/api/logout' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
    return json({ ok: true }, 200, { 'Set-Cookie': 'pc_admin=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0' });
  }
  if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
  if (path === '/admin/api/me' && request.method === 'GET') return json({ ok: true });
  if (path === '/admin/api/posts' && request.method === 'GET') {
    var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.category,p.status,p.published_at,p.updated_at,(SELECT COUNT(*) FROM post_images i WHERE i.post_id=p.id) AS image_count FROM posts p ORDER BY p.updated_at DESC LIMIT 100").all();
    return json({ posts: rows.results || [] });
  }
  if (path === '/admin/api/posts' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var form = await request.formData();
    var titleEn = String(form.get('title_en') || '').trim(), titleEs = String(form.get('title_es') || '').trim();
    var bodyEn = String(form.get('body_en') || '').trim(), bodyEs = String(form.get('body_es') || '').trim();
    var id = String(form.get('id') || '').trim() || randomId(), category = String(form.get('category') || 'journal').trim().slice(0, 40) || 'journal';
    var status = form.get('status') === 'published' ? 'published' : 'draft';
    if (!titleEn || !bodyEn) return json({ error: 'English title and body are required' }, 400);
    if (titleEn.length > 140 || titleEs.length > 140 || bodyEn.length > 20000 || bodyEs.length > 20000) return json({ error: 'Text is too long' }, 400);
    var slug = slugify(form.get('slug') || titleEn), existing = await env.DB.prepare('SELECT id,published_at FROM posts WHERE id = ?').bind(id).first();
    var collision = await env.DB.prepare('SELECT id FROM posts WHERE slug = ? AND id != ?').bind(slug, id).first();
    if (collision) slug = slug + '-' + id.slice(0, 6);
    var now = new Date().toISOString(), publishedAt = status === 'published' ? ((existing && existing.published_at) || now) : null;
    var excerptEn = String(form.get('excerpt_en') || '').trim().slice(0, 280), excerptEs = String(form.get('excerpt_es') || '').trim().slice(0, 280);
    var statements = [];
    if (existing) statements.push(env.DB.prepare('UPDATE posts SET slug=?,title_en=?,title_es=?,excerpt_en=?,excerpt_es=?,body_en=?,body_es=?,category=?,status=?,published_at=?,updated_at=? WHERE id=?').bind(slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,id));
    else statements.push(env.DB.prepare('INSERT INTO posts (id,slug,title_en,title_es,excerpt_en,excerpt_es,body_en,body_es,category,status,published_at,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(id,slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,now));
    var files = form.getAll('photos').filter(function (f) { return f && typeof f.arrayBuffer === 'function' && f.size > 0; }).slice(0, 4);
    if (files.length) {
      for (var i = 0; i < files.length; i++) if (!/^image\/(jpeg|webp|png)$/.test(files[i].type) || files[i].size > MAX_IMAGE_BYTES) return json({ error: 'Each photo must be JPEG, WebP or PNG under 1.8 MB after compression' }, 413);
      statements.push(env.DB.prepare('DELETE FROM post_images WHERE post_id = ?').bind(id));
      for (var j = 0; j < files.length; j++) {
        var file = files[j], bytes = new Uint8Array(await file.arrayBuffer());
        statements.push(env.DB.prepare('INSERT INTO post_images (id,post_id,mime_type,alt_en,alt_es,data,size_bytes,sort_order,created_at) VALUES (?,?,?,?,?,?,?,?,?)').bind(randomId(),id,file.type,String(form.get('alt_en') || '').slice(0,180),String(form.get('alt_es') || '').slice(0,180),bytes,bytes.byteLength,j,now));
      }
    }
    await env.DB.batch(statements);
    return json({ ok: true, id: id, slug: slug, status: status });
  }
  var postMatch = path.match(/^\/admin\/api\/posts\/([A-Za-z0-9_-]+)$/);
  if (postMatch && request.method === 'GET') {
    var detail = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(postMatch[1]).first();
    if (!detail) return json({ error: 'Not found' }, 404);
    var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(postMatch[1]).all();
    detail.images = images.results || [];
    return json({ post: detail });
  }
  if (postMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(postMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/comments' && request.method === 'GET') {
    var statusFilter = url.searchParams.get('status') || 'pending';
    if (!['pending','approved','hidden','all'].includes(statusFilter)) statusFilter = 'pending';
    var sql = 'SELECT c.id,c.display_name,c.message,c.status,c.created_at,r.message AS reply_text,r.created_at AS replied_at,p.title_en,p.slug FROM comments c JOIN posts p ON p.id=c.post_id LEFT JOIN comment_replies r ON r.comment_id=c.id';
    if (statusFilter !== 'all') sql += ' WHERE c.status = ?';
    sql += ' ORDER BY c.created_at DESC LIMIT 100';
    var comments = statusFilter === 'all' ? await env.DB.prepare(sql).all() : await env.DB.prepare(sql).bind(statusFilter).all();
    return json({ comments: comments.results || [] });
  }
  var commentMatch = path.match(/^\/admin\/api\/comments\/([a-f0-9]+)$/);
  if (commentMatch && request.method === 'PATCH') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var change; try { change = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (typeof change.reply_text === 'string') {
      var replyText = change.reply_text.trim();
      if (replyText.length > 1500) return json({ error: 'Reply is too long (maximum 1,500 characters).' }, 400);
      if (replyText) {
        var replyNow = new Date().toISOString();
        await env.DB.prepare('INSERT INTO comment_replies (id,comment_id,message,created_at) VALUES (?,?,?,?) ON CONFLICT(comment_id) DO UPDATE SET message=excluded.message,created_at=excluded.created_at').bind(randomId(),commentMatch[1],replyText,replyNow).run();
      } else {
        await env.DB.prepare('DELETE FROM comment_replies WHERE comment_id=?').bind(commentMatch[1]).run();
      }
      return json({ ok: true });
    }
    if (!['pending','approved','hidden'].includes(change.status)) return json({ error: 'Invalid status' }, 400);
    await env.DB.prepare('UPDATE comments SET status=?,moderated_at=? WHERE id=?').bind(change.status,new Date().toISOString(),commentMatch[1]).run();
    return json({ ok: true });
  }
  if (commentMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM comments WHERE id = ?').bind(commentMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/settings' && request.method === 'GET') return json(await publicSettings(env));
  if (path === '/admin/api/settings' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var values; try { values = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    var whatsapp = String(values.whatsapp || '').replace(/[^\d]/g, '').slice(0, 18), telegramRaw = String(values.telegram || '').trim(), telegram = '';
    if (telegramRaw) {
      if (/^https:\/\/t\.me\/[A-Za-z0-9_]{5,32}\/?$/.test(telegramRaw)) telegram = telegramRaw.replace(/\/$/, '');
      else if (/^[A-Za-z0-9_]{5,32}$/.test(telegramRaw)) telegram = 'https://t.me/' + telegramRaw;
      else return json({ error: 'Enter a Telegram username or https://t.me link' }, 400);
    }
    var email = String(values.email || '').trim().slice(0, 160);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Enter a valid email address' }, 400);
    var now = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_whatsapp',whatsapp,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_telegram',telegram,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_email',email,now)
    ]);
    return json({ ok: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function publicApi(request, env, url) {
  if (url.pathname === '/api/posts' && request.method === 'GET') return json({ posts: await postList(env, 50) }, 200, { 'Cache-Control': 'public, max-age=60' });
  if (url.pathname === '/api/settings' && request.method === 'GET') return json(await publicSettings(env), 200, { 'Cache-Control': 'public, max-age=300' });
  var match = url.pathname.match(/^\/api\/posts\/([a-z0-9-]+)$/);
  if (match && request.method === 'GET') { var post = await getPost(env, match[1]); return post ? json({ post: post }, 200, { 'Cache-Control': 'public, max-age=60' }) : json({ error: 'Not found' }, 404); }
  if (url.pathname === '/api/comments' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (String(body.website || '').trim()) return json({ ok: true });
    var name = String(body.name || '').trim().slice(0, 60), message = String(body.message || '').trim(), slug = slugify(body.slug || '');
    if (!name || message.length < 3 || message.length > 1200) return json({ error: 'Check your name and comment (3–1,200 characters).' }, 400);
    if (!await rateLimit(env, request, 'comment_rate_limits', 3, 600)) return json({ error: 'Please wait before sending another comment.' }, 429);
    var post = await env.DB.prepare("SELECT id FROM posts WHERE slug=? AND status='published'").bind(slug).first();
    if (!post) return json({ error: 'Post not found' }, 404);
    await env.DB.prepare('INSERT INTO comments (id,post_id,display_name,message,status,ip_hash,created_at) VALUES (?,?,?,?,?,?,?)').bind(randomId(),post.id,name,message,'pending',await ipKey(env,request,'comments'),new Date().toISOString()).run();
    return json({ ok: true, pending: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function media(env, id) {
  var row = await env.DB.prepare('SELECT mime_type,data,size_bytes FROM post_images WHERE id=?').bind(id).first();
  if (!row) return new Response('Not found', { status: 404 });
  return new Response(row.data, { headers: { 'Content-Type': row.mime_type, 'Content-Length': String(row.size_bytes), 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}

async function renderSitemap(env) {
  var posts = await postList(env, 1000);
  var base = 'https://paintcoder.raybg.workers.dev';
  var urls = [
    '<url><loc>' + base + '/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/es/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/wall.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/es/novedades.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/ways-to-help.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/es/como-ayudar.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/log.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>',
    '<url><loc>' + base + '/es/transparencia.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>'
  ];
  posts.forEach(function (post) {
    urls.push('<url><loc>' + base + '/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
    urls.push('<url><loc>' + base + '/es/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
  });
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' + urls.join('') + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
}

export default {
  async fetch(request, env) {
    var url = new URL(request.url);
    try {
      if (request.method === 'GET' && url.pathname === '/support.html') return Response.redirect(new URL('/ways-to-help.html', url), 301);
      if (request.method === 'GET' && url.pathname === '/es/apoyar.html') return Response.redirect(new URL('/es/como-ayudar.html', url), 301);
      if (url.pathname === '/sitemap.xml' && request.method === 'GET') return await renderSitemap(env);
      if (url.pathname.startsWith('/admin/api/')) return await adminApi(request, env, url);
      if (url.pathname.startsWith('/api/')) return await publicApi(request, env, url);
      var mediaMatch = url.pathname.match(/^\/media\/([a-f0-9]+)$/);
      if (mediaMatch && request.method === 'GET') return await media(env, mediaMatch[1]);
      var postMatch = url.pathname.match(/^\/(?:es\/)?posts\/([a-z0-9-]+)\/?$/);
      if (postMatch && request.method === 'GET') return await renderPost(env, postMatch[1], url.pathname.startsWith('/es/') ? 'es' : 'en');
      return env.ASSETS.fetch(request);
    } catch (error) {
      console.error('Paintcoder request failed:', error && error.stack ? error.stack : error);
      if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin/api/')) return json({ error: 'The request could not be completed. Please try again.' }, 500);
      return new Response('Something went wrong. Please try again.', { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  }
};
 + saltText + '
function constantTimeEqual(a, b) { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; var diff = 0; for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i); return diff === 0; }
function cookie(request, name) { var raw = request.headers.get('Cookie') || ''; var parts = raw.split(';'); for (var i = 0; i < parts.length; i++) { var p = parts[i].trim(); if (p.indexOf(name + '=') === 0) return p.slice(name.length + 1); } return ''; }
function sameOrigin(request) { var origin = request.headers.get('Origin'); return !!origin && origin === new URL(request.url).origin; }
async function verifyAdmin(request, env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) return false; var token = cookie(request, 'pc_admin'); var split = token.split('.'); if (split.length !== 2) return false; try { var payload = new TextDecoder().decode(fromBase64url(split[0])); var data = JSON.parse(payload); if (!data.exp || data.exp < Math.floor(Date.now() / 1000)) return false; var expected = base64url(await hmac(sessionSecret, split[0])); return constantTimeEqual(expected, split[1]); } catch (_) { return false; } }
function sessionCookie(token) { return 'pc_admin=' + token + '; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=' + SESSION_SECONDS; }
async function issueSession(env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) throw new Error('Admin session secret is not configured'); var payload = base64url(new TextEncoder().encode(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS }))); return payload + '.' + base64url(await hmac(sessionSecret, payload)); }
function ipAddress(request) { return request.headers.get('CF-Connecting-IP') || 'unknown'; }
async function ipKey(env, request, prefix) { var secret = await secretValue(env, 'rate_key') || await secretValue(env, 'sess_key') || 'paintcoder-rate-limit-v1'; return base64url(await hmac(secret, prefix + ':' + ipAddress(request))); }
async function rateLimit(env, request, table, maxHits, windowSeconds) {
  var key = await ipKey(env, request, table), now = Math.floor(Date.now() / 1000);
  var row = await env.DB.prepare('SELECT hits, window_started_at FROM ' + table + ' WHERE ip_hash = ?').bind(key).first();
  if (row && now - row.window_started_at < windowSeconds && row.hits >= maxHits) return false;
  if (!row || now - row.window_started_at >= windowSeconds) await env.DB.prepare('INSERT INTO ' + table + ' (ip_hash, window_started_at, hits) VALUES (?, ?, 1) ON CONFLICT(ip_hash) DO UPDATE SET window_started_at = excluded.window_started_at, hits = 1').bind(key, now).run();
  else await env.DB.prepare('UPDATE ' + table + ' SET hits = hits + 1 WHERE ip_hash = ?').bind(key).run();
  return true;
}
async function publicSettings(env) {
  var rows = await env.DB.prepare("SELECT key, value FROM site_settings WHERE key IN ('contact_whatsapp','contact_telegram','contact_email')").all(), values = {};
  (rows.results || []).forEach(function (r) { values[r.key] = r.value; });
  return { whatsapp: values.contact_whatsapp || '', telegram: values.contact_telegram || '', email: values.contact_email || '' };
}
async function postList(env, limit) {
  var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.excerpt_en,p.excerpt_es,p.category,p.published_at,(SELECT i.id FROM post_images i WHERE i.post_id=p.id ORDER BY i.sort_order LIMIT 1) AS cover_image_id,(SELECT COUNT(*) FROM post_images i2 WHERE i2.post_id=p.id) AS image_count FROM posts p WHERE p.status='published' ORDER BY p.published_at DESC LIMIT ?").bind(limit || 50).all();
  return rows.results || [];
}
async function getPost(env, slug) {
  var post = await env.DB.prepare("SELECT * FROM posts WHERE slug = ? AND status = 'published'").bind(slug).first();
  if (!post) return null;
  var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(post.id).all();
  var comments = await env.DB.prepare("SELECT c.id,c.display_name,c.message,c.created_at,r.message AS reply_text,r.created_at AS replied_at FROM comments c LEFT JOIN comment_replies r ON r.comment_id=c.id WHERE c.post_id = ? AND c.status = 'approved' ORDER BY c.created_at ASC LIMIT 100").bind(post.id).all();
  post.images = images.results || []; post.comments = comments.results || [];
  return post;
}
function contactLinks(settings, lang) {
  var items = [];
  if (settings.whatsapp) items.push('<a class="contact-link" href="https://wa.me/' + html(settings.whatsapp.replace(/\D/g, '')) + '" target="_blank" rel="noopener">WhatsApp</a>');
  if (settings.telegram) items.push('<a class="contact-link" href="' + html(settings.telegram) + '" target="_blank" rel="noopener">Telegram</a>');
  if (settings.email) items.push('<a class="contact-link" href="mailto:' + html(settings.email) + '">Email</a>');
  return items.length ? items.join('') : '<span class="muted">' + (lang === 'es' ? 'Añade tus vías directas desde el panel privado.' : 'Add your direct contact links from the private panel.') + '</span>';
}
async function renderPost(env, slug, lang) {
  var post = await getPost(env, slug);
  if (!post) return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  var isEs = lang === 'es', title = isEs ? (post.title_es || post.title_en) : post.title_en;
  var excerpt = isEs ? (post.excerpt_es || post.excerpt_en) : post.excerpt_en, body = isEs ? (post.body_es || post.body_en) : post.body_en;
  var images = post.images.map(function (img) { var alt = isEs ? (img.alt_es || img.alt_en) : (img.alt_en || img.alt_es); return '<figure><img src="/media/' + html(img.id) + '" alt="' + html(alt || title) + '" loading="lazy" decoding="async"><figcaption>' + html(alt) + '</figcaption></figure>'; }).join('');
  var comments = post.comments.map(function (c) { var reply = c.reply_text ? '<div class="comment-reply"><b>' + (isEs ? 'Respuesta de Rainer' : 'Reply from Rainer') + '</b>' + (c.replied_at ? '<time datetime="' + html(c.replied_at) + '">' + html(c.replied_at.slice(0, 10)) + '</time>' : '') + '<p>' + html(c.reply_text).replace(/\n/g, '<br>') + '</p></div>' : ''; return '<article class="comment"><b>' + html(c.display_name) + '</b><time datetime="' + html(c.created_at) + '">' + html(c.created_at.slice(0, 10)) + '</time><p>' + html(c.message).replace(/\n/g, '<br>') + '</p>' + reply + '</article>'; }).join('');
  var path = (isEs ? '/es/posts/' : '/posts/') + post.slug, description = excerpt || title, pageTitle = title + ' — Paintcoder', alternatePath = (isEs ? '/posts/' : '/es/posts/') + post.slug, journalPath = isEs ? '/es/novedades.html' : '/wall.html';
  var copy = isEs ? { back: 'Volver a las novedades', conversation: 'Conversación', form: 'Deja un comentario', name: 'Tu nombre', message: 'Comentario', submit: 'Enviar para revisión', note: 'Los comentarios se revisan antes de aparecer públicamente.', empty: 'Todavía no hay comentarios publicados.', home: 'Inicio', journal: 'Novedades' } : { back: 'Back to updates', conversation: 'Conversation', form: 'Leave a comment', name: 'Your name', message: 'Comment', submit: 'Send for review', note: 'Comments are reviewed before they appear publicly.', empty: 'No comments have been published yet.', home: 'Home', journal: 'Updates' };
  var structured = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description: description, datePublished: post.published_at, dateModified: post.updated_at, mainEntityOfPage: 'https://paintcoder.raybg.workers.dev' + path, author: { '@type': 'Person', name: 'Rainer' }, image: post.images.map(function (i) { return 'https://paintcoder.raybg.workers.dev/media/' + i.id; }) }).replace(/</g, '\\u003c');
  var settings = await publicSettings(env);
  var page = '<!doctype html><html lang="' + (isEs ? 'es' : 'en') + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + html(pageTitle) + '</title><meta name="description" content="' + html(description) + '"><link rel="canonical" href="https://paintcoder.raybg.workers.dev' + path + '"><link rel="alternate" hreflang="' + (isEs ? 'en' : 'es') + '" href="https://paintcoder.raybg.workers.dev' + alternatePath + '"><meta property="og:type" content="article"><meta property="og:site_name" content="Paintcoder"><meta property="og:title" content="' + html(pageTitle) + '"><meta property="og:description" content="' + html(description) + '"><meta name="theme-color" content="#F6F3EC"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">' + structured + '</script></head><body><div class="site-shell support-first"><nav class="site-nav"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="nav-links"><a href="' + (isEs ? '/es/' : '/') + '">' + copy.home + '</a><a href="' + (isEs ? '/es/como-ayudar.html' : '/ways-to-help.html') + '">' + (isEs ? 'Cómo ayudar' : 'Ways to help') + '</a><a href="' + journalPath + '">' + copy.journal + '</a><a href="' + (isEs ? '/posts/' + post.slug : '/es/posts/' + post.slug) + '" hreflang="' + (isEs ? 'en' : 'es') + '">' + (isEs ? 'English' : 'Español') + '</a></div></nav><main class="article-main"><a class="back-link" href="' + journalPath + '">← ' + copy.back + '</a><p class="eyebrow">' + html(post.category) + ' · ' + html((post.published_at || '').slice(0, 10)) + '</p><h1 class="article-title">' + html(title) + '</h1><p class="article-deck">' + html(description) + '</p><div class="article-body">' + images + paragraphs(body) + '</div><section class="comments-section"><h2>' + copy.conversation + '</h2><div id="comments-list">' + (comments || '<p class="muted">' + copy.empty + '</p>') + '</div><form id="comment-form" class="comment-form" data-slug="' + html(post.slug) + '"><h3>' + copy.form + '</h3><label>' + copy.name + '<input name="name" maxlength="60" required></label><label>' + copy.message + '<textarea name="message" maxlength="1200" required></textarea></label><label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><button class="button" type="submit">' + copy.submit + '</button><p id="comment-status" class="muted" role="status">' + copy.note + '</p></form></section></main><footer class="site-footer"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="contact-links">' + contactLinks(settings, lang) + '</div><p>© Paintcoder · ' + (isEs ? 'Petición personal de apoyo y registro transparente.' : 'A personal support request and transparency record.') + '</p></footer></div><script src="/js/post.js" defer></script><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"e5ce9297b1714a8cab73292cdc87c9bb"}\'></script></body></html>';
  return new Response(page, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=60' } });
}
async function setupAdmin(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  if (await secretValue(env, 'pw_hash')) return json({ error: 'Admin setup has already been completed' }, 409);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var supplied = String(body.setup_token || ''), expected = await secretValue(env, 'setup_key');
  if (!expected || !constantTimeEqual(supplied, expected)) return json({ error: 'Invalid one-time setup key' }, 403);
  var password = String(body.password || '');
  if (password.length < 24 || password.length > 160) return json({ error: 'Use a password with at least 24 characters.' }, 400);
  var saltBytes = crypto.getRandomValues(new Uint8Array(16)), sessionBytes = crypto.getRandomValues(new Uint8Array(32)), rateBytes = crypto.getRandomValues(new Uint8Array(32));
  var salt = base64url(saltBytes), session = base64url(sessionBytes), rate = base64url(rateBytes), hash = await sha256hex(salt + ':' + password);
  await env.DB.batch([
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_hash',hash),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_salt',salt),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('sess_key',session),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('rate_key',rate),
    env.DB.prepare("DELETE FROM pc_setup WHERE key = 'setup_key'")
  ]);
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function login(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  var storedHash = await secretValue(env, 'pw_hash'), salt = await secretValue(env, 'pw_salt');
  if (!storedHash || !salt || !await secretValue(env, 'sess_key')) return json({ error: 'Admin access is not configured yet' }, 503);
  if (!await rateLimit(env, request, 'admin_login_attempts', 10, 900)) return json({ error: 'Too many attempts. Try again later.' }, 429);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var candidate = await sha256hex(salt + ':' + String(body.password || ''));
  if (!constantTimeEqual(candidate, storedHash)) return json({ error: 'Incorrect password' }, 401);
  var key = await ipKey(env, request, 'admin_login_attempts');
  await env.DB.prepare('DELETE FROM admin_login_attempts WHERE ip_hash = ?').bind(key).run();
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function adminApi(request, env, url) {
  var path = url.pathname;
  if (path === '/admin/api/status' && request.method === 'GET') return json({ setup_required: !(await secretValue(env, 'pw_hash')) });
  if (path === '/admin/api/setup' && request.method === 'POST') return setupAdmin(request, env);
  if (path === '/admin/api/login' && request.method === 'POST') return login(request, env);
  if (path === '/admin/api/logout' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
    return json({ ok: true }, 200, { 'Set-Cookie': 'pc_admin=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0' });
  }
  if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
  if (path === '/admin/api/me' && request.method === 'GET') return json({ ok: true });
  if (path === '/admin/api/posts' && request.method === 'GET') {
    var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.category,p.status,p.published_at,p.updated_at,(SELECT COUNT(*) FROM post_images i WHERE i.post_id=p.id) AS image_count FROM posts p ORDER BY p.updated_at DESC LIMIT 100").all();
    return json({ posts: rows.results || [] });
  }
  if (path === '/admin/api/posts' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var form = await request.formData();
    var titleEn = String(form.get('title_en') || '').trim(), titleEs = String(form.get('title_es') || '').trim();
    var bodyEn = String(form.get('body_en') || '').trim(), bodyEs = String(form.get('body_es') || '').trim();
    var id = String(form.get('id') || '').trim() || randomId(), category = String(form.get('category') || 'journal').trim().slice(0, 40) || 'journal';
    var status = form.get('status') === 'published' ? 'published' : 'draft';
    if (!titleEn || !bodyEn) return json({ error: 'English title and body are required' }, 400);
    if (titleEn.length > 140 || titleEs.length > 140 || bodyEn.length > 20000 || bodyEs.length > 20000) return json({ error: 'Text is too long' }, 400);
    var slug = slugify(form.get('slug') || titleEn), existing = await env.DB.prepare('SELECT id,published_at FROM posts WHERE id = ?').bind(id).first();
    var collision = await env.DB.prepare('SELECT id FROM posts WHERE slug = ? AND id != ?').bind(slug, id).first();
    if (collision) slug = slug + '-' + id.slice(0, 6);
    var now = new Date().toISOString(), publishedAt = status === 'published' ? ((existing && existing.published_at) || now) : null;
    var excerptEn = String(form.get('excerpt_en') || '').trim().slice(0, 280), excerptEs = String(form.get('excerpt_es') || '').trim().slice(0, 280);
    var statements = [];
    if (existing) statements.push(env.DB.prepare('UPDATE posts SET slug=?,title_en=?,title_es=?,excerpt_en=?,excerpt_es=?,body_en=?,body_es=?,category=?,status=?,published_at=?,updated_at=? WHERE id=?').bind(slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,id));
    else statements.push(env.DB.prepare('INSERT INTO posts (id,slug,title_en,title_es,excerpt_en,excerpt_es,body_en,body_es,category,status,published_at,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(id,slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,now));
    var files = form.getAll('photos').filter(function (f) { return f && typeof f.arrayBuffer === 'function' && f.size > 0; }).slice(0, 4);
    if (files.length) {
      for (var i = 0; i < files.length; i++) if (!/^image\/(jpeg|webp|png)$/.test(files[i].type) || files[i].size > MAX_IMAGE_BYTES) return json({ error: 'Each photo must be JPEG, WebP or PNG under 1.8 MB after compression' }, 413);
      statements.push(env.DB.prepare('DELETE FROM post_images WHERE post_id = ?').bind(id));
      for (var j = 0; j < files.length; j++) {
        var file = files[j], bytes = new Uint8Array(await file.arrayBuffer());
        statements.push(env.DB.prepare('INSERT INTO post_images (id,post_id,mime_type,alt_en,alt_es,data,size_bytes,sort_order,created_at) VALUES (?,?,?,?,?,?,?,?,?)').bind(randomId(),id,file.type,String(form.get('alt_en') || '').slice(0,180),String(form.get('alt_es') || '').slice(0,180),bytes,bytes.byteLength,j,now));
      }
    }
    await env.DB.batch(statements);
    return json({ ok: true, id: id, slug: slug, status: status });
  }
  var postMatch = path.match(/^\/admin\/api\/posts\/([A-Za-z0-9_-]+)$/);
  if (postMatch && request.method === 'GET') {
    var detail = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(postMatch[1]).first();
    if (!detail) return json({ error: 'Not found' }, 404);
    var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(postMatch[1]).all();
    detail.images = images.results || [];
    return json({ post: detail });
  }
  if (postMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(postMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/comments' && request.method === 'GET') {
    var statusFilter = url.searchParams.get('status') || 'pending';
    if (!['pending','approved','hidden','all'].includes(statusFilter)) statusFilter = 'pending';
    var sql = 'SELECT c.id,c.display_name,c.message,c.status,c.created_at,r.message AS reply_text,r.created_at AS replied_at,p.title_en,p.slug FROM comments c JOIN posts p ON p.id=c.post_id LEFT JOIN comment_replies r ON r.comment_id=c.id';
    if (statusFilter !== 'all') sql += ' WHERE c.status = ?';
    sql += ' ORDER BY c.created_at DESC LIMIT 100';
    var comments = statusFilter === 'all' ? await env.DB.prepare(sql).all() : await env.DB.prepare(sql).bind(statusFilter).all();
    return json({ comments: comments.results || [] });
  }
  var commentMatch = path.match(/^\/admin\/api\/comments\/([a-f0-9]+)$/);
  if (commentMatch && request.method === 'PATCH') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var change; try { change = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (typeof change.reply_text === 'string') {
      var replyText = change.reply_text.trim();
      if (replyText.length > 1500) return json({ error: 'Reply is too long (maximum 1,500 characters).' }, 400);
      if (replyText) {
        var replyNow = new Date().toISOString();
        await env.DB.prepare('INSERT INTO comment_replies (id,comment_id,message,created_at) VALUES (?,?,?,?) ON CONFLICT(comment_id) DO UPDATE SET message=excluded.message,created_at=excluded.created_at').bind(randomId(),commentMatch[1],replyText,replyNow).run();
      } else {
        await env.DB.prepare('DELETE FROM comment_replies WHERE comment_id=?').bind(commentMatch[1]).run();
      }
      return json({ ok: true });
    }
    if (!['pending','approved','hidden'].includes(change.status)) return json({ error: 'Invalid status' }, 400);
    await env.DB.prepare('UPDATE comments SET status=?,moderated_at=? WHERE id=?').bind(change.status,new Date().toISOString(),commentMatch[1]).run();
    return json({ ok: true });
  }
  if (commentMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM comments WHERE id = ?').bind(commentMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/settings' && request.method === 'GET') return json(await publicSettings(env));
  if (path === '/admin/api/settings' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var values; try { values = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    var whatsapp = String(values.whatsapp || '').replace(/[^\d]/g, '').slice(0, 18), telegramRaw = String(values.telegram || '').trim(), telegram = '';
    if (telegramRaw) {
      if (/^https:\/\/t\.me\/[A-Za-z0-9_]{5,32}\/?$/.test(telegramRaw)) telegram = telegramRaw.replace(/\/$/, '');
      else if (/^[A-Za-z0-9_]{5,32}$/.test(telegramRaw)) telegram = 'https://t.me/' + telegramRaw;
      else return json({ error: 'Enter a Telegram username or https://t.me link' }, 400);
    }
    var email = String(values.email || '').trim().slice(0, 160);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Enter a valid email address' }, 400);
    var now = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_whatsapp',whatsapp,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_telegram',telegram,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_email',email,now)
    ]);
    return json({ ok: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function publicApi(request, env, url) {
  if (url.pathname === '/api/posts' && request.method === 'GET') return json({ posts: await postList(env, 50) }, 200, { 'Cache-Control': 'public, max-age=60' });
  if (url.pathname === '/api/settings' && request.method === 'GET') return json(await publicSettings(env), 200, { 'Cache-Control': 'public, max-age=300' });
  var match = url.pathname.match(/^\/api\/posts\/([a-z0-9-]+)$/);
  if (match && request.method === 'GET') { var post = await getPost(env, match[1]); return post ? json({ post: post }, 200, { 'Cache-Control': 'public, max-age=60' }) : json({ error: 'Not found' }, 404); }
  if (url.pathname === '/api/comments' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (String(body.website || '').trim()) return json({ ok: true });
    var name = String(body.name || '').trim().slice(0, 60), message = String(body.message || '').trim(), slug = slugify(body.slug || '');
    if (!name || message.length < 3 || message.length > 1200) return json({ error: 'Check your name and comment (3–1,200 characters).' }, 400);
    if (!await rateLimit(env, request, 'comment_rate_limits', 3, 600)) return json({ error: 'Please wait before sending another comment.' }, 429);
    var post = await env.DB.prepare("SELECT id FROM posts WHERE slug=? AND status='published'").bind(slug).first();
    if (!post) return json({ error: 'Post not found' }, 404);
    await env.DB.prepare('INSERT INTO comments (id,post_id,display_name,message,status,ip_hash,created_at) VALUES (?,?,?,?,?,?,?)').bind(randomId(),post.id,name,message,'pending',await ipKey(env,request,'comments'),new Date().toISOString()).run();
    return json({ ok: true, pending: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function media(env, id) {
  var row = await env.DB.prepare('SELECT mime_type,data,size_bytes FROM post_images WHERE id=?').bind(id).first();
  if (!row) return new Response('Not found', { status: 404 });
  return new Response(row.data, { headers: { 'Content-Type': row.mime_type, 'Content-Length': String(row.size_bytes), 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}

async function renderSitemap(env) {
  var posts = await postList(env, 1000);
  var base = 'https://paintcoder.raybg.workers.dev';
  var urls = [
    '<url><loc>' + base + '/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/es/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/wall.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/es/novedades.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/ways-to-help.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/es/como-ayudar.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/log.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>',
    '<url><loc>' + base + '/es/transparencia.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>'
  ];
  posts.forEach(function (post) {
    urls.push('<url><loc>' + base + '/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
    urls.push('<url><loc>' + base + '/es/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
  });
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' + urls.join('') + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
}

export default {
  async fetch(request, env) {
    var url = new URL(request.url);
    try {
      if (request.method === 'GET' && url.pathname === '/support.html') return Response.redirect(new URL('/ways-to-help.html', url), 301);
      if (request.method === 'GET' && url.pathname === '/es/apoyar.html') return Response.redirect(new URL('/es/como-ayudar.html', url), 301);
      if (url.pathname === '/sitemap.xml' && request.method === 'GET') return await renderSitemap(env);
      if (url.pathname.startsWith('/admin/api/')) return await adminApi(request, env, url);
      if (url.pathname.startsWith('/api/')) return await publicApi(request, env, url);
      var mediaMatch = url.pathname.match(/^\/media\/([a-f0-9]+)$/);
      if (mediaMatch && request.method === 'GET') return await media(env, mediaMatch[1]);
      var postMatch = url.pathname.match(/^\/(?:es\/)?posts\/([a-z0-9-]+)\/?$/);
      if (postMatch && request.method === 'GET') return await renderPost(env, postMatch[1], url.pathname.startsWith('/es/') ? 'es' : 'en');
      return env.ASSETS.fetch(request);
    } catch (error) {
      console.error('Paintcoder request failed:', error && error.stack ? error.stack : error);
      if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin/api/')) return json({ error: 'The request could not be completed. Please try again.' }, 500);
      return new Response('Something went wrong. Please try again.', { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  }
};
 + base64url(bits); }
async function verifyPassword(password, storedHash, legacySalt) { if (storedHash.indexOf('pbkdf2-sha256
function constantTimeEqual(a, b) { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; var diff = 0; for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i); return diff === 0; }
function cookie(request, name) { var raw = request.headers.get('Cookie') || ''; var parts = raw.split(';'); for (var i = 0; i < parts.length; i++) { var p = parts[i].trim(); if (p.indexOf(name + '=') === 0) return p.slice(name.length + 1); } return ''; }
function sameOrigin(request) { var origin = request.headers.get('Origin'); return !!origin && origin === new URL(request.url).origin; }
async function verifyAdmin(request, env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) return false; var token = cookie(request, 'pc_admin'); var split = token.split('.'); if (split.length !== 2) return false; try { var payload = new TextDecoder().decode(fromBase64url(split[0])); var data = JSON.parse(payload); if (!data.exp || data.exp < Math.floor(Date.now() / 1000)) return false; var expected = base64url(await hmac(sessionSecret, split[0])); return constantTimeEqual(expected, split[1]); } catch (_) { return false; } }
function sessionCookie(token) { return 'pc_admin=' + token + '; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=' + SESSION_SECONDS; }
async function issueSession(env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) throw new Error('Admin session secret is not configured'); var payload = base64url(new TextEncoder().encode(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS }))); return payload + '.' + base64url(await hmac(sessionSecret, payload)); }
function ipAddress(request) { return request.headers.get('CF-Connecting-IP') || 'unknown'; }
async function ipKey(env, request, prefix) { var secret = await secretValue(env, 'rate_key') || await secretValue(env, 'sess_key') || 'paintcoder-rate-limit-v1'; return base64url(await hmac(secret, prefix + ':' + ipAddress(request))); }
async function rateLimit(env, request, table, maxHits, windowSeconds) {
  var key = await ipKey(env, request, table), now = Math.floor(Date.now() / 1000);
  var row = await env.DB.prepare('SELECT hits, window_started_at FROM ' + table + ' WHERE ip_hash = ?').bind(key).first();
  if (row && now - row.window_started_at < windowSeconds && row.hits >= maxHits) return false;
  if (!row || now - row.window_started_at >= windowSeconds) await env.DB.prepare('INSERT INTO ' + table + ' (ip_hash, window_started_at, hits) VALUES (?, ?, 1) ON CONFLICT(ip_hash) DO UPDATE SET window_started_at = excluded.window_started_at, hits = 1').bind(key, now).run();
  else await env.DB.prepare('UPDATE ' + table + ' SET hits = hits + 1 WHERE ip_hash = ?').bind(key).run();
  return true;
}
async function publicSettings(env) {
  var rows = await env.DB.prepare("SELECT key, value FROM site_settings WHERE key IN ('contact_whatsapp','contact_telegram','contact_email')").all(), values = {};
  (rows.results || []).forEach(function (r) { values[r.key] = r.value; });
  return { whatsapp: values.contact_whatsapp || '', telegram: values.contact_telegram || '', email: values.contact_email || '' };
}
async function postList(env, limit) {
  var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.excerpt_en,p.excerpt_es,p.category,p.published_at,(SELECT i.id FROM post_images i WHERE i.post_id=p.id ORDER BY i.sort_order LIMIT 1) AS cover_image_id,(SELECT COUNT(*) FROM post_images i2 WHERE i2.post_id=p.id) AS image_count FROM posts p WHERE p.status='published' ORDER BY p.published_at DESC LIMIT ?").bind(limit || 50).all();
  return rows.results || [];
}
async function getPost(env, slug) {
  var post = await env.DB.prepare("SELECT * FROM posts WHERE slug = ? AND status = 'published'").bind(slug).first();
  if (!post) return null;
  var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(post.id).all();
  var comments = await env.DB.prepare("SELECT c.id,c.display_name,c.message,c.created_at,r.message AS reply_text,r.created_at AS replied_at FROM comments c LEFT JOIN comment_replies r ON r.comment_id=c.id WHERE c.post_id = ? AND c.status = 'approved' ORDER BY c.created_at ASC LIMIT 100").bind(post.id).all();
  post.images = images.results || []; post.comments = comments.results || [];
  return post;
}
function contactLinks(settings, lang) {
  var items = [];
  if (settings.whatsapp) items.push('<a class="contact-link" href="https://wa.me/' + html(settings.whatsapp.replace(/\D/g, '')) + '" target="_blank" rel="noopener">WhatsApp</a>');
  if (settings.telegram) items.push('<a class="contact-link" href="' + html(settings.telegram) + '" target="_blank" rel="noopener">Telegram</a>');
  if (settings.email) items.push('<a class="contact-link" href="mailto:' + html(settings.email) + '">Email</a>');
  return items.length ? items.join('') : '<span class="muted">' + (lang === 'es' ? 'Añade tus vías directas desde el panel privado.' : 'Add your direct contact links from the private panel.') + '</span>';
}
async function renderPost(env, slug, lang) {
  var post = await getPost(env, slug);
  if (!post) return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  var isEs = lang === 'es', title = isEs ? (post.title_es || post.title_en) : post.title_en;
  var excerpt = isEs ? (post.excerpt_es || post.excerpt_en) : post.excerpt_en, body = isEs ? (post.body_es || post.body_en) : post.body_en;
  var images = post.images.map(function (img) { var alt = isEs ? (img.alt_es || img.alt_en) : (img.alt_en || img.alt_es); return '<figure><img src="/media/' + html(img.id) + '" alt="' + html(alt || title) + '" loading="lazy" decoding="async"><figcaption>' + html(alt) + '</figcaption></figure>'; }).join('');
  var comments = post.comments.map(function (c) { var reply = c.reply_text ? '<div class="comment-reply"><b>' + (isEs ? 'Respuesta de Rainer' : 'Reply from Rainer') + '</b>' + (c.replied_at ? '<time datetime="' + html(c.replied_at) + '">' + html(c.replied_at.slice(0, 10)) + '</time>' : '') + '<p>' + html(c.reply_text).replace(/\n/g, '<br>') + '</p></div>' : ''; return '<article class="comment"><b>' + html(c.display_name) + '</b><time datetime="' + html(c.created_at) + '">' + html(c.created_at.slice(0, 10)) + '</time><p>' + html(c.message).replace(/\n/g, '<br>') + '</p>' + reply + '</article>'; }).join('');
  var path = (isEs ? '/es/posts/' : '/posts/') + post.slug, description = excerpt || title, pageTitle = title + ' — Paintcoder', alternatePath = (isEs ? '/posts/' : '/es/posts/') + post.slug, journalPath = isEs ? '/es/novedades.html' : '/wall.html';
  var copy = isEs ? { back: 'Volver a las novedades', conversation: 'Conversación', form: 'Deja un comentario', name: 'Tu nombre', message: 'Comentario', submit: 'Enviar para revisión', note: 'Los comentarios se revisan antes de aparecer públicamente.', empty: 'Todavía no hay comentarios publicados.', home: 'Inicio', journal: 'Novedades' } : { back: 'Back to updates', conversation: 'Conversation', form: 'Leave a comment', name: 'Your name', message: 'Comment', submit: 'Send for review', note: 'Comments are reviewed before they appear publicly.', empty: 'No comments have been published yet.', home: 'Home', journal: 'Updates' };
  var structured = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description: description, datePublished: post.published_at, dateModified: post.updated_at, mainEntityOfPage: 'https://paintcoder.raybg.workers.dev' + path, author: { '@type': 'Person', name: 'Rainer' }, image: post.images.map(function (i) { return 'https://paintcoder.raybg.workers.dev/media/' + i.id; }) }).replace(/</g, '\\u003c');
  var settings = await publicSettings(env);
  var page = '<!doctype html><html lang="' + (isEs ? 'es' : 'en') + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + html(pageTitle) + '</title><meta name="description" content="' + html(description) + '"><link rel="canonical" href="https://paintcoder.raybg.workers.dev' + path + '"><link rel="alternate" hreflang="' + (isEs ? 'en' : 'es') + '" href="https://paintcoder.raybg.workers.dev' + alternatePath + '"><meta property="og:type" content="article"><meta property="og:site_name" content="Paintcoder"><meta property="og:title" content="' + html(pageTitle) + '"><meta property="og:description" content="' + html(description) + '"><meta name="theme-color" content="#F6F3EC"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">' + structured + '</script></head><body><div class="site-shell support-first"><nav class="site-nav"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="nav-links"><a href="' + (isEs ? '/es/' : '/') + '">' + copy.home + '</a><a href="' + (isEs ? '/es/como-ayudar.html' : '/ways-to-help.html') + '">' + (isEs ? 'Cómo ayudar' : 'Ways to help') + '</a><a href="' + journalPath + '">' + copy.journal + '</a><a href="' + (isEs ? '/posts/' + post.slug : '/es/posts/' + post.slug) + '" hreflang="' + (isEs ? 'en' : 'es') + '">' + (isEs ? 'English' : 'Español') + '</a></div></nav><main class="article-main"><a class="back-link" href="' + journalPath + '">← ' + copy.back + '</a><p class="eyebrow">' + html(post.category) + ' · ' + html((post.published_at || '').slice(0, 10)) + '</p><h1 class="article-title">' + html(title) + '</h1><p class="article-deck">' + html(description) + '</p><div class="article-body">' + images + paragraphs(body) + '</div><section class="comments-section"><h2>' + copy.conversation + '</h2><div id="comments-list">' + (comments || '<p class="muted">' + copy.empty + '</p>') + '</div><form id="comment-form" class="comment-form" data-slug="' + html(post.slug) + '"><h3>' + copy.form + '</h3><label>' + copy.name + '<input name="name" maxlength="60" required></label><label>' + copy.message + '<textarea name="message" maxlength="1200" required></textarea></label><label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><button class="button" type="submit">' + copy.submit + '</button><p id="comment-status" class="muted" role="status">' + copy.note + '</p></form></section></main><footer class="site-footer"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="contact-links">' + contactLinks(settings, lang) + '</div><p>© Paintcoder · ' + (isEs ? 'Petición personal de apoyo y registro transparente.' : 'A personal support request and transparency record.') + '</p></footer></div><script src="/js/post.js" defer></script><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"e5ce9297b1714a8cab73292cdc87c9bb"}\'></script></body></html>';
  return new Response(page, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=60' } });
}
async function setupAdmin(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  if (await secretValue(env, 'pw_hash')) return json({ error: 'Admin setup has already been completed' }, 409);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var supplied = String(body.setup_token || ''), expected = await secretValue(env, 'setup_key');
  if (!expected || !constantTimeEqual(supplied, expected)) return json({ error: 'Invalid one-time setup key' }, 403);
  var password = String(body.password || '');
  if (password.length < 24 || password.length > 160) return json({ error: 'Use a password with at least 24 characters.' }, 400);
  var saltBytes = crypto.getRandomValues(new Uint8Array(16)), sessionBytes = crypto.getRandomValues(new Uint8Array(32)), rateBytes = crypto.getRandomValues(new Uint8Array(32));
  var salt = base64url(saltBytes), session = base64url(sessionBytes), rate = base64url(rateBytes), hash = await sha256hex(salt + ':' + password);
  await env.DB.batch([
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_hash',hash),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_salt',salt),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('sess_key',session),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('rate_key',rate),
    env.DB.prepare("DELETE FROM pc_setup WHERE key = 'setup_key'")
  ]);
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function login(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  var storedHash = await secretValue(env, 'pw_hash'), salt = await secretValue(env, 'pw_salt');
  if (!storedHash || !salt || !await secretValue(env, 'sess_key')) return json({ error: 'Admin access is not configured yet' }, 503);
  if (!await rateLimit(env, request, 'admin_login_attempts', 10, 900)) return json({ error: 'Too many attempts. Try again later.' }, 429);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var candidate = await sha256hex(salt + ':' + String(body.password || ''));
  if (!constantTimeEqual(candidate, storedHash)) return json({ error: 'Incorrect password' }, 401);
  var key = await ipKey(env, request, 'admin_login_attempts');
  await env.DB.prepare('DELETE FROM admin_login_attempts WHERE ip_hash = ?').bind(key).run();
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function adminApi(request, env, url) {
  var path = url.pathname;
  if (path === '/admin/api/status' && request.method === 'GET') return json({ setup_required: !(await secretValue(env, 'pw_hash')) });
  if (path === '/admin/api/setup' && request.method === 'POST') return setupAdmin(request, env);
  if (path === '/admin/api/login' && request.method === 'POST') return login(request, env);
  if (path === '/admin/api/logout' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
    return json({ ok: true }, 200, { 'Set-Cookie': 'pc_admin=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0' });
  }
  if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
  if (path === '/admin/api/me' && request.method === 'GET') return json({ ok: true });
  if (path === '/admin/api/posts' && request.method === 'GET') {
    var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.category,p.status,p.published_at,p.updated_at,(SELECT COUNT(*) FROM post_images i WHERE i.post_id=p.id) AS image_count FROM posts p ORDER BY p.updated_at DESC LIMIT 100").all();
    return json({ posts: rows.results || [] });
  }
  if (path === '/admin/api/posts' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var form = await request.formData();
    var titleEn = String(form.get('title_en') || '').trim(), titleEs = String(form.get('title_es') || '').trim();
    var bodyEn = String(form.get('body_en') || '').trim(), bodyEs = String(form.get('body_es') || '').trim();
    var id = String(form.get('id') || '').trim() || randomId(), category = String(form.get('category') || 'journal').trim().slice(0, 40) || 'journal';
    var status = form.get('status') === 'published' ? 'published' : 'draft';
    if (!titleEn || !bodyEn) return json({ error: 'English title and body are required' }, 400);
    if (titleEn.length > 140 || titleEs.length > 140 || bodyEn.length > 20000 || bodyEs.length > 20000) return json({ error: 'Text is too long' }, 400);
    var slug = slugify(form.get('slug') || titleEn), existing = await env.DB.prepare('SELECT id,published_at FROM posts WHERE id = ?').bind(id).first();
    var collision = await env.DB.prepare('SELECT id FROM posts WHERE slug = ? AND id != ?').bind(slug, id).first();
    if (collision) slug = slug + '-' + id.slice(0, 6);
    var now = new Date().toISOString(), publishedAt = status === 'published' ? ((existing && existing.published_at) || now) : null;
    var excerptEn = String(form.get('excerpt_en') || '').trim().slice(0, 280), excerptEs = String(form.get('excerpt_es') || '').trim().slice(0, 280);
    var statements = [];
    if (existing) statements.push(env.DB.prepare('UPDATE posts SET slug=?,title_en=?,title_es=?,excerpt_en=?,excerpt_es=?,body_en=?,body_es=?,category=?,status=?,published_at=?,updated_at=? WHERE id=?').bind(slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,id));
    else statements.push(env.DB.prepare('INSERT INTO posts (id,slug,title_en,title_es,excerpt_en,excerpt_es,body_en,body_es,category,status,published_at,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(id,slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,now));
    var files = form.getAll('photos').filter(function (f) { return f && typeof f.arrayBuffer === 'function' && f.size > 0; }).slice(0, 4);
    if (files.length) {
      for (var i = 0; i < files.length; i++) if (!/^image\/(jpeg|webp|png)$/.test(files[i].type) || files[i].size > MAX_IMAGE_BYTES) return json({ error: 'Each photo must be JPEG, WebP or PNG under 1.8 MB after compression' }, 413);
      statements.push(env.DB.prepare('DELETE FROM post_images WHERE post_id = ?').bind(id));
      for (var j = 0; j < files.length; j++) {
        var file = files[j], bytes = new Uint8Array(await file.arrayBuffer());
        statements.push(env.DB.prepare('INSERT INTO post_images (id,post_id,mime_type,alt_en,alt_es,data,size_bytes,sort_order,created_at) VALUES (?,?,?,?,?,?,?,?,?)').bind(randomId(),id,file.type,String(form.get('alt_en') || '').slice(0,180),String(form.get('alt_es') || '').slice(0,180),bytes,bytes.byteLength,j,now));
      }
    }
    await env.DB.batch(statements);
    return json({ ok: true, id: id, slug: slug, status: status });
  }
  var postMatch = path.match(/^\/admin\/api\/posts\/([A-Za-z0-9_-]+)$/);
  if (postMatch && request.method === 'GET') {
    var detail = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(postMatch[1]).first();
    if (!detail) return json({ error: 'Not found' }, 404);
    var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(postMatch[1]).all();
    detail.images = images.results || [];
    return json({ post: detail });
  }
  if (postMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(postMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/comments' && request.method === 'GET') {
    var statusFilter = url.searchParams.get('status') || 'pending';
    if (!['pending','approved','hidden','all'].includes(statusFilter)) statusFilter = 'pending';
    var sql = 'SELECT c.id,c.display_name,c.message,c.status,c.created_at,r.message AS reply_text,r.created_at AS replied_at,p.title_en,p.slug FROM comments c JOIN posts p ON p.id=c.post_id LEFT JOIN comment_replies r ON r.comment_id=c.id';
    if (statusFilter !== 'all') sql += ' WHERE c.status = ?';
    sql += ' ORDER BY c.created_at DESC LIMIT 100';
    var comments = statusFilter === 'all' ? await env.DB.prepare(sql).all() : await env.DB.prepare(sql).bind(statusFilter).all();
    return json({ comments: comments.results || [] });
  }
  var commentMatch = path.match(/^\/admin\/api\/comments\/([a-f0-9]+)$/);
  if (commentMatch && request.method === 'PATCH') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var change; try { change = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (typeof change.reply_text === 'string') {
      var replyText = change.reply_text.trim();
      if (replyText.length > 1500) return json({ error: 'Reply is too long (maximum 1,500 characters).' }, 400);
      if (replyText) {
        var replyNow = new Date().toISOString();
        await env.DB.prepare('INSERT INTO comment_replies (id,comment_id,message,created_at) VALUES (?,?,?,?) ON CONFLICT(comment_id) DO UPDATE SET message=excluded.message,created_at=excluded.created_at').bind(randomId(),commentMatch[1],replyText,replyNow).run();
      } else {
        await env.DB.prepare('DELETE FROM comment_replies WHERE comment_id=?').bind(commentMatch[1]).run();
      }
      return json({ ok: true });
    }
    if (!['pending','approved','hidden'].includes(change.status)) return json({ error: 'Invalid status' }, 400);
    await env.DB.prepare('UPDATE comments SET status=?,moderated_at=? WHERE id=?').bind(change.status,new Date().toISOString(),commentMatch[1]).run();
    return json({ ok: true });
  }
  if (commentMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM comments WHERE id = ?').bind(commentMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/settings' && request.method === 'GET') return json(await publicSettings(env));
  if (path === '/admin/api/settings' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var values; try { values = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    var whatsapp = String(values.whatsapp || '').replace(/[^\d]/g, '').slice(0, 18), telegramRaw = String(values.telegram || '').trim(), telegram = '';
    if (telegramRaw) {
      if (/^https:\/\/t\.me\/[A-Za-z0-9_]{5,32}\/?$/.test(telegramRaw)) telegram = telegramRaw.replace(/\/$/, '');
      else if (/^[A-Za-z0-9_]{5,32}$/.test(telegramRaw)) telegram = 'https://t.me/' + telegramRaw;
      else return json({ error: 'Enter a Telegram username or https://t.me link' }, 400);
    }
    var email = String(values.email || '').trim().slice(0, 160);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Enter a valid email address' }, 400);
    var now = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_whatsapp',whatsapp,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_telegram',telegram,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_email',email,now)
    ]);
    return json({ ok: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function publicApi(request, env, url) {
  if (url.pathname === '/api/posts' && request.method === 'GET') return json({ posts: await postList(env, 50) }, 200, { 'Cache-Control': 'public, max-age=60' });
  if (url.pathname === '/api/settings' && request.method === 'GET') return json(await publicSettings(env), 200, { 'Cache-Control': 'public, max-age=300' });
  var match = url.pathname.match(/^\/api\/posts\/([a-z0-9-]+)$/);
  if (match && request.method === 'GET') { var post = await getPost(env, match[1]); return post ? json({ post: post }, 200, { 'Cache-Control': 'public, max-age=60' }) : json({ error: 'Not found' }, 404); }
  if (url.pathname === '/api/comments' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (String(body.website || '').trim()) return json({ ok: true });
    var name = String(body.name || '').trim().slice(0, 60), message = String(body.message || '').trim(), slug = slugify(body.slug || '');
    if (!name || message.length < 3 || message.length > 1200) return json({ error: 'Check your name and comment (3–1,200 characters).' }, 400);
    if (!await rateLimit(env, request, 'comment_rate_limits', 3, 600)) return json({ error: 'Please wait before sending another comment.' }, 429);
    var post = await env.DB.prepare("SELECT id FROM posts WHERE slug=? AND status='published'").bind(slug).first();
    if (!post) return json({ error: 'Post not found' }, 404);
    await env.DB.prepare('INSERT INTO comments (id,post_id,display_name,message,status,ip_hash,created_at) VALUES (?,?,?,?,?,?,?)').bind(randomId(),post.id,name,message,'pending',await ipKey(env,request,'comments'),new Date().toISOString()).run();
    return json({ ok: true, pending: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function media(env, id) {
  var row = await env.DB.prepare('SELECT mime_type,data,size_bytes FROM post_images WHERE id=?').bind(id).first();
  if (!row) return new Response('Not found', { status: 404 });
  return new Response(row.data, { headers: { 'Content-Type': row.mime_type, 'Content-Length': String(row.size_bytes), 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}

async function renderSitemap(env) {
  var posts = await postList(env, 1000);
  var base = 'https://paintcoder.raybg.workers.dev';
  var urls = [
    '<url><loc>' + base + '/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/es/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/wall.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/es/novedades.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/ways-to-help.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/es/como-ayudar.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/log.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>',
    '<url><loc>' + base + '/es/transparencia.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>'
  ];
  posts.forEach(function (post) {
    urls.push('<url><loc>' + base + '/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
    urls.push('<url><loc>' + base + '/es/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
  });
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' + urls.join('') + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
}

export default {
  async fetch(request, env) {
    var url = new URL(request.url);
    try {
      if (request.method === 'GET' && url.pathname === '/support.html') return Response.redirect(new URL('/ways-to-help.html', url), 301);
      if (request.method === 'GET' && url.pathname === '/es/apoyar.html') return Response.redirect(new URL('/es/como-ayudar.html', url), 301);
      if (url.pathname === '/sitemap.xml' && request.method === 'GET') return await renderSitemap(env);
      if (url.pathname.startsWith('/admin/api/')) return await adminApi(request, env, url);
      if (url.pathname.startsWith('/api/')) return await publicApi(request, env, url);
      var mediaMatch = url.pathname.match(/^\/media\/([a-f0-9]+)$/);
      if (mediaMatch && request.method === 'GET') return await media(env, mediaMatch[1]);
      var postMatch = url.pathname.match(/^\/(?:es\/)?posts\/([a-z0-9-]+)\/?$/);
      if (postMatch && request.method === 'GET') return await renderPost(env, postMatch[1], url.pathname.startsWith('/es/') ? 'es' : 'en');
      return env.ASSETS.fetch(request);
    } catch (error) {
      console.error('Paintcoder request failed:', error && error.stack ? error.stack : error);
      if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin/api/')) return json({ error: 'The request could not be completed. Please try again.' }, 500);
      return new Response('Something went wrong. Please try again.', { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  }
};
) === 0) { var parts = storedHash.split('
function constantTimeEqual(a, b) { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; var diff = 0; for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i); return diff === 0; }
function cookie(request, name) { var raw = request.headers.get('Cookie') || ''; var parts = raw.split(';'); for (var i = 0; i < parts.length; i++) { var p = parts[i].trim(); if (p.indexOf(name + '=') === 0) return p.slice(name.length + 1); } return ''; }
function sameOrigin(request) { var origin = request.headers.get('Origin'); return !!origin && origin === new URL(request.url).origin; }
async function verifyAdmin(request, env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) return false; var token = cookie(request, 'pc_admin'); var split = token.split('.'); if (split.length !== 2) return false; try { var payload = new TextDecoder().decode(fromBase64url(split[0])); var data = JSON.parse(payload); if (!data.exp || data.exp < Math.floor(Date.now() / 1000)) return false; var expected = base64url(await hmac(sessionSecret, split[0])); return constantTimeEqual(expected, split[1]); } catch (_) { return false; } }
function sessionCookie(token) { return 'pc_admin=' + token + '; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=' + SESSION_SECONDS; }
async function issueSession(env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) throw new Error('Admin session secret is not configured'); var payload = base64url(new TextEncoder().encode(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS }))); return payload + '.' + base64url(await hmac(sessionSecret, payload)); }
function ipAddress(request) { return request.headers.get('CF-Connecting-IP') || 'unknown'; }
async function ipKey(env, request, prefix) { var secret = await secretValue(env, 'rate_key') || await secretValue(env, 'sess_key') || 'paintcoder-rate-limit-v1'; return base64url(await hmac(secret, prefix + ':' + ipAddress(request))); }
async function rateLimit(env, request, table, maxHits, windowSeconds) {
  var key = await ipKey(env, request, table), now = Math.floor(Date.now() / 1000);
  var row = await env.DB.prepare('SELECT hits, window_started_at FROM ' + table + ' WHERE ip_hash = ?').bind(key).first();
  if (row && now - row.window_started_at < windowSeconds && row.hits >= maxHits) return false;
  if (!row || now - row.window_started_at >= windowSeconds) await env.DB.prepare('INSERT INTO ' + table + ' (ip_hash, window_started_at, hits) VALUES (?, ?, 1) ON CONFLICT(ip_hash) DO UPDATE SET window_started_at = excluded.window_started_at, hits = 1').bind(key, now).run();
  else await env.DB.prepare('UPDATE ' + table + ' SET hits = hits + 1 WHERE ip_hash = ?').bind(key).run();
  return true;
}
async function publicSettings(env) {
  var rows = await env.DB.prepare("SELECT key, value FROM site_settings WHERE key IN ('contact_whatsapp','contact_telegram','contact_email')").all(), values = {};
  (rows.results || []).forEach(function (r) { values[r.key] = r.value; });
  return { whatsapp: values.contact_whatsapp || '', telegram: values.contact_telegram || '', email: values.contact_email || '' };
}
async function postList(env, limit) {
  var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.excerpt_en,p.excerpt_es,p.category,p.published_at,(SELECT i.id FROM post_images i WHERE i.post_id=p.id ORDER BY i.sort_order LIMIT 1) AS cover_image_id,(SELECT COUNT(*) FROM post_images i2 WHERE i2.post_id=p.id) AS image_count FROM posts p WHERE p.status='published' ORDER BY p.published_at DESC LIMIT ?").bind(limit || 50).all();
  return rows.results || [];
}
async function getPost(env, slug) {
  var post = await env.DB.prepare("SELECT * FROM posts WHERE slug = ? AND status = 'published'").bind(slug).first();
  if (!post) return null;
  var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(post.id).all();
  var comments = await env.DB.prepare("SELECT c.id,c.display_name,c.message,c.created_at,r.message AS reply_text,r.created_at AS replied_at FROM comments c LEFT JOIN comment_replies r ON r.comment_id=c.id WHERE c.post_id = ? AND c.status = 'approved' ORDER BY c.created_at ASC LIMIT 100").bind(post.id).all();
  post.images = images.results || []; post.comments = comments.results || [];
  return post;
}
function contactLinks(settings, lang) {
  var items = [];
  if (settings.whatsapp) items.push('<a class="contact-link" href="https://wa.me/' + html(settings.whatsapp.replace(/\D/g, '')) + '" target="_blank" rel="noopener">WhatsApp</a>');
  if (settings.telegram) items.push('<a class="contact-link" href="' + html(settings.telegram) + '" target="_blank" rel="noopener">Telegram</a>');
  if (settings.email) items.push('<a class="contact-link" href="mailto:' + html(settings.email) + '">Email</a>');
  return items.length ? items.join('') : '<span class="muted">' + (lang === 'es' ? 'Añade tus vías directas desde el panel privado.' : 'Add your direct contact links from the private panel.') + '</span>';
}
async function renderPost(env, slug, lang) {
  var post = await getPost(env, slug);
  if (!post) return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  var isEs = lang === 'es', title = isEs ? (post.title_es || post.title_en) : post.title_en;
  var excerpt = isEs ? (post.excerpt_es || post.excerpt_en) : post.excerpt_en, body = isEs ? (post.body_es || post.body_en) : post.body_en;
  var images = post.images.map(function (img) { var alt = isEs ? (img.alt_es || img.alt_en) : (img.alt_en || img.alt_es); return '<figure><img src="/media/' + html(img.id) + '" alt="' + html(alt || title) + '" loading="lazy" decoding="async"><figcaption>' + html(alt) + '</figcaption></figure>'; }).join('');
  var comments = post.comments.map(function (c) { var reply = c.reply_text ? '<div class="comment-reply"><b>' + (isEs ? 'Respuesta de Rainer' : 'Reply from Rainer') + '</b>' + (c.replied_at ? '<time datetime="' + html(c.replied_at) + '">' + html(c.replied_at.slice(0, 10)) + '</time>' : '') + '<p>' + html(c.reply_text).replace(/\n/g, '<br>') + '</p></div>' : ''; return '<article class="comment"><b>' + html(c.display_name) + '</b><time datetime="' + html(c.created_at) + '">' + html(c.created_at.slice(0, 10)) + '</time><p>' + html(c.message).replace(/\n/g, '<br>') + '</p>' + reply + '</article>'; }).join('');
  var path = (isEs ? '/es/posts/' : '/posts/') + post.slug, description = excerpt || title, pageTitle = title + ' — Paintcoder', alternatePath = (isEs ? '/posts/' : '/es/posts/') + post.slug, journalPath = isEs ? '/es/novedades.html' : '/wall.html';
  var copy = isEs ? { back: 'Volver a las novedades', conversation: 'Conversación', form: 'Deja un comentario', name: 'Tu nombre', message: 'Comentario', submit: 'Enviar para revisión', note: 'Los comentarios se revisan antes de aparecer públicamente.', empty: 'Todavía no hay comentarios publicados.', home: 'Inicio', journal: 'Novedades' } : { back: 'Back to updates', conversation: 'Conversation', form: 'Leave a comment', name: 'Your name', message: 'Comment', submit: 'Send for review', note: 'Comments are reviewed before they appear publicly.', empty: 'No comments have been published yet.', home: 'Home', journal: 'Updates' };
  var structured = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description: description, datePublished: post.published_at, dateModified: post.updated_at, mainEntityOfPage: 'https://paintcoder.raybg.workers.dev' + path, author: { '@type': 'Person', name: 'Rainer' }, image: post.images.map(function (i) { return 'https://paintcoder.raybg.workers.dev/media/' + i.id; }) }).replace(/</g, '\\u003c');
  var settings = await publicSettings(env);
  var page = '<!doctype html><html lang="' + (isEs ? 'es' : 'en') + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + html(pageTitle) + '</title><meta name="description" content="' + html(description) + '"><link rel="canonical" href="https://paintcoder.raybg.workers.dev' + path + '"><link rel="alternate" hreflang="' + (isEs ? 'en' : 'es') + '" href="https://paintcoder.raybg.workers.dev' + alternatePath + '"><meta property="og:type" content="article"><meta property="og:site_name" content="Paintcoder"><meta property="og:title" content="' + html(pageTitle) + '"><meta property="og:description" content="' + html(description) + '"><meta name="theme-color" content="#F6F3EC"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">' + structured + '</script></head><body><div class="site-shell support-first"><nav class="site-nav"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="nav-links"><a href="' + (isEs ? '/es/' : '/') + '">' + copy.home + '</a><a href="' + (isEs ? '/es/como-ayudar.html' : '/ways-to-help.html') + '">' + (isEs ? 'Cómo ayudar' : 'Ways to help') + '</a><a href="' + journalPath + '">' + copy.journal + '</a><a href="' + (isEs ? '/posts/' + post.slug : '/es/posts/' + post.slug) + '" hreflang="' + (isEs ? 'en' : 'es') + '">' + (isEs ? 'English' : 'Español') + '</a></div></nav><main class="article-main"><a class="back-link" href="' + journalPath + '">← ' + copy.back + '</a><p class="eyebrow">' + html(post.category) + ' · ' + html((post.published_at || '').slice(0, 10)) + '</p><h1 class="article-title">' + html(title) + '</h1><p class="article-deck">' + html(description) + '</p><div class="article-body">' + images + paragraphs(body) + '</div><section class="comments-section"><h2>' + copy.conversation + '</h2><div id="comments-list">' + (comments || '<p class="muted">' + copy.empty + '</p>') + '</div><form id="comment-form" class="comment-form" data-slug="' + html(post.slug) + '"><h3>' + copy.form + '</h3><label>' + copy.name + '<input name="name" maxlength="60" required></label><label>' + copy.message + '<textarea name="message" maxlength="1200" required></textarea></label><label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><button class="button" type="submit">' + copy.submit + '</button><p id="comment-status" class="muted" role="status">' + copy.note + '</p></form></section></main><footer class="site-footer"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="contact-links">' + contactLinks(settings, lang) + '</div><p>© Paintcoder · ' + (isEs ? 'Petición personal de apoyo y registro transparente.' : 'A personal support request and transparency record.') + '</p></footer></div><script src="/js/post.js" defer></script><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"e5ce9297b1714a8cab73292cdc87c9bb"}\'></script></body></html>';
  return new Response(page, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=60' } });
}
async function setupAdmin(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  if (await secretValue(env, 'pw_hash')) return json({ error: 'Admin setup has already been completed' }, 409);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var supplied = String(body.setup_token || ''), expected = await secretValue(env, 'setup_key');
  if (!expected || !constantTimeEqual(supplied, expected)) return json({ error: 'Invalid one-time setup key' }, 403);
  var password = String(body.password || '');
  if (password.length < 24 || password.length > 160) return json({ error: 'Use a password with at least 24 characters.' }, 400);
  var saltBytes = crypto.getRandomValues(new Uint8Array(16)), sessionBytes = crypto.getRandomValues(new Uint8Array(32)), rateBytes = crypto.getRandomValues(new Uint8Array(32));
  var salt = base64url(saltBytes), session = base64url(sessionBytes), rate = base64url(rateBytes), hash = await sha256hex(salt + ':' + password);
  await env.DB.batch([
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_hash',hash),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_salt',salt),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('sess_key',session),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('rate_key',rate),
    env.DB.prepare("DELETE FROM pc_setup WHERE key = 'setup_key'")
  ]);
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function login(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  var storedHash = await secretValue(env, 'pw_hash'), salt = await secretValue(env, 'pw_salt');
  if (!storedHash || !salt || !await secretValue(env, 'sess_key')) return json({ error: 'Admin access is not configured yet' }, 503);
  if (!await rateLimit(env, request, 'admin_login_attempts', 10, 900)) return json({ error: 'Too many attempts. Try again later.' }, 429);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var candidate = await sha256hex(salt + ':' + String(body.password || ''));
  if (!constantTimeEqual(candidate, storedHash)) return json({ error: 'Incorrect password' }, 401);
  var key = await ipKey(env, request, 'admin_login_attempts');
  await env.DB.prepare('DELETE FROM admin_login_attempts WHERE ip_hash = ?').bind(key).run();
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function adminApi(request, env, url) {
  var path = url.pathname;
  if (path === '/admin/api/status' && request.method === 'GET') return json({ setup_required: !(await secretValue(env, 'pw_hash')) });
  if (path === '/admin/api/setup' && request.method === 'POST') return setupAdmin(request, env);
  if (path === '/admin/api/login' && request.method === 'POST') return login(request, env);
  if (path === '/admin/api/logout' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
    return json({ ok: true }, 200, { 'Set-Cookie': 'pc_admin=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0' });
  }
  if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
  if (path === '/admin/api/me' && request.method === 'GET') return json({ ok: true });
  if (path === '/admin/api/posts' && request.method === 'GET') {
    var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.category,p.status,p.published_at,p.updated_at,(SELECT COUNT(*) FROM post_images i WHERE i.post_id=p.id) AS image_count FROM posts p ORDER BY p.updated_at DESC LIMIT 100").all();
    return json({ posts: rows.results || [] });
  }
  if (path === '/admin/api/posts' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var form = await request.formData();
    var titleEn = String(form.get('title_en') || '').trim(), titleEs = String(form.get('title_es') || '').trim();
    var bodyEn = String(form.get('body_en') || '').trim(), bodyEs = String(form.get('body_es') || '').trim();
    var id = String(form.get('id') || '').trim() || randomId(), category = String(form.get('category') || 'journal').trim().slice(0, 40) || 'journal';
    var status = form.get('status') === 'published' ? 'published' : 'draft';
    if (!titleEn || !bodyEn) return json({ error: 'English title and body are required' }, 400);
    if (titleEn.length > 140 || titleEs.length > 140 || bodyEn.length > 20000 || bodyEs.length > 20000) return json({ error: 'Text is too long' }, 400);
    var slug = slugify(form.get('slug') || titleEn), existing = await env.DB.prepare('SELECT id,published_at FROM posts WHERE id = ?').bind(id).first();
    var collision = await env.DB.prepare('SELECT id FROM posts WHERE slug = ? AND id != ?').bind(slug, id).first();
    if (collision) slug = slug + '-' + id.slice(0, 6);
    var now = new Date().toISOString(), publishedAt = status === 'published' ? ((existing && existing.published_at) || now) : null;
    var excerptEn = String(form.get('excerpt_en') || '').trim().slice(0, 280), excerptEs = String(form.get('excerpt_es') || '').trim().slice(0, 280);
    var statements = [];
    if (existing) statements.push(env.DB.prepare('UPDATE posts SET slug=?,title_en=?,title_es=?,excerpt_en=?,excerpt_es=?,body_en=?,body_es=?,category=?,status=?,published_at=?,updated_at=? WHERE id=?').bind(slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,id));
    else statements.push(env.DB.prepare('INSERT INTO posts (id,slug,title_en,title_es,excerpt_en,excerpt_es,body_en,body_es,category,status,published_at,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(id,slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,now));
    var files = form.getAll('photos').filter(function (f) { return f && typeof f.arrayBuffer === 'function' && f.size > 0; }).slice(0, 4);
    if (files.length) {
      for (var i = 0; i < files.length; i++) if (!/^image\/(jpeg|webp|png)$/.test(files[i].type) || files[i].size > MAX_IMAGE_BYTES) return json({ error: 'Each photo must be JPEG, WebP or PNG under 1.8 MB after compression' }, 413);
      statements.push(env.DB.prepare('DELETE FROM post_images WHERE post_id = ?').bind(id));
      for (var j = 0; j < files.length; j++) {
        var file = files[j], bytes = new Uint8Array(await file.arrayBuffer());
        statements.push(env.DB.prepare('INSERT INTO post_images (id,post_id,mime_type,alt_en,alt_es,data,size_bytes,sort_order,created_at) VALUES (?,?,?,?,?,?,?,?,?)').bind(randomId(),id,file.type,String(form.get('alt_en') || '').slice(0,180),String(form.get('alt_es') || '').slice(0,180),bytes,bytes.byteLength,j,now));
      }
    }
    await env.DB.batch(statements);
    return json({ ok: true, id: id, slug: slug, status: status });
  }
  var postMatch = path.match(/^\/admin\/api\/posts\/([A-Za-z0-9_-]+)$/);
  if (postMatch && request.method === 'GET') {
    var detail = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(postMatch[1]).first();
    if (!detail) return json({ error: 'Not found' }, 404);
    var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(postMatch[1]).all();
    detail.images = images.results || [];
    return json({ post: detail });
  }
  if (postMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(postMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/comments' && request.method === 'GET') {
    var statusFilter = url.searchParams.get('status') || 'pending';
    if (!['pending','approved','hidden','all'].includes(statusFilter)) statusFilter = 'pending';
    var sql = 'SELECT c.id,c.display_name,c.message,c.status,c.created_at,r.message AS reply_text,r.created_at AS replied_at,p.title_en,p.slug FROM comments c JOIN posts p ON p.id=c.post_id LEFT JOIN comment_replies r ON r.comment_id=c.id';
    if (statusFilter !== 'all') sql += ' WHERE c.status = ?';
    sql += ' ORDER BY c.created_at DESC LIMIT 100';
    var comments = statusFilter === 'all' ? await env.DB.prepare(sql).all() : await env.DB.prepare(sql).bind(statusFilter).all();
    return json({ comments: comments.results || [] });
  }
  var commentMatch = path.match(/^\/admin\/api\/comments\/([a-f0-9]+)$/);
  if (commentMatch && request.method === 'PATCH') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var change; try { change = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (typeof change.reply_text === 'string') {
      var replyText = change.reply_text.trim();
      if (replyText.length > 1500) return json({ error: 'Reply is too long (maximum 1,500 characters).' }, 400);
      if (replyText) {
        var replyNow = new Date().toISOString();
        await env.DB.prepare('INSERT INTO comment_replies (id,comment_id,message,created_at) VALUES (?,?,?,?) ON CONFLICT(comment_id) DO UPDATE SET message=excluded.message,created_at=excluded.created_at').bind(randomId(),commentMatch[1],replyText,replyNow).run();
      } else {
        await env.DB.prepare('DELETE FROM comment_replies WHERE comment_id=?').bind(commentMatch[1]).run();
      }
      return json({ ok: true });
    }
    if (!['pending','approved','hidden'].includes(change.status)) return json({ error: 'Invalid status' }, 400);
    await env.DB.prepare('UPDATE comments SET status=?,moderated_at=? WHERE id=?').bind(change.status,new Date().toISOString(),commentMatch[1]).run();
    return json({ ok: true });
  }
  if (commentMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM comments WHERE id = ?').bind(commentMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/settings' && request.method === 'GET') return json(await publicSettings(env));
  if (path === '/admin/api/settings' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var values; try { values = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    var whatsapp = String(values.whatsapp || '').replace(/[^\d]/g, '').slice(0, 18), telegramRaw = String(values.telegram || '').trim(), telegram = '';
    if (telegramRaw) {
      if (/^https:\/\/t\.me\/[A-Za-z0-9_]{5,32}\/?$/.test(telegramRaw)) telegram = telegramRaw.replace(/\/$/, '');
      else if (/^[A-Za-z0-9_]{5,32}$/.test(telegramRaw)) telegram = 'https://t.me/' + telegramRaw;
      else return json({ error: 'Enter a Telegram username or https://t.me link' }, 400);
    }
    var email = String(values.email || '').trim().slice(0, 160);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Enter a valid email address' }, 400);
    var now = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_whatsapp',whatsapp,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_telegram',telegram,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_email',email,now)
    ]);
    return json({ ok: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function publicApi(request, env, url) {
  if (url.pathname === '/api/posts' && request.method === 'GET') return json({ posts: await postList(env, 50) }, 200, { 'Cache-Control': 'public, max-age=60' });
  if (url.pathname === '/api/settings' && request.method === 'GET') return json(await publicSettings(env), 200, { 'Cache-Control': 'public, max-age=300' });
  var match = url.pathname.match(/^\/api\/posts\/([a-z0-9-]+)$/);
  if (match && request.method === 'GET') { var post = await getPost(env, match[1]); return post ? json({ post: post }, 200, { 'Cache-Control': 'public, max-age=60' }) : json({ error: 'Not found' }, 404); }
  if (url.pathname === '/api/comments' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (String(body.website || '').trim()) return json({ ok: true });
    var name = String(body.name || '').trim().slice(0, 60), message = String(body.message || '').trim(), slug = slugify(body.slug || '');
    if (!name || message.length < 3 || message.length > 1200) return json({ error: 'Check your name and comment (3–1,200 characters).' }, 400);
    if (!await rateLimit(env, request, 'comment_rate_limits', 3, 600)) return json({ error: 'Please wait before sending another comment.' }, 429);
    var post = await env.DB.prepare("SELECT id FROM posts WHERE slug=? AND status='published'").bind(slug).first();
    if (!post) return json({ error: 'Post not found' }, 404);
    await env.DB.prepare('INSERT INTO comments (id,post_id,display_name,message,status,ip_hash,created_at) VALUES (?,?,?,?,?,?,?)').bind(randomId(),post.id,name,message,'pending',await ipKey(env,request,'comments'),new Date().toISOString()).run();
    return json({ ok: true, pending: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function media(env, id) {
  var row = await env.DB.prepare('SELECT mime_type,data,size_bytes FROM post_images WHERE id=?').bind(id).first();
  if (!row) return new Response('Not found', { status: 404 });
  return new Response(row.data, { headers: { 'Content-Type': row.mime_type, 'Content-Length': String(row.size_bytes), 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}

async function renderSitemap(env) {
  var posts = await postList(env, 1000);
  var base = 'https://paintcoder.raybg.workers.dev';
  var urls = [
    '<url><loc>' + base + '/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/es/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/wall.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/es/novedades.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/ways-to-help.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/es/como-ayudar.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/log.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>',
    '<url><loc>' + base + '/es/transparencia.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>'
  ];
  posts.forEach(function (post) {
    urls.push('<url><loc>' + base + '/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
    urls.push('<url><loc>' + base + '/es/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
  });
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' + urls.join('') + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
}

export default {
  async fetch(request, env) {
    var url = new URL(request.url);
    try {
      if (request.method === 'GET' && url.pathname === '/support.html') return Response.redirect(new URL('/ways-to-help.html', url), 301);
      if (request.method === 'GET' && url.pathname === '/es/apoyar.html') return Response.redirect(new URL('/es/como-ayudar.html', url), 301);
      if (url.pathname === '/sitemap.xml' && request.method === 'GET') return await renderSitemap(env);
      if (url.pathname.startsWith('/admin/api/')) return await adminApi(request, env, url);
      if (url.pathname.startsWith('/api/')) return await publicApi(request, env, url);
      var mediaMatch = url.pathname.match(/^\/media\/([a-f0-9]+)$/);
      if (mediaMatch && request.method === 'GET') return await media(env, mediaMatch[1]);
      var postMatch = url.pathname.match(/^\/(?:es\/)?posts\/([a-z0-9-]+)\/?$/);
      if (postMatch && request.method === 'GET') return await renderPost(env, postMatch[1], url.pathname.startsWith('/es/') ? 'es' : 'en');
      return env.ASSETS.fetch(request);
    } catch (error) {
      console.error('Paintcoder request failed:', error && error.stack ? error.stack : error);
      if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin/api/')) return json({ error: 'The request could not be completed. Please try again.' }, 500);
      return new Response('Something went wrong. Please try again.', { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  }
};
); if (parts.length !== 4 || parts[1] !== '210000') return false; try { var actual = await passwordHash(password, parts[2]); return constantTimeEqual(actual, storedHash); } catch (_) { return false; } } var legacy = await sha256hex(legacySalt + ':' + password); return constantTimeEqual(legacy, storedHash); }
function constantTimeEqual(a, b) { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; var diff = 0; for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i); return diff === 0; }
function cookie(request, name) { var raw = request.headers.get('Cookie') || ''; var parts = raw.split(';'); for (var i = 0; i < parts.length; i++) { var p = parts[i].trim(); if (p.indexOf(name + '=') === 0) return p.slice(name.length + 1); } return ''; }
function sameOrigin(request) { var origin = request.headers.get('Origin'); return !!origin && origin === new URL(request.url).origin; }
async function verifyAdmin(request, env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) return false; var token = cookie(request, 'pc_admin'); var split = token.split('.'); if (split.length !== 2) return false; try { var payload = new TextDecoder().decode(fromBase64url(split[0])); var data = JSON.parse(payload); if (!data.exp || data.exp < Math.floor(Date.now() / 1000)) return false; var expected = base64url(await hmac(sessionSecret, split[0])); return constantTimeEqual(expected, split[1]); } catch (_) { return false; } }
function sessionCookie(token) { return 'pc_admin=' + token + '; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=' + SESSION_SECONDS; }
async function issueSession(env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) throw new Error('Admin session secret is not configured'); var payload = base64url(new TextEncoder().encode(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS }))); return payload + '.' + base64url(await hmac(sessionSecret, payload)); }
function ipAddress(request) { return request.headers.get('CF-Connecting-IP') || 'unknown'; }
async function ipKey(env, request, prefix) { var secret = await secretValue(env, 'rate_key') || await secretValue(env, 'sess_key') || 'paintcoder-rate-limit-v1'; return base64url(await hmac(secret, prefix + ':' + ipAddress(request))); }
async function rateLimit(env, request, table, maxHits, windowSeconds) {
  var key = await ipKey(env, request, table), now = Math.floor(Date.now() / 1000);
  var row = await env.DB.prepare('SELECT hits, window_started_at FROM ' + table + ' WHERE ip_hash = ?').bind(key).first();
  if (row && now - row.window_started_at < windowSeconds && row.hits >= maxHits) return false;
  if (!row || now - row.window_started_at >= windowSeconds) await env.DB.prepare('INSERT INTO ' + table + ' (ip_hash, window_started_at, hits) VALUES (?, ?, 1) ON CONFLICT(ip_hash) DO UPDATE SET window_started_at = excluded.window_started_at, hits = 1').bind(key, now).run();
  else await env.DB.prepare('UPDATE ' + table + ' SET hits = hits + 1 WHERE ip_hash = ?').bind(key).run();
  return true;
}
async function publicSettings(env) {
  var rows = await env.DB.prepare("SELECT key, value FROM site_settings WHERE key IN ('contact_whatsapp','contact_telegram','contact_email')").all(), values = {};
  (rows.results || []).forEach(function (r) { values[r.key] = r.value; });
  return { whatsapp: values.contact_whatsapp || '', telegram: values.contact_telegram || '', email: values.contact_email || '' };
}
async function postList(env, limit) {
  var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.excerpt_en,p.excerpt_es,p.category,p.published_at,(SELECT i.id FROM post_images i WHERE i.post_id=p.id ORDER BY i.sort_order LIMIT 1) AS cover_image_id,(SELECT COUNT(*) FROM post_images i2 WHERE i2.post_id=p.id) AS image_count FROM posts p WHERE p.status='published' ORDER BY p.published_at DESC LIMIT ?").bind(limit || 50).all();
  return rows.results || [];
}
async function getPost(env, slug) {
  var post = await env.DB.prepare("SELECT * FROM posts WHERE slug = ? AND status = 'published'").bind(slug).first();
  if (!post) return null;
  var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(post.id).all();
  var comments = await env.DB.prepare("SELECT c.id,c.display_name,c.message,c.created_at,r.message AS reply_text,r.created_at AS replied_at FROM comments c LEFT JOIN comment_replies r ON r.comment_id=c.id WHERE c.post_id = ? AND c.status = 'approved' ORDER BY c.created_at ASC LIMIT 100").bind(post.id).all();
  post.images = images.results || []; post.comments = comments.results || [];
  return post;
}
function contactLinks(settings, lang) {
  var items = [];
  if (settings.whatsapp) items.push('<a class="contact-link" href="https://wa.me/' + html(settings.whatsapp.replace(/\D/g, '')) + '" target="_blank" rel="noopener">WhatsApp</a>');
  if (settings.telegram) items.push('<a class="contact-link" href="' + html(settings.telegram) + '" target="_blank" rel="noopener">Telegram</a>');
  if (settings.email) items.push('<a class="contact-link" href="mailto:' + html(settings.email) + '">Email</a>');
  return items.length ? items.join('') : '<span class="muted">' + (lang === 'es' ? 'Añade tus vías directas desde el panel privado.' : 'Add your direct contact links from the private panel.') + '</span>';
}
async function renderPost(env, slug, lang) {
  var post = await getPost(env, slug);
  if (!post) return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  var isEs = lang === 'es', title = isEs ? (post.title_es || post.title_en) : post.title_en;
  var excerpt = isEs ? (post.excerpt_es || post.excerpt_en) : post.excerpt_en, body = isEs ? (post.body_es || post.body_en) : post.body_en;
  var images = post.images.map(function (img) { var alt = isEs ? (img.alt_es || img.alt_en) : (img.alt_en || img.alt_es); return '<figure><img src="/media/' + html(img.id) + '" alt="' + html(alt || title) + '" loading="lazy" decoding="async"><figcaption>' + html(alt) + '</figcaption></figure>'; }).join('');
  var comments = post.comments.map(function (c) { var reply = c.reply_text ? '<div class="comment-reply"><b>' + (isEs ? 'Respuesta de Rainer' : 'Reply from Rainer') + '</b>' + (c.replied_at ? '<time datetime="' + html(c.replied_at) + '">' + html(c.replied_at.slice(0, 10)) + '</time>' : '') + '<p>' + html(c.reply_text).replace(/\n/g, '<br>') + '</p></div>' : ''; return '<article class="comment"><b>' + html(c.display_name) + '</b><time datetime="' + html(c.created_at) + '">' + html(c.created_at.slice(0, 10)) + '</time><p>' + html(c.message).replace(/\n/g, '<br>') + '</p>' + reply + '</article>'; }).join('');
  var path = (isEs ? '/es/posts/' : '/posts/') + post.slug, description = excerpt || title, pageTitle = title + ' — Paintcoder', alternatePath = (isEs ? '/posts/' : '/es/posts/') + post.slug, journalPath = isEs ? '/es/novedades.html' : '/wall.html';
  var copy = isEs ? { back: 'Volver a las novedades', conversation: 'Conversación', form: 'Deja un comentario', name: 'Tu nombre', message: 'Comentario', submit: 'Enviar para revisión', note: 'Los comentarios se revisan antes de aparecer públicamente.', empty: 'Todavía no hay comentarios publicados.', home: 'Inicio', journal: 'Novedades' } : { back: 'Back to updates', conversation: 'Conversation', form: 'Leave a comment', name: 'Your name', message: 'Comment', submit: 'Send for review', note: 'Comments are reviewed before they appear publicly.', empty: 'No comments have been published yet.', home: 'Home', journal: 'Updates' };
  var structured = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description: description, datePublished: post.published_at, dateModified: post.updated_at, mainEntityOfPage: 'https://paintcoder.raybg.workers.dev' + path, author: { '@type': 'Person', name: 'Rainer' }, image: post.images.map(function (i) { return 'https://paintcoder.raybg.workers.dev/media/' + i.id; }) }).replace(/</g, '\\u003c');
  var settings = await publicSettings(env);
  var page = '<!doctype html><html lang="' + (isEs ? 'es' : 'en') + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + html(pageTitle) + '</title><meta name="description" content="' + html(description) + '"><link rel="canonical" href="https://paintcoder.raybg.workers.dev' + path + '"><link rel="alternate" hreflang="' + (isEs ? 'en' : 'es') + '" href="https://paintcoder.raybg.workers.dev' + alternatePath + '"><meta property="og:type" content="article"><meta property="og:site_name" content="Paintcoder"><meta property="og:title" content="' + html(pageTitle) + '"><meta property="og:description" content="' + html(description) + '"><meta name="theme-color" content="#F6F3EC"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">' + structured + '</script></head><body><div class="site-shell support-first"><nav class="site-nav"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="nav-links"><a href="' + (isEs ? '/es/' : '/') + '">' + copy.home + '</a><a href="' + (isEs ? '/es/como-ayudar.html' : '/ways-to-help.html') + '">' + (isEs ? 'Cómo ayudar' : 'Ways to help') + '</a><a href="' + journalPath + '">' + copy.journal + '</a><a href="' + (isEs ? '/posts/' + post.slug : '/es/posts/' + post.slug) + '" hreflang="' + (isEs ? 'en' : 'es') + '">' + (isEs ? 'English' : 'Español') + '</a></div></nav><main class="article-main"><a class="back-link" href="' + journalPath + '">← ' + copy.back + '</a><p class="eyebrow">' + html(post.category) + ' · ' + html((post.published_at || '').slice(0, 10)) + '</p><h1 class="article-title">' + html(title) + '</h1><p class="article-deck">' + html(description) + '</p><div class="article-body">' + images + paragraphs(body) + '</div><section class="comments-section"><h2>' + copy.conversation + '</h2><div id="comments-list">' + (comments || '<p class="muted">' + copy.empty + '</p>') + '</div><form id="comment-form" class="comment-form" data-slug="' + html(post.slug) + '"><h3>' + copy.form + '</h3><label>' + copy.name + '<input name="name" maxlength="60" required></label><label>' + copy.message + '<textarea name="message" maxlength="1200" required></textarea></label><label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><button class="button" type="submit">' + copy.submit + '</button><p id="comment-status" class="muted" role="status">' + copy.note + '</p></form></section></main><footer class="site-footer"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="contact-links">' + contactLinks(settings, lang) + '</div><p>© Paintcoder · ' + (isEs ? 'Petición personal de apoyo y registro transparente.' : 'A personal support request and transparency record.') + '</p></footer></div><script src="/js/post.js" defer></script><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"e5ce9297b1714a8cab73292cdc87c9bb"}\'></script></body></html>';
  return new Response(page, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=60' } });
}
async function setupAdmin(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  if (await secretValue(env, 'pw_hash')) return json({ error: 'Admin setup has already been completed' }, 409);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var supplied = String(body.setup_token || ''), expected = await secretValue(env, 'setup_key');
  if (!expected || !constantTimeEqual(supplied, expected)) return json({ error: 'Invalid one-time setup key' }, 403);
  var password = String(body.password || '');
  if (password.length < 24 || password.length > 160) return json({ error: 'Use a password with at least 24 characters.' }, 400);
  var saltBytes = crypto.getRandomValues(new Uint8Array(16)), sessionBytes = crypto.getRandomValues(new Uint8Array(32)), rateBytes = crypto.getRandomValues(new Uint8Array(32));
  var salt = base64url(saltBytes), session = base64url(sessionBytes), rate = base64url(rateBytes), hash = await sha256hex(salt + ':' + password);
  await env.DB.batch([
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_hash',hash),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_salt',salt),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('sess_key',session),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('rate_key',rate),
    env.DB.prepare("DELETE FROM pc_setup WHERE key = 'setup_key'")
  ]);
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function login(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  var storedHash = await secretValue(env, 'pw_hash'), salt = await secretValue(env, 'pw_salt');
  if (!storedHash || !salt || !await secretValue(env, 'sess_key')) return json({ error: 'Admin access is not configured yet' }, 503);
  if (!await rateLimit(env, request, 'admin_login_attempts', 10, 900)) return json({ error: 'Too many attempts. Try again later.' }, 429);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var candidate = await sha256hex(salt + ':' + String(body.password || ''));
  if (!constantTimeEqual(candidate, storedHash)) return json({ error: 'Incorrect password' }, 401);
  var key = await ipKey(env, request, 'admin_login_attempts');
  await env.DB.prepare('DELETE FROM admin_login_attempts WHERE ip_hash = ?').bind(key).run();
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function adminApi(request, env, url) {
  var path = url.pathname;
  if (path === '/admin/api/status' && request.method === 'GET') return json({ setup_required: !(await secretValue(env, 'pw_hash')) });
  if (path === '/admin/api/setup' && request.method === 'POST') return setupAdmin(request, env);
  if (path === '/admin/api/login' && request.method === 'POST') return login(request, env);
  if (path === '/admin/api/logout' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
    return json({ ok: true }, 200, { 'Set-Cookie': 'pc_admin=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0' });
  }
  if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
  if (path === '/admin/api/me' && request.method === 'GET') return json({ ok: true });
  if (path === '/admin/api/posts' && request.method === 'GET') {
    var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.category,p.status,p.published_at,p.updated_at,(SELECT COUNT(*) FROM post_images i WHERE i.post_id=p.id) AS image_count FROM posts p ORDER BY p.updated_at DESC LIMIT 100").all();
    return json({ posts: rows.results || [] });
  }
  if (path === '/admin/api/posts' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var form = await request.formData();
    var titleEn = String(form.get('title_en') || '').trim(), titleEs = String(form.get('title_es') || '').trim();
    var bodyEn = String(form.get('body_en') || '').trim(), bodyEs = String(form.get('body_es') || '').trim();
    var id = String(form.get('id') || '').trim() || randomId(), category = String(form.get('category') || 'journal').trim().slice(0, 40) || 'journal';
    var status = form.get('status') === 'published' ? 'published' : 'draft';
    if (!titleEn || !bodyEn) return json({ error: 'English title and body are required' }, 400);
    if (titleEn.length > 140 || titleEs.length > 140 || bodyEn.length > 20000 || bodyEs.length > 20000) return json({ error: 'Text is too long' }, 400);
    var slug = slugify(form.get('slug') || titleEn), existing = await env.DB.prepare('SELECT id,published_at FROM posts WHERE id = ?').bind(id).first();
    var collision = await env.DB.prepare('SELECT id FROM posts WHERE slug = ? AND id != ?').bind(slug, id).first();
    if (collision) slug = slug + '-' + id.slice(0, 6);
    var now = new Date().toISOString(), publishedAt = status === 'published' ? ((existing && existing.published_at) || now) : null;
    var excerptEn = String(form.get('excerpt_en') || '').trim().slice(0, 280), excerptEs = String(form.get('excerpt_es') || '').trim().slice(0, 280);
    var statements = [];
    if (existing) statements.push(env.DB.prepare('UPDATE posts SET slug=?,title_en=?,title_es=?,excerpt_en=?,excerpt_es=?,body_en=?,body_es=?,category=?,status=?,published_at=?,updated_at=? WHERE id=?').bind(slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,id));
    else statements.push(env.DB.prepare('INSERT INTO posts (id,slug,title_en,title_es,excerpt_en,excerpt_es,body_en,body_es,category,status,published_at,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(id,slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,now));
    var files = form.getAll('photos').filter(function (f) { return f && typeof f.arrayBuffer === 'function' && f.size > 0; }).slice(0, 4);
    if (files.length) {
      for (var i = 0; i < files.length; i++) if (!/^image\/(jpeg|webp|png)$/.test(files[i].type) || files[i].size > MAX_IMAGE_BYTES) return json({ error: 'Each photo must be JPEG, WebP or PNG under 1.8 MB after compression' }, 413);
      statements.push(env.DB.prepare('DELETE FROM post_images WHERE post_id = ?').bind(id));
      for (var j = 0; j < files.length; j++) {
        var file = files[j], bytes = new Uint8Array(await file.arrayBuffer());
        statements.push(env.DB.prepare('INSERT INTO post_images (id,post_id,mime_type,alt_en,alt_es,data,size_bytes,sort_order,created_at) VALUES (?,?,?,?,?,?,?,?,?)').bind(randomId(),id,file.type,String(form.get('alt_en') || '').slice(0,180),String(form.get('alt_es') || '').slice(0,180),bytes,bytes.byteLength,j,now));
      }
    }
    await env.DB.batch(statements);
    return json({ ok: true, id: id, slug: slug, status: status });
  }
  var postMatch = path.match(/^\/admin\/api\/posts\/([A-Za-z0-9_-]+)$/);
  if (postMatch && request.method === 'GET') {
    var detail = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(postMatch[1]).first();
    if (!detail) return json({ error: 'Not found' }, 404);
    var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(postMatch[1]).all();
    detail.images = images.results || [];
    return json({ post: detail });
  }
  if (postMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(postMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/comments' && request.method === 'GET') {
    var statusFilter = url.searchParams.get('status') || 'pending';
    if (!['pending','approved','hidden','all'].includes(statusFilter)) statusFilter = 'pending';
    var sql = 'SELECT c.id,c.display_name,c.message,c.status,c.created_at,r.message AS reply_text,r.created_at AS replied_at,p.title_en,p.slug FROM comments c JOIN posts p ON p.id=c.post_id LEFT JOIN comment_replies r ON r.comment_id=c.id';
    if (statusFilter !== 'all') sql += ' WHERE c.status = ?';
    sql += ' ORDER BY c.created_at DESC LIMIT 100';
    var comments = statusFilter === 'all' ? await env.DB.prepare(sql).all() : await env.DB.prepare(sql).bind(statusFilter).all();
    return json({ comments: comments.results || [] });
  }
  var commentMatch = path.match(/^\/admin\/api\/comments\/([a-f0-9]+)$/);
  if (commentMatch && request.method === 'PATCH') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var change; try { change = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (typeof change.reply_text === 'string') {
      var replyText = change.reply_text.trim();
      if (replyText.length > 1500) return json({ error: 'Reply is too long (maximum 1,500 characters).' }, 400);
      if (replyText) {
        var replyNow = new Date().toISOString();
        await env.DB.prepare('INSERT INTO comment_replies (id,comment_id,message,created_at) VALUES (?,?,?,?) ON CONFLICT(comment_id) DO UPDATE SET message=excluded.message,created_at=excluded.created_at').bind(randomId(),commentMatch[1],replyText,replyNow).run();
      } else {
        await env.DB.prepare('DELETE FROM comment_replies WHERE comment_id=?').bind(commentMatch[1]).run();
      }
      return json({ ok: true });
    }
    if (!['pending','approved','hidden'].includes(change.status)) return json({ error: 'Invalid status' }, 400);
    await env.DB.prepare('UPDATE comments SET status=?,moderated_at=? WHERE id=?').bind(change.status,new Date().toISOString(),commentMatch[1]).run();
    return json({ ok: true });
  }
  if (commentMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM comments WHERE id = ?').bind(commentMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/settings' && request.method === 'GET') return json(await publicSettings(env));
  if (path === '/admin/api/settings' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var values; try { values = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    var whatsapp = String(values.whatsapp || '').replace(/[^\d]/g, '').slice(0, 18), telegramRaw = String(values.telegram || '').trim(), telegram = '';
    if (telegramRaw) {
      if (/^https:\/\/t\.me\/[A-Za-z0-9_]{5,32}\/?$/.test(telegramRaw)) telegram = telegramRaw.replace(/\/$/, '');
      else if (/^[A-Za-z0-9_]{5,32}$/.test(telegramRaw)) telegram = 'https://t.me/' + telegramRaw;
      else return json({ error: 'Enter a Telegram username or https://t.me link' }, 400);
    }
    var email = String(values.email || '').trim().slice(0, 160);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Enter a valid email address' }, 400);
    var now = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_whatsapp',whatsapp,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_telegram',telegram,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_email',email,now)
    ]);
    return json({ ok: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function publicApi(request, env, url) {
  if (url.pathname === '/api/posts' && request.method === 'GET') return json({ posts: await postList(env, 50) }, 200, { 'Cache-Control': 'public, max-age=60' });
  if (url.pathname === '/api/settings' && request.method === 'GET') return json(await publicSettings(env), 200, { 'Cache-Control': 'public, max-age=300' });
  var match = url.pathname.match(/^\/api\/posts\/([a-z0-9-]+)$/);
  if (match && request.method === 'GET') { var post = await getPost(env, match[1]); return post ? json({ post: post }, 200, { 'Cache-Control': 'public, max-age=60' }) : json({ error: 'Not found' }, 404); }
  if (url.pathname === '/api/comments' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (String(body.website || '').trim()) return json({ ok: true });
    var name = String(body.name || '').trim().slice(0, 60), message = String(body.message || '').trim(), slug = slugify(body.slug || '');
    if (!name || message.length < 3 || message.length > 1200) return json({ error: 'Check your name and comment (3–1,200 characters).' }, 400);
    if (!await rateLimit(env, request, 'comment_rate_limits', 3, 600)) return json({ error: 'Please wait before sending another comment.' }, 429);
    var post = await env.DB.prepare("SELECT id FROM posts WHERE slug=? AND status='published'").bind(slug).first();
    if (!post) return json({ error: 'Post not found' }, 404);
    await env.DB.prepare('INSERT INTO comments (id,post_id,display_name,message,status,ip_hash,created_at) VALUES (?,?,?,?,?,?,?)').bind(randomId(),post.id,name,message,'pending',await ipKey(env,request,'comments'),new Date().toISOString()).run();
    return json({ ok: true, pending: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function media(env, id) {
  var row = await env.DB.prepare('SELECT mime_type,data,size_bytes FROM post_images WHERE id=?').bind(id).first();
  if (!row) return new Response('Not found', { status: 404 });
  return new Response(row.data, { headers: { 'Content-Type': row.mime_type, 'Content-Length': String(row.size_bytes), 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}

async function renderSitemap(env) {
  var posts = await postList(env, 1000);
  var base = 'https://paintcoder.raybg.workers.dev';
  var urls = [
    '<url><loc>' + base + '/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/es/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/wall.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/es/novedades.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/ways-to-help.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/es/como-ayudar.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/log.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>',
    '<url><loc>' + base + '/es/transparencia.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>'
  ];
  posts.forEach(function (post) {
    urls.push('<url><loc>' + base + '/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
    urls.push('<url><loc>' + base + '/es/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
  });
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' + urls.join('') + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
}

export default {
  async fetch(request, env) {
    var url = new URL(request.url);
    try {
      if (request.method === 'GET' && url.pathname === '/support.html') return Response.redirect(new URL('/ways-to-help.html', url), 301);
      if (request.method === 'GET' && url.pathname === '/es/apoyar.html') return Response.redirect(new URL('/es/como-ayudar.html', url), 301);
      if (url.pathname === '/sitemap.xml' && request.method === 'GET') return await renderSitemap(env);
      if (url.pathname.startsWith('/admin/api/')) return await adminApi(request, env, url);
      if (url.pathname.startsWith('/api/')) return await publicApi(request, env, url);
      var mediaMatch = url.pathname.match(/^\/media\/([a-f0-9]+)$/);
      if (mediaMatch && request.method === 'GET') return await media(env, mediaMatch[1]);
      var postMatch = url.pathname.match(/^\/(?:es\/)?posts\/([a-z0-9-]+)\/?$/);
      if (postMatch && request.method === 'GET') return await renderPost(env, postMatch[1], url.pathname.startsWith('/es/') ? 'es' : 'en');
      return env.ASSETS.fetch(request);
    } catch (error) {
      console.error('Paintcoder request failed:', error && error.stack ? error.stack : error);
      if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin/api/')) return json({ error: 'The request could not be completed. Please try again.' }, 500);
      return new Response('Something went wrong. Please try again.', { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  }
};
) !== 0) {
    var upgradedSalt = base64url(crypto.getRandomValues(new Uint8Array(16)));
    var upgradedHash = await passwordHash(password, upgradedSalt);
    await env.DB.batch([
      env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_hash', upgradedHash),
      env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_salt', upgradedSalt)
    ]);
  }
  var key = await ipKey(env, request, 'admin_login_attempts');
  await env.DB.prepare('DELETE FROM admin_login_attempts WHERE ip_hash = ?').bind(key).run();
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function adminApi(request, env, url) {
  var path = url.pathname;
  if (path === '/admin/api/status' && request.method === 'GET') return json({ setup_required: !(await secretValue(env, 'pw_hash')) });
  if (path === '/admin/api/setup' && request.method === 'POST') return setupAdmin(request, env);
  if (path === '/admin/api/login' && request.method === 'POST') return login(request, env);
  if (path === '/admin/api/logout' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
    return json({ ok: true }, 200, { 'Set-Cookie': 'pc_admin=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0' });
  }
  if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
  if (path === '/admin/api/me' && request.method === 'GET') return json({ ok: true });
  if (path === '/admin/api/posts' && request.method === 'GET') {
    var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.category,p.status,p.published_at,p.updated_at,(SELECT COUNT(*) FROM post_images i WHERE i.post_id=p.id) AS image_count FROM posts p ORDER BY p.updated_at DESC LIMIT 100").all();
    return json({ posts: rows.results || [] });
  }
  if (path === '/admin/api/posts' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var form = await request.formData();
    var titleEn = String(form.get('title_en') || '').trim(), titleEs = String(form.get('title_es') || '').trim();
    var bodyEn = String(form.get('body_en') || '').trim(), bodyEs = String(form.get('body_es') || '').trim();
    var id = String(form.get('id') || '').trim() || randomId(), category = String(form.get('category') || 'journal').trim().slice(0, 40) || 'journal';
    var status = form.get('status') === 'published' ? 'published' : 'draft';
    if (!titleEn || !bodyEn) return json({ error: 'English title and body are required' }, 400);
    if (titleEn.length > 140 || titleEs.length > 140 || bodyEn.length > 20000 || bodyEs.length > 20000) return json({ error: 'Text is too long' }, 400);
    var slug = slugify(form.get('slug') || titleEn), existing = await env.DB.prepare('SELECT id,published_at FROM posts WHERE id = ?').bind(id).first();
    var collision = await env.DB.prepare('SELECT id FROM posts WHERE slug = ? AND id != ?').bind(slug, id).first();
    if (collision) slug = slug + '-' + id.slice(0, 6);
    var now = new Date().toISOString(), publishedAt = status === 'published' ? ((existing && existing.published_at) || now) : null;
    var excerptEn = String(form.get('excerpt_en') || '').trim().slice(0, 280), excerptEs = String(form.get('excerpt_es') || '').trim().slice(0, 280);
    var statements = [];
    if (existing) statements.push(env.DB.prepare('UPDATE posts SET slug=?,title_en=?,title_es=?,excerpt_en=?,excerpt_es=?,body_en=?,body_es=?,category=?,status=?,published_at=?,updated_at=? WHERE id=?').bind(slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,id));
    else statements.push(env.DB.prepare('INSERT INTO posts (id,slug,title_en,title_es,excerpt_en,excerpt_es,body_en,body_es,category,status,published_at,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(id,slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,now));
    var files = form.getAll('photos').filter(function (f) { return f && typeof f.arrayBuffer === 'function' && f.size > 0; }).slice(0, 4);
    if (files.length) {
      for (var i = 0; i < files.length; i++) if (!/^image\/(jpeg|webp|png)$/.test(files[i].type) || files[i].size > MAX_IMAGE_BYTES) return json({ error: 'Each photo must be JPEG, WebP or PNG under 1.8 MB after compression' }, 413);
      statements.push(env.DB.prepare('DELETE FROM post_images WHERE post_id = ?').bind(id));
      for (var j = 0; j < files.length; j++) {
        var file = files[j], bytes = new Uint8Array(await file.arrayBuffer());
        statements.push(env.DB.prepare('INSERT INTO post_images (id,post_id,mime_type,alt_en,alt_es,data,size_bytes,sort_order,created_at) VALUES (?,?,?,?,?,?,?,?,?)').bind(randomId(),id,file.type,String(form.get('alt_en') || '').slice(0,180),String(form.get('alt_es') || '').slice(0,180),bytes,bytes.byteLength,j,now));
      }
    }
    await env.DB.batch(statements);
    return json({ ok: true, id: id, slug: slug, status: status });
  }
  var postMatch = path.match(/^\/admin\/api\/posts\/([A-Za-z0-9_-]+)$/);
  if (postMatch && request.method === 'GET') {
    var detail = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(postMatch[1]).first();
    if (!detail) return json({ error: 'Not found' }, 404);
    var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(postMatch[1]).all();
    detail.images = images.results || [];
    return json({ post: detail });
  }
  if (postMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(postMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/comments' && request.method === 'GET') {
    var statusFilter = url.searchParams.get('status') || 'pending';
    if (!['pending','approved','hidden','all'].includes(statusFilter)) statusFilter = 'pending';
    var sql = 'SELECT c.id,c.display_name,c.message,c.status,c.created_at,r.message AS reply_text,r.created_at AS replied_at,p.title_en,p.slug FROM comments c JOIN posts p ON p.id=c.post_id LEFT JOIN comment_replies r ON r.comment_id=c.id';
    if (statusFilter !== 'all') sql += ' WHERE c.status = ?';
    sql += ' ORDER BY c.created_at DESC LIMIT 100';
    var comments = statusFilter === 'all' ? await env.DB.prepare(sql).all() : await env.DB.prepare(sql).bind(statusFilter).all();
    return json({ comments: comments.results || [] });
  }
  var commentMatch = path.match(/^\/admin\/api\/comments\/([a-f0-9]+)$/);
  if (commentMatch && request.method === 'PATCH') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var change; try { change = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (typeof change.reply_text === 'string') {
      var replyText = change.reply_text.trim();
      if (replyText.length > 1500) return json({ error: 'Reply is too long (maximum 1,500 characters).' }, 400);
      if (replyText) {
        var replyNow = new Date().toISOString();
        await env.DB.prepare('INSERT INTO comment_replies (id,comment_id,message,created_at) VALUES (?,?,?,?) ON CONFLICT(comment_id) DO UPDATE SET message=excluded.message,created_at=excluded.created_at').bind(randomId(),commentMatch[1],replyText,replyNow).run();
      } else {
        await env.DB.prepare('DELETE FROM comment_replies WHERE comment_id=?').bind(commentMatch[1]).run();
      }
      return json({ ok: true });
    }
    if (!['pending','approved','hidden'].includes(change.status)) return json({ error: 'Invalid status' }, 400);
    await env.DB.prepare('UPDATE comments SET status=?,moderated_at=? WHERE id=?').bind(change.status,new Date().toISOString(),commentMatch[1]).run();
    return json({ ok: true });
  }
  if (commentMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM comments WHERE id = ?').bind(commentMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/settings' && request.method === 'GET') return json(await publicSettings(env));
  if (path === '/admin/api/settings' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var values; try { values = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    var whatsapp = String(values.whatsapp || '').replace(/[^\d]/g, '').slice(0, 18), telegramRaw = String(values.telegram || '').trim(), telegram = '';
    if (telegramRaw) {
      if (/^https:\/\/t\.me\/[A-Za-z0-9_]{5,32}\/?$/.test(telegramRaw)) telegram = telegramRaw.replace(/\/$/, '');
      else if (/^[A-Za-z0-9_]{5,32}$/.test(telegramRaw)) telegram = 'https://t.me/' + telegramRaw;
      else return json({ error: 'Enter a Telegram username or https://t.me link' }, 400);
    }
    var email = String(values.email || '').trim().slice(0, 160);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Enter a valid email address' }, 400);
    var now = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_whatsapp',whatsapp,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_telegram',telegram,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_email',email,now)
    ]);
    return json({ ok: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function publicApi(request, env, url) {
  if (url.pathname === '/api/posts' && request.method === 'GET') return json({ posts: await postList(env, 50) }, 200, { 'Cache-Control': 'public, max-age=60' });
  if (url.pathname === '/api/settings' && request.method === 'GET') return json(await publicSettings(env), 200, { 'Cache-Control': 'public, max-age=300' });
  var match = url.pathname.match(/^\/api\/posts\/([a-z0-9-]+)$/);
  if (match && request.method === 'GET') { var post = await getPost(env, match[1]); return post ? json({ post: post }, 200, { 'Cache-Control': 'public, max-age=60' }) : json({ error: 'Not found' }, 404); }
  if (url.pathname === '/api/comments' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (String(body.website || '').trim()) return json({ ok: true });
    var name = String(body.name || '').trim().slice(0, 60), message = String(body.message || '').trim(), slug = slugify(body.slug || '');
    if (!name || message.length < 3 || message.length > 1200) return json({ error: 'Check your name and comment (3–1,200 characters).' }, 400);
    if (!await rateLimit(env, request, 'comment_rate_limits', 3, 600)) return json({ error: 'Please wait before sending another comment.' }, 429);
    var post = await env.DB.prepare("SELECT id FROM posts WHERE slug=? AND status='published'").bind(slug).first();
    if (!post) return json({ error: 'Post not found' }, 404);
    await env.DB.prepare('INSERT INTO comments (id,post_id,display_name,message,status,ip_hash,created_at) VALUES (?,?,?,?,?,?,?)').bind(randomId(),post.id,name,message,'pending',await ipKey(env,request,'comments'),new Date().toISOString()).run();
    return json({ ok: true, pending: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function media(env, id) {
  var row = await env.DB.prepare('SELECT mime_type,data,size_bytes FROM post_images WHERE id=?').bind(id).first();
  if (!row) return new Response('Not found', { status: 404 });
  return new Response(row.data, { headers: { 'Content-Type': row.mime_type, 'Content-Length': String(row.size_bytes), 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}

async function renderSitemap(env) {
  var posts = await postList(env, 1000);
  var base = 'https://paintcoder.raybg.workers.dev';
  var urls = [
    '<url><loc>' + base + '/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/es/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/wall.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/es/novedades.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/ways-to-help.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/es/como-ayudar.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/log.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>',
    '<url><loc>' + base + '/es/transparencia.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>'
  ];
  posts.forEach(function (post) {
    urls.push('<url><loc>' + base + '/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
    urls.push('<url><loc>' + base + '/es/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
  });
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' + urls.join('') + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
}

export default {
  async fetch(request, env) {
    var url = new URL(request.url);
    try {
      if (request.method === 'GET' && url.pathname === '/support.html') return Response.redirect(new URL('/ways-to-help.html', url), 301);
      if (request.method === 'GET' && url.pathname === '/es/apoyar.html') return Response.redirect(new URL('/es/como-ayudar.html', url), 301);
      if (url.pathname === '/sitemap.xml' && request.method === 'GET') return await renderSitemap(env);
      if (url.pathname.startsWith('/admin/api/')) return await adminApi(request, env, url);
      if (url.pathname.startsWith('/api/')) return await publicApi(request, env, url);
      var mediaMatch = url.pathname.match(/^\/media\/([a-f0-9]+)$/);
      if (mediaMatch && request.method === 'GET') return await media(env, mediaMatch[1]);
      var postMatch = url.pathname.match(/^\/(?:es\/)?posts\/([a-z0-9-]+)\/?$/);
      if (postMatch && request.method === 'GET') return await renderPost(env, postMatch[1], url.pathname.startsWith('/es/') ? 'es' : 'en');
      return env.ASSETS.fetch(request);
    } catch (error) {
      console.error('Paintcoder request failed:', error && error.stack ? error.stack : error);
      if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin/api/')) return json({ error: 'The request could not be completed. Please try again.' }, 500);
      return new Response('Something went wrong. Please try again.', { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  }
};
 + saltText + '
function constantTimeEqual(a, b) { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; var diff = 0; for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i); return diff === 0; }
function cookie(request, name) { var raw = request.headers.get('Cookie') || ''; var parts = raw.split(';'); for (var i = 0; i < parts.length; i++) { var p = parts[i].trim(); if (p.indexOf(name + '=') === 0) return p.slice(name.length + 1); } return ''; }
function sameOrigin(request) { var origin = request.headers.get('Origin'); return !!origin && origin === new URL(request.url).origin; }
async function verifyAdmin(request, env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) return false; var token = cookie(request, 'pc_admin'); var split = token.split('.'); if (split.length !== 2) return false; try { var payload = new TextDecoder().decode(fromBase64url(split[0])); var data = JSON.parse(payload); if (!data.exp || data.exp < Math.floor(Date.now() / 1000)) return false; var expected = base64url(await hmac(sessionSecret, split[0])); return constantTimeEqual(expected, split[1]); } catch (_) { return false; } }
function sessionCookie(token) { return 'pc_admin=' + token + '; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=' + SESSION_SECONDS; }
async function issueSession(env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) throw new Error('Admin session secret is not configured'); var payload = base64url(new TextEncoder().encode(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS }))); return payload + '.' + base64url(await hmac(sessionSecret, payload)); }
function ipAddress(request) { return request.headers.get('CF-Connecting-IP') || 'unknown'; }
async function ipKey(env, request, prefix) { var secret = await secretValue(env, 'rate_key') || await secretValue(env, 'sess_key') || 'paintcoder-rate-limit-v1'; return base64url(await hmac(secret, prefix + ':' + ipAddress(request))); }
async function rateLimit(env, request, table, maxHits, windowSeconds) {
  var key = await ipKey(env, request, table), now = Math.floor(Date.now() / 1000);
  var row = await env.DB.prepare('SELECT hits, window_started_at FROM ' + table + ' WHERE ip_hash = ?').bind(key).first();
  if (row && now - row.window_started_at < windowSeconds && row.hits >= maxHits) return false;
  if (!row || now - row.window_started_at >= windowSeconds) await env.DB.prepare('INSERT INTO ' + table + ' (ip_hash, window_started_at, hits) VALUES (?, ?, 1) ON CONFLICT(ip_hash) DO UPDATE SET window_started_at = excluded.window_started_at, hits = 1').bind(key, now).run();
  else await env.DB.prepare('UPDATE ' + table + ' SET hits = hits + 1 WHERE ip_hash = ?').bind(key).run();
  return true;
}
async function publicSettings(env) {
  var rows = await env.DB.prepare("SELECT key, value FROM site_settings WHERE key IN ('contact_whatsapp','contact_telegram','contact_email')").all(), values = {};
  (rows.results || []).forEach(function (r) { values[r.key] = r.value; });
  return { whatsapp: values.contact_whatsapp || '', telegram: values.contact_telegram || '', email: values.contact_email || '' };
}
async function postList(env, limit) {
  var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.excerpt_en,p.excerpt_es,p.category,p.published_at,(SELECT i.id FROM post_images i WHERE i.post_id=p.id ORDER BY i.sort_order LIMIT 1) AS cover_image_id,(SELECT COUNT(*) FROM post_images i2 WHERE i2.post_id=p.id) AS image_count FROM posts p WHERE p.status='published' ORDER BY p.published_at DESC LIMIT ?").bind(limit || 50).all();
  return rows.results || [];
}
async function getPost(env, slug) {
  var post = await env.DB.prepare("SELECT * FROM posts WHERE slug = ? AND status = 'published'").bind(slug).first();
  if (!post) return null;
  var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(post.id).all();
  var comments = await env.DB.prepare("SELECT c.id,c.display_name,c.message,c.created_at,r.message AS reply_text,r.created_at AS replied_at FROM comments c LEFT JOIN comment_replies r ON r.comment_id=c.id WHERE c.post_id = ? AND c.status = 'approved' ORDER BY c.created_at ASC LIMIT 100").bind(post.id).all();
  post.images = images.results || []; post.comments = comments.results || [];
  return post;
}
function contactLinks(settings, lang) {
  var items = [];
  if (settings.whatsapp) items.push('<a class="contact-link" href="https://wa.me/' + html(settings.whatsapp.replace(/\D/g, '')) + '" target="_blank" rel="noopener">WhatsApp</a>');
  if (settings.telegram) items.push('<a class="contact-link" href="' + html(settings.telegram) + '" target="_blank" rel="noopener">Telegram</a>');
  if (settings.email) items.push('<a class="contact-link" href="mailto:' + html(settings.email) + '">Email</a>');
  return items.length ? items.join('') : '<span class="muted">' + (lang === 'es' ? 'Añade tus vías directas desde el panel privado.' : 'Add your direct contact links from the private panel.') + '</span>';
}
async function renderPost(env, slug, lang) {
  var post = await getPost(env, slug);
  if (!post) return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  var isEs = lang === 'es', title = isEs ? (post.title_es || post.title_en) : post.title_en;
  var excerpt = isEs ? (post.excerpt_es || post.excerpt_en) : post.excerpt_en, body = isEs ? (post.body_es || post.body_en) : post.body_en;
  var images = post.images.map(function (img) { var alt = isEs ? (img.alt_es || img.alt_en) : (img.alt_en || img.alt_es); return '<figure><img src="/media/' + html(img.id) + '" alt="' + html(alt || title) + '" loading="lazy" decoding="async"><figcaption>' + html(alt) + '</figcaption></figure>'; }).join('');
  var comments = post.comments.map(function (c) { var reply = c.reply_text ? '<div class="comment-reply"><b>' + (isEs ? 'Respuesta de Rainer' : 'Reply from Rainer') + '</b>' + (c.replied_at ? '<time datetime="' + html(c.replied_at) + '">' + html(c.replied_at.slice(0, 10)) + '</time>' : '') + '<p>' + html(c.reply_text).replace(/\n/g, '<br>') + '</p></div>' : ''; return '<article class="comment"><b>' + html(c.display_name) + '</b><time datetime="' + html(c.created_at) + '">' + html(c.created_at.slice(0, 10)) + '</time><p>' + html(c.message).replace(/\n/g, '<br>') + '</p>' + reply + '</article>'; }).join('');
  var path = (isEs ? '/es/posts/' : '/posts/') + post.slug, description = excerpt || title, pageTitle = title + ' — Paintcoder', alternatePath = (isEs ? '/posts/' : '/es/posts/') + post.slug, journalPath = isEs ? '/es/novedades.html' : '/wall.html';
  var copy = isEs ? { back: 'Volver a las novedades', conversation: 'Conversación', form: 'Deja un comentario', name: 'Tu nombre', message: 'Comentario', submit: 'Enviar para revisión', note: 'Los comentarios se revisan antes de aparecer públicamente.', empty: 'Todavía no hay comentarios publicados.', home: 'Inicio', journal: 'Novedades' } : { back: 'Back to updates', conversation: 'Conversation', form: 'Leave a comment', name: 'Your name', message: 'Comment', submit: 'Send for review', note: 'Comments are reviewed before they appear publicly.', empty: 'No comments have been published yet.', home: 'Home', journal: 'Updates' };
  var structured = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description: description, datePublished: post.published_at, dateModified: post.updated_at, mainEntityOfPage: 'https://paintcoder.raybg.workers.dev' + path, author: { '@type': 'Person', name: 'Rainer' }, image: post.images.map(function (i) { return 'https://paintcoder.raybg.workers.dev/media/' + i.id; }) }).replace(/</g, '\\u003c');
  var settings = await publicSettings(env);
  var page = '<!doctype html><html lang="' + (isEs ? 'es' : 'en') + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + html(pageTitle) + '</title><meta name="description" content="' + html(description) + '"><link rel="canonical" href="https://paintcoder.raybg.workers.dev' + path + '"><link rel="alternate" hreflang="' + (isEs ? 'en' : 'es') + '" href="https://paintcoder.raybg.workers.dev' + alternatePath + '"><meta property="og:type" content="article"><meta property="og:site_name" content="Paintcoder"><meta property="og:title" content="' + html(pageTitle) + '"><meta property="og:description" content="' + html(description) + '"><meta name="theme-color" content="#F6F3EC"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">' + structured + '</script></head><body><div class="site-shell support-first"><nav class="site-nav"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="nav-links"><a href="' + (isEs ? '/es/' : '/') + '">' + copy.home + '</a><a href="' + (isEs ? '/es/como-ayudar.html' : '/ways-to-help.html') + '">' + (isEs ? 'Cómo ayudar' : 'Ways to help') + '</a><a href="' + journalPath + '">' + copy.journal + '</a><a href="' + (isEs ? '/posts/' + post.slug : '/es/posts/' + post.slug) + '" hreflang="' + (isEs ? 'en' : 'es') + '">' + (isEs ? 'English' : 'Español') + '</a></div></nav><main class="article-main"><a class="back-link" href="' + journalPath + '">← ' + copy.back + '</a><p class="eyebrow">' + html(post.category) + ' · ' + html((post.published_at || '').slice(0, 10)) + '</p><h1 class="article-title">' + html(title) + '</h1><p class="article-deck">' + html(description) + '</p><div class="article-body">' + images + paragraphs(body) + '</div><section class="comments-section"><h2>' + copy.conversation + '</h2><div id="comments-list">' + (comments || '<p class="muted">' + copy.empty + '</p>') + '</div><form id="comment-form" class="comment-form" data-slug="' + html(post.slug) + '"><h3>' + copy.form + '</h3><label>' + copy.name + '<input name="name" maxlength="60" required></label><label>' + copy.message + '<textarea name="message" maxlength="1200" required></textarea></label><label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><button class="button" type="submit">' + copy.submit + '</button><p id="comment-status" class="muted" role="status">' + copy.note + '</p></form></section></main><footer class="site-footer"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="contact-links">' + contactLinks(settings, lang) + '</div><p>© Paintcoder · ' + (isEs ? 'Petición personal de apoyo y registro transparente.' : 'A personal support request and transparency record.') + '</p></footer></div><script src="/js/post.js" defer></script><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"e5ce9297b1714a8cab73292cdc87c9bb"}\'></script></body></html>';
  return new Response(page, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=60' } });
}
async function setupAdmin(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  if (await secretValue(env, 'pw_hash')) return json({ error: 'Admin setup has already been completed' }, 409);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var supplied = String(body.setup_token || ''), expected = await secretValue(env, 'setup_key');
  if (!expected || !constantTimeEqual(supplied, expected)) return json({ error: 'Invalid one-time setup key' }, 403);
  var password = String(body.password || '');
  if (password.length < 24 || password.length > 160) return json({ error: 'Use a password with at least 24 characters.' }, 400);
  var saltBytes = crypto.getRandomValues(new Uint8Array(16)), sessionBytes = crypto.getRandomValues(new Uint8Array(32)), rateBytes = crypto.getRandomValues(new Uint8Array(32));
  var salt = base64url(saltBytes), session = base64url(sessionBytes), rate = base64url(rateBytes), hash = await sha256hex(salt + ':' + password);
  await env.DB.batch([
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_hash',hash),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_salt',salt),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('sess_key',session),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('rate_key',rate),
    env.DB.prepare("DELETE FROM pc_setup WHERE key = 'setup_key'")
  ]);
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function login(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  var storedHash = await secretValue(env, 'pw_hash'), salt = await secretValue(env, 'pw_salt');
  if (!storedHash || !salt || !await secretValue(env, 'sess_key')) return json({ error: 'Admin access is not configured yet' }, 503);
  if (!await rateLimit(env, request, 'admin_login_attempts', 10, 900)) return json({ error: 'Too many attempts. Try again later.' }, 429);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var candidate = await sha256hex(salt + ':' + String(body.password || ''));
  if (!constantTimeEqual(candidate, storedHash)) return json({ error: 'Incorrect password' }, 401);
  var key = await ipKey(env, request, 'admin_login_attempts');
  await env.DB.prepare('DELETE FROM admin_login_attempts WHERE ip_hash = ?').bind(key).run();
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function adminApi(request, env, url) {
  var path = url.pathname;
  if (path === '/admin/api/status' && request.method === 'GET') return json({ setup_required: !(await secretValue(env, 'pw_hash')) });
  if (path === '/admin/api/setup' && request.method === 'POST') return setupAdmin(request, env);
  if (path === '/admin/api/login' && request.method === 'POST') return login(request, env);
  if (path === '/admin/api/logout' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
    return json({ ok: true }, 200, { 'Set-Cookie': 'pc_admin=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0' });
  }
  if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
  if (path === '/admin/api/me' && request.method === 'GET') return json({ ok: true });
  if (path === '/admin/api/posts' && request.method === 'GET') {
    var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.category,p.status,p.published_at,p.updated_at,(SELECT COUNT(*) FROM post_images i WHERE i.post_id=p.id) AS image_count FROM posts p ORDER BY p.updated_at DESC LIMIT 100").all();
    return json({ posts: rows.results || [] });
  }
  if (path === '/admin/api/posts' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var form = await request.formData();
    var titleEn = String(form.get('title_en') || '').trim(), titleEs = String(form.get('title_es') || '').trim();
    var bodyEn = String(form.get('body_en') || '').trim(), bodyEs = String(form.get('body_es') || '').trim();
    var id = String(form.get('id') || '').trim() || randomId(), category = String(form.get('category') || 'journal').trim().slice(0, 40) || 'journal';
    var status = form.get('status') === 'published' ? 'published' : 'draft';
    if (!titleEn || !bodyEn) return json({ error: 'English title and body are required' }, 400);
    if (titleEn.length > 140 || titleEs.length > 140 || bodyEn.length > 20000 || bodyEs.length > 20000) return json({ error: 'Text is too long' }, 400);
    var slug = slugify(form.get('slug') || titleEn), existing = await env.DB.prepare('SELECT id,published_at FROM posts WHERE id = ?').bind(id).first();
    var collision = await env.DB.prepare('SELECT id FROM posts WHERE slug = ? AND id != ?').bind(slug, id).first();
    if (collision) slug = slug + '-' + id.slice(0, 6);
    var now = new Date().toISOString(), publishedAt = status === 'published' ? ((existing && existing.published_at) || now) : null;
    var excerptEn = String(form.get('excerpt_en') || '').trim().slice(0, 280), excerptEs = String(form.get('excerpt_es') || '').trim().slice(0, 280);
    var statements = [];
    if (existing) statements.push(env.DB.prepare('UPDATE posts SET slug=?,title_en=?,title_es=?,excerpt_en=?,excerpt_es=?,body_en=?,body_es=?,category=?,status=?,published_at=?,updated_at=? WHERE id=?').bind(slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,id));
    else statements.push(env.DB.prepare('INSERT INTO posts (id,slug,title_en,title_es,excerpt_en,excerpt_es,body_en,body_es,category,status,published_at,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(id,slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,now));
    var files = form.getAll('photos').filter(function (f) { return f && typeof f.arrayBuffer === 'function' && f.size > 0; }).slice(0, 4);
    if (files.length) {
      for (var i = 0; i < files.length; i++) if (!/^image\/(jpeg|webp|png)$/.test(files[i].type) || files[i].size > MAX_IMAGE_BYTES) return json({ error: 'Each photo must be JPEG, WebP or PNG under 1.8 MB after compression' }, 413);
      statements.push(env.DB.prepare('DELETE FROM post_images WHERE post_id = ?').bind(id));
      for (var j = 0; j < files.length; j++) {
        var file = files[j], bytes = new Uint8Array(await file.arrayBuffer());
        statements.push(env.DB.prepare('INSERT INTO post_images (id,post_id,mime_type,alt_en,alt_es,data,size_bytes,sort_order,created_at) VALUES (?,?,?,?,?,?,?,?,?)').bind(randomId(),id,file.type,String(form.get('alt_en') || '').slice(0,180),String(form.get('alt_es') || '').slice(0,180),bytes,bytes.byteLength,j,now));
      }
    }
    await env.DB.batch(statements);
    return json({ ok: true, id: id, slug: slug, status: status });
  }
  var postMatch = path.match(/^\/admin\/api\/posts\/([A-Za-z0-9_-]+)$/);
  if (postMatch && request.method === 'GET') {
    var detail = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(postMatch[1]).first();
    if (!detail) return json({ error: 'Not found' }, 404);
    var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(postMatch[1]).all();
    detail.images = images.results || [];
    return json({ post: detail });
  }
  if (postMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(postMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/comments' && request.method === 'GET') {
    var statusFilter = url.searchParams.get('status') || 'pending';
    if (!['pending','approved','hidden','all'].includes(statusFilter)) statusFilter = 'pending';
    var sql = 'SELECT c.id,c.display_name,c.message,c.status,c.created_at,r.message AS reply_text,r.created_at AS replied_at,p.title_en,p.slug FROM comments c JOIN posts p ON p.id=c.post_id LEFT JOIN comment_replies r ON r.comment_id=c.id';
    if (statusFilter !== 'all') sql += ' WHERE c.status = ?';
    sql += ' ORDER BY c.created_at DESC LIMIT 100';
    var comments = statusFilter === 'all' ? await env.DB.prepare(sql).all() : await env.DB.prepare(sql).bind(statusFilter).all();
    return json({ comments: comments.results || [] });
  }
  var commentMatch = path.match(/^\/admin\/api\/comments\/([a-f0-9]+)$/);
  if (commentMatch && request.method === 'PATCH') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var change; try { change = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (typeof change.reply_text === 'string') {
      var replyText = change.reply_text.trim();
      if (replyText.length > 1500) return json({ error: 'Reply is too long (maximum 1,500 characters).' }, 400);
      if (replyText) {
        var replyNow = new Date().toISOString();
        await env.DB.prepare('INSERT INTO comment_replies (id,comment_id,message,created_at) VALUES (?,?,?,?) ON CONFLICT(comment_id) DO UPDATE SET message=excluded.message,created_at=excluded.created_at').bind(randomId(),commentMatch[1],replyText,replyNow).run();
      } else {
        await env.DB.prepare('DELETE FROM comment_replies WHERE comment_id=?').bind(commentMatch[1]).run();
      }
      return json({ ok: true });
    }
    if (!['pending','approved','hidden'].includes(change.status)) return json({ error: 'Invalid status' }, 400);
    await env.DB.prepare('UPDATE comments SET status=?,moderated_at=? WHERE id=?').bind(change.status,new Date().toISOString(),commentMatch[1]).run();
    return json({ ok: true });
  }
  if (commentMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM comments WHERE id = ?').bind(commentMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/settings' && request.method === 'GET') return json(await publicSettings(env));
  if (path === '/admin/api/settings' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var values; try { values = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    var whatsapp = String(values.whatsapp || '').replace(/[^\d]/g, '').slice(0, 18), telegramRaw = String(values.telegram || '').trim(), telegram = '';
    if (telegramRaw) {
      if (/^https:\/\/t\.me\/[A-Za-z0-9_]{5,32}\/?$/.test(telegramRaw)) telegram = telegramRaw.replace(/\/$/, '');
      else if (/^[A-Za-z0-9_]{5,32}$/.test(telegramRaw)) telegram = 'https://t.me/' + telegramRaw;
      else return json({ error: 'Enter a Telegram username or https://t.me link' }, 400);
    }
    var email = String(values.email || '').trim().slice(0, 160);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Enter a valid email address' }, 400);
    var now = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_whatsapp',whatsapp,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_telegram',telegram,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_email',email,now)
    ]);
    return json({ ok: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function publicApi(request, env, url) {
  if (url.pathname === '/api/posts' && request.method === 'GET') return json({ posts: await postList(env, 50) }, 200, { 'Cache-Control': 'public, max-age=60' });
  if (url.pathname === '/api/settings' && request.method === 'GET') return json(await publicSettings(env), 200, { 'Cache-Control': 'public, max-age=300' });
  var match = url.pathname.match(/^\/api\/posts\/([a-z0-9-]+)$/);
  if (match && request.method === 'GET') { var post = await getPost(env, match[1]); return post ? json({ post: post }, 200, { 'Cache-Control': 'public, max-age=60' }) : json({ error: 'Not found' }, 404); }
  if (url.pathname === '/api/comments' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (String(body.website || '').trim()) return json({ ok: true });
    var name = String(body.name || '').trim().slice(0, 60), message = String(body.message || '').trim(), slug = slugify(body.slug || '');
    if (!name || message.length < 3 || message.length > 1200) return json({ error: 'Check your name and comment (3–1,200 characters).' }, 400);
    if (!await rateLimit(env, request, 'comment_rate_limits', 3, 600)) return json({ error: 'Please wait before sending another comment.' }, 429);
    var post = await env.DB.prepare("SELECT id FROM posts WHERE slug=? AND status='published'").bind(slug).first();
    if (!post) return json({ error: 'Post not found' }, 404);
    await env.DB.prepare('INSERT INTO comments (id,post_id,display_name,message,status,ip_hash,created_at) VALUES (?,?,?,?,?,?,?)').bind(randomId(),post.id,name,message,'pending',await ipKey(env,request,'comments'),new Date().toISOString()).run();
    return json({ ok: true, pending: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function media(env, id) {
  var row = await env.DB.prepare('SELECT mime_type,data,size_bytes FROM post_images WHERE id=?').bind(id).first();
  if (!row) return new Response('Not found', { status: 404 });
  return new Response(row.data, { headers: { 'Content-Type': row.mime_type, 'Content-Length': String(row.size_bytes), 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}

async function renderSitemap(env) {
  var posts = await postList(env, 1000);
  var base = 'https://paintcoder.raybg.workers.dev';
  var urls = [
    '<url><loc>' + base + '/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/es/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/wall.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/es/novedades.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/ways-to-help.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/es/como-ayudar.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/log.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>',
    '<url><loc>' + base + '/es/transparencia.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>'
  ];
  posts.forEach(function (post) {
    urls.push('<url><loc>' + base + '/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
    urls.push('<url><loc>' + base + '/es/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
  });
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' + urls.join('') + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
}

export default {
  async fetch(request, env) {
    var url = new URL(request.url);
    try {
      if (request.method === 'GET' && url.pathname === '/support.html') return Response.redirect(new URL('/ways-to-help.html', url), 301);
      if (request.method === 'GET' && url.pathname === '/es/apoyar.html') return Response.redirect(new URL('/es/como-ayudar.html', url), 301);
      if (url.pathname === '/sitemap.xml' && request.method === 'GET') return await renderSitemap(env);
      if (url.pathname.startsWith('/admin/api/')) return await adminApi(request, env, url);
      if (url.pathname.startsWith('/api/')) return await publicApi(request, env, url);
      var mediaMatch = url.pathname.match(/^\/media\/([a-f0-9]+)$/);
      if (mediaMatch && request.method === 'GET') return await media(env, mediaMatch[1]);
      var postMatch = url.pathname.match(/^\/(?:es\/)?posts\/([a-z0-9-]+)\/?$/);
      if (postMatch && request.method === 'GET') return await renderPost(env, postMatch[1], url.pathname.startsWith('/es/') ? 'es' : 'en');
      return env.ASSETS.fetch(request);
    } catch (error) {
      console.error('Paintcoder request failed:', error && error.stack ? error.stack : error);
      if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin/api/')) return json({ error: 'The request could not be completed. Please try again.' }, 500);
      return new Response('Something went wrong. Please try again.', { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  }
};
 + base64url(bits); }
async function verifyPassword(password, storedHash, legacySalt) { if (storedHash.indexOf('pbkdf2-sha256
function constantTimeEqual(a, b) { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; var diff = 0; for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i); return diff === 0; }
function cookie(request, name) { var raw = request.headers.get('Cookie') || ''; var parts = raw.split(';'); for (var i = 0; i < parts.length; i++) { var p = parts[i].trim(); if (p.indexOf(name + '=') === 0) return p.slice(name.length + 1); } return ''; }
function sameOrigin(request) { var origin = request.headers.get('Origin'); return !!origin && origin === new URL(request.url).origin; }
async function verifyAdmin(request, env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) return false; var token = cookie(request, 'pc_admin'); var split = token.split('.'); if (split.length !== 2) return false; try { var payload = new TextDecoder().decode(fromBase64url(split[0])); var data = JSON.parse(payload); if (!data.exp || data.exp < Math.floor(Date.now() / 1000)) return false; var expected = base64url(await hmac(sessionSecret, split[0])); return constantTimeEqual(expected, split[1]); } catch (_) { return false; } }
function sessionCookie(token) { return 'pc_admin=' + token + '; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=' + SESSION_SECONDS; }
async function issueSession(env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) throw new Error('Admin session secret is not configured'); var payload = base64url(new TextEncoder().encode(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS }))); return payload + '.' + base64url(await hmac(sessionSecret, payload)); }
function ipAddress(request) { return request.headers.get('CF-Connecting-IP') || 'unknown'; }
async function ipKey(env, request, prefix) { var secret = await secretValue(env, 'rate_key') || await secretValue(env, 'sess_key') || 'paintcoder-rate-limit-v1'; return base64url(await hmac(secret, prefix + ':' + ipAddress(request))); }
async function rateLimit(env, request, table, maxHits, windowSeconds) {
  var key = await ipKey(env, request, table), now = Math.floor(Date.now() / 1000);
  var row = await env.DB.prepare('SELECT hits, window_started_at FROM ' + table + ' WHERE ip_hash = ?').bind(key).first();
  if (row && now - row.window_started_at < windowSeconds && row.hits >= maxHits) return false;
  if (!row || now - row.window_started_at >= windowSeconds) await env.DB.prepare('INSERT INTO ' + table + ' (ip_hash, window_started_at, hits) VALUES (?, ?, 1) ON CONFLICT(ip_hash) DO UPDATE SET window_started_at = excluded.window_started_at, hits = 1').bind(key, now).run();
  else await env.DB.prepare('UPDATE ' + table + ' SET hits = hits + 1 WHERE ip_hash = ?').bind(key).run();
  return true;
}
async function publicSettings(env) {
  var rows = await env.DB.prepare("SELECT key, value FROM site_settings WHERE key IN ('contact_whatsapp','contact_telegram','contact_email')").all(), values = {};
  (rows.results || []).forEach(function (r) { values[r.key] = r.value; });
  return { whatsapp: values.contact_whatsapp || '', telegram: values.contact_telegram || '', email: values.contact_email || '' };
}
async function postList(env, limit) {
  var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.excerpt_en,p.excerpt_es,p.category,p.published_at,(SELECT i.id FROM post_images i WHERE i.post_id=p.id ORDER BY i.sort_order LIMIT 1) AS cover_image_id,(SELECT COUNT(*) FROM post_images i2 WHERE i2.post_id=p.id) AS image_count FROM posts p WHERE p.status='published' ORDER BY p.published_at DESC LIMIT ?").bind(limit || 50).all();
  return rows.results || [];
}
async function getPost(env, slug) {
  var post = await env.DB.prepare("SELECT * FROM posts WHERE slug = ? AND status = 'published'").bind(slug).first();
  if (!post) return null;
  var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(post.id).all();
  var comments = await env.DB.prepare("SELECT c.id,c.display_name,c.message,c.created_at,r.message AS reply_text,r.created_at AS replied_at FROM comments c LEFT JOIN comment_replies r ON r.comment_id=c.id WHERE c.post_id = ? AND c.status = 'approved' ORDER BY c.created_at ASC LIMIT 100").bind(post.id).all();
  post.images = images.results || []; post.comments = comments.results || [];
  return post;
}
function contactLinks(settings, lang) {
  var items = [];
  if (settings.whatsapp) items.push('<a class="contact-link" href="https://wa.me/' + html(settings.whatsapp.replace(/\D/g, '')) + '" target="_blank" rel="noopener">WhatsApp</a>');
  if (settings.telegram) items.push('<a class="contact-link" href="' + html(settings.telegram) + '" target="_blank" rel="noopener">Telegram</a>');
  if (settings.email) items.push('<a class="contact-link" href="mailto:' + html(settings.email) + '">Email</a>');
  return items.length ? items.join('') : '<span class="muted">' + (lang === 'es' ? 'Añade tus vías directas desde el panel privado.' : 'Add your direct contact links from the private panel.') + '</span>';
}
async function renderPost(env, slug, lang) {
  var post = await getPost(env, slug);
  if (!post) return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  var isEs = lang === 'es', title = isEs ? (post.title_es || post.title_en) : post.title_en;
  var excerpt = isEs ? (post.excerpt_es || post.excerpt_en) : post.excerpt_en, body = isEs ? (post.body_es || post.body_en) : post.body_en;
  var images = post.images.map(function (img) { var alt = isEs ? (img.alt_es || img.alt_en) : (img.alt_en || img.alt_es); return '<figure><img src="/media/' + html(img.id) + '" alt="' + html(alt || title) + '" loading="lazy" decoding="async"><figcaption>' + html(alt) + '</figcaption></figure>'; }).join('');
  var comments = post.comments.map(function (c) { var reply = c.reply_text ? '<div class="comment-reply"><b>' + (isEs ? 'Respuesta de Rainer' : 'Reply from Rainer') + '</b>' + (c.replied_at ? '<time datetime="' + html(c.replied_at) + '">' + html(c.replied_at.slice(0, 10)) + '</time>' : '') + '<p>' + html(c.reply_text).replace(/\n/g, '<br>') + '</p></div>' : ''; return '<article class="comment"><b>' + html(c.display_name) + '</b><time datetime="' + html(c.created_at) + '">' + html(c.created_at.slice(0, 10)) + '</time><p>' + html(c.message).replace(/\n/g, '<br>') + '</p>' + reply + '</article>'; }).join('');
  var path = (isEs ? '/es/posts/' : '/posts/') + post.slug, description = excerpt || title, pageTitle = title + ' — Paintcoder', alternatePath = (isEs ? '/posts/' : '/es/posts/') + post.slug, journalPath = isEs ? '/es/novedades.html' : '/wall.html';
  var copy = isEs ? { back: 'Volver a las novedades', conversation: 'Conversación', form: 'Deja un comentario', name: 'Tu nombre', message: 'Comentario', submit: 'Enviar para revisión', note: 'Los comentarios se revisan antes de aparecer públicamente.', empty: 'Todavía no hay comentarios publicados.', home: 'Inicio', journal: 'Novedades' } : { back: 'Back to updates', conversation: 'Conversation', form: 'Leave a comment', name: 'Your name', message: 'Comment', submit: 'Send for review', note: 'Comments are reviewed before they appear publicly.', empty: 'No comments have been published yet.', home: 'Home', journal: 'Updates' };
  var structured = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description: description, datePublished: post.published_at, dateModified: post.updated_at, mainEntityOfPage: 'https://paintcoder.raybg.workers.dev' + path, author: { '@type': 'Person', name: 'Rainer' }, image: post.images.map(function (i) { return 'https://paintcoder.raybg.workers.dev/media/' + i.id; }) }).replace(/</g, '\\u003c');
  var settings = await publicSettings(env);
  var page = '<!doctype html><html lang="' + (isEs ? 'es' : 'en') + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + html(pageTitle) + '</title><meta name="description" content="' + html(description) + '"><link rel="canonical" href="https://paintcoder.raybg.workers.dev' + path + '"><link rel="alternate" hreflang="' + (isEs ? 'en' : 'es') + '" href="https://paintcoder.raybg.workers.dev' + alternatePath + '"><meta property="og:type" content="article"><meta property="og:site_name" content="Paintcoder"><meta property="og:title" content="' + html(pageTitle) + '"><meta property="og:description" content="' + html(description) + '"><meta name="theme-color" content="#F6F3EC"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">' + structured + '</script></head><body><div class="site-shell support-first"><nav class="site-nav"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="nav-links"><a href="' + (isEs ? '/es/' : '/') + '">' + copy.home + '</a><a href="' + (isEs ? '/es/como-ayudar.html' : '/ways-to-help.html') + '">' + (isEs ? 'Cómo ayudar' : 'Ways to help') + '</a><a href="' + journalPath + '">' + copy.journal + '</a><a href="' + (isEs ? '/posts/' + post.slug : '/es/posts/' + post.slug) + '" hreflang="' + (isEs ? 'en' : 'es') + '">' + (isEs ? 'English' : 'Español') + '</a></div></nav><main class="article-main"><a class="back-link" href="' + journalPath + '">← ' + copy.back + '</a><p class="eyebrow">' + html(post.category) + ' · ' + html((post.published_at || '').slice(0, 10)) + '</p><h1 class="article-title">' + html(title) + '</h1><p class="article-deck">' + html(description) + '</p><div class="article-body">' + images + paragraphs(body) + '</div><section class="comments-section"><h2>' + copy.conversation + '</h2><div id="comments-list">' + (comments || '<p class="muted">' + copy.empty + '</p>') + '</div><form id="comment-form" class="comment-form" data-slug="' + html(post.slug) + '"><h3>' + copy.form + '</h3><label>' + copy.name + '<input name="name" maxlength="60" required></label><label>' + copy.message + '<textarea name="message" maxlength="1200" required></textarea></label><label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><button class="button" type="submit">' + copy.submit + '</button><p id="comment-status" class="muted" role="status">' + copy.note + '</p></form></section></main><footer class="site-footer"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="contact-links">' + contactLinks(settings, lang) + '</div><p>© Paintcoder · ' + (isEs ? 'Petición personal de apoyo y registro transparente.' : 'A personal support request and transparency record.') + '</p></footer></div><script src="/js/post.js" defer></script><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"e5ce9297b1714a8cab73292cdc87c9bb"}\'></script></body></html>';
  return new Response(page, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=60' } });
}
async function setupAdmin(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  if (await secretValue(env, 'pw_hash')) return json({ error: 'Admin setup has already been completed' }, 409);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var supplied = String(body.setup_token || ''), expected = await secretValue(env, 'setup_key');
  if (!expected || !constantTimeEqual(supplied, expected)) return json({ error: 'Invalid one-time setup key' }, 403);
  var password = String(body.password || '');
  if (password.length < 24 || password.length > 160) return json({ error: 'Use a password with at least 24 characters.' }, 400);
  var saltBytes = crypto.getRandomValues(new Uint8Array(16)), sessionBytes = crypto.getRandomValues(new Uint8Array(32)), rateBytes = crypto.getRandomValues(new Uint8Array(32));
  var salt = base64url(saltBytes), session = base64url(sessionBytes), rate = base64url(rateBytes), hash = await sha256hex(salt + ':' + password);
  await env.DB.batch([
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_hash',hash),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_salt',salt),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('sess_key',session),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('rate_key',rate),
    env.DB.prepare("DELETE FROM pc_setup WHERE key = 'setup_key'")
  ]);
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function login(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  var storedHash = await secretValue(env, 'pw_hash'), salt = await secretValue(env, 'pw_salt');
  if (!storedHash || !salt || !await secretValue(env, 'sess_key')) return json({ error: 'Admin access is not configured yet' }, 503);
  if (!await rateLimit(env, request, 'admin_login_attempts', 10, 900)) return json({ error: 'Too many attempts. Try again later.' }, 429);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var candidate = await sha256hex(salt + ':' + String(body.password || ''));
  if (!constantTimeEqual(candidate, storedHash)) return json({ error: 'Incorrect password' }, 401);
  var key = await ipKey(env, request, 'admin_login_attempts');
  await env.DB.prepare('DELETE FROM admin_login_attempts WHERE ip_hash = ?').bind(key).run();
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function adminApi(request, env, url) {
  var path = url.pathname;
  if (path === '/admin/api/status' && request.method === 'GET') return json({ setup_required: !(await secretValue(env, 'pw_hash')) });
  if (path === '/admin/api/setup' && request.method === 'POST') return setupAdmin(request, env);
  if (path === '/admin/api/login' && request.method === 'POST') return login(request, env);
  if (path === '/admin/api/logout' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
    return json({ ok: true }, 200, { 'Set-Cookie': 'pc_admin=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0' });
  }
  if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
  if (path === '/admin/api/me' && request.method === 'GET') return json({ ok: true });
  if (path === '/admin/api/posts' && request.method === 'GET') {
    var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.category,p.status,p.published_at,p.updated_at,(SELECT COUNT(*) FROM post_images i WHERE i.post_id=p.id) AS image_count FROM posts p ORDER BY p.updated_at DESC LIMIT 100").all();
    return json({ posts: rows.results || [] });
  }
  if (path === '/admin/api/posts' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var form = await request.formData();
    var titleEn = String(form.get('title_en') || '').trim(), titleEs = String(form.get('title_es') || '').trim();
    var bodyEn = String(form.get('body_en') || '').trim(), bodyEs = String(form.get('body_es') || '').trim();
    var id = String(form.get('id') || '').trim() || randomId(), category = String(form.get('category') || 'journal').trim().slice(0, 40) || 'journal';
    var status = form.get('status') === 'published' ? 'published' : 'draft';
    if (!titleEn || !bodyEn) return json({ error: 'English title and body are required' }, 400);
    if (titleEn.length > 140 || titleEs.length > 140 || bodyEn.length > 20000 || bodyEs.length > 20000) return json({ error: 'Text is too long' }, 400);
    var slug = slugify(form.get('slug') || titleEn), existing = await env.DB.prepare('SELECT id,published_at FROM posts WHERE id = ?').bind(id).first();
    var collision = await env.DB.prepare('SELECT id FROM posts WHERE slug = ? AND id != ?').bind(slug, id).first();
    if (collision) slug = slug + '-' + id.slice(0, 6);
    var now = new Date().toISOString(), publishedAt = status === 'published' ? ((existing && existing.published_at) || now) : null;
    var excerptEn = String(form.get('excerpt_en') || '').trim().slice(0, 280), excerptEs = String(form.get('excerpt_es') || '').trim().slice(0, 280);
    var statements = [];
    if (existing) statements.push(env.DB.prepare('UPDATE posts SET slug=?,title_en=?,title_es=?,excerpt_en=?,excerpt_es=?,body_en=?,body_es=?,category=?,status=?,published_at=?,updated_at=? WHERE id=?').bind(slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,id));
    else statements.push(env.DB.prepare('INSERT INTO posts (id,slug,title_en,title_es,excerpt_en,excerpt_es,body_en,body_es,category,status,published_at,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(id,slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,now));
    var files = form.getAll('photos').filter(function (f) { return f && typeof f.arrayBuffer === 'function' && f.size > 0; }).slice(0, 4);
    if (files.length) {
      for (var i = 0; i < files.length; i++) if (!/^image\/(jpeg|webp|png)$/.test(files[i].type) || files[i].size > MAX_IMAGE_BYTES) return json({ error: 'Each photo must be JPEG, WebP or PNG under 1.8 MB after compression' }, 413);
      statements.push(env.DB.prepare('DELETE FROM post_images WHERE post_id = ?').bind(id));
      for (var j = 0; j < files.length; j++) {
        var file = files[j], bytes = new Uint8Array(await file.arrayBuffer());
        statements.push(env.DB.prepare('INSERT INTO post_images (id,post_id,mime_type,alt_en,alt_es,data,size_bytes,sort_order,created_at) VALUES (?,?,?,?,?,?,?,?,?)').bind(randomId(),id,file.type,String(form.get('alt_en') || '').slice(0,180),String(form.get('alt_es') || '').slice(0,180),bytes,bytes.byteLength,j,now));
      }
    }
    await env.DB.batch(statements);
    return json({ ok: true, id: id, slug: slug, status: status });
  }
  var postMatch = path.match(/^\/admin\/api\/posts\/([A-Za-z0-9_-]+)$/);
  if (postMatch && request.method === 'GET') {
    var detail = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(postMatch[1]).first();
    if (!detail) return json({ error: 'Not found' }, 404);
    var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(postMatch[1]).all();
    detail.images = images.results || [];
    return json({ post: detail });
  }
  if (postMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(postMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/comments' && request.method === 'GET') {
    var statusFilter = url.searchParams.get('status') || 'pending';
    if (!['pending','approved','hidden','all'].includes(statusFilter)) statusFilter = 'pending';
    var sql = 'SELECT c.id,c.display_name,c.message,c.status,c.created_at,r.message AS reply_text,r.created_at AS replied_at,p.title_en,p.slug FROM comments c JOIN posts p ON p.id=c.post_id LEFT JOIN comment_replies r ON r.comment_id=c.id';
    if (statusFilter !== 'all') sql += ' WHERE c.status = ?';
    sql += ' ORDER BY c.created_at DESC LIMIT 100';
    var comments = statusFilter === 'all' ? await env.DB.prepare(sql).all() : await env.DB.prepare(sql).bind(statusFilter).all();
    return json({ comments: comments.results || [] });
  }
  var commentMatch = path.match(/^\/admin\/api\/comments\/([a-f0-9]+)$/);
  if (commentMatch && request.method === 'PATCH') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var change; try { change = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (typeof change.reply_text === 'string') {
      var replyText = change.reply_text.trim();
      if (replyText.length > 1500) return json({ error: 'Reply is too long (maximum 1,500 characters).' }, 400);
      if (replyText) {
        var replyNow = new Date().toISOString();
        await env.DB.prepare('INSERT INTO comment_replies (id,comment_id,message,created_at) VALUES (?,?,?,?) ON CONFLICT(comment_id) DO UPDATE SET message=excluded.message,created_at=excluded.created_at').bind(randomId(),commentMatch[1],replyText,replyNow).run();
      } else {
        await env.DB.prepare('DELETE FROM comment_replies WHERE comment_id=?').bind(commentMatch[1]).run();
      }
      return json({ ok: true });
    }
    if (!['pending','approved','hidden'].includes(change.status)) return json({ error: 'Invalid status' }, 400);
    await env.DB.prepare('UPDATE comments SET status=?,moderated_at=? WHERE id=?').bind(change.status,new Date().toISOString(),commentMatch[1]).run();
    return json({ ok: true });
  }
  if (commentMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM comments WHERE id = ?').bind(commentMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/settings' && request.method === 'GET') return json(await publicSettings(env));
  if (path === '/admin/api/settings' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var values; try { values = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    var whatsapp = String(values.whatsapp || '').replace(/[^\d]/g, '').slice(0, 18), telegramRaw = String(values.telegram || '').trim(), telegram = '';
    if (telegramRaw) {
      if (/^https:\/\/t\.me\/[A-Za-z0-9_]{5,32}\/?$/.test(telegramRaw)) telegram = telegramRaw.replace(/\/$/, '');
      else if (/^[A-Za-z0-9_]{5,32}$/.test(telegramRaw)) telegram = 'https://t.me/' + telegramRaw;
      else return json({ error: 'Enter a Telegram username or https://t.me link' }, 400);
    }
    var email = String(values.email || '').trim().slice(0, 160);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Enter a valid email address' }, 400);
    var now = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_whatsapp',whatsapp,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_telegram',telegram,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_email',email,now)
    ]);
    return json({ ok: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function publicApi(request, env, url) {
  if (url.pathname === '/api/posts' && request.method === 'GET') return json({ posts: await postList(env, 50) }, 200, { 'Cache-Control': 'public, max-age=60' });
  if (url.pathname === '/api/settings' && request.method === 'GET') return json(await publicSettings(env), 200, { 'Cache-Control': 'public, max-age=300' });
  var match = url.pathname.match(/^\/api\/posts\/([a-z0-9-]+)$/);
  if (match && request.method === 'GET') { var post = await getPost(env, match[1]); return post ? json({ post: post }, 200, { 'Cache-Control': 'public, max-age=60' }) : json({ error: 'Not found' }, 404); }
  if (url.pathname === '/api/comments' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (String(body.website || '').trim()) return json({ ok: true });
    var name = String(body.name || '').trim().slice(0, 60), message = String(body.message || '').trim(), slug = slugify(body.slug || '');
    if (!name || message.length < 3 || message.length > 1200) return json({ error: 'Check your name and comment (3–1,200 characters).' }, 400);
    if (!await rateLimit(env, request, 'comment_rate_limits', 3, 600)) return json({ error: 'Please wait before sending another comment.' }, 429);
    var post = await env.DB.prepare("SELECT id FROM posts WHERE slug=? AND status='published'").bind(slug).first();
    if (!post) return json({ error: 'Post not found' }, 404);
    await env.DB.prepare('INSERT INTO comments (id,post_id,display_name,message,status,ip_hash,created_at) VALUES (?,?,?,?,?,?,?)').bind(randomId(),post.id,name,message,'pending',await ipKey(env,request,'comments'),new Date().toISOString()).run();
    return json({ ok: true, pending: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function media(env, id) {
  var row = await env.DB.prepare('SELECT mime_type,data,size_bytes FROM post_images WHERE id=?').bind(id).first();
  if (!row) return new Response('Not found', { status: 404 });
  return new Response(row.data, { headers: { 'Content-Type': row.mime_type, 'Content-Length': String(row.size_bytes), 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}

async function renderSitemap(env) {
  var posts = await postList(env, 1000);
  var base = 'https://paintcoder.raybg.workers.dev';
  var urls = [
    '<url><loc>' + base + '/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/es/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/wall.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/es/novedades.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/ways-to-help.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/es/como-ayudar.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/log.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>',
    '<url><loc>' + base + '/es/transparencia.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>'
  ];
  posts.forEach(function (post) {
    urls.push('<url><loc>' + base + '/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
    urls.push('<url><loc>' + base + '/es/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
  });
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' + urls.join('') + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
}

export default {
  async fetch(request, env) {
    var url = new URL(request.url);
    try {
      if (request.method === 'GET' && url.pathname === '/support.html') return Response.redirect(new URL('/ways-to-help.html', url), 301);
      if (request.method === 'GET' && url.pathname === '/es/apoyar.html') return Response.redirect(new URL('/es/como-ayudar.html', url), 301);
      if (url.pathname === '/sitemap.xml' && request.method === 'GET') return await renderSitemap(env);
      if (url.pathname.startsWith('/admin/api/')) return await adminApi(request, env, url);
      if (url.pathname.startsWith('/api/')) return await publicApi(request, env, url);
      var mediaMatch = url.pathname.match(/^\/media\/([a-f0-9]+)$/);
      if (mediaMatch && request.method === 'GET') return await media(env, mediaMatch[1]);
      var postMatch = url.pathname.match(/^\/(?:es\/)?posts\/([a-z0-9-]+)\/?$/);
      if (postMatch && request.method === 'GET') return await renderPost(env, postMatch[1], url.pathname.startsWith('/es/') ? 'es' : 'en');
      return env.ASSETS.fetch(request);
    } catch (error) {
      console.error('Paintcoder request failed:', error && error.stack ? error.stack : error);
      if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin/api/')) return json({ error: 'The request could not be completed. Please try again.' }, 500);
      return new Response('Something went wrong. Please try again.', { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  }
};
) === 0) { var parts = storedHash.split('
function constantTimeEqual(a, b) { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; var diff = 0; for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i); return diff === 0; }
function cookie(request, name) { var raw = request.headers.get('Cookie') || ''; var parts = raw.split(';'); for (var i = 0; i < parts.length; i++) { var p = parts[i].trim(); if (p.indexOf(name + '=') === 0) return p.slice(name.length + 1); } return ''; }
function sameOrigin(request) { var origin = request.headers.get('Origin'); return !!origin && origin === new URL(request.url).origin; }
async function verifyAdmin(request, env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) return false; var token = cookie(request, 'pc_admin'); var split = token.split('.'); if (split.length !== 2) return false; try { var payload = new TextDecoder().decode(fromBase64url(split[0])); var data = JSON.parse(payload); if (!data.exp || data.exp < Math.floor(Date.now() / 1000)) return false; var expected = base64url(await hmac(sessionSecret, split[0])); return constantTimeEqual(expected, split[1]); } catch (_) { return false; } }
function sessionCookie(token) { return 'pc_admin=' + token + '; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=' + SESSION_SECONDS; }
async function issueSession(env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) throw new Error('Admin session secret is not configured'); var payload = base64url(new TextEncoder().encode(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS }))); return payload + '.' + base64url(await hmac(sessionSecret, payload)); }
function ipAddress(request) { return request.headers.get('CF-Connecting-IP') || 'unknown'; }
async function ipKey(env, request, prefix) { var secret = await secretValue(env, 'rate_key') || await secretValue(env, 'sess_key') || 'paintcoder-rate-limit-v1'; return base64url(await hmac(secret, prefix + ':' + ipAddress(request))); }
async function rateLimit(env, request, table, maxHits, windowSeconds) {
  var key = await ipKey(env, request, table), now = Math.floor(Date.now() / 1000);
  var row = await env.DB.prepare('SELECT hits, window_started_at FROM ' + table + ' WHERE ip_hash = ?').bind(key).first();
  if (row && now - row.window_started_at < windowSeconds && row.hits >= maxHits) return false;
  if (!row || now - row.window_started_at >= windowSeconds) await env.DB.prepare('INSERT INTO ' + table + ' (ip_hash, window_started_at, hits) VALUES (?, ?, 1) ON CONFLICT(ip_hash) DO UPDATE SET window_started_at = excluded.window_started_at, hits = 1').bind(key, now).run();
  else await env.DB.prepare('UPDATE ' + table + ' SET hits = hits + 1 WHERE ip_hash = ?').bind(key).run();
  return true;
}
async function publicSettings(env) {
  var rows = await env.DB.prepare("SELECT key, value FROM site_settings WHERE key IN ('contact_whatsapp','contact_telegram','contact_email')").all(), values = {};
  (rows.results || []).forEach(function (r) { values[r.key] = r.value; });
  return { whatsapp: values.contact_whatsapp || '', telegram: values.contact_telegram || '', email: values.contact_email || '' };
}
async function postList(env, limit) {
  var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.excerpt_en,p.excerpt_es,p.category,p.published_at,(SELECT i.id FROM post_images i WHERE i.post_id=p.id ORDER BY i.sort_order LIMIT 1) AS cover_image_id,(SELECT COUNT(*) FROM post_images i2 WHERE i2.post_id=p.id) AS image_count FROM posts p WHERE p.status='published' ORDER BY p.published_at DESC LIMIT ?").bind(limit || 50).all();
  return rows.results || [];
}
async function getPost(env, slug) {
  var post = await env.DB.prepare("SELECT * FROM posts WHERE slug = ? AND status = 'published'").bind(slug).first();
  if (!post) return null;
  var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(post.id).all();
  var comments = await env.DB.prepare("SELECT c.id,c.display_name,c.message,c.created_at,r.message AS reply_text,r.created_at AS replied_at FROM comments c LEFT JOIN comment_replies r ON r.comment_id=c.id WHERE c.post_id = ? AND c.status = 'approved' ORDER BY c.created_at ASC LIMIT 100").bind(post.id).all();
  post.images = images.results || []; post.comments = comments.results || [];
  return post;
}
function contactLinks(settings, lang) {
  var items = [];
  if (settings.whatsapp) items.push('<a class="contact-link" href="https://wa.me/' + html(settings.whatsapp.replace(/\D/g, '')) + '" target="_blank" rel="noopener">WhatsApp</a>');
  if (settings.telegram) items.push('<a class="contact-link" href="' + html(settings.telegram) + '" target="_blank" rel="noopener">Telegram</a>');
  if (settings.email) items.push('<a class="contact-link" href="mailto:' + html(settings.email) + '">Email</a>');
  return items.length ? items.join('') : '<span class="muted">' + (lang === 'es' ? 'Añade tus vías directas desde el panel privado.' : 'Add your direct contact links from the private panel.') + '</span>';
}
async function renderPost(env, slug, lang) {
  var post = await getPost(env, slug);
  if (!post) return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  var isEs = lang === 'es', title = isEs ? (post.title_es || post.title_en) : post.title_en;
  var excerpt = isEs ? (post.excerpt_es || post.excerpt_en) : post.excerpt_en, body = isEs ? (post.body_es || post.body_en) : post.body_en;
  var images = post.images.map(function (img) { var alt = isEs ? (img.alt_es || img.alt_en) : (img.alt_en || img.alt_es); return '<figure><img src="/media/' + html(img.id) + '" alt="' + html(alt || title) + '" loading="lazy" decoding="async"><figcaption>' + html(alt) + '</figcaption></figure>'; }).join('');
  var comments = post.comments.map(function (c) { var reply = c.reply_text ? '<div class="comment-reply"><b>' + (isEs ? 'Respuesta de Rainer' : 'Reply from Rainer') + '</b>' + (c.replied_at ? '<time datetime="' + html(c.replied_at) + '">' + html(c.replied_at.slice(0, 10)) + '</time>' : '') + '<p>' + html(c.reply_text).replace(/\n/g, '<br>') + '</p></div>' : ''; return '<article class="comment"><b>' + html(c.display_name) + '</b><time datetime="' + html(c.created_at) + '">' + html(c.created_at.slice(0, 10)) + '</time><p>' + html(c.message).replace(/\n/g, '<br>') + '</p>' + reply + '</article>'; }).join('');
  var path = (isEs ? '/es/posts/' : '/posts/') + post.slug, description = excerpt || title, pageTitle = title + ' — Paintcoder', alternatePath = (isEs ? '/posts/' : '/es/posts/') + post.slug, journalPath = isEs ? '/es/novedades.html' : '/wall.html';
  var copy = isEs ? { back: 'Volver a las novedades', conversation: 'Conversación', form: 'Deja un comentario', name: 'Tu nombre', message: 'Comentario', submit: 'Enviar para revisión', note: 'Los comentarios se revisan antes de aparecer públicamente.', empty: 'Todavía no hay comentarios publicados.', home: 'Inicio', journal: 'Novedades' } : { back: 'Back to updates', conversation: 'Conversation', form: 'Leave a comment', name: 'Your name', message: 'Comment', submit: 'Send for review', note: 'Comments are reviewed before they appear publicly.', empty: 'No comments have been published yet.', home: 'Home', journal: 'Updates' };
  var structured = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description: description, datePublished: post.published_at, dateModified: post.updated_at, mainEntityOfPage: 'https://paintcoder.raybg.workers.dev' + path, author: { '@type': 'Person', name: 'Rainer' }, image: post.images.map(function (i) { return 'https://paintcoder.raybg.workers.dev/media/' + i.id; }) }).replace(/</g, '\\u003c');
  var settings = await publicSettings(env);
  var page = '<!doctype html><html lang="' + (isEs ? 'es' : 'en') + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + html(pageTitle) + '</title><meta name="description" content="' + html(description) + '"><link rel="canonical" href="https://paintcoder.raybg.workers.dev' + path + '"><link rel="alternate" hreflang="' + (isEs ? 'en' : 'es') + '" href="https://paintcoder.raybg.workers.dev' + alternatePath + '"><meta property="og:type" content="article"><meta property="og:site_name" content="Paintcoder"><meta property="og:title" content="' + html(pageTitle) + '"><meta property="og:description" content="' + html(description) + '"><meta name="theme-color" content="#F6F3EC"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">' + structured + '</script></head><body><div class="site-shell support-first"><nav class="site-nav"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="nav-links"><a href="' + (isEs ? '/es/' : '/') + '">' + copy.home + '</a><a href="' + (isEs ? '/es/como-ayudar.html' : '/ways-to-help.html') + '">' + (isEs ? 'Cómo ayudar' : 'Ways to help') + '</a><a href="' + journalPath + '">' + copy.journal + '</a><a href="' + (isEs ? '/posts/' + post.slug : '/es/posts/' + post.slug) + '" hreflang="' + (isEs ? 'en' : 'es') + '">' + (isEs ? 'English' : 'Español') + '</a></div></nav><main class="article-main"><a class="back-link" href="' + journalPath + '">← ' + copy.back + '</a><p class="eyebrow">' + html(post.category) + ' · ' + html((post.published_at || '').slice(0, 10)) + '</p><h1 class="article-title">' + html(title) + '</h1><p class="article-deck">' + html(description) + '</p><div class="article-body">' + images + paragraphs(body) + '</div><section class="comments-section"><h2>' + copy.conversation + '</h2><div id="comments-list">' + (comments || '<p class="muted">' + copy.empty + '</p>') + '</div><form id="comment-form" class="comment-form" data-slug="' + html(post.slug) + '"><h3>' + copy.form + '</h3><label>' + copy.name + '<input name="name" maxlength="60" required></label><label>' + copy.message + '<textarea name="message" maxlength="1200" required></textarea></label><label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><button class="button" type="submit">' + copy.submit + '</button><p id="comment-status" class="muted" role="status">' + copy.note + '</p></form></section></main><footer class="site-footer"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="contact-links">' + contactLinks(settings, lang) + '</div><p>© Paintcoder · ' + (isEs ? 'Petición personal de apoyo y registro transparente.' : 'A personal support request and transparency record.') + '</p></footer></div><script src="/js/post.js" defer></script><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"e5ce9297b1714a8cab73292cdc87c9bb"}\'></script></body></html>';
  return new Response(page, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=60' } });
}
async function setupAdmin(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  if (await secretValue(env, 'pw_hash')) return json({ error: 'Admin setup has already been completed' }, 409);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var supplied = String(body.setup_token || ''), expected = await secretValue(env, 'setup_key');
  if (!expected || !constantTimeEqual(supplied, expected)) return json({ error: 'Invalid one-time setup key' }, 403);
  var password = String(body.password || '');
  if (password.length < 24 || password.length > 160) return json({ error: 'Use a password with at least 24 characters.' }, 400);
  var saltBytes = crypto.getRandomValues(new Uint8Array(16)), sessionBytes = crypto.getRandomValues(new Uint8Array(32)), rateBytes = crypto.getRandomValues(new Uint8Array(32));
  var salt = base64url(saltBytes), session = base64url(sessionBytes), rate = base64url(rateBytes), hash = await sha256hex(salt + ':' + password);
  await env.DB.batch([
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_hash',hash),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_salt',salt),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('sess_key',session),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('rate_key',rate),
    env.DB.prepare("DELETE FROM pc_setup WHERE key = 'setup_key'")
  ]);
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function login(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  var storedHash = await secretValue(env, 'pw_hash'), salt = await secretValue(env, 'pw_salt');
  if (!storedHash || !salt || !await secretValue(env, 'sess_key')) return json({ error: 'Admin access is not configured yet' }, 503);
  if (!await rateLimit(env, request, 'admin_login_attempts', 10, 900)) return json({ error: 'Too many attempts. Try again later.' }, 429);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var candidate = await sha256hex(salt + ':' + String(body.password || ''));
  if (!constantTimeEqual(candidate, storedHash)) return json({ error: 'Incorrect password' }, 401);
  var key = await ipKey(env, request, 'admin_login_attempts');
  await env.DB.prepare('DELETE FROM admin_login_attempts WHERE ip_hash = ?').bind(key).run();
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function adminApi(request, env, url) {
  var path = url.pathname;
  if (path === '/admin/api/status' && request.method === 'GET') return json({ setup_required: !(await secretValue(env, 'pw_hash')) });
  if (path === '/admin/api/setup' && request.method === 'POST') return setupAdmin(request, env);
  if (path === '/admin/api/login' && request.method === 'POST') return login(request, env);
  if (path === '/admin/api/logout' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
    return json({ ok: true }, 200, { 'Set-Cookie': 'pc_admin=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0' });
  }
  if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
  if (path === '/admin/api/me' && request.method === 'GET') return json({ ok: true });
  if (path === '/admin/api/posts' && request.method === 'GET') {
    var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.category,p.status,p.published_at,p.updated_at,(SELECT COUNT(*) FROM post_images i WHERE i.post_id=p.id) AS image_count FROM posts p ORDER BY p.updated_at DESC LIMIT 100").all();
    return json({ posts: rows.results || [] });
  }
  if (path === '/admin/api/posts' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var form = await request.formData();
    var titleEn = String(form.get('title_en') || '').trim(), titleEs = String(form.get('title_es') || '').trim();
    var bodyEn = String(form.get('body_en') || '').trim(), bodyEs = String(form.get('body_es') || '').trim();
    var id = String(form.get('id') || '').trim() || randomId(), category = String(form.get('category') || 'journal').trim().slice(0, 40) || 'journal';
    var status = form.get('status') === 'published' ? 'published' : 'draft';
    if (!titleEn || !bodyEn) return json({ error: 'English title and body are required' }, 400);
    if (titleEn.length > 140 || titleEs.length > 140 || bodyEn.length > 20000 || bodyEs.length > 20000) return json({ error: 'Text is too long' }, 400);
    var slug = slugify(form.get('slug') || titleEn), existing = await env.DB.prepare('SELECT id,published_at FROM posts WHERE id = ?').bind(id).first();
    var collision = await env.DB.prepare('SELECT id FROM posts WHERE slug = ? AND id != ?').bind(slug, id).first();
    if (collision) slug = slug + '-' + id.slice(0, 6);
    var now = new Date().toISOString(), publishedAt = status === 'published' ? ((existing && existing.published_at) || now) : null;
    var excerptEn = String(form.get('excerpt_en') || '').trim().slice(0, 280), excerptEs = String(form.get('excerpt_es') || '').trim().slice(0, 280);
    var statements = [];
    if (existing) statements.push(env.DB.prepare('UPDATE posts SET slug=?,title_en=?,title_es=?,excerpt_en=?,excerpt_es=?,body_en=?,body_es=?,category=?,status=?,published_at=?,updated_at=? WHERE id=?').bind(slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,id));
    else statements.push(env.DB.prepare('INSERT INTO posts (id,slug,title_en,title_es,excerpt_en,excerpt_es,body_en,body_es,category,status,published_at,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(id,slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,now));
    var files = form.getAll('photos').filter(function (f) { return f && typeof f.arrayBuffer === 'function' && f.size > 0; }).slice(0, 4);
    if (files.length) {
      for (var i = 0; i < files.length; i++) if (!/^image\/(jpeg|webp|png)$/.test(files[i].type) || files[i].size > MAX_IMAGE_BYTES) return json({ error: 'Each photo must be JPEG, WebP or PNG under 1.8 MB after compression' }, 413);
      statements.push(env.DB.prepare('DELETE FROM post_images WHERE post_id = ?').bind(id));
      for (var j = 0; j < files.length; j++) {
        var file = files[j], bytes = new Uint8Array(await file.arrayBuffer());
        statements.push(env.DB.prepare('INSERT INTO post_images (id,post_id,mime_type,alt_en,alt_es,data,size_bytes,sort_order,created_at) VALUES (?,?,?,?,?,?,?,?,?)').bind(randomId(),id,file.type,String(form.get('alt_en') || '').slice(0,180),String(form.get('alt_es') || '').slice(0,180),bytes,bytes.byteLength,j,now));
      }
    }
    await env.DB.batch(statements);
    return json({ ok: true, id: id, slug: slug, status: status });
  }
  var postMatch = path.match(/^\/admin\/api\/posts\/([A-Za-z0-9_-]+)$/);
  if (postMatch && request.method === 'GET') {
    var detail = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(postMatch[1]).first();
    if (!detail) return json({ error: 'Not found' }, 404);
    var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(postMatch[1]).all();
    detail.images = images.results || [];
    return json({ post: detail });
  }
  if (postMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(postMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/comments' && request.method === 'GET') {
    var statusFilter = url.searchParams.get('status') || 'pending';
    if (!['pending','approved','hidden','all'].includes(statusFilter)) statusFilter = 'pending';
    var sql = 'SELECT c.id,c.display_name,c.message,c.status,c.created_at,r.message AS reply_text,r.created_at AS replied_at,p.title_en,p.slug FROM comments c JOIN posts p ON p.id=c.post_id LEFT JOIN comment_replies r ON r.comment_id=c.id';
    if (statusFilter !== 'all') sql += ' WHERE c.status = ?';
    sql += ' ORDER BY c.created_at DESC LIMIT 100';
    var comments = statusFilter === 'all' ? await env.DB.prepare(sql).all() : await env.DB.prepare(sql).bind(statusFilter).all();
    return json({ comments: comments.results || [] });
  }
  var commentMatch = path.match(/^\/admin\/api\/comments\/([a-f0-9]+)$/);
  if (commentMatch && request.method === 'PATCH') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var change; try { change = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (typeof change.reply_text === 'string') {
      var replyText = change.reply_text.trim();
      if (replyText.length > 1500) return json({ error: 'Reply is too long (maximum 1,500 characters).' }, 400);
      if (replyText) {
        var replyNow = new Date().toISOString();
        await env.DB.prepare('INSERT INTO comment_replies (id,comment_id,message,created_at) VALUES (?,?,?,?) ON CONFLICT(comment_id) DO UPDATE SET message=excluded.message,created_at=excluded.created_at').bind(randomId(),commentMatch[1],replyText,replyNow).run();
      } else {
        await env.DB.prepare('DELETE FROM comment_replies WHERE comment_id=?').bind(commentMatch[1]).run();
      }
      return json({ ok: true });
    }
    if (!['pending','approved','hidden'].includes(change.status)) return json({ error: 'Invalid status' }, 400);
    await env.DB.prepare('UPDATE comments SET status=?,moderated_at=? WHERE id=?').bind(change.status,new Date().toISOString(),commentMatch[1]).run();
    return json({ ok: true });
  }
  if (commentMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM comments WHERE id = ?').bind(commentMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/settings' && request.method === 'GET') return json(await publicSettings(env));
  if (path === '/admin/api/settings' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var values; try { values = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    var whatsapp = String(values.whatsapp || '').replace(/[^\d]/g, '').slice(0, 18), telegramRaw = String(values.telegram || '').trim(), telegram = '';
    if (telegramRaw) {
      if (/^https:\/\/t\.me\/[A-Za-z0-9_]{5,32}\/?$/.test(telegramRaw)) telegram = telegramRaw.replace(/\/$/, '');
      else if (/^[A-Za-z0-9_]{5,32}$/.test(telegramRaw)) telegram = 'https://t.me/' + telegramRaw;
      else return json({ error: 'Enter a Telegram username or https://t.me link' }, 400);
    }
    var email = String(values.email || '').trim().slice(0, 160);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Enter a valid email address' }, 400);
    var now = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_whatsapp',whatsapp,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_telegram',telegram,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_email',email,now)
    ]);
    return json({ ok: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function publicApi(request, env, url) {
  if (url.pathname === '/api/posts' && request.method === 'GET') return json({ posts: await postList(env, 50) }, 200, { 'Cache-Control': 'public, max-age=60' });
  if (url.pathname === '/api/settings' && request.method === 'GET') return json(await publicSettings(env), 200, { 'Cache-Control': 'public, max-age=300' });
  var match = url.pathname.match(/^\/api\/posts\/([a-z0-9-]+)$/);
  if (match && request.method === 'GET') { var post = await getPost(env, match[1]); return post ? json({ post: post }, 200, { 'Cache-Control': 'public, max-age=60' }) : json({ error: 'Not found' }, 404); }
  if (url.pathname === '/api/comments' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (String(body.website || '').trim()) return json({ ok: true });
    var name = String(body.name || '').trim().slice(0, 60), message = String(body.message || '').trim(), slug = slugify(body.slug || '');
    if (!name || message.length < 3 || message.length > 1200) return json({ error: 'Check your name and comment (3–1,200 characters).' }, 400);
    if (!await rateLimit(env, request, 'comment_rate_limits', 3, 600)) return json({ error: 'Please wait before sending another comment.' }, 429);
    var post = await env.DB.prepare("SELECT id FROM posts WHERE slug=? AND status='published'").bind(slug).first();
    if (!post) return json({ error: 'Post not found' }, 404);
    await env.DB.prepare('INSERT INTO comments (id,post_id,display_name,message,status,ip_hash,created_at) VALUES (?,?,?,?,?,?,?)').bind(randomId(),post.id,name,message,'pending',await ipKey(env,request,'comments'),new Date().toISOString()).run();
    return json({ ok: true, pending: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function media(env, id) {
  var row = await env.DB.prepare('SELECT mime_type,data,size_bytes FROM post_images WHERE id=?').bind(id).first();
  if (!row) return new Response('Not found', { status: 404 });
  return new Response(row.data, { headers: { 'Content-Type': row.mime_type, 'Content-Length': String(row.size_bytes), 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}

async function renderSitemap(env) {
  var posts = await postList(env, 1000);
  var base = 'https://paintcoder.raybg.workers.dev';
  var urls = [
    '<url><loc>' + base + '/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/es/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/wall.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/es/novedades.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/ways-to-help.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/es/como-ayudar.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/log.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>',
    '<url><loc>' + base + '/es/transparencia.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>'
  ];
  posts.forEach(function (post) {
    urls.push('<url><loc>' + base + '/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
    urls.push('<url><loc>' + base + '/es/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
  });
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' + urls.join('') + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
}

export default {
  async fetch(request, env) {
    var url = new URL(request.url);
    try {
      if (request.method === 'GET' && url.pathname === '/support.html') return Response.redirect(new URL('/ways-to-help.html', url), 301);
      if (request.method === 'GET' && url.pathname === '/es/apoyar.html') return Response.redirect(new URL('/es/como-ayudar.html', url), 301);
      if (url.pathname === '/sitemap.xml' && request.method === 'GET') return await renderSitemap(env);
      if (url.pathname.startsWith('/admin/api/')) return await adminApi(request, env, url);
      if (url.pathname.startsWith('/api/')) return await publicApi(request, env, url);
      var mediaMatch = url.pathname.match(/^\/media\/([a-f0-9]+)$/);
      if (mediaMatch && request.method === 'GET') return await media(env, mediaMatch[1]);
      var postMatch = url.pathname.match(/^\/(?:es\/)?posts\/([a-z0-9-]+)\/?$/);
      if (postMatch && request.method === 'GET') return await renderPost(env, postMatch[1], url.pathname.startsWith('/es/') ? 'es' : 'en');
      return env.ASSETS.fetch(request);
    } catch (error) {
      console.error('Paintcoder request failed:', error && error.stack ? error.stack : error);
      if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin/api/')) return json({ error: 'The request could not be completed. Please try again.' }, 500);
      return new Response('Something went wrong. Please try again.', { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  }
};
); if (parts.length !== 4 || parts[1] !== '210000') return false; try { var actual = await passwordHash(password, parts[2]); return constantTimeEqual(actual, storedHash); } catch (_) { return false; } } var legacy = await sha256hex(legacySalt + ':' + password); return constantTimeEqual(legacy, storedHash); }
function constantTimeEqual(a, b) { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; var diff = 0; for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i); return diff === 0; }
function cookie(request, name) { var raw = request.headers.get('Cookie') || ''; var parts = raw.split(';'); for (var i = 0; i < parts.length; i++) { var p = parts[i].trim(); if (p.indexOf(name + '=') === 0) return p.slice(name.length + 1); } return ''; }
function sameOrigin(request) { var origin = request.headers.get('Origin'); return !!origin && origin === new URL(request.url).origin; }
async function verifyAdmin(request, env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) return false; var token = cookie(request, 'pc_admin'); var split = token.split('.'); if (split.length !== 2) return false; try { var payload = new TextDecoder().decode(fromBase64url(split[0])); var data = JSON.parse(payload); if (!data.exp || data.exp < Math.floor(Date.now() / 1000)) return false; var expected = base64url(await hmac(sessionSecret, split[0])); return constantTimeEqual(expected, split[1]); } catch (_) { return false; } }
function sessionCookie(token) { return 'pc_admin=' + token + '; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=' + SESSION_SECONDS; }
async function issueSession(env) { var sessionSecret = await secretValue(env, 'sess_key'); if (!sessionSecret) throw new Error('Admin session secret is not configured'); var payload = base64url(new TextEncoder().encode(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS }))); return payload + '.' + base64url(await hmac(sessionSecret, payload)); }
function ipAddress(request) { return request.headers.get('CF-Connecting-IP') || 'unknown'; }
async function ipKey(env, request, prefix) { var secret = await secretValue(env, 'rate_key') || await secretValue(env, 'sess_key') || 'paintcoder-rate-limit-v1'; return base64url(await hmac(secret, prefix + ':' + ipAddress(request))); }
async function rateLimit(env, request, table, maxHits, windowSeconds) {
  var key = await ipKey(env, request, table), now = Math.floor(Date.now() / 1000);
  var row = await env.DB.prepare('SELECT hits, window_started_at FROM ' + table + ' WHERE ip_hash = ?').bind(key).first();
  if (row && now - row.window_started_at < windowSeconds && row.hits >= maxHits) return false;
  if (!row || now - row.window_started_at >= windowSeconds) await env.DB.prepare('INSERT INTO ' + table + ' (ip_hash, window_started_at, hits) VALUES (?, ?, 1) ON CONFLICT(ip_hash) DO UPDATE SET window_started_at = excluded.window_started_at, hits = 1').bind(key, now).run();
  else await env.DB.prepare('UPDATE ' + table + ' SET hits = hits + 1 WHERE ip_hash = ?').bind(key).run();
  return true;
}
async function publicSettings(env) {
  var rows = await env.DB.prepare("SELECT key, value FROM site_settings WHERE key IN ('contact_whatsapp','contact_telegram','contact_email')").all(), values = {};
  (rows.results || []).forEach(function (r) { values[r.key] = r.value; });
  return { whatsapp: values.contact_whatsapp || '', telegram: values.contact_telegram || '', email: values.contact_email || '' };
}
async function postList(env, limit) {
  var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.excerpt_en,p.excerpt_es,p.category,p.published_at,(SELECT i.id FROM post_images i WHERE i.post_id=p.id ORDER BY i.sort_order LIMIT 1) AS cover_image_id,(SELECT COUNT(*) FROM post_images i2 WHERE i2.post_id=p.id) AS image_count FROM posts p WHERE p.status='published' ORDER BY p.published_at DESC LIMIT ?").bind(limit || 50).all();
  return rows.results || [];
}
async function getPost(env, slug) {
  var post = await env.DB.prepare("SELECT * FROM posts WHERE slug = ? AND status = 'published'").bind(slug).first();
  if (!post) return null;
  var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(post.id).all();
  var comments = await env.DB.prepare("SELECT c.id,c.display_name,c.message,c.created_at,r.message AS reply_text,r.created_at AS replied_at FROM comments c LEFT JOIN comment_replies r ON r.comment_id=c.id WHERE c.post_id = ? AND c.status = 'approved' ORDER BY c.created_at ASC LIMIT 100").bind(post.id).all();
  post.images = images.results || []; post.comments = comments.results || [];
  return post;
}
function contactLinks(settings, lang) {
  var items = [];
  if (settings.whatsapp) items.push('<a class="contact-link" href="https://wa.me/' + html(settings.whatsapp.replace(/\D/g, '')) + '" target="_blank" rel="noopener">WhatsApp</a>');
  if (settings.telegram) items.push('<a class="contact-link" href="' + html(settings.telegram) + '" target="_blank" rel="noopener">Telegram</a>');
  if (settings.email) items.push('<a class="contact-link" href="mailto:' + html(settings.email) + '">Email</a>');
  return items.length ? items.join('') : '<span class="muted">' + (lang === 'es' ? 'Añade tus vías directas desde el panel privado.' : 'Add your direct contact links from the private panel.') + '</span>';
}
async function renderPost(env, slug, lang) {
  var post = await getPost(env, slug);
  if (!post) return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  var isEs = lang === 'es', title = isEs ? (post.title_es || post.title_en) : post.title_en;
  var excerpt = isEs ? (post.excerpt_es || post.excerpt_en) : post.excerpt_en, body = isEs ? (post.body_es || post.body_en) : post.body_en;
  var images = post.images.map(function (img) { var alt = isEs ? (img.alt_es || img.alt_en) : (img.alt_en || img.alt_es); return '<figure><img src="/media/' + html(img.id) + '" alt="' + html(alt || title) + '" loading="lazy" decoding="async"><figcaption>' + html(alt) + '</figcaption></figure>'; }).join('');
  var comments = post.comments.map(function (c) { var reply = c.reply_text ? '<div class="comment-reply"><b>' + (isEs ? 'Respuesta de Rainer' : 'Reply from Rainer') + '</b>' + (c.replied_at ? '<time datetime="' + html(c.replied_at) + '">' + html(c.replied_at.slice(0, 10)) + '</time>' : '') + '<p>' + html(c.reply_text).replace(/\n/g, '<br>') + '</p></div>' : ''; return '<article class="comment"><b>' + html(c.display_name) + '</b><time datetime="' + html(c.created_at) + '">' + html(c.created_at.slice(0, 10)) + '</time><p>' + html(c.message).replace(/\n/g, '<br>') + '</p>' + reply + '</article>'; }).join('');
  var path = (isEs ? '/es/posts/' : '/posts/') + post.slug, description = excerpt || title, pageTitle = title + ' — Paintcoder', alternatePath = (isEs ? '/posts/' : '/es/posts/') + post.slug, journalPath = isEs ? '/es/novedades.html' : '/wall.html';
  var copy = isEs ? { back: 'Volver a las novedades', conversation: 'Conversación', form: 'Deja un comentario', name: 'Tu nombre', message: 'Comentario', submit: 'Enviar para revisión', note: 'Los comentarios se revisan antes de aparecer públicamente.', empty: 'Todavía no hay comentarios publicados.', home: 'Inicio', journal: 'Novedades' } : { back: 'Back to updates', conversation: 'Conversation', form: 'Leave a comment', name: 'Your name', message: 'Comment', submit: 'Send for review', note: 'Comments are reviewed before they appear publicly.', empty: 'No comments have been published yet.', home: 'Home', journal: 'Updates' };
  var structured = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description: description, datePublished: post.published_at, dateModified: post.updated_at, mainEntityOfPage: 'https://paintcoder.raybg.workers.dev' + path, author: { '@type': 'Person', name: 'Rainer' }, image: post.images.map(function (i) { return 'https://paintcoder.raybg.workers.dev/media/' + i.id; }) }).replace(/</g, '\\u003c');
  var settings = await publicSettings(env);
  var page = '<!doctype html><html lang="' + (isEs ? 'es' : 'en') + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + html(pageTitle) + '</title><meta name="description" content="' + html(description) + '"><link rel="canonical" href="https://paintcoder.raybg.workers.dev' + path + '"><link rel="alternate" hreflang="' + (isEs ? 'en' : 'es') + '" href="https://paintcoder.raybg.workers.dev' + alternatePath + '"><meta property="og:type" content="article"><meta property="og:site_name" content="Paintcoder"><meta property="og:title" content="' + html(pageTitle) + '"><meta property="og:description" content="' + html(description) + '"><meta name="theme-color" content="#F6F3EC"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">' + structured + '</script></head><body><div class="site-shell support-first"><nav class="site-nav"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="nav-links"><a href="' + (isEs ? '/es/' : '/') + '">' + copy.home + '</a><a href="' + (isEs ? '/es/como-ayudar.html' : '/ways-to-help.html') + '">' + (isEs ? 'Cómo ayudar' : 'Ways to help') + '</a><a href="' + journalPath + '">' + copy.journal + '</a><a href="' + (isEs ? '/posts/' + post.slug : '/es/posts/' + post.slug) + '" hreflang="' + (isEs ? 'en' : 'es') + '">' + (isEs ? 'English' : 'Español') + '</a></div></nav><main class="article-main"><a class="back-link" href="' + journalPath + '">← ' + copy.back + '</a><p class="eyebrow">' + html(post.category) + ' · ' + html((post.published_at || '').slice(0, 10)) + '</p><h1 class="article-title">' + html(title) + '</h1><p class="article-deck">' + html(description) + '</p><div class="article-body">' + images + paragraphs(body) + '</div><section class="comments-section"><h2>' + copy.conversation + '</h2><div id="comments-list">' + (comments || '<p class="muted">' + copy.empty + '</p>') + '</div><form id="comment-form" class="comment-form" data-slug="' + html(post.slug) + '"><h3>' + copy.form + '</h3><label>' + copy.name + '<input name="name" maxlength="60" required></label><label>' + copy.message + '<textarea name="message" maxlength="1200" required></textarea></label><label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><button class="button" type="submit">' + copy.submit + '</button><p id="comment-status" class="muted" role="status">' + copy.note + '</p></form></section></main><footer class="site-footer"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="contact-links">' + contactLinks(settings, lang) + '</div><p>© Paintcoder · ' + (isEs ? 'Petición personal de apoyo y registro transparente.' : 'A personal support request and transparency record.') + '</p></footer></div><script src="/js/post.js" defer></script><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"e5ce9297b1714a8cab73292cdc87c9bb"}\'></script></body></html>';
  return new Response(page, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=60' } });
}
async function setupAdmin(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  if (await secretValue(env, 'pw_hash')) return json({ error: 'Admin setup has already been completed' }, 409);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var supplied = String(body.setup_token || ''), expected = await secretValue(env, 'setup_key');
  if (!expected || !constantTimeEqual(supplied, expected)) return json({ error: 'Invalid one-time setup key' }, 403);
  var password = String(body.password || '');
  if (password.length < 24 || password.length > 160) return json({ error: 'Use a password with at least 24 characters.' }, 400);
  var saltBytes = crypto.getRandomValues(new Uint8Array(16)), sessionBytes = crypto.getRandomValues(new Uint8Array(32)), rateBytes = crypto.getRandomValues(new Uint8Array(32));
  var salt = base64url(saltBytes), session = base64url(sessionBytes), rate = base64url(rateBytes), hash = await sha256hex(salt + ':' + password);
  await env.DB.batch([
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_hash',hash),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_salt',salt),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('sess_key',session),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('rate_key',rate),
    env.DB.prepare("DELETE FROM pc_setup WHERE key = 'setup_key'")
  ]);
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function login(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  var storedHash = await secretValue(env, 'pw_hash'), salt = await secretValue(env, 'pw_salt');
  if (!storedHash || !salt || !await secretValue(env, 'sess_key')) return json({ error: 'Admin access is not configured yet' }, 503);
  if (!await rateLimit(env, request, 'admin_login_attempts', 10, 900)) return json({ error: 'Too many attempts. Try again later.' }, 429);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var candidate = await sha256hex(salt + ':' + String(body.password || ''));
  if (!constantTimeEqual(candidate, storedHash)) return json({ error: 'Incorrect password' }, 401);
  var key = await ipKey(env, request, 'admin_login_attempts');
  await env.DB.prepare('DELETE FROM admin_login_attempts WHERE ip_hash = ?').bind(key).run();
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function adminApi(request, env, url) {
  var path = url.pathname;
  if (path === '/admin/api/status' && request.method === 'GET') return json({ setup_required: !(await secretValue(env, 'pw_hash')) });
  if (path === '/admin/api/setup' && request.method === 'POST') return setupAdmin(request, env);
  if (path === '/admin/api/login' && request.method === 'POST') return login(request, env);
  if (path === '/admin/api/logout' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
    return json({ ok: true }, 200, { 'Set-Cookie': 'pc_admin=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0' });
  }
  if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
  if (path === '/admin/api/me' && request.method === 'GET') return json({ ok: true });
  if (path === '/admin/api/posts' && request.method === 'GET') {
    var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.category,p.status,p.published_at,p.updated_at,(SELECT COUNT(*) FROM post_images i WHERE i.post_id=p.id) AS image_count FROM posts p ORDER BY p.updated_at DESC LIMIT 100").all();
    return json({ posts: rows.results || [] });
  }
  if (path === '/admin/api/posts' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var form = await request.formData();
    var titleEn = String(form.get('title_en') || '').trim(), titleEs = String(form.get('title_es') || '').trim();
    var bodyEn = String(form.get('body_en') || '').trim(), bodyEs = String(form.get('body_es') || '').trim();
    var id = String(form.get('id') || '').trim() || randomId(), category = String(form.get('category') || 'journal').trim().slice(0, 40) || 'journal';
    var status = form.get('status') === 'published' ? 'published' : 'draft';
    if (!titleEn || !bodyEn) return json({ error: 'English title and body are required' }, 400);
    if (titleEn.length > 140 || titleEs.length > 140 || bodyEn.length > 20000 || bodyEs.length > 20000) return json({ error: 'Text is too long' }, 400);
    var slug = slugify(form.get('slug') || titleEn), existing = await env.DB.prepare('SELECT id,published_at FROM posts WHERE id = ?').bind(id).first();
    var collision = await env.DB.prepare('SELECT id FROM posts WHERE slug = ? AND id != ?').bind(slug, id).first();
    if (collision) slug = slug + '-' + id.slice(0, 6);
    var now = new Date().toISOString(), publishedAt = status === 'published' ? ((existing && existing.published_at) || now) : null;
    var excerptEn = String(form.get('excerpt_en') || '').trim().slice(0, 280), excerptEs = String(form.get('excerpt_es') || '').trim().slice(0, 280);
    var statements = [];
    if (existing) statements.push(env.DB.prepare('UPDATE posts SET slug=?,title_en=?,title_es=?,excerpt_en=?,excerpt_es=?,body_en=?,body_es=?,category=?,status=?,published_at=?,updated_at=? WHERE id=?').bind(slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,id));
    else statements.push(env.DB.prepare('INSERT INTO posts (id,slug,title_en,title_es,excerpt_en,excerpt_es,body_en,body_es,category,status,published_at,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(id,slug,titleEn,titleEs,excerptEn,excerptEs,bodyEn,bodyEs,category,status,publishedAt,now,now));
    var files = form.getAll('photos').filter(function (f) { return f && typeof f.arrayBuffer === 'function' && f.size > 0; }).slice(0, 4);
    if (files.length) {
      for (var i = 0; i < files.length; i++) if (!/^image\/(jpeg|webp|png)$/.test(files[i].type) || files[i].size > MAX_IMAGE_BYTES) return json({ error: 'Each photo must be JPEG, WebP or PNG under 1.8 MB after compression' }, 413);
      statements.push(env.DB.prepare('DELETE FROM post_images WHERE post_id = ?').bind(id));
      for (var j = 0; j < files.length; j++) {
        var file = files[j], bytes = new Uint8Array(await file.arrayBuffer());
        statements.push(env.DB.prepare('INSERT INTO post_images (id,post_id,mime_type,alt_en,alt_es,data,size_bytes,sort_order,created_at) VALUES (?,?,?,?,?,?,?,?,?)').bind(randomId(),id,file.type,String(form.get('alt_en') || '').slice(0,180),String(form.get('alt_es') || '').slice(0,180),bytes,bytes.byteLength,j,now));
      }
    }
    await env.DB.batch(statements);
    return json({ ok: true, id: id, slug: slug, status: status });
  }
  var postMatch = path.match(/^\/admin\/api\/posts\/([A-Za-z0-9_-]+)$/);
  if (postMatch && request.method === 'GET') {
    var detail = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(postMatch[1]).first();
    if (!detail) return json({ error: 'Not found' }, 404);
    var images = await env.DB.prepare('SELECT id,mime_type,alt_en,alt_es,sort_order,size_bytes FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(postMatch[1]).all();
    detail.images = images.results || [];
    return json({ post: detail });
  }
  if (postMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(postMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/comments' && request.method === 'GET') {
    var statusFilter = url.searchParams.get('status') || 'pending';
    if (!['pending','approved','hidden','all'].includes(statusFilter)) statusFilter = 'pending';
    var sql = 'SELECT c.id,c.display_name,c.message,c.status,c.created_at,r.message AS reply_text,r.created_at AS replied_at,p.title_en,p.slug FROM comments c JOIN posts p ON p.id=c.post_id LEFT JOIN comment_replies r ON r.comment_id=c.id';
    if (statusFilter !== 'all') sql += ' WHERE c.status = ?';
    sql += ' ORDER BY c.created_at DESC LIMIT 100';
    var comments = statusFilter === 'all' ? await env.DB.prepare(sql).all() : await env.DB.prepare(sql).bind(statusFilter).all();
    return json({ comments: comments.results || [] });
  }
  var commentMatch = path.match(/^\/admin\/api\/comments\/([a-f0-9]+)$/);
  if (commentMatch && request.method === 'PATCH') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var change; try { change = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (typeof change.reply_text === 'string') {
      var replyText = change.reply_text.trim();
      if (replyText.length > 1500) return json({ error: 'Reply is too long (maximum 1,500 characters).' }, 400);
      if (replyText) {
        var replyNow = new Date().toISOString();
        await env.DB.prepare('INSERT INTO comment_replies (id,comment_id,message,created_at) VALUES (?,?,?,?) ON CONFLICT(comment_id) DO UPDATE SET message=excluded.message,created_at=excluded.created_at').bind(randomId(),commentMatch[1],replyText,replyNow).run();
      } else {
        await env.DB.prepare('DELETE FROM comment_replies WHERE comment_id=?').bind(commentMatch[1]).run();
      }
      return json({ ok: true });
    }
    if (!['pending','approved','hidden'].includes(change.status)) return json({ error: 'Invalid status' }, 400);
    await env.DB.prepare('UPDATE comments SET status=?,moderated_at=? WHERE id=?').bind(change.status,new Date().toISOString(),commentMatch[1]).run();
    return json({ ok: true });
  }
  if (commentMatch && request.method === 'DELETE') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    await env.DB.prepare('DELETE FROM comments WHERE id = ?').bind(commentMatch[1]).run();
    return json({ ok: true });
  }
  if (path === '/admin/api/settings' && request.method === 'GET') return json(await publicSettings(env));
  if (path === '/admin/api/settings' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var values; try { values = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    var whatsapp = String(values.whatsapp || '').replace(/[^\d]/g, '').slice(0, 18), telegramRaw = String(values.telegram || '').trim(), telegram = '';
    if (telegramRaw) {
      if (/^https:\/\/t\.me\/[A-Za-z0-9_]{5,32}\/?$/.test(telegramRaw)) telegram = telegramRaw.replace(/\/$/, '');
      else if (/^[A-Za-z0-9_]{5,32}$/.test(telegramRaw)) telegram = 'https://t.me/' + telegramRaw;
      else return json({ error: 'Enter a Telegram username or https://t.me link' }, 400);
    }
    var email = String(values.email || '').trim().slice(0, 160);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Enter a valid email address' }, 400);
    var now = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_whatsapp',whatsapp,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_telegram',telegram,now),
      env.DB.prepare('INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind('contact_email',email,now)
    ]);
    return json({ ok: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function publicApi(request, env, url) {
  if (url.pathname === '/api/posts' && request.method === 'GET') return json({ posts: await postList(env, 50) }, 200, { 'Cache-Control': 'public, max-age=60' });
  if (url.pathname === '/api/settings' && request.method === 'GET') return json(await publicSettings(env), 200, { 'Cache-Control': 'public, max-age=300' });
  var match = url.pathname.match(/^\/api\/posts\/([a-z0-9-]+)$/);
  if (match && request.method === 'GET') { var post = await getPost(env, match[1]); return post ? json({ post: post }, 200, { 'Cache-Control': 'public, max-age=60' }) : json({ error: 'Not found' }, 404); }
  if (url.pathname === '/api/comments' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    if (String(body.website || '').trim()) return json({ ok: true });
    var name = String(body.name || '').trim().slice(0, 60), message = String(body.message || '').trim(), slug = slugify(body.slug || '');
    if (!name || message.length < 3 || message.length > 1200) return json({ error: 'Check your name and comment (3–1,200 characters).' }, 400);
    if (!await rateLimit(env, request, 'comment_rate_limits', 3, 600)) return json({ error: 'Please wait before sending another comment.' }, 429);
    var post = await env.DB.prepare("SELECT id FROM posts WHERE slug=? AND status='published'").bind(slug).first();
    if (!post) return json({ error: 'Post not found' }, 404);
    await env.DB.prepare('INSERT INTO comments (id,post_id,display_name,message,status,ip_hash,created_at) VALUES (?,?,?,?,?,?,?)').bind(randomId(),post.id,name,message,'pending',await ipKey(env,request,'comments'),new Date().toISOString()).run();
    return json({ ok: true, pending: true });
  }
  return json({ error: 'Not found' }, 404);
}
async function media(env, id) {
  var row = await env.DB.prepare('SELECT mime_type,data,size_bytes FROM post_images WHERE id=?').bind(id).first();
  if (!row) return new Response('Not found', { status: 404 });
  return new Response(row.data, { headers: { 'Content-Type': row.mime_type, 'Content-Length': String(row.size_bytes), 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}

async function renderSitemap(env) {
  var posts = await postList(env, 1000);
  var base = 'https://paintcoder.raybg.workers.dev';
  var urls = [
    '<url><loc>' + base + '/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/es/</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/"/></url>',
    '<url><loc>' + base + '/wall.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/es/novedades.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades.html"/></url>',
    '<url><loc>' + base + '/ways-to-help.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/es/como-ayudar.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar.html"/></url>',
    '<url><loc>' + base + '/log.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>',
    '<url><loc>' + base + '/es/transparencia.html</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log.html"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia.html"/></url>'
  ];
  posts.forEach(function (post) {
    urls.push('<url><loc>' + base + '/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
    urls.push('<url><loc>' + base + '/es/posts/' + html(post.slug) + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
  });
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' + urls.join('') + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
}

export default {
  async fetch(request, env) {
    var url = new URL(request.url);
    try {
      if (request.method === 'GET' && url.pathname === '/support.html') return Response.redirect(new URL('/ways-to-help.html', url), 301);
      if (request.method === 'GET' && url.pathname === '/es/apoyar.html') return Response.redirect(new URL('/es/como-ayudar.html', url), 301);
      if (url.pathname === '/sitemap.xml' && request.method === 'GET') return await renderSitemap(env);
      if (url.pathname.startsWith('/admin/api/')) return await adminApi(request, env, url);
      if (url.pathname.startsWith('/api/')) return await publicApi(request, env, url);
      var mediaMatch = url.pathname.match(/^\/media\/([a-f0-9]+)$/);
      if (mediaMatch && request.method === 'GET') return await media(env, mediaMatch[1]);
      var postMatch = url.pathname.match(/^\/(?:es\/)?posts\/([a-z0-9-]+)\/?$/);
      if (postMatch && request.method === 'GET') return await renderPost(env, postMatch[1], url.pathname.startsWith('/es/') ? 'es' : 'en');
      return env.ASSETS.fetch(request);
    } catch (error) {
      console.error('Paintcoder request failed:', error && error.stack ? error.stack : error);
      if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin/api/')) return json({ error: 'The request could not be completed. Please try again.' }, 500);
      return new Response('Something went wrong. Please try again.', { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  }
};
