(function(){
  'use strict';
  var allowed=['help_cta','contact_click','payment_options_click','wallet_copy','contact_form_success','share_click'];
  function track(eventType){
    if(allowed.indexOf(eventType)===-1)return;
    var pagePath=location.pathname==='/es'?'/es/':location.pathname;
    var sourceHost='';
    try{if(document.referrer)sourceHost=new URL(document.referrer).hostname;}catch(_){}
    fetch('/api/analytics/event',{
      method:'POST',
      credentials:'same-origin',
      keepalive:true,
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({event:eventType,pagePath:pagePath,sourceHost:sourceHost})
    }).catch(function(){});
  }
  window.paintcoderTrack=track;
  document.addEventListener('submit',function(event){
    var form=event.target;
    if(form&&form.id==='contact-form')track('contact_click');
  });
  document.addEventListener('click',function(event){
    var target=event.target.closest('a,button');
    if(!target)return;
    if(target.closest('[data-share-network],[data-share-native],[data-share-copy]')){track('share_click');return;}
    if(target.classList.contains('wallet-copy')){track('wallet_copy');return;}
    var href=target.getAttribute('href')||'';
    if(href==='/ways-to-help'||href==='/es/como-ayudar')track('help_cta');
    else if(href.indexOf('#money-options')!==-1)track('payment_options_click');
    else if(href.indexOf('#contact')!==-1||href.indexOf('#contacto')!==-1||/^(mailto:|tel:)/i.test(href)||/^https?:\/\/(?:t\.me|wa\.me)\//i.test(href))track('contact_click');
  });
})();
