(function(){var t=localStorage.getItem('thalab-theme');if(t)document.documentElement.dataset.theme=t;
else if(matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.dataset.theme='dark';
document.addEventListener('DOMContentLoaded',function(){
var btn=document.getElementById('themeBtn');
function label(){if(btn)btn.textContent=document.documentElement.dataset.theme==='dark'?'☀️':'🌙';}
function syncShots(){var dark=document.documentElement.dataset.theme==='dark';
document.querySelectorAll('img[data-light]').forEach(function(im){im.src=dark?im.dataset.dark:im.dataset.light;});
document.querySelectorAll('.tabs button').forEach(function(b){b.classList.toggle('on',(b.dataset.mode==='dark')===dark);});}
label();syncShots();
if(btn)btn.addEventListener('click',function(){var d=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=d;localStorage.setItem('thalab-theme',d);label();syncShots();});
var bar=document.querySelector('.progress');
addEventListener('scroll',function(){var h=document.documentElement;if(bar)bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';},{passive:true});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
document.querySelectorAll('.tabs button').forEach(function(b){b.addEventListener('click',function(){
document.documentElement.dataset.theme=b.dataset.mode;localStorage.setItem('thalab-theme',b.dataset.mode);label();syncShots();});});
});})();
