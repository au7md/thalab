document.documentElement.classList.add('js');
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
try{localStorage.getItem('thalab-lang')}catch(e){}
document.querySelectorAll('[data-lang]').forEach(function(a){a.addEventListener('click',function(){try{localStorage.setItem('thalab-lang',a.getAttribute('data-lang'));sessionStorage.setItem('thalab-lang-chosen','1')}catch(e){}})});
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1}):null;
document.querySelectorAll('.reveal').forEach(function(el){if(io)io.observe(el);else el.classList.add('in')});
/* scroll progress + header state */
var bar=document.createElement('div');bar.id='progress';document.body.appendChild(bar);
var header=document.querySelector('header');
function onScroll(){var h=document.documentElement;var max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';if(header)header.classList.toggle('scrolled',h.scrollTop>24)}
addEventListener('scroll',onScroll,{passive:true});onScroll();
/* hero phone: tilt + section preview swap */
var phone=document.querySelector('.phone'),pimg=phone?phone.querySelector('img'):null,cap=document.querySelector('.caption');
if(phone&&!reduced&&matchMedia('(hover:hover)').matches){
  var stage=phone.parentElement;
  stage.addEventListener('mousemove',function(e){var r=stage.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;phone.style.transform='rotateY('+(x*10)+'deg) rotateX('+(-y*8)+'deg)'});
  stage.addEventListener('mouseleave',function(){phone.style.transform=''});
}
if(pimg){
  var orig=pimg.getAttribute('src'),origCap=cap?cap.textContent:'';
  document.querySelectorAll('[data-screen]').forEach(function(row){
    function show(){var s=row.getAttribute('data-screen');if(!s||pimg.getAttribute('src')===s)return;pimg.classList.add('swap');setTimeout(function(){pimg.src=s;pimg.onload=function(){pimg.classList.remove('swap')};setTimeout(function(){pimg.classList.remove('swap')},350)},160);if(cap)cap.textContent=row.getAttribute('data-caption')||origCap}
    row.addEventListener('mouseenter',show);row.addEventListener('focus',show);
  });
}
/* animated counters */
document.querySelectorAll('[data-count]').forEach(function(el){
  var target=parseInt(el.getAttribute('data-count'),10);
  if(reduced||!io){el.textContent=target;return}
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.disconnect();var t0=null;function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/900,1);el.textContent=Math.round(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)})},{threshold:.4});
  cio.observe(el);
});
