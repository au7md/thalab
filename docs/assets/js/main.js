(function(){
'use strict';
var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var saved=store.get('thalab-theme');
if(saved==='dark'||saved==='light')document.documentElement.dataset.theme=saved;
var themeBtn=document.getElementById('themeBtn');
function syncTheme(){if(themeBtn)themeBtn.setAttribute('aria-pressed',document.documentElement.dataset.theme==='dark'?'true':'false');}
if(themeBtn)themeBtn.addEventListener('click',function(){
 var next=document.documentElement.dataset.theme==='dark'?'light':'dark';
 document.documentElement.dataset.theme=next;store.set('thalab-theme',next);syncTheme();
});
syncTheme();
var reveals=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(entries){entries.forEach(function(e){
  if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}
 });},{threshold:.08,rootMargin:'0px 0px -4% 0px'});
 reveals.forEach(function(el){io.observe(el);});
}else{reveals.forEach(function(el){el.classList.add('in');});}
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var rtl=document.documentElement.dir==='rtl';
document.querySelectorAll('[data-carousel]').forEach(function(car){
 var slides=[].slice.call(car.querySelectorAll('.slide'));
 var dots=[].slice.call(car.querySelectorAll('.dot'));
 var title=car.querySelector('.cap-t'),desc=car.querySelector('.cap-d');
 var prev=car.querySelector('.cbtn.prev'),next=car.querySelector('.cbtn.next');
 if(!slides.length||!title||!desc)return;
 var i=0,timer=null,visible=true,hover=false;
 function show(n){
  i=((n%slides.length)+slides.length)%slides.length;
  slides.forEach(function(s,j){
   s.classList.toggle('on',j===i);
   s.classList.toggle('prev',slides.length>1&&j===(i-1+slides.length)%slides.length);
   s.classList.toggle('next',slides.length>1&&j===(i+1)%slides.length);
   s.setAttribute('aria-hidden',j===i?'false':'true');
  });
  dots.forEach(function(d,j){d.classList.toggle('on',j===i);d.setAttribute('aria-current',j===i?'true':'false');});
  title.textContent=slides[i].dataset.title||'';
  desc.textContent=slides[i].dataset.desc||'';
 }
 function stop(){if(timer){clearInterval(timer);timer=null;}}
 function play(){stop();if(reduced||document.hidden||!visible||hover||slides.length<2)return;
  timer=setInterval(function(){show(i+1);},4200);}
 function go(n){show(n);play();}
 if(next)next.addEventListener('click',function(){go(i+1);});
 if(prev)prev.addEventListener('click',function(){go(i-1);});
 dots.forEach(function(d,j){d.addEventListener('click',function(){go(j);});});
 slides.forEach(function(s,j){s.addEventListener('click',function(){if(j!==i)go(j);});});
 car.addEventListener('keydown',function(e){
  if(e.key==='ArrowLeft'){e.preventDefault();go(i+(rtl?-1:1));}
  if(e.key==='ArrowRight'){e.preventDefault();go(i+(rtl?1:-1));}
 });
 var x0=null;
 car.addEventListener('pointerdown',function(e){x0=e.clientX;stop();},{passive:true});
 car.addEventListener('pointerup',function(e){
  if(x0===null)return;var dx=e.clientX-x0;x0=null;
  if(Math.abs(dx)>42)show(i+(dx<0?(rtl?-1:1):(rtl?1:-1)));
  play();
 },{passive:true});
 car.addEventListener('pointercancel',function(){x0=null;play();},{passive:true});
 car.addEventListener('pointerenter',function(){hover=true;stop();});
 car.addEventListener('pointerleave',function(){hover=false;play();});
 car.addEventListener('focusin',function(){hover=true;stop();});
 car.addEventListener('focusout',function(){hover=false;play();});
 document.addEventListener('visibilitychange',play);
 if('IntersectionObserver' in window){
  new IntersectionObserver(function(es){visible=!!(es[0]&&es[0].isIntersecting);play();},{threshold:.15}).observe(car);
 }
 show(0);play();
});
})();
