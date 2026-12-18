import { matchCompanionIntent, buildCompanionResponse } from './companion-core.mjs';
import { generateCompanionAnswer } from './companion-ai.mjs';
import { validateEvidenceInput, validateOutcomeInput, publicEvidenceRows } from './companion-evidence.mjs';
import { PAINTCODER_HOME_EN, PAINTCODER_HOME_ES, ANDROID_PROJECT_EN, ANDROID_PROJECT_ES } from './paintcoder-pages.mjs';
const JSON_HEADERS = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
const MAX_IMAGE_BYTES = 1800000;
const SESSION_SECONDS = 12 * 60 * 60;
const SEASONAL_CAMPAIGN_EXPIRES_AT = Date.parse('2027-01-01T00:00:00-05:00');
function json(data, status, extra) { return new Response(JSON.stringify(data), { status: status || 200, headers: Object.assign({}, JSON_HEADERS, extra || {}) }); }
function html(value) { return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }

function shareEnhancement(response, request) {
  var contentType = response.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('text/html')) return response;
  return response.text().then(function (body) {
    var url = new URL(request.url), isEs = url.pathname === '/es' || url.pathname.indexOf('/es/') === 0;
    var hasShareControls = body.indexOf('data-share-tools') !== -1;
    if (!hasShareControls) {
      var shareMarkup = isEs
        ? '<section class="share-tools pc-share-tools" data-share-tools data-pc-share-new aria-label="Compartir esta página"><span class="share-label">¿Te gustaría que más personas la conocieran?</span><button class="share-primary" type="button" data-share-native>Compartir</button><button type="button" data-share-copy>Copiar enlace</button><a data-share-network="whatsapp">WhatsApp</a><a data-share-network="facebook">Facebook</a><a data-share-network="telegram">Telegram</a><span class="share-status" data-share-status role="status" aria-live="polite"></span></section>'
        : '<section class="share-tools pc-share-tools" data-share-tools data-pc-share-new aria-label="Share this page"><span class="share-label">Want more people to discover this?</span><button class="share-primary" type="button" data-share-native>Share this project</button><button type="button" data-share-copy>Copy link</button><a data-share-network="whatsapp">WhatsApp</a><a data-share-network="facebook">Facebook</a><a data-share-network="telegram">Telegram</a><span class="share-status" data-share-status role="status" aria-live="polite"></span></section>';
      if (!/<\/main>/i.test(body)) { var passthroughHeaders = new Headers(response.headers); passthroughHeaders.delete('Content-Length'); passthroughHeaders.delete('Content-Encoding'); passthroughHeaders.delete('ETag'); return new Response(body, { status: response.status, statusText: response.statusText, headers: passthroughHeaders }); }
      body = body.replace(/<\/main>/i, shareMarkup + '</main>');
    }
    var style = '<style id="pc-share-style">.pc-share-tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:28px 0 12px;padding:14px;border:1px solid #cbd6e7;border-radius:16px;background:#f4f7ff;color:#172b4d}.pc-share-tools .share-label{flex:1 1 100%;font-size:.82rem;font-weight:800;color:#172b4d}.pc-share-tools button,.pc-share-tools a{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:9px 14px;border:1px solid #aebfda;border-radius:999px;background:#fff;color:#172b4d;font-family:inherit;font-size:.8rem;font-weight:700;line-height:1.2;text-decoration:none;cursor:pointer}.pc-share-tools .share-primary{background:#172b4d;border-color:#172b4d;color:#fff}.pc-share-tools button:focus-visible,.pc-share-tools a:focus-visible{outline:3px solid #245bff;outline-offset:3px}.pc-share-tools .share-status{flex-basis:100%;min-height:1em;font-size:.76rem;color:#33445f}@media(max-width:600px){.pc-share-tools{gap:7px;padding:12px}.pc-share-tools button,.pc-share-tools a{flex:1 1 calc(50% - 8px);min-width:0}}</style>';
    if (body.indexOf('id="pc-share-style"') === -1) body = body.replace(/<\/head>/i, style + '</head>');
    var script = '<script id="pc-share-handler">(function(){if(window.__paintcoderShareHandler)return;window.__paintcoderShareHandler=true;var lang=document.documentElement.lang==="es"?"es":"en";function track(){try{var payload={event:"share_click",pagePath:location.pathname==="/es"?"/es/":location.pathname,sourceHost:document.referrer?new URL(document.referrer).hostname:""};fetch("/api/analytics/event",{method:"POST",credentials:"same-origin",keepalive:true,headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)}).catch(function(){});}catch(_){}}document.addEventListener("click",function(event){var control=event.target.closest("[data-share-tools] button,[data-share-tools] a");if(control)track();});document.querySelectorAll("[data-pc-share-new]").forEach(function(root){var pageUrl=location.href.split("#")[0],pageTitle=document.title,pageText=lang==="es"?"Mira esta historia y compártela si crees que alguien debería conocerla: ":"Take a look at this story and share it if you think someone should know about it: ",encodedUrl=encodeURIComponent(pageUrl),encodedText=encodeURIComponent(pageText+pageTitle+" — "+pageUrl),status=root.querySelector("[data-share-status]");root.querySelectorAll("[data-share-network]").forEach(function(link){var network=link.getAttribute("data-share-network"),urls={whatsapp:"https://wa.me/?text="+encodedText,facebook:"https://www.facebook.com/sharer/sharer.php?u="+encodedUrl,telegram:"https://t.me/share/url?url="+encodedUrl+"&text="+encodeURIComponent(pageText+pageTitle)};if(urls[network]){link.href=urls[network];link.target="_blank";link.rel="noopener noreferrer";}});function copyLink(){var done=function(){if(status)status.textContent=lang==="es"?"Enlace copiado.":"Link copied.";};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(pageUrl).then(done).catch(fallback);}else fallback();function fallback(){var field=document.createElement("textarea");field.value=pageUrl;field.setAttribute("readonly","");field.style.position="fixed";field.style.opacity="0";document.body.appendChild(field);field.select();try{if(document.execCommand("copy"))done();else if(status)status.textContent=lang==="es"?"No se pudo copiar el enlace.":"Could not copy the link.";}catch(_){if(status)status.textContent=lang==="es"?"No se pudo copiar el enlace.":"Could not copy the link.";}field.remove();}}var copy=root.querySelector("[data-share-copy]");if(copy)copy.addEventListener("click",copyLink);var nativeButton=root.querySelector("[data-share-native]");if(nativeButton)nativeButton.addEventListener("click",function(){if(navigator.share){navigator.share({title:pageTitle,text:pageText,url:pageUrl}).then(function(){if(status)status.textContent=lang==="es"?"Gracias por compartir.":"Thanks for sharing.";}).catch(function(error){if(error&&error.name!=="AbortError")copyLink();});}else copyLink();});});})();</script>';
    if (body.indexOf('id="pc-share-handler"') === -1) body = body.replace(/<\/body>/i, script + '</body>');
    var headers = new Headers(response.headers);
    headers.delete('Content-Length');
    headers.delete('Content-Encoding');
    headers.delete('ETag');
    return new Response(body, { status: response.status, statusText: response.statusText, headers: headers });
  });
}

function paragraphs(value) { return String(value || '').split(/\n{2,}/).map(function (p) { return '<p>' + html(p).replace(/\n/g, '<br>') + '</p>'; }).join(''); }
function slugify(value) { return String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70) || 'story'; }
function randomId() { return crypto.randomUUID().replace(/-/g, ''); }
function base64url(bytes) { var s = ''; for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, ''); }
function fromBase64url(value) { var s = value.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var raw = atob(s), out = new Uint8Array(raw.length); for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i); return out; }
async function hmac(secret, value) { var key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']); return new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value))); }
async function secretValue(env, key) { var row = await env.DB.prepare('SELECT value FROM pc_setup WHERE key = ?').bind(key).first(); return row && row.value ? row.value : ''; }
async function sha256hex(value) { var bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))); var out = ''; for (var i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, '0'); return out; }
async function passwordHash(password, saltText) { var salt = fromBase64url(saltText); var key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']); var bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: salt, iterations: 100000, hash: 'SHA-256' }, key, 256)); return 'pbkdf2-sha256$100000$' + saltText + '$' + base64url(bits); }
async function verifyPassword(password, storedHash, legacySalt) { if (storedHash.indexOf('pbkdf2-sha256$') === 0) { var parts = storedHash.split('$'); if (parts.length !== 4 || parts[1] !== '100000') return false; try { return constantTimeEqual(await passwordHash(password, parts[2]), storedHash); } catch (_) { return false; } } return constantTimeEqual(await sha256hex(legacySalt + ':' + password), storedHash); }
function constantTimeEqual(a, b) { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; var diff = 0; for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i); return diff === 0; }
function validImageSignature(type,bytes) { if(type==='image/jpeg')return bytes.length>=3&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255; if(type==='image/png')return bytes.length>=8&&bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71&&bytes[4]===13&&bytes[5]===10&&bytes[6]===26&&bytes[7]===10; if(type==='image/webp')return bytes.length>=12&&bytes[0]===82&&bytes[1]===73&&bytes[2]===70&&bytes[3]===70&&bytes[8]===87&&bytes[9]===69&&bytes[10]===66&&bytes[11]===80; return false; }
function base32Encode(bytes) { var alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567', out='', buffer=0, bits=0; for(var i=0;i<bytes.length;i++){buffer=(buffer<<8)|bytes[i];bits+=8;while(bits>=5){out+=alphabet[(buffer>>(bits-5))&31];bits-=5;}} if(bits)out+=alphabet[(buffer<<(5-bits))&31]; return out; }
function base32Decode(value) { var alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567', out=[], buffer=0, bits=0, text=String(value||'').replace(/=+$/,'').toUpperCase(); for(var i=0;i<text.length;i++){var n=alphabet.indexOf(text[i]);if(n<0)throw new Error('Invalid authenticator secret');buffer=(buffer<<5)|n;bits+=5;if(bits>=8){out.push((buffer>>(bits-8))&255);bits-=8;}} return new Uint8Array(out); }
async function encryptSecret(env,value) { if(!env.APP_ENCRYPTION_KEY)throw new Error('Application encryption secret is not configured'); var key=await crypto.subtle.importKey('raw',fromBase64url(env.APP_ENCRYPTION_KEY),'AES-GCM',false,['encrypt']),iv=crypto.getRandomValues(new Uint8Array(12)),cipher=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},key,new TextEncoder().encode(value))); return 'enc1$'+base64url(iv)+'$'+base64url(cipher); }
async function decryptSecret(env,value) { if(!value||value.indexOf('enc1$')!==0)return value||''; if(!env.APP_ENCRYPTION_KEY)throw new Error('Application encryption secret is not configured'); var parts=value.split('$'); if(parts.length!==3)throw new Error('Encrypted secret format is invalid'); var key=await crypto.subtle.importKey('raw',fromBase64url(env.APP_ENCRYPTION_KEY),'AES-GCM',false,['decrypt']),plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:fromBase64url(parts[1])},key,fromBase64url(parts[2])); return new TextDecoder().decode(plain); }
async function totpCounter(secret, code, now) { if(!/^\d{6}$/.test(String(code||'')))return null; var key=await crypto.subtle.importKey('raw',base32Decode(secret),{name:'HMAC',hash:'SHA-1'},false,['sign']); var center=Math.floor((now||Date.now())/30000); for(var delta=-1;delta<=1;delta++){var counter=center+delta;if(counter<0)continue;var msg=new Uint8Array(8),high=Math.floor(counter/4294967296),low=counter>>>0;msg[0]=(high>>>24)&255;msg[1]=(high>>>16)&255;msg[2]=(high>>>8)&255;msg[3]=high&255;msg[4]=(low>>>24)&255;msg[5]=(low>>>16)&255;msg[6]=(low>>>8)&255;msg[7]=low&255;var mac=new Uint8Array(await crypto.subtle.sign('HMAC',key,msg)),offset=mac[mac.length-1]&15;var binary=((mac[offset]&127)<<24)|(mac[offset+1]<<16)|(mac[offset+2]<<8)|mac[offset+3];var expected=String(binary%1000000).padStart(6,'0');if(constantTimeEqual(expected,String(code)))return counter;}return null; }
async function revokeSessions(env) { await env.DB.prepare("INSERT INTO pc_setup(key,value) VALUES ('session_version','1') ON CONFLICT(key) DO UPDATE SET value=CAST(value AS INTEGER)+1").run(); }
function cookie(request, name) { var raw = request.headers.get('Cookie') || ''; var parts = raw.split(';'); for (var i = 0; i < parts.length; i++) { var p = parts[i].trim(); if (p.indexOf(name + '=') === 0) return p.slice(name.length + 1); } return ''; }
function sameOrigin(request) {
  var expected = new URL(request.url).origin;
  var origin = request.headers.get('Origin');
  if (origin) return origin === expected;
  var referer = request.headers.get('Referer');
  if (referer) {
    try { return new URL(referer).origin === expected; } catch (_) { return false; }
  }
  return request.headers.get('Sec-Fetch-Site') === 'same-origin';
}
async function verifyAdmin(request, env) { var sessionSecret=env.SESSION_SIGNING_KEY||await secretValue(env,'sess_key'); if(!sessionSecret)return false; var token=cookie(request,'pc_admin'),split=token.split('.'); if(split.length!==2)return false; try { var payload=new TextDecoder().decode(fromBase64url(split[0])),data=JSON.parse(payload),version=Number(await secretValue(env,'session_version')||0); if(!data.exp||data.exp<Math.floor(Date.now()/1000)||data.v!==version)return false; var expected=base64url(await hmac(sessionSecret,split[0])); return constantTimeEqual(expected,split[1]); } catch(_){return false;} }
function sessionCookie(token) { return 'pc_admin=' + token + '; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=' + SESSION_SECONDS; }
async function issueSession(env) { var sessionSecret=env.SESSION_SIGNING_KEY||await secretValue(env,'sess_key'); if(!sessionSecret)throw new Error('Admin session secret is not configured'); var version=Number(await secretValue(env,'session_version')||0),payload=base64url(new TextEncoder().encode(JSON.stringify({exp:Math.floor(Date.now()/1000)+SESSION_SECONDS,v:version}))); return payload+'.'+base64url(await hmac(sessionSecret,payload)); }
function ipAddress(request) { return request.headers.get('CF-Connecting-IP') || 'unknown'; }
async function ipKey(env, request, prefix) { var secret=env.RATE_LIMIT_HMAC_KEY||await secretValue(env,'rate_key'); if(!secret)throw new Error('Rate-limit secret is not configured'); return base64url(await hmac(secret,prefix+':'+ipAddress(request))); }
async function rateLimit(env, request, table, maxHits, windowSeconds, scope) {
  var key = await ipKey(env, request, scope || table), now = Math.floor(Date.now() / 1000);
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
  var rows = await env.DB.prepare("SELECT p.id,p.slug,p.title_en,p.title_es,p.excerpt_en,p.excerpt_es,p.category,p.published_at,p.updated_at,(SELECT i.id FROM post_images i WHERE i.post_id=p.id ORDER BY i.sort_order LIMIT 1) AS cover_image_id,(SELECT i.alt_en FROM post_images i WHERE i.post_id=p.id ORDER BY i.sort_order LIMIT 1) AS cover_alt_en,(SELECT i.alt_es FROM post_images i WHERE i.post_id=p.id ORDER BY i.sort_order LIMIT 1) AS cover_alt_es,(SELECT COUNT(*) FROM post_images i2 WHERE i2.post_id=p.id) AS image_count FROM posts p WHERE p.status='published' ORDER BY p.published_at DESC LIMIT ?").bind(limit || 50).all();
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
  var journalPath = isEs ? '/es/novedades' : '/wall', helpPath = isEs ? '/es/como-ayudar' : '/ways-to-help';
  var excerpt = isEs ? (post.excerpt_es || post.excerpt_en) : post.excerpt_en, body = isEs ? (post.body_es || post.body_en) : post.body_en;
  var images = post.images.map(function (img) { var alt = isEs ? (img.alt_es || img.alt_en) : (img.alt_en || img.alt_es); return '<figure><img src="/media/' + html(img.id) + '" alt="' + html(alt || title) + '" loading="lazy" decoding="async"><figcaption>' + html(alt) + '</figcaption></figure>'; }).join('');
  var comments = post.comments.map(function (c) { var reply = c.reply_text ? '<div class="comment-reply"><b>' + (isEs ? 'Respuesta de Rainer' : 'Reply from Rainer') + '</b>' + (c.replied_at ? '<time datetime="' + html(c.replied_at) + '">' + html(c.replied_at.slice(0, 10)) + '</time>' : '') + '<p>' + html(c.reply_text).replace(/\n/g, '<br>') + '</p></div>' : ''; return '<article class="comment"><b>' + html(c.display_name) + '</b><time datetime="' + html(c.created_at) + '">' + html(c.created_at.slice(0, 10)) + '</time><p>' + html(c.message).replace(/\n/g, '<br>') + '</p>' + reply + '</article>'; }).join('');
  var path = (isEs ? '/es/posts/' : '/posts/') + post.slug, description = excerpt || title, pageTitle = title + ' — Paintcoder', alternatePath = (isEs ? '/posts/' : '/es/posts/') + post.slug;
  var canonicalUrl = 'https://paintcoder.raybg.workers.dev' + path, alternateUrl = 'https://paintcoder.raybg.workers.dev' + alternatePath;
  var socialImage = post.images.length ? 'https://paintcoder.raybg.workers.dev/media/' + post.images[0].id : 'https://paintcoder.raybg.workers.dev/assets/photos/og.jpg';
  var socialImageAlt = post.images.length ? (isEs ? (post.images[0].alt_es || post.images[0].alt_en || title) : (post.images[0].alt_en || post.images[0].alt_es || title)) : title;
  var copy = isEs ? { back: 'Volver a las novedades', conversation: 'Conversación', form: 'Deja un comentario', name: 'Tu nombre', message: 'Comentario', submit: 'Enviar para revisión', note: 'Los comentarios se revisan antes de aparecer públicamente.', empty: 'Todavía no hay comentarios publicados.', home: 'Inicio', journal: 'Novedades' } : { back: 'Back to updates', conversation: 'Conversation', form: 'Leave a comment', name: 'Your name', message: 'Comment', submit: 'Send for review', note: 'Comments are reviewed before they appear publicly.', empty: 'No comments have been published yet.', home: 'Home', journal: 'Updates' };
  var structured = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description: description, datePublished: post.published_at, dateModified: post.updated_at, inLanguage: isEs ? 'es' : 'en', mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl }, url: canonicalUrl, author: { '@type': 'Person', name: 'Rainer', url: 'https://paintcoder.raybg.workers.dev/' }, image: post.images.map(function (i) { return 'https://paintcoder.raybg.workers.dev/media/' + i.id; }) }).replace(/</g, '\\u003c');
  var settings = await publicSettings(env);
  var page = '<!doctype html><html lang="' + (isEs ? 'es' : 'en') + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + html(pageTitle) + '</title><meta name="description" content="' + html(description) + '"><link rel="canonical" href="' + canonicalUrl + '"><link rel="alternate" hreflang="' + (isEs ? 'en' : 'es') + '" href="' + alternateUrl + '"><link rel="alternate" hreflang="x-default" href="https://paintcoder.raybg.workers.dev/posts/' + post.slug + '"><meta property="og:type" content="article"><meta property="og:site_name" content="Paintcoder"><meta property="og:url" content="' + canonicalUrl + '"><meta property="og:title" content="' + html(pageTitle) + '"><meta property="og:description" content="' + html(description) + '"><meta property="og:image" content="' + socialImage + '"><meta property="og:image:alt" content="' + html(socialImageAlt) + '"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + html(pageTitle) + '"><meta name="twitter:description" content="' + html(description) + '"><meta name="twitter:image" content="' + socialImage + '"><meta name="theme-color" content="#F6F3EC"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">' + structured + '</script></head><body><div class="site-shell support-first"><nav class="site-nav"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="nav-links"><a href="' + (isEs ? '/es/' : '/') + '">' + copy.home + '</a><a href="' + helpPath + '">' + (isEs ? 'Cómo ayudar' : 'Ways to help') + '</a><a href="' + journalPath + '">' + copy.journal + '</a><a href="' + (isEs ? '/posts/' + post.slug : '/es/posts/' + post.slug) + '" hreflang="' + (isEs ? 'en' : 'es') + '">' + (isEs ? 'English' : 'Español') + '</a></div></nav><main class="article-main"><a class="back-link" href="' + journalPath + '">← ' + copy.back + '</a><p class="eyebrow">' + html(post.category) + ' · ' + html((post.published_at || '').slice(0, 10)) + '</p><h1 class="article-title">' + html(title) + '</h1><p class="article-deck">' + html(description) + '</p><div class="article-body">' + images + paragraphs(body) + '</div><section class="comments-section"><h2>' + copy.conversation + '</h2><div id="comments-list">' + (comments || '<p class="muted">' + copy.empty + '</p>') + '</div><form id="comment-form" class="comment-form" data-slug="' + html(post.slug) + '"><h3>' + copy.form + '</h3><label>' + copy.name + '<input name="name" maxlength="60" required></label><label>' + copy.message + '<textarea name="message" maxlength="1200" required></textarea></label><label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><button class="button" type="submit">' + copy.submit + '</button><p id="comment-status" class="muted" role="status">' + copy.note + '</p></form></section></main><footer class="site-footer"><a class="wordmark" href="' + (isEs ? '/es/' : '/') + '">paintcoder<span>.</span></a><div class="contact-links">' + contactLinks(settings, lang) + '</div><p>© Paintcoder · ' + (isEs ? 'Petición personal de apoyo y registro transparente.' : 'A personal support request and transparency record.') + '</p></footer></div><script src="/js/post.js" defer></script><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"e5ce9297b1714a8cab73292cdc87c9bb"}\'></script></body></html>';
  return new Response(page, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=60' } });
}
async function setupAdmin(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  if (await secretValue(env,'pw_hash') && await secretValue(env,'totp_secret')) return json({error:'Admin setup has already been completed'},409);
  if(!env.SESSION_SIGNING_KEY||!env.RATE_LIMIT_HMAC_KEY||!env.APP_ENCRYPTION_KEY)return json({error:'Admin security secrets are not configured.'},503);
  if (!await rateLimit(env, request, 'admin_login_attempts', 5, 900)) return json({ error: 'Too many setup attempts. Try again in 15 minutes.' }, 429);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var supplied = String(body.setup_token || ''), expected = await secretValue(env, 'setup_key');
  if (!expected || !constantTimeEqual(supplied, expected)) return json({ error: 'Invalid one-time setup key' }, 403);
  var password = String(body.password || '');
  if (password.length < 24 || password.length > 160) return json({ error: 'Use a password with at least 24 characters.' }, 400);
  var pendingHash = await secretValue(env,'pending_pw_hash'), pendingSalt = await secretValue(env,'pending_pw_salt'), pendingSecret = await secretValue(env,'pending_totp_secret'), expires = Number(await secretValue(env,'pending_totp_expires')||0);
  if (pendingSecret && expires > Date.now() && pendingHash && pendingSalt) {
    if (!await verifyPassword(password,pendingHash,pendingSalt)) return json({error:'A different password is already pending. Wait for setup to expire or contact the site owner.'},409);
    var pendingPlain=await decryptSecret(env,pendingSecret); return json({totp_secret:pendingPlain,issuer:'Paintcoder',account:'owner',otpauth_uri:'otpauth://totp/Paintcoder:owner?secret='+pendingPlain+'&issuer=Paintcoder&algorithm=SHA1&digits=6&period=30'});
  }
  var salt = base64url(crypto.getRandomValues(new Uint8Array(16))), secret = base32Encode(crypto.getRandomValues(new Uint8Array(20))), hash = await passwordHash(password,salt);
  await env.DB.batch([
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pending_pw_hash',hash),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pending_pw_salt',salt),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pending_totp_secret',await encryptSecret(env,secret)),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pending_totp_expires',String(Date.now()+15*60*1000))
  ]);
  return json({totp_secret:secret,issuer:'Paintcoder',account:'owner',otpauth_uri:'otpauth://totp/Paintcoder:owner?secret='+secret+'&issuer=Paintcoder&algorithm=SHA1&digits=6&period=30'});
}
async function confirmAdminSetup(request,env) {
  if (!sameOrigin(request)) return json({error:'Origin rejected'},403);
  if (await secretValue(env,'pw_hash') && await secretValue(env,'totp_secret')) return json({error:'Admin setup has already been completed'},409);
  if(!env.SESSION_SIGNING_KEY||!env.RATE_LIMIT_HMAC_KEY||!env.APP_ENCRYPTION_KEY)return json({error:'Admin security secrets are not configured.'},503);
  if (!await rateLimit(env,request,'admin_login_attempts',5,900)) return json({error:'Too many setup attempts. Try again in 15 minutes.'},429);
  var body;try{body=await request.json();}catch(_){return json({error:'Invalid request'},400);}
  var expected=await secretValue(env,'setup_key'),supplied=String(body.setup_token||''),secretStored=await secretValue(env,'pending_totp_secret'),hash=await secretValue(env,'pending_pw_hash'),salt=await secretValue(env,'pending_pw_salt'),expires=Number(await secretValue(env,'pending_totp_expires')||0);
  if(!expected||!constantTimeEqual(supplied,expected)||!secretStored||!hash||!salt||expires<Date.now())return json({error:'Setup expired. Start again with your one-time setup key.'},403);
  var secret=await decryptSecret(env,secretStored),counter=await totpCounter(secret,String(body.code||''));if(counter===null)return json({error:'Authenticator code not accepted. Check your phone clock and try again.'},401);
  var session=base64url(crypto.getRandomValues(new Uint8Array(32))),rate=base64url(crypto.getRandomValues(new Uint8Array(32))),codes=[];
  for(var i=0;i<10;i++)codes.push(base64url(crypto.getRandomValues(new Uint8Array(10))).replace(/[-_]/g,'').slice(0,12).toUpperCase());
  var recoveryHashes=await Promise.all(codes.map(code=>sha256hex(code)));
  await env.DB.batch([
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_hash',hash),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_salt',salt),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('session_version','1'),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('totp_secret',await encryptSecret(env,secret)),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('totp_last_counter',String(counter)),
    env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('totp_recovery_hashes',JSON.stringify(recoveryHashes)),
    env.DB.prepare("DELETE FROM pc_setup WHERE key IN ('setup_key','pending_pw_hash','pending_pw_salt','pending_totp_secret','pending_totp_expires','sess_key','rate_key')")
  ]);
  return json({ok:true,recovery_codes:codes},200,{'Set-Cookie':sessionCookie(await issueSession(env))});
}
async function login(request, env) {
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  var storedHash=await secretValue(env,'pw_hash'),salt=await secretValue(env,'pw_salt'),totpStored=await secretValue(env,'totp_secret');
  if(!env.SESSION_SIGNING_KEY||!env.RATE_LIMIT_HMAC_KEY||!env.APP_ENCRYPTION_KEY||!storedHash||!salt||!totpStored)return json({error:'Admin access is not fully configured yet'},503);
  var totpSecret=await decryptSecret(env,totpStored);
  if (!await rateLimit(env, request, 'admin_login_attempts', 5, 900)) return json({ error: 'Too many attempts. Try again later.' }, 429);
  var body; try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var password = String(body.password || ''), validPassword = await verifyPassword(password, storedHash, salt);
  if (!validPassword) return json({ error: 'Incorrect password' }, 401);
  var code=String(body.code||'').trim().toUpperCase(),counter=null;
  if (/^\d{6}$/.test(code)) {
    counter=await totpCounter(totpSecret,code);
    if(counter===null||counter<=Number(await secretValue(env,'totp_last_counter')||0))return json({error:'Authenticator code is invalid or has already been used.'},401);
    await env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('totp_last_counter',String(counter)).run();
  } else {
    var hashes=JSON.parse(await secretValue(env,'totp_recovery_hashes')||'[]'),candidate=await sha256hex(code),index=hashes.findIndex(hash=>constantTimeEqual(hash,candidate));
    if(index<0)return json({error:'Enter a current 6-digit authenticator code or an unused recovery code.'},401);
    hashes.splice(index,1);
    await env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('totp_recovery_hashes',JSON.stringify(hashes)).run();
  }
  if (storedHash.indexOf('pbkdf2-sha256$') !== 0) {
    var upgradedSalt = base64url(crypto.getRandomValues(new Uint8Array(16)));
    var upgradedHash = await passwordHash(password, upgradedSalt);
    await env.DB.batch([
      env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_hash', upgradedHash),
      env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('pw_salt', upgradedSalt)
    ]);
  }
  if(totpStored.indexOf('enc1$')!==0){await env.DB.prepare('INSERT OR REPLACE INTO pc_setup(key,value) VALUES (?,?)').bind('totp_secret',await encryptSecret(env,totpSecret)).run();}
  var key = await ipKey(env, request, 'admin_login_attempts');
  await env.DB.prepare('DELETE FROM admin_login_attempts WHERE ip_hash = ?').bind(key).run();
  await revokeSessions(env);
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await issueSession(env)) });
}
async function adminApi(request, env, url) {
  var path = url.pathname;
  if (path === '/admin/api/status' && request.method === 'GET') { var configured=await Promise.all(['pw_hash','pw_salt','totp_secret'].map(function(key){return secretValue(env,key);})); return json({setup_required:configured.some(function(value){return !value;})||!env.SESSION_SIGNING_KEY||!env.RATE_LIMIT_HMAC_KEY||!env.APP_ENCRYPTION_KEY}); }
  if (path === '/admin/api/setup' && request.method === 'POST') return setupAdmin(request, env);
  if (path === '/admin/api/setup/confirm' && request.method === 'POST') return confirmAdminSetup(request, env);
  if (path === '/admin/api/login' && request.method === 'POST') return login(request, env);
  if (path === '/admin/api/logout' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
    await revokeSessions(env);
    return json({ ok: true }, 200, { 'Set-Cookie': 'pc_admin=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0' });
  }
  if (!await verifyAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
  if (path === '/admin/api/me' && request.method === 'GET') return json({ ok: true });
  if (path === '/admin/api/evidence' && request.method === 'GET') {
    var evidence = await env.DB.prepare('SELECT id,fact_key,value_text,evidence_status,source_type,source_ref,consent_scope,observed_at,valid_until,created_at FROM pc_owner_evidence ORDER BY created_at DESC LIMIT 100').all();
    return json({ evidence: evidence.results || [], append_only: true });
  }
  if (path === '/admin/api/evidence' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var evidenceBody; try { evidenceBody = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    var validatedEvidence = validateEvidenceInput(evidenceBody);
    if (!validatedEvidence.ok) return json({ error: validatedEvidence.error }, 400);
    var evidenceNow = new Date().toISOString(), evidenceId = randomId(), ev = validatedEvidence.value;
    await env.DB.prepare('INSERT INTO pc_owner_evidence (id,fact_key,value_text,evidence_status,source_type,source_ref,consent_scope,observed_at,valid_until,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)')
      .bind(evidenceId,ev.fact_key,ev.value_text,ev.evidence_status,ev.source_type,ev.source_ref,ev.consent_scope,evidenceNow,null,evidenceNow).run();
    return json({ ok: true, id: evidenceId, append_only: true });
  }
  if (path === '/admin/api/outcomes' && request.method === 'GET') {
    var outcomeCounts = await env.DB.prepare('SELECT outcome_type,evidence_status,COUNT(*) AS count FROM pc_outcome_events GROUP BY outcome_type,evidence_status ORDER BY outcome_type,evidence_status').all();
    var outcomeRows = await env.DB.prepare('SELECT id,outcome_type,evidence_status,summary,evidence_ref,occurred_at,created_at FROM pc_outcome_events ORDER BY occurred_at DESC,created_at DESC LIMIT 80').all();
    return json({ counts: outcomeCounts.results || [], outcomes: outcomeRows.results || [], append_only: true });
  }
  if (path === '/admin/api/outcomes' && request.method === 'POST') {
    if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
    var outcomeBody; try { outcomeBody = await request.json(); } catch (_) { return json({ error: 'Invalid request' }, 400); }
    var validatedOutcome = validateOutcomeInput(outcomeBody);
    if (!validatedOutcome.ok) return json({ error: validatedOutcome.error }, 400);
    var outcomeNow = new Date().toISOString(), outcomeId = randomId(), outcome = validatedOutcome.value;
    await env.DB.prepare('INSERT INTO pc_outcome_events (id,outcome_type,evidence_status,summary,evidence_ref,occurred_at,created_at) VALUES (?,?,?,?,?,?,?)')
      .bind(outcomeId,outcome.outcome_type,outcome.evidence_status,outcome.summary,outcome.evidence_ref,outcome.occurred_at,outcomeNow).run();
    return json({ ok: true, id: outcomeId, append_only: true });
  }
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
    var files = form.getAll('photos').filter(function (f) { return f && typeof f.arrayBuffer === 'function' && f.size > 0; });
    if (files.length > 4) return json({ error: 'A story can contain at most four photos.' }, 413);
    var totalPhotoBytes = files.reduce(function (total, file) { return total + file.size; }, 0);
    if (totalPhotoBytes > 5 * 1024 * 1024) return json({ error: 'The combined photo upload must stay under 5 MB.' }, 413);
    var existingImages = existing ? await env.DB.prepare('SELECT id,alt_en,alt_es FROM post_images WHERE post_id = ? ORDER BY sort_order').bind(id).all() : { results: [] };
    var existingById = new Map((existingImages.results || []).map(function (image) { return [image.id, image]; }));
    var manifestValue = form.get('image_manifest'), imageManifest;
    if (manifestValue === null) {
      imageManifest = files.map(function (_, index) { return { kind: 'new', index: index, alt_en: String(form.get('alt_en_' + index) || ''), alt_es: String(form.get('alt_es_' + index) || '') }; });
      if (!files.length && existing) imageManifest = (existingImages.results || []).map(function (image) { return { kind: 'existing', id: image.id, alt_en: image.alt_en || '', alt_es: image.alt_es || '' }; });
    } else {
      try { imageManifest = JSON.parse(String(manifestValue)); } catch (_) { return json({ error: 'Invalid photo list.' }, 400); }
    }
    if (!Array.isArray(imageManifest) || imageManifest.length > 4) return json({ error: 'A story can contain at most four photos.' }, 413);
    var keptImageIds = new Set(), seenNewIndexes = new Set();
    for (var m = 0; m < imageManifest.length; m++) {
      var imageEntry = imageManifest[m];
      if (!imageEntry || typeof imageEntry !== 'object') return json({ error: 'Invalid photo list.' }, 400);
      if (imageEntry.kind === 'existing') {
        var keepId = String(imageEntry.id || '');
        if (!existing || !existingById.has(keepId) || keptImageIds.has(keepId)) return json({ error: 'The photo list contains an invalid existing image.' }, 400);
        keptImageIds.add(keepId);
      } else if (imageEntry.kind === 'new') {
        var newIndex = Number(imageEntry.index);
        if (!Number.isInteger(newIndex) || newIndex < 0 || newIndex >= files.length || seenNewIndexes.has(newIndex)) return json({ error: 'The photo list contains an invalid new image.' }, 400);
        seenNewIndexes.add(newIndex);
      } else return json({ error: 'Invalid photo list.' }, 400);
    }
    if (seenNewIndexes.size !== files.length) return json({ error: 'The uploaded photos do not match the photo list.' }, 400);
    for (var v = 0; v < files.length; v++) {
      if (!/^image\/(jpeg|webp|png)$/.test(files[v].type) || files[v].size > MAX_IMAGE_BYTES) return json({ error: 'Each photo must be JPEG, WebP or PNG under 1.8 MB after compression' }, 413);
      var signatureBytes = new Uint8Array(await files[v].arrayBuffer());
      if (!validImageSignature(files[v].type, signatureBytes)) return json({ error: 'The uploaded file content does not match its image type.' }, 415);
    }
    for (var oldIndex = 0; oldIndex < (existingImages.results || []).length; oldIndex++) {
      var oldImage = existingImages.results[oldIndex];
      if (!keptImageIds.has(oldImage.id)) statements.push(env.DB.prepare('DELETE FROM post_images WHERE id = ? AND post_id = ?').bind(oldImage.id, id));
    }
    for (var order = 0; order < imageManifest.length; order++) {
      var orderedImage = imageManifest[order];
      var altEn = String(orderedImage.alt_en || '').slice(0, 180), altEs = String(orderedImage.alt_es || '').slice(0, 180);
      if (orderedImage.kind === 'existing') {
        statements.push(env.DB.prepare('UPDATE post_images SET alt_en = ?, alt_es = ?, sort_order = ? WHERE id = ? AND post_id = ?').bind(altEn, altEs, order, String(orderedImage.id), id));
      } else {
        var newFile = files[Number(orderedImage.index)], newBytes = new Uint8Array(await newFile.arrayBuffer());
        statements.push(env.DB.prepare('INSERT INTO post_images (id,post_id,mime_type,alt_en,alt_es,data,size_bytes,sort_order,created_at) VALUES (?,?,?,?,?,?,?,?,?)').bind(randomId(), id, newFile.type, altEn, altEs, newBytes, newBytes.byteLength, order, now));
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
async function readLimitedText(request, maxBytes) {
  if (!request.body) return '';
  var declared = Number(request.headers.get('Content-Length') || 0);
  if (declared > maxBytes) return null;
  var reader = request.body.getReader(), chunks = [], total = 0;
  while (true) {
    var part = await reader.read();
    if (part.done) break;
    total += part.value.byteLength;
    if (total > maxBytes) {
      try { await reader.cancel(); } catch (_) {}
      return null;
    }
    chunks.push(part.value);
  }
  var bytes = new Uint8Array(total), offset = 0;
  chunks.forEach(function (chunk) { bytes.set(chunk, offset); offset += chunk.byteLength; });
  return new TextDecoder().decode(bytes);
}

async function companionApi(request, env) {
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405, { Allow: 'POST' });
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  if (!(request.headers.get('Content-Type') || '').toLowerCase().includes('application/json')) return json({ error: 'JSON required' }, 415);

  var raw;
  try { raw = await readLimitedText(request, 4096); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  if (raw === null) return json({ error: 'Request is too large' }, 413);

  var body;
  try { body = JSON.parse(raw); } catch (_) { return json({ error: 'Invalid JSON' }, 400); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return json({ error: 'Invalid request' }, 400);

  var message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message || message.length > 500) return json({ error: 'Message must be 1–500 characters.' }, 400);
  var locale = body.locale === 'es' ? 'es' : 'en';

  try {
    if (!await rateLimit(env, request, 'comment_rate_limits', 8, 600, 'companion')) {
      return json({ error: locale === 'es' ? 'Has enviado varias preguntas. Espera unos minutos e inténtalo de nuevo.' : 'You have sent several questions. Please wait a few minutes and try again.' }, 429);
    }
  } catch (_) {
    return json({ error: locale === 'es' ? 'La guía automática no está disponible ahora. Usa el formulario de contacto.' : 'The guide is unavailable right now. Please use the contact form.' }, 503);
  }

  try {
    var assetUrl = new URL('/data/companion-knowledge.json', request.url);
    var knowledgeResponse = await env.ASSETS.fetch(new Request(assetUrl.toString(), { method: 'GET' }));
    if (!knowledgeResponse.ok) throw new Error('Knowledge asset unavailable');
    var knowledge = await knowledgeResponse.json();
    if (!knowledge || !knowledge.faq_intents || !knowledge.answers) throw new Error('Knowledge asset invalid');
    var evidenceResult = await env.DB.prepare(
      "SELECT fact_key,value_text,evidence_status,source_type,source_ref,consent_scope,observed_at,valid_until FROM (SELECT fact_key,value_text,evidence_status,source_type,source_ref,consent_scope,observed_at,valid_until,ROW_NUMBER() OVER (PARTITION BY fact_key ORDER BY created_at DESC,id DESC) AS rn FROM pc_owner_evidence) WHERE rn=1 AND consent_scope='companion_public' AND evidence_status!='unknown' AND (valid_until IS NULL OR valid_until>=?)"
    ).bind(new Date().toISOString()).all();
    knowledge.owner_evidence = publicEvidenceRows(evidenceResult.results || []);
    var intent = matchCompanionIntent(message, knowledge.faq_intents);
    if (!intent) {
      var aiResult = await generateCompanionAnswer(env, message, locale, knowledge);
      if (aiResult) return json({
        ok: true,
        reply: aiResult.reply,
        intent: 'ai',
        actions: [{
          type: 'navigate',
          label: knowledge.action_labels && knowledge.action_labels[locale] && knowledge.action_labels[locale].contact || (locale === 'es' ? 'Contactar a Rainer' : 'Contact Rainer'),
          href: locale === 'es' ? '/es/#contacto' : '/#contact'
        }],
        degraded: false,
        provider: aiResult.provider
      });
    }
    var result = buildCompanionResponse(intent, locale, knowledge);
    return json({ ok: true, reply: result.reply, intent: result.intent, actions: result.actions, degraded: !intent });
  } catch (_) {
    return json({ error: locale === 'es' ? 'No puedo responder ahora. Puedes escribirme directamente desde el formulario.' : 'I cannot answer right now. You can reach me through the contact form.' }, 503);
  }
}


async function analyticsEvent(request, env) {
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405, { Allow: 'POST' });
  if (!sameOrigin(request)) return json({ error: 'Origin rejected' }, 403);
  if (!(request.headers.get('Content-Type') || '').toLowerCase().includes('application/json')) return json({ error: 'JSON required' }, 415);
  var raw = await request.text();
  if (raw.length > 1024) return json({ error: 'Request too large' }, 413);
  var body;
  try { body = JSON.parse(raw); } catch (_) { return json({ error: 'Invalid request' }, 400); }
  var eventType = String(body.event || '');
  var allowedEvents = ['help_cta', 'contact_click', 'payment_options_click', 'wallet_copy', 'contact_form_success', 'share_click'];
  if (allowedEvents.indexOf(eventType) === -1) return json({ error: 'Unknown event' }, 400);
  var pagePath = String(body.pagePath || '');
  if (pagePath === '/es') pagePath = '/es/';
  var allowedPaths = ['/', '/es/', '/ways-to-help', '/es/como-ayudar', '/wall', '/es/novedades', '/log', '/es/transparencia', '/the-android-built-project', '/es/el-proyecto-construido-en-android'];
  var dynamicPostPath = /^\/(?:es\/)?posts\/[a-z0-9-]+\/?$/.test(pagePath);
  if (allowedPaths.indexOf(pagePath) === -1 && !dynamicPostPath) return json({ error: 'Unknown page' }, 400);
  var sourceHost = typeof body.sourceHost === 'string' ? body.sourceHost.trim().toLowerCase().slice(0, 253) : '';
  if (!/^[a-z0-9.-]*$/.test(sourceHost)) sourceHost = '';
  var countryCode = request.cf && typeof request.cf.country === 'string' && /^[A-Z]{2}$/.test(request.cf.country) ? request.cf.country : '';
  try {
    if (!await rateLimit(env, request, 'comment_rate_limits', 60, 600, 'analytics-events')) return json({ error: 'Rate limit exceeded' }, 429);
  } catch (_) {
    return json({ error: 'Tracking temporarily unavailable' }, 503);
  }
  await env.DB.prepare('INSERT INTO pc_conversion_events (id,event_type,page_path,source_host,country_code,created_at) VALUES (?,?,?,?,?,?)')
    .bind(randomId(), eventType, pagePath, sourceHost, countryCode, new Date().toISOString()).run();
  return json({ ok: true }, 202);
}

async function publicApi(request, env, url) {
  if (url.pathname === '/api/analytics/event') return await analyticsEvent(request, env);
  if (url.pathname === '/api/companion') return await companionApi(request, env);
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
    '<url><loc>' + base + '/the-android-built-project</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/the-android-built-project"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/el-proyecto-construido-en-android"/></url>',
    '<url><loc>' + base + '/es/el-proyecto-construido-en-android</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/the-android-built-project"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/el-proyecto-construido-en-android"/></url>',
    '<url><loc>' + base + '/wall</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades"/></url>',
    '<url><loc>' + base + '/es/novedades</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/wall"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/novedades"/></url>',
    '<url><loc>' + base + '/ways-to-help</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar"/></url>',
    '<url><loc>' + base + '/es/como-ayudar</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/ways-to-help"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/como-ayudar"/></url>',
    '<url><loc>' + base + '/log</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia"/></url>',
    '<url><loc>' + base + '/es/transparencia</loc><xhtml:link rel="alternate" hreflang="en" href="' + base + '/log"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/transparencia"/></url>'
  ];
  posts.forEach(function (post) {
    var lastmod = post.updated_at || post.published_at, lastmodTag = lastmod ? '<lastmod>' + html(String(lastmod).slice(0, 10)) + '</lastmod>' : '';
    urls.push('<url><loc>' + base + '/posts/' + html(post.slug) + '</loc>' + lastmodTag + '<xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
    urls.push('<url><loc>' + base + '/es/posts/' + html(post.slug) + '</loc>' + lastmodTag + '<xhtml:link rel="alternate" hreflang="en" href="' + base + '/posts/' + html(post.slug) + '"/><xhtml:link rel="alternate" hreflang="es" href="' + base + '/es/posts/' + html(post.slug) + '"/></url>');
  });
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' + urls.join('') + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
}

export default {
  async fetch(request, env) {
    var url = new URL(request.url);
    try {
      if (request.method === 'GET' && url.pathname === '/') return await shareEnhancement(new Response(PAINTCODER_HOME_EN, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0', 'Cloudflare-CDN-Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } }), request);
      if (request.method === 'GET' && (url.pathname === '/es' || url.pathname === '/es/')) return await shareEnhancement(new Response(PAINTCODER_HOME_ES, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0', 'Cloudflare-CDN-Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } }), request);
      if (request.method === 'GET' && url.pathname === '/the-android-built-project') return await shareEnhancement(new Response(ANDROID_PROJECT_EN, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0', 'Cloudflare-CDN-Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } }), request);
      if (request.method === 'GET' && url.pathname === '/es/el-proyecto-construido-en-android') return await shareEnhancement(new Response(ANDROID_PROJECT_ES, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0', 'Cloudflare-CDN-Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } }), request);
      if (request.method === 'GET' && url.pathname === '/support.html') return Response.redirect(new URL('/ways-to-help.html', url), 301);
      if (request.method === 'GET' && url.pathname === '/es/apoyar.html') return Response.redirect(new URL('/es/como-ayudar.html', url), 301);
      if (request.method === 'GET' && (url.pathname === '/llms.txt' || url.pathname === '/robots.txt')) {
        var crawlerAsset = await env.ASSETS.fetch(request);
        var crawlerHeaders = new Headers(crawlerAsset.headers);
        crawlerHeaders.set('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
        crawlerHeaders.set('Cloudflare-CDN-Cache-Control', 'no-store');
        return new Response(crawlerAsset.body, { status: crawlerAsset.status, statusText: crawlerAsset.statusText, headers: crawlerHeaders });
      }
      if (request.method === 'GET' && url.pathname === '/favicon.ico') return env.ASSETS.fetch(new Request(new URL('/assets/favicon.svg', url), request));
      if (url.pathname === '/sitemap.xml' && request.method === 'GET') return await renderSitemap(env);
      if (url.pathname.startsWith('/admin/api/')) return await adminApi(request, env, url);
      if (url.pathname.startsWith('/api/')) return await publicApi(request, env, url);
      var mediaMatch = url.pathname.match(/^\/media\/([a-f0-9]+)$/);
      if (mediaMatch && request.method === 'GET') return await media(env, mediaMatch[1]);
      var postMatch = url.pathname.match(/^\/(?:es\/)?posts\/([a-z0-9-]+)\/?$/);
      if (postMatch && request.method === 'GET') return await shareEnhancement(await renderPost(env, postMatch[1], url.pathname.startsWith('/es/') ? 'es' : 'en'), request);
      // Let Workers Static Assets resolve extensionless HTML routes. Rewriting to .html here
      // would trigger an automatic redirect back to the extensionless path and loop under run_worker_first.
      var assetResponse = await env.ASSETS.fetch(request);
      var assetContentType = assetResponse.headers.get('content-type') || '';
      if (assetContentType.includes('text/html')) {
        var assetHeaders = new Headers(assetResponse.headers);
        assetHeaders.set('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
        assetHeaders.set('Cloudflare-CDN-Cache-Control', 'no-store');
        if (Date.now() >= SEASONAL_CAMPAIGN_EXPIRES_AT && (url.pathname === '/' || url.pathname === '/es' || url.pathname === '/es/')) {
          var assetBody = await assetResponse.text();
          assetBody = assetBody.replace(/<section\b(?=[^>]*\bdata-seasonal-campaign=["']holiday-2026["'])[^>]*>[\s\S]*?<\/section>/i, '');
          return await shareEnhancement(new Response(assetBody, { status: assetResponse.status, statusText: assetResponse.statusText, headers: assetHeaders }), request);
        }
        return await shareEnhancement(new Response(assetResponse.body, { status: assetResponse.status, statusText: assetResponse.statusText, headers: assetHeaders }), request);
      }
      return assetResponse;
    } catch (error) {
      console.error('Paintcoder request failed:', error && error.stack ? error.stack : error);
      if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin/api/')) return json({ error: 'The request could not be completed. Please try again.' }, 500);
      return new Response('Something went wrong. Please try again.', { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  }
};
