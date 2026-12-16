(function(){
  'use strict';
  var FORM_ID='ujh1gi1e8xa';
  var form=document.getElementById('contact-form');
  var box=document.getElementById('contact-status');
  if(!form||!box)return;

  var sending=false;
  var client=null;

  function errorText(error,isSpanish){
    var field=error&&(error.fieldName||((/['"]([^'"]+)['"]/.exec(error.message||'')||[])[1]));
    var messages=isSpanish?{
      'sender.fullName':'Usa solo letras, espacios, guiones, apóstrofos y puntos en el nombre.',
      'sender.email':'Introduce una dirección de correo válida.'
    }:{
      'sender.fullName':'Please use only letters, spaces, hyphens, apostrophes and periods.',
      'sender.email':'Please enter a valid email address.'
    };
    if(error&&(error.error==='TOO_MANY_REQUESTS'||error.code==='TOO_MANY_REQUESTS')){
      return isSpanish?'Espera unos segundos antes de volver a intentarlo.':'Please wait a few seconds and try again.';
    }
    return (field&&messages[field])||(isSpanish?'No se pudo enviar el mensaje. Comprueba tu conexión e inténtalo de nuevo.':'Your message could not be sent. Check your connection and try again.');
  }

  form.addEventListener('submit',async function(event){
    event.preventDefault();
    if(sending)return;

    var data=new FormData(form);
    for(var key of ['fi-sender-fullName']){
      var value=data.get(key);
      if(typeof value==='string')data.set(key,value.replace(/[‘’]/g,"'"));
    }

    var button=form.querySelector('button[type="submit"]');
    var isSpanish=document.documentElement.lang==='es';
    sending=true;
    button.disabled=true;
    box.hidden=true;

    try{
      if(typeof Forminit!=='function')throw new Error('Forminit SDK unavailable');
      if(!client)client=new Forminit();
      var result=await client.submit(FORM_ID,data);
      if(result.error||typeof result.data?.hashId!=='string'){
        console.error('Forminit submission:',result.error||result.data);
        box.textContent=errorText(result.error,isSpanish);
        box.className='card notice';
        box.hidden=false;
        return;
      }

      box.textContent=isSpanish?'Mensaje recibido. Leo los mensajes personalmente y puedo responder cuando las condiciones lo permitan; los apagones y la conexión pueden retrasar o impedir una respuesta.':'Message received. I read messages personally and may reply when conditions allow; power cuts and connectivity can delay or prevent a response.';
      box.className='card success';
      box.hidden=false;
      if(typeof window.paintcoderTrack==='function')window.paintcoderTrack('contact_form_success');
      form.reset();
    }catch(error){
      console.error('Forminit submission:',error);
      box.textContent=isSpanish?'No se pudo enviar el mensaje. Comprueba tu conexión e inténtalo de nuevo.':'Your message could not be sent. Check your connection and try again.';
      box.className='card notice';
      box.hidden=false;
    }finally{
      sending=false;
      button.disabled=false;
    }
  });
})();
