(function(){
'use strict';
var setupToken='';
var $=function(id){return document.getElementById(id);},selected=[];
function say(message,bad){var box=$('admin-status');box.textContent=message;box.hidden=!message;box.className='notice'+(bad?' error':' success');}
async function api(path,options){options=options||{};options.credentials='same-origin';var response=await fetch(path,options),data={};try{data=await response.json();}catch(_){}if(!response.ok)throw new Error(data.error||('Request failed ('+response.status+')'));return data;}
function resetPost(){ $('post-form').reset();$('post-id').value='';$('post-form-title').textContent='Nueva historia';selected=[];renderPhotos(); }
function renderPhotos(){var box=$('photo-preview');box.textContent='';box.hidden=!selected.length;selected.forEach(function(entry,index){var item=document.createElement('div');item.className='photo-item';var img=document.createElement('img');img.alt='Photo preview';if(entry.existing){img.src='/media/'+encodeURIComponent(entry.id);}else{var previewUrl=URL.createObjectURL(entry.file);img.src=previewUrl;img.onload=img.onerror=function(){URL.revokeObjectURL(previewUrl);};}item.appendChild(img);[['Description in English','alt_en'],['Descripción en español','alt_es']].forEach(function(field){var label=document.createElement('label');label.textContent=field[0];var input=document.createElement('textarea');input.rows=2;input.maxLength=180;input.value=entry[field[1]]||'';input.placeholder=field[1]==='alt_en'?'Describe only what is visible.':'Describe solo lo que se ve.';input.addEventListener('input',function(){entry[field[1]]=input.value;});label.appendChild(input);item.appendChild(label);});var controls=document.createElement('div');controls.className='photo-controls';[['Subir',index>0,function(){var f=selected.splice(index,1)[0];selected.splice(index-1,0,f);renderPhotos();}],['Bajar',index<selected.length-1,function(){var f=selected.splice(index,1)[0];selected.splice(index+1,0,f);renderPhotos();}],['Quitar',true,function(){selected.splice(index,1);renderPhotos();}]].forEach(function(c){var b=document.createElement('button');b.type='button';b.className='text-button';b.textContent=c[0];b.disabled=!c[1];b.onclick=c[2];controls.appendChild(b);});item.appendChild(controls);box.appendChild(item);});}
function compress(file){return new Promise(function(resolve,reject){var source;if(window.createImageBitmap){createImageBitmap(file,{imageOrientation:'from-image'}).then(function(bitmap){source=bitmap;draw();}).catch(function(){loadFallback();});}else loadFallback();
function loadFallback(){var image=new Image(),url=URL.createObjectURL(file);image.onload=function(){URL.revokeObjectURL(url);source=image;draw();};image.onerror=function(){URL.revokeObjectURL(url);reject(new Error('Could not read image'));};image.src=url;}
function draw(){var width=source.width||source.naturalWidth,height=source.height||source.naturalHeight,scale=Math.min(1,1600/Math.max(width,height)),canvas=document.createElement('canvas');canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);canvas.getContext('2d').drawImage(source,0,0,canvas.width,canvas.height);if(source.close)source.close();canvas.toBlob(function(blob){if(blob&&blob.size<=1800000)resolve(blob);else if(blob){canvas.toBlob(function(smaller){smaller&&smaller.size<=1800000?resolve(smaller):reject(new Error('La foto sigue siendo demasiado grande. Elige una imagen más pequeña.'));},'image/jpeg',.58);}else reject(new Error('Photo compression failed'));},'image/jpeg',.72);}}
);}
async function loadPosts(){var data=await api('/admin/api/posts');var box=$('admin-posts');box.textContent='';(data.posts||[]).forEach(function(post){var row=document.createElement('div');row.className='admin-list-item';var info=document.createElement('div'),strong=document.createElement('strong'),small=document.createElement('small');strong.textContent=post.title_en;small.textContent=post.status.toUpperCase()+' · '+post.slug+' · '+post.image_count+' photo(s)';info.appendChild(strong);info.appendChild(small);var actions=document.createElement('div');actions.className='actions';var edit=document.createElement('button');edit.className='text-button';edit.type='button';edit.textContent='Edit';edit.onclick=function(){editPost(post.id);};var del=document.createElement('button');del.className='text-button';del.type='button';del.textContent='Delete';del.onclick=function(){deletePost(post.id);};actions.appendChild(edit);actions.appendChild(del);row.appendChild(info);row.appendChild(actions);box.appendChild(row);});if(!(data.posts||[]).length)box.appendChild(document.createTextNode('Todavía no hay historias.'));}
async function editPost(id){try{var data=await api('/admin/api/posts/'+encodeURIComponent(id));var p=data.post;$('post-id').value=p.id;$('title-en').value=p.title_en;$('title-es').value=p.title_es||'';$('slug').value=p.slug;$('excerpt-en').value=p.excerpt_en||'';$('excerpt-es').value=p.excerpt_es||'';$('body-en').value=p.body_en;$('body-es').value=p.body_es||'';$('category').value=p.category;$('post-status').value=p.status;$('post-form-title').textContent='Editar historia';selected=(p.images||[]).map(function(image){return {existing:true,id:image.id,alt_en:image.alt_en||'',alt_es:image.alt_es||''};});$('photos').value='';renderPhotos();window.scrollTo({top:$('post-form').getBoundingClientRect().top+window.scrollY-25,behavior:'smooth'});}catch(e){say(e.message,true);}}
async function deletePost(id){if(!confirm('Delete this story and its photographs?'))return;try{await api('/admin/api/posts/'+encodeURIComponent(id),{method:'DELETE'});say('Historia eliminada.');await loadPosts();}catch(e){say(e.message,true);}}
async function loadComments(){
 var data=await api('/admin/api/comments?status='+encodeURIComponent($('comment-filter').value||'pending')),box=$('admin-comments');box.textContent='';
 (data.comments||[]).forEach(function(comment){
  var row=document.createElement('div');row.className='admin-list-item comment-admin-item';
  var info=document.createElement('div');info.className='comment-admin-info';
  var strong=document.createElement('strong');strong.textContent=comment.display_name+' · '+comment.title_en;
  var small=document.createElement('small');small.textContent=comment.created_at.slice(0,10)+' · '+({pending:'Pendiente',approved:'Publicado',hidden:'Oculto'}[comment.status]||comment.status);
  var message=document.createElement('p');message.textContent=comment.message;
  info.appendChild(strong);info.appendChild(small);info.appendChild(message);
  var replyLabel=document.createElement('label');replyLabel.textContent='Tu respuesta pública';
  var reply=document.createElement('textarea');reply.className='comment-reply-input';reply.maxLength=1500;reply.rows=3;reply.value=comment.reply_text||'';reply.placeholder='Escribe aquí una respuesta clara y respetuosa…';
  replyLabel.appendChild(reply);
  var hint=document.createElement('small');hint.className='muted';hint.textContent='La respuesta se mostrará junto al comentario cuando este esté aprobado.';
  var actions=document.createElement('div');actions.className='actions';
  var save=document.createElement('button');save.type='button';save.className='text-button';save.textContent=comment.reply_text?'Actualizar respuesta':'Guardar respuesta';
  save.onclick=async function(){save.disabled=true;try{await api('/admin/api/comments/'+comment.id,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({reply_text:reply.value})});say('Respuesta guardada.');await loadComments();}catch(e){say(e.message,true);}finally{save.disabled=false;}};
  actions.appendChild(save);
  [['Aprobar','approved'],['Ocultar','hidden'],['Reabrir','pending'],['Eliminar','delete']].forEach(function(item){
   var button=document.createElement('button');button.type='button';button.className='text-button';button.textContent=item[0];
   button.onclick=async function(){button.disabled=true;try{if(item[1]==='delete'){if(!confirm('¿Eliminar este comentario definitivamente?'))return;await api('/admin/api/comments/'+comment.id,{method:'DELETE'});}else{await api('/admin/api/comments/'+comment.id,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({status:item[1]})});}await loadComments();say('Comentario actualizado.');}catch(e){say(e.message,true);}finally{button.disabled=false;}};
   actions.appendChild(button);
  });
  row.appendChild(info);row.appendChild(replyLabel);row.appendChild(hint);row.appendChild(actions);box.appendChild(row);
 });
 if(!(data.comments||[]).length)box.appendChild(document.createTextNode('No hay comentarios en este filtro.'));
}
async function loadSettings(){var data=await api('/admin/api/settings');$('whatsapp').value=data.whatsapp||'';$('telegram').value=data.telegram||'';$('email').value=data.email||'';}
async function loadEvidence(){
 var data=await api('/admin/api/evidence'),box=$('owner-evidence-list');box.textContent='';
 (data.evidence||[]).forEach(function(item){
  var row=document.createElement('div');row.className='admin-list-item';
  var info=document.createElement('div'),title=document.createElement('strong'),meta=document.createElement('small'),value=document.createElement('p');
  title.textContent=item.fact_key+' · '+item.evidence_status;
  meta.textContent=item.source_type+' · '+item.consent_scope+' · '+String(item.observed_at||item.created_at||'').slice(0,10);
  value.textContent=item.value_text;
  info.appendChild(title);info.appendChild(meta);info.appendChild(value);row.appendChild(info);box.appendChild(row);
 });
 if(!(data.evidence||[]).length)box.appendChild(document.createTextNode('Todavía no hay hechos en la memoria privada.'));
}
async function loadOutcomes(){
 var data=await api('/admin/api/outcomes'),box=$('outcome-list');box.textContent='';
 var total=(data.counts||[]).reduce(function(sum,item){return sum+Number(item.count||0);},0);
 var counts=document.createElement('p');counts.className='muted small';counts.textContent='Eventos registrados: '+total+' · El registro es acumulativo y no permite borrar o modificar eventos.';box.appendChild(counts);
 (data.outcomes||[]).forEach(function(item){
  var row=document.createElement('div');row.className='admin-list-item';
  var info=document.createElement('div'),title=document.createElement('strong'),meta=document.createElement('small'),summary=document.createElement('p');
  title.textContent=item.outcome_type+' · '+item.evidence_status;
  meta.textContent=String(item.occurred_at||'').slice(0,10)+' · registrado '+String(item.created_at||'').slice(0,10);
  summary.textContent=item.summary+(item.evidence_ref?' · Evidencia: '+item.evidence_ref:'');
  info.appendChild(title);info.appendChild(meta);info.appendChild(summary);row.appendChild(info);box.appendChild(row);
 });
 if(!(data.outcomes||[]).length)box.appendChild(document.createTextNode('No se han registrado resultados todavía.'));
}

async function openStudio(){ $('login-panel').hidden=true;$('studio').hidden=false;await Promise.all([loadPosts(),loadComments(),loadSettings(),loadEvidence(),loadOutcomes()]);}
$('login-form').addEventListener('submit',async function(event){event.preventDefault();var button=this.querySelector('button');button.disabled=true;try{await api('/admin/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:$('admin-password').value,code:$('admin-code').value})});$('admin-password').value='';$('admin-code').value='';await openStudio();say('Sesión iniciada.');}catch(e){say(e.message,true);}finally{button.disabled=false;}});
$('logout-button').onclick=async function(){try{await api('/admin/api/logout',{method:'POST'});}catch(_){}$('studio').hidden=true;$('login-panel').hidden=false;say('Sesión cerrada.');};
$('photos').addEventListener('change',function(){var incoming=Array.prototype.slice.call(this.files||[]),room=Math.max(0,4-selected.length);incoming.slice(0,room).forEach(function(file){selected.push({existing:false,file:file,alt_en:'',alt_es:''});});if(incoming.length>room)say('Cada historia admite cuatro fotos. Quita una existente si quieres añadir otra.',true);this.value='';renderPhotos();});
$('post-form').addEventListener('submit',async function(event){event.preventDefault();var button=this.querySelector('button[type="submit"]');button.disabled=true;try{var form=new FormData(this),manifest=[],newIndex=0;form.delete('photos');form.delete('alt_en');form.delete('alt_es');for(var i=0;i<selected.length;i++){var entry=selected[i];if(entry.existing){manifest.push({kind:'existing',id:entry.id,alt_en:entry.alt_en||'',alt_es:entry.alt_es||''});}else{var blob=await compress(entry.file),index=newIndex++;form.append('photos',blob,'photo-'+(index+1)+'.jpg');manifest.push({kind:'new',index:index,alt_en:entry.alt_en||'',alt_es:entry.alt_es||''});}}form.append('image_manifest',JSON.stringify(manifest));var data=await api('/admin/api/posts',{method:'POST',body:form});say(data.status==='published'?'Historia publicada.':'Borrador guardado.');resetPost();await loadPosts();}catch(e){say(e.message,true);}finally{button.disabled=false;}});
$('clear-post').onclick=resetPost;
$('evidence-form').addEventListener('submit',async function(event){
 event.preventDefault();var button=this.querySelector('button[type="submit"]');button.disabled=true;
 try{
  await api('/admin/api/evidence',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
   fact_key:$('evidence-key').value,value_text:$('evidence-value').value,evidence_status:$('evidence-status').value,
   source_type:$('evidence-source').value,source_ref:$('evidence-reference').value,consent_scope:$('evidence-scope').value
  })});
  $('evidence-value').value='';$('evidence-reference').value='';say('Nueva versión del hecho guardada. El historial anterior se conserva.');await loadEvidence();
 }catch(e){say(e.message,true);}finally{button.disabled=false;}
});
$('outcome-form').addEventListener('submit',async function(event){
 event.preventDefault();var button=this.querySelector('button[type="submit"]');button.disabled=true;
 try{
  await api('/admin/api/outcomes',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
   outcome_type:$('outcome-type').value,evidence_status:$('outcome-status').value,summary:$('outcome-description').value,
   evidence_ref:$('outcome-reference').value,occurred_at:$('outcome-date').value
  })});
  $('outcome-description').value='';$('outcome-reference').value='';$('outcome-date').value='';
  say('Resultado añadido al registro acumulativo.');await loadOutcomes();
 }catch(e){say(e.message,true);}finally{button.disabled=false;}
});
$('settings-form').addEventListener('submit',async function(event){event.preventDefault();var button=this.querySelector('button');button.disabled=true;try{await api('/admin/api/settings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({whatsapp:$('whatsapp').value,telegram:$('telegram').value,email:$('email').value})});say('Vías de contacto guardadas.');}catch(e){say(e.message,true);}finally{button.disabled=false;}});
$('setup-form').addEventListener('submit',async function(event){event.preventDefault();var button=$('setup-submit');button.disabled=true;try{if($('totp-enrollment').hidden){setupToken=$('setup-token').value;var data=await api('/admin/api/setup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({setup_token:setupToken,password:$('new-admin-password').value})});$('totp-secret').value=data.totp_secret;$('totp-enrollment').hidden=false;$('setup-token').readOnly=true;$('new-admin-password').readOnly=true;$('totp-code').required=true;$('totp-code').focus();button.textContent='Confirmar autenticación →';say('Añade la clave a tu app y escribe el código actual.');}else{var result=await api('/admin/api/setup/confirm',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({setup_token:setupToken,code:$('totp-code').value})});$('setup-form').hidden=true;$('recovery-codes').textContent=result.recovery_codes.join('\\n');$('recovery-panel').hidden=false;say('Autenticación activada. Guarda ahora los códigos de recuperación.');}}catch(e){say(e.message,true);}finally{button.disabled=false;}});
$('copy-totp-secret').onclick=async function(){try{await navigator.clipboard.writeText($('totp-secret').value);say('Clave copiada.');}catch(_){$('totp-secret').focus();$('totp-secret').select();say('Selecciona y copia la clave manualmente.');}};
$('recovery-saved').onclick=async function(){$('recovery-panel').hidden=true;await openStudio();say('Panel protegido con contraseña y autenticación de dos factores.');};
async function checkEntry(){try{var status=await api('/admin/api/status');if(status.setup_required){$('setup-panel').hidden=false;$('login-panel').hidden=true;$('studio').hidden=true;return;}$('setup-panel').hidden=true;await api('/admin/api/me');await openStudio();}catch(e){$('setup-panel').hidden=true;$('login-panel').hidden=false;$('studio').hidden=true;}}
$('comment-filter').addEventListener('change',function(){loadComments().catch(function(e){say(e.message,true);});});
checkEntry();
})();