(function(){
'use strict';
var lang=document.documentElement.lang==='es'?'es':'en';
function el(tag,cls,text){var node=document.createElement(tag);if(cls)node.className=cls;if(text)node.textContent=text;return node;}
function storyCard(post){
 var article=el('article','story-card');
 if(post.cover_image_id){var image=document.createElement('img');image.src='/media/'+post.cover_image_id;var title=lang==='es'?(post.title_es||post.title_en):(post.title_en||post.title_es);image.alt=lang==='es'?(post.cover_alt_es||post.cover_alt_en||title):(post.cover_alt_en||post.cover_alt_es||title);image.loading='lazy';image.decoding='async';image.className='story-photo';article.appendChild(image);}

 var copy=el('div','story-copy');copy.appendChild(el('p','story-meta',String(post.published_at||'').slice(0,10)+' · '+(post.category||'journal').toUpperCase()));
 var title=lang==='es'?(post.title_es||post.title_en):post.title_en;var heading=el('h3');var link=el('a','',title);link.href=(lang==='es'?'/es/posts/':'/posts/')+post.slug;heading.appendChild(link);copy.appendChild(heading);
 var excerpt=lang==='es'?(post.excerpt_es||post.excerpt_en):(post.excerpt_en||post.excerpt_es);copy.appendChild(el('p','',excerpt||''));
 var read=el('a','read-link',lang==='es'?'Leer historia →':'Read story →');read.href=(lang==='es'?'/es/posts/':'/posts/')+post.slug;copy.appendChild(read);article.appendChild(copy);return article;
}
function contactLinks(settings){
 ['contact-links','footer-contact'].forEach(function(id){var box=document.getElementById(id);if(!box)return;box.textContent='';var items=[];
 if(settings.whatsapp){var a=el('a','contact-link','WhatsApp');a.href='https://wa.me/'+settings.whatsapp.replace(/\D/g,'');a.target='_blank';a.rel='noopener';items.push(a);}
 if(settings.telegram){var b=el('a','contact-link','Telegram');b.href=settings.telegram;b.target='_blank';b.rel='noopener';items.push(b);}
 if(settings.email){var c=el('a','contact-link','Email');c.href='mailto:'+settings.email;items.push(c);}
 if(!items.length){box.appendChild(el('span','muted',lang==='es'?'El formulario de esta página es la forma más sencilla de escribirme.':'The message form on this page is the easiest way to reach me.'));return;}
 items.forEach(function(item){box.appendChild(item);});
 });
}
fetch('/api/posts').then(function(r){if(!r.ok)throw new Error('posts');return r.json();}).then(function(data){
 var posts=(data.posts||[]).filter(function(post){return post.slug!=='the-first-note';});
 if(!posts.length)return;
 [document.getElementById('latest-list'),document.getElementById('journal-grid')].forEach(function(box){
  if(!box)return;box.hidden=false;box.textContent='';posts.forEach(function(post){box.appendChild(storyCard(post));});
 });
}).catch(function(){});
fetch('/api/settings').then(function(r){if(!r.ok)throw new Error('settings');return r.json();}).then(contactLinks).catch(function(){});
})();

(function(){
  'use strict';
  // Chapter 1 intro should show a clear solo portrait; the stone-job photo with coworker stays in the documentary gallery.
  var chapter = document.getElementById('story-chapter-1') || document.getElementById('historia-chapter-1');
  if (!chapter) return;
  var img = chapter.querySelector('img.story-chapter-visual');
  if (!img) return;
  if (img.getAttribute('src') && img.getAttribute('src').indexOf('01-stone-floor.jpg') !== -1) {
    img.setAttribute('src', '/assets/photos/04-roof-by-the-water.jpg');
    img.setAttribute('width', '631');
    img.setAttribute('height', '1400');
    var isEs = (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;
    img.setAttribute('alt', isEs
      ? 'Fotografía real mía en una azotea cerca del agua, con sombrero de yarey y camisa de trabajo azul.'
      : 'Real photograph of me on a roof near the water, wearing a straw hat and blue work shirt.');
  }
})();
