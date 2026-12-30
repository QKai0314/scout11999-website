(function(){
  var params=new URLSearchParams(location.search);
  var lang=params.get('lang');
  if(lang!=='en'&&lang!=='zh'){lang=(navigator.language||'en').toLowerCase().startsWith('zh')?'zh':'en'}
  document.documentElement.lang=lang==='zh'?'zh-Hans':'en';
  document.querySelectorAll('[data-language]').forEach(function(element){element.hidden=element.dataset.language!==lang;});
  document.querySelectorAll('[data-switch]').forEach(function(a){
    a.setAttribute('aria-current',String(a.dataset.switch===lang));
    a.href=location.pathname+'?lang='+a.dataset.switch;
  });
  document.querySelectorAll('a[data-page]').forEach(function(a){a.href=a.getAttribute('href').split('?')[0]+'?lang='+lang;});
  var title=document.querySelector('[data-title-'+lang+']');
  if(title)document.title=title.getAttribute('data-title-'+lang)+' | Scout11999';
})();
