document.documentElement.classList.add('js');
try{var l=localStorage.getItem('thalab-lang');if(l&&location.pathname.indexOf('/en/')<0&&l==='en'&&!sessionStorage.getItem('thalab-lang-chosen')){}}catch(e){}
document.querySelectorAll('[data-lang]').forEach(function(a){a.addEventListener('click',function(){try{localStorage.setItem('thalab-lang',a.getAttribute('data-lang'));sessionStorage.setItem('thalab-lang-chosen','1')}catch(e){}})});
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12}):null;
document.querySelectorAll('.reveal').forEach(function(el){if(io)io.observe(el);else el.classList.add('in')});
