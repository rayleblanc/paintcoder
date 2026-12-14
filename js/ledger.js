(function(){
'use strict';
var es=document.documentElement.lang==='es';
function cell(row,value){var td=document.createElement('td');td.textContent=value==null?'':String(value);row.appendChild(td);return td;}
function empty(tbody,span,message){tbody.textContent='';var tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=span;td.textContent=message;tr.appendChild(td);tbody.appendChild(tr);}
function addEvidence(td,value){if(!value)return;try{var u=new URL(value,location.origin);if(u.protocol!=='https:'&&u.protocol!=='http:')return;var a=document.createElement('a');a.href=u.href;a.target='_blank';a.rel='noopener';a.textContent=es?'Ver comprobante ↗':'View evidence ↗';td.textContent='';td.appendChild(a);}catch(_){}}
fetch('/data/ledger.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('ledger');return r.json();}).then(function(data){
var incoming=Array.isArray(data.in)?data.in:[],outgoing=Array.isArray(data.out)?data.out:[];
var inBody=document.getElementById('led-in'),outBody=document.getElementById('led-out');
if(!incoming.length)empty(inBody,4,es?'Todavía no hay apoyo recibido con verificación publicada.':'No verified support has been published yet.');
else{inBody.textContent='';incoming.forEach(function(x){var tr=document.createElement('tr');cell(tr,x.date);cell(tr,x.item||x.amount);cell(tr,x.source||x.from||(es?'Privado':'Private'));cell(tr,x.note);inBody.appendChild(tr);});}
if(!outgoing.length)empty(outBody,4,es?'Todavía no hay gastos verificados publicados.':'No verified expenses have been published yet.');
else{outBody.textContent='';outgoing.forEach(function(x){var tr=document.createElement('tr');cell(tr,x.date);cell(tr,x.amount);cell(tr,x.what||x.item);var td=cell(tr,'');addEvidence(td,x.proof);outBody.appendChild(tr);});}
}).catch(function(){var i=document.getElementById('led-in'),o=document.getElementById('led-out'),s=document.getElementById('ledger-status');if(i)empty(i,4,es?'No se pudo cargar el registro.':'The record could not be loaded.');if(o)empty(o,4,es?'No se pudo cargar el registro.':'The record could not be loaded.');if(s)s.textContent=es?'Inténtalo de nuevo más tarde.':'Please try again later.';});
})();