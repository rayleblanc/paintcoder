(function(){
'use strict';
var form=document.getElementById('comment-form');if(!form)return;
form.addEventListener('submit',async function(event){
 event.preventDefault();var button=form.querySelector('button[type="submit"]'),status=document.getElementById('comment-status');
 button.disabled=true;status.textContent=document.documentElement.lang==='es'?'Enviando…':'Sending…';
 try{
  var response=await fetch('/api/comments',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug:form.dataset.slug,name:form.elements.name.value,message:form.elements.message.value,website:form.elements.website.value})});
  var data=await response.json();if(!response.ok)throw new Error(data.error||'Could not send comment');
  form.reset();status.textContent=document.documentElement.lang==='es'?'Comentario recibido. Aparecerá cuando lo apruebe.':'Comment received. It will appear after I approve it.';
 }catch(error){status.textContent=error.message|| (document.documentElement.lang==='es'?'No se pudo enviar.':'Could not send.');}
 finally{button.disabled=false;}
});
})();