// NAV scroll + progress bar
const nav=document.getElementById('nav'),prog=document.getElementById('prog');
window.addEventListener('scroll',()=>{
  nav.classList.toggle('scrolled',window.scrollY>20);
  const h=document.documentElement.scrollHeight-window.innerHeight;
  prog.style.width=(window.scrollY/h*100)+'%';
});

// Scroll reveal
const aEls=document.querySelectorAll('[data-a]');
const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');obs.unobserve(e.target)}})},{threshold:0.06,rootMargin:'0px 0px -15px 0px'});
aEls.forEach(el=>obs.observe(el));

// Counters
function animC(el){const t=parseFloat(el.dataset.t),dur=1500,s=performance.now();(function f(now){const p=Math.min((now-s)/dur,1);el.textContent=Math.round((1-Math.pow(1-p,3))*t);if(p<1)requestAnimationFrame(f)})(s)}
const ctrs=document.querySelectorAll('.ctr');
const cObs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){animC(e.target);cObs.unobserve(e.target)}})},{threshold:0.5});
ctrs.forEach(c=>cObs.observe(c));

// Active nav link
const sections=document.querySelectorAll('section[id]');
const navAs=document.querySelectorAll('.nav-a');
const secObs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){navAs.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}})},{threshold:0.3,rootMargin:'-56px 0px -40% 0px'});
sections.forEach(s=>secObs.observe(s));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const h=a.getAttribute('href');if(h==='#')return;e.preventDefault();const t=document.querySelector(h);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})})});
