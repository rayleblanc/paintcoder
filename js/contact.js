(function(){
  var q=new URLSearchParams(location.search).get('contact');
  var box=document.getElementById('contact-status');
  if(!box||!q)return;
  var es=document.documentElement.lang==='es';
  var messages={
    sent:es?'Mensaje enviado. Gracias por escribirme. Te responderé personalmente.':'Message sent. Thanks for writing. I will reply personally.',
    error:es?'No se pudo enviar el mensaje. Inténtalo de nuevo o usa el contacto alternativo.':'Your message could not be sent. Please try again or use the alternative contact method.',
    'not-configured':es?'El formulario todavía no está activado. Escríbeme más tarde.':'The message form is not activated yet. Please contact me another way for now.'
  };
  box.hidden=false;
  box.textContent=messages[q]||messages.error;
  box.className='card '+(q==='sent'?'success':'notice');
})();
