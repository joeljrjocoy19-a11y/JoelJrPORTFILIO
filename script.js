const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
const header=document.querySelector('.header');
const progress=document.querySelector('.scroll-progress span');
const backTop=document.querySelector('.back-to-top');
const year=document.getElementById('year');

if(year) year.textContent=new Date().getFullYear();

if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
    toggle.textContent=open?'×':'☰';
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Open navigation');
    toggle.textContent='☰';
  }));
}

// Scroll effects: progress, compact header, back-to-top and active section.
const sections=[...document.querySelectorAll('main section[id]')];
const navLinks=[...document.querySelectorAll('.nav a[href^="#"]')];
let ticking=false;
function updateScrollUI(){
  const scrollTop=window.scrollY;
  const maxScroll=document.documentElement.scrollHeight-window.innerHeight;
  if(progress) progress.style.width=(maxScroll>0?(scrollTop/maxScroll)*100:0)+'%';
  if(header) header.classList.toggle('scrolled',scrollTop>24);
  if(backTop) backTop.classList.toggle('visible',scrollTop>550);
  let current='home';
  sections.forEach(section=>{if(scrollTop>=section.offsetTop-150) current=section.id;});
  navLinks.forEach(link=>{
    const active=link.getAttribute('href')==='#'+current;
    link.classList.toggle('active',active);
    if(active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  ticking=false;
}
window.addEventListener('scroll',()=>{
  if(!ticking){window.requestAnimationFrame(updateScrollUI);ticking=true;}
},{passive:true});
window.addEventListener('resize',updateScrollUI);
updateScrollUI();

if(backTop) backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));

// Reveal content as it enters the viewport; retain full visibility without observer support.
const revealTargets=document.querySelectorAll('.section-head,.about-grid,.service-card,.work-card,.process-row,.toolkit-grid,.contact-inner');
revealTargets.forEach((el,index)=>{
  el.classList.add('reveal');
  if(index%4===1) el.classList.add('reveal-delay-1');
  if(index%4===2) el.classList.add('reveal-delay-2');
  if(index%4===3) el.classList.add('reveal-delay-3');
});
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver((entries,obs)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');obs.unobserve(entry.target);}
    });
  },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(el=>observer.observe(el));
}else{
  revealTargets.forEach(el=>el.classList.add('is-visible'));
}

// Cinematic parallax: independent speeds create depth as the hero scrolls.
const parallaxLayers=[...document.querySelectorAll('[data-parallax]')];
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let parallaxFrame=false;
function updateParallax(){
  if(reduceMotion.matches){
    parallaxLayers.forEach(layer=>layer.style.setProperty('--parallax-y','0px'));
    parallaxFrame=false;
    return;
  }
  const viewportCenter=window.innerHeight*.5;
  parallaxLayers.forEach(layer=>{
    const rect=layer.getBoundingClientRect();
    const layerCenter=rect.top+rect.height*.5;
    const speed=Number(layer.dataset.parallax)||0;
    const offset=(viewportCenter-layerCenter)*speed;
    layer.style.setProperty('--parallax-y',offset.toFixed(1)+'px');
  });
  parallaxFrame=false;
}
function requestParallax(){
  if(!parallaxFrame){
    window.requestAnimationFrame(updateParallax);
    parallaxFrame=true;
  }
}
window.addEventListener('scroll',requestParallax,{passive:true});
window.addEventListener('resize',requestParallax);
if(reduceMotion.addEventListener) reduceMotion.addEventListener('change',requestParallax);
else if(reduceMotion.addListener) reduceMotion.addListener(requestParallax);
requestParallax();
