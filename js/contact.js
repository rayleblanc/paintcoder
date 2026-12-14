(function(){
  var form=document.getElementById('contact-form');
  var box=document.getElementById('contact-status');
  if(!form||!box)return;
  form.addEventListener('submit',async function(event){
    event.preventDefault();
    var button=form.querySelector('button[type="submit"]');
    var original=button.textContent;
    var es=document.documentElement.lang==='es';
    button.disabled=true;
    button.textContent=es?'Enviando…':'Sending…';
    box.hidden=true;
    try{
      var response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
      var result=await response.json();
      if(!response.ok||!result.success)throw new Error('Submission failed');
      box.textContent=es?'Mensaje enviado. Gracias por escribirme. Te responderé personalmente.':'Message sent. Thanks for writing. I will reply personally.';
      box.className='card success';
      box.hidden=false;
      form.reset();
    }catch(error){
      box.textContent=es?'No se pudo enviar el mensaje. Comprueba tu conexión e inténtalo de nuevo.':'Your message could not be sent. Check your connection and try again.';
      box.className='card notice';
      box.hidden=false;
    }finally{
      button.disabled=false;
      button.textContent=original;
    }
  });
})();
