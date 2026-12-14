(function(){
var L=document.documentElement.lang==='es'?'es':'en';
function get(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()})}
function paras(p,t,cls){String(t).split(/\n{2,}/).forEach(function(s){var e=document.createElement('p');if(cls)e.className=cls;e.textContent=s;p.appendChild(e)})}
function post(p,both){
 var a=document.createElement('article');a.className='card';
 var m=document.createElement('div');m.className='meta';m.textContent=p.date||'';a.appendChild(m);
 (p.photos||[]).forEach(function(u){if(u.indexOf('/assets/wall/')===0&&u.indexOf('..')<0){var i=document.createElement('img');i.src=u;i.loading='lazy';i.alt=p.alt||'Photo from Rainer';i.decoding='async';a.appendChild(i)}});
 var en=p.text,es=p.text_es;
 if(both){if(en)paras(a,en);if(es)paras(a,es,en?'meta':'')}
 else{var t=L==='es'?(es||en):(en||es);if(t)paras(a,t)}
 return a}
function fill(){get('/data/site.json').then(function(s){
 var f={raised:Number(s.raised)||0,goal:Number(s.goal)||2000,supporters:Number(s.supporters)||0,updated:s.updated||''};
 document.querySelectorAll('[data-k]').forEach(function(e){var k=e.getAttribute('data-k');if(k in f)e.textContent=typeof f[k]==='number'?f[k].toLocaleString('en-US'):f[k]});
 document.querySelectorAll('[data-bar]').forEach(function(b){b.style.setProperty('--p',Math.min(100,Math.round(f.raised/f.goal*100))+'%')})
}).catch(function(){})}
function wall(){var full=document.getElementById('wall'),box=full||document.getElementById('latest-list');if(!box)return;
 get('/data/wall.json').then(function(d){var ps=(d.posts||[]).slice(0,full?200:3);if(!ps.length)return;box.textContent='';ps.forEach(function(p){box.appendChild(post(p,!!full))});var s=document.getElementById('latest');if(s)s.hidden=false}).catch(function(){})}
function rows(tb,list,keys){if(!tb||!list||!list.length)return;tb.textContent='';list.forEach(function(x){var tr=document.createElement('tr');keys.forEach(function(k){var td=document.createElement('td');var v=String(x[k]||'');if(k==='proof'&&(v.indexOf('/assets/')===0||v.indexOf('https://')===0)){var a=document.createElement('a');a.href=v;a.textContent='link';td.appendChild(a)}else td.textContent=v;tr.appendChild(td)});tb.appendChild(tr)})}
function ledger(){var i=document.getElementById('led-in'),o=document.getElementById('led-out');if(!i)return;
 get('/data/ledger.json').then(function(d){rows(i,d.in,['date','amount','who','note']);rows(o,d.out,['date','amount','what','proof'])}).catch(function(){})}
fill();wall();ledger();
})();
