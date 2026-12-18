
const r=document.documentElement,b=document.getElementById('themeBtn');
try{const s=localStorage.getItem('thalab-theme');if(s)r.dataset.theme=s}catch(e){}
if(b)b.onclick=()=>{r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('thalab-theme',r.dataset.theme)}catch(e){}};
const io=('IntersectionObserver' in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12}):null;
document.querySelectorAll('.reveal').forEach(el=>io?io.observe(el):el.classList.add('in'));
