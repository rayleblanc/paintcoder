(function(){
var REPO='rayleblanc/paintcoder',BR='main',API='https://api.github.com/repos/'+REPO+'/contents/';
var $=function(i){return document.getElementById(i)};
function tok(){return localStorage.getItem('pc_token')||''}
function say(t,bad){var e=$('msg');e.textContent=t;e.style.color=bad?'#dc2626':''}
function fail(x){say('Failed: '+x.message+'. Check your connection and try again.',1)}
function today(){return new Date().toISOString().slice(0,10)}
function H(){return{'Authorization':'Bearer '+tok(),'Accept':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'}}
function bytes2b64(u){var s='',c=8192;for(var i=0;i<u.length;i+=c)s+=String.fromCharCode.apply(null,u.subarray(i,i+c));return btoa(s)}
function txt2b64(t){return bytes2b64(new TextEncoder().encode(t))}
function b642txt(b){var s=atob(b.replace(/\n/g,'')),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new TextDecoder().decode(u)}
function get(p){return fetch(API+p+'?ref='+BR,{headers:H(),cache:'no-store'}).then(function(r){if(r.status===404)return null;if(!r.ok)throw new Error('GET '+p+' '+r.status);return r.json()})}
function put(p,b64,msg,sha){var b={message:msg,content:b64,branch:BR};if(sha)b.sha=sha;return fetch(API+p,{method:'PUT',headers:Object.assign({'Content-Type':'application/json'},H()),body:JSON.stringify(b)}).then(function(r){if(!r.ok)return r.text().then(function(t){throw new Error('PUT '+p+' '+r.status+' '+t.slice(0,100))});return r.json()})}
function edit(p,fn,msg,n){n=n||0;return get(p).then(function(f){var o=f?JSON.parse(b642txt(f.content)):null;o=fn(o);return put(p,txt2b64(JSON.stringify(o,null,1)+'\n'),msg,f&&f.sha)}).catch(function(e){if(n<2&&/ (409|422) /.test(e.message))return edit(p,fn,msg,n+1);throw e})}
function img(f){return new Promise(function(ok,no){var i=new Image();i.onload=function(){ok(i)};i.onerror=no;i.src=URL.createObjectURL(f)})}
function squeeze(file){
 var load=window.createImageBitmap?createImageBitmap(file,{imageOrientation:'from-image'}).catch(function(){return img(file)}):img(file);
 return load.then(function(bm){var w=bm.naturalWidth||bm.width,h=bm.naturalHeight||bm.height,s=Math.min(1,1280/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);return new Promise(function(ok){c.toBlob(ok,'image/jpeg',0.72)})})}

$('f-post').onsubmit=function(e){e.preventDefault();
 var en=$('p-en').value.trim(),es=$('p-es').value.trim(),files=[].slice.call($('p-img').files,0,4);
 if(!en&&!es&&!files.length)return say('Write something or add a photo.',1);
 var id=new Date().toISOString().replace(/[^0-9]/g,'').slice(0,14),paths=[],btn=$('p-go');btn.disabled=true;
 var chain=Promise.resolve();
 files.forEach(function(f,n){chain=chain.then(function(){say('Photo '+(n+1)+'/'+files.length+': shrinking...');return squeeze(f)}).then(function(b){say('Photo '+(n+1)+'/'+files.length+': uploading '+Math.round(b.size/1024)+' KB...');return b.arrayBuffer()}).then(function(ab){var p='assets/wall/'+id+'-'+(n+1)+'.jpg';return put(p,bytes2b64(new Uint8Array(ab)),'Wall photo '+id).then(function(){paths.push('/'+p)})})});
 chain.then(function(){say('Publishing post...');var d=today();return edit('data/wall.json',function(o){o=o||{posts:[]};o.posts=o.posts||[];var p={id:id,date:d,photos:paths};if(en)p.text=en;if(es)p.text_es=es;o.posts.unshift(p);return o},'Wall post '+id)}).then(function(){say('Posted. It will be live in about a minute.');$('f-post').reset();loadPosts()}).catch(fail).then(function(){btn.disabled=false})};

function loadPosts(){get('data/wall.json').then(function(f){var ul=$('posts');ul.textContent='';var o=f?JSON.parse(b642txt(f.content)):{posts:[]};(o.posts||[]).slice(0,10).forEach(function(p){var li=document.createElement('li');li.textContent=p.date+' - '+((p.text||p.text_es||'(photo)').slice(0,50))+' ';var b=document.createElement('button');b.type='button';b.className='btn sm alt';b.textContent='Remove';b.onclick=function(){if(!confirm('Remove this post?'))return;edit('data/wall.json',function(o){o.posts=(o.posts||[]).filter(function(q){return q.id!==p.id});return o},'Remove post '+p.id).then(function(){say('Removed.');loadPosts()}).catch(fail)};li.appendChild(b);ul.appendChild(li)})}).catch(function(){})}

function loadSite(){fetch('/data/site.json',{cache:'no-store'}).then(function(r){return r.json()}).then(function(s){$('s-raised').value=s.raised;$('s-goal').value=s.goal;$('s-sup').value=s.supporters}).catch(function(){})}
$('f-site').onsubmit=function(e){e.preventDefault();say('Saving...');edit('data/site.json',function(o){o=o||{};o.raised=+$('s-raised').value||0;o.goal=+$('s-goal').value||2000;o.supporters=+$('s-sup').value||0;o.updated=today();return o},'Progress update').then(function(){say('Saved. Live in about a minute.')}).catch(fail)};

$('f-led').onsubmit=function(e){e.preventDefault();var t=$('l-type').value,x={date:$('l-date').value||today(),amount:$('l-amt').value.trim()};
 if(t==='in'){x.who=$('l-who').value.trim();x.note=$('l-note').value.trim()}else{x.what=$('l-who').value.trim();x.proof=$('l-note').value.trim()}
 say('Saving...');edit('data/ledger.json',function(o){o=o||{in:[],out:[]};o.in=o.in||[];o.out=o.out||[];o[t].unshift(x);return o},'Ledger '+t).then(function(){say('Saved. Live in about a minute.');$('f-led').reset();$('l-date').value=today()}).catch(fail)};

function ui(){var has=!!tok();$('setup').hidden=has;$('tools').hidden=!has;if(has){loadSite();loadPosts();$('l-date').value=today()}}
$('t-save').onclick=function(){var v=$('t-in').value.trim();if(!v)return;localStorage.setItem('pc_token',v);$('t-in').value='';get('data/site.json').then(function(){say('Connected.');ui()}).catch(function(e){localStorage.removeItem('pc_token');say('Token rejected: '+e.message,1)})};
$('t-out').onclick=function(){localStorage.removeItem('pc_token');ui();say('Token removed from this phone.')};
ui();
})();
