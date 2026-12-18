(function(){var t=localStorage.getItem('thalab-theme');if(t)document.documentElement.dataset.theme=t;
var b=document.getElementById('themeBtn');if(b)b.addEventListener('click',function(){var d=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=d;localStorage.setItem('thalab-theme',d);});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.08});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('[data-carousel]').forEach(function(car){
 var slides=[].slice.call(car.querySelectorAll('.slide'));
 var dots=[].slice.call(car.querySelectorAll('.dot'));
 var title=car.querySelector('.cap-t'),desc=car.querySelector('.cap-d');
 var i=0,timer=null;
 function show(n){i=(n+slides.length)%slides.length;
  slides.forEach(function(s,j){s.classList.toggle('on',j===i);
   s.classList.toggle('prev',j===(i-1+slides.length)%slides.length);
   s.classList.toggle('next',j===(i+1)%slides.length);
   s.setAttribute('aria-hidden',j===i?'false':'true');});
  dots.forEach(function(d,j){d.classList.toggle('on',j===i);});
  title.textContent=slides[i].dataset.title;desc.textContent=slides[i].dataset.desc;}
 function stop(){if(timer){clearInterval(timer);timer=null;}}
 function play(){if(reduced)return;stop();timer=setInterval(function(){show(i+1);},4200);}
 car.querySelector('.cbtn.next').addEventListener('click',function(){show(i+1);play();});
 car.querySelector('.cbtn.prev').addEventListener('click',function(){show(i-1);play();});
 dots.forEach(function(d,j){d.addEventListener('click',function(){show(j);play();});});
 slides.forEach(function(s,j){s.addEventListener('click',function(){if(j!==i){show(j);play();}});});
 car.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){show(i+1);play();}if(e.key==='ArrowRight'){show(i-1);play();}});
 var x0=null;
 car.addEventListener('pointerdown',function(e){x0=e.clientX;stop();});
 car.addEventListener('pointerup',function(e){if(x0===null)return;var dx=e.clientX-x0;
  if(Math.abs(dx)>42)show(i+(dx<0?1:-1));x0=null;play();});
 car.addEventListener('pointerenter',stop);car.addEventListener('pointerleave',play);document.addEventListener('visibilitychange',function(){document.hidden?stop():play();});
 show(0);play();
});})();
