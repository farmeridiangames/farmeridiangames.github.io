(function(){var b=document.getElementById('lang'),els=document.querySelectorAll('[data-tr]'),lang='en';
els.forEach(function(e){e.dataset.en=e.textContent});
function set(l){lang=l;els.forEach(function(e){e.textContent=e.dataset[l]});b.textContent=l=='en'?'TR':'EN';document.documentElement.lang=l;try{localStorage.setItem('lang',l)}catch(x){}}
b.onclick=function(){set(lang=='en'?'tr':'en')};
try{if(localStorage.getItem('lang')=='tr')set('tr')}catch(x){}})();
