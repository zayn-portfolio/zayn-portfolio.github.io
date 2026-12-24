const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
document.documentElement.classList.add('js');
// mobile menu
$('.burger')?.addEventListener('click',()=>$('#menu').classList.toggle('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
// counters
const count=el=>{const t=+el.dataset.to,d=+(el.dataset.dec||0),s=el.dataset.suf||'',T=1900,t0=performance.now();
 const f=n=>{const p=Math.min((n-t0)/T,1),v=t*(1-Math.pow(1-p,4));el.textContent=v.toFixed(d)+s;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const co=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){count(e.target);co.unobserve(e.target)}}),{threshold:.6});
CMS.ready(()=>{
// staggered scroll reveal
$$('[data-stagger]').forEach(g=>[...g.children].forEach((c,i)=>{c.classList.add('reveal');c.style.setProperty('--d',i*.13+'s')}));
$$('.reveal').forEach(el=>io.observe(el));
$$('.num').forEach(n=>co.observe(n));
// featured work slider on mobile
const wPrev=$('#w-prev'),wNext=$('#w-next'),wGrid=$('.work-grid');
if(wPrev&&wNext&&wGrid){
 wPrev.onclick=()=>wGrid.scrollBy({left:-Math.min(320,window.innerWidth*0.8),behavior:'smooth'});
 wNext.onclick=()=>wGrid.scrollBy({left:Math.min(320,window.innerWidth*0.8),behavior:'smooth'});
}
// featured work video lightbox on home page
const lb=$('#lb'),media=$('#lb-media'),x=$('#lb-x');
if(wGrid&&lb&&media&&x){
 let back;
 const openW=c=>{
  back=document.activeElement;
  const imgEl=$('img',c),capEl=$('figcaption',c),smallEl=$('figcaption small',c);
  const v=c.dataset.video||'';
  const im=c.dataset.img||(imgEl?imgEl.getAttribute('src')||'':'');
  const t=c.dataset.title||(imgEl?imgEl.alt||'':'')||(capEl?capEl.childNodes[0]?.textContent?.trim()||'':'');
  const l=c.dataset.label||(smallEl?smallEl.textContent.trim():'')||'AI Commercial Ad';
  const d=c.dataset.desc||'Cinema-grade AI commercial video ad crafted for high-converting brand campaigns.';
  media.innerHTML=v?`<video src="${v}" poster="${im}" controls autoplay playsinline></video>`:(im?`<img src="${im}" alt="${t}">`:'');
  $('#lb-cat').textContent=l;
  $('#lb-title').textContent=t;
  $('#lb-text').textContent=d;
  lb.classList.add('open');lb.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';x.focus();
 };
 const closeW=()=>{lb.classList.remove('open');lb.setAttribute('aria-hidden','true');document.body.style.overflow='';setTimeout(()=>media.innerHTML='',400);back&&back.focus()};
 wGrid.addEventListener('click',e=>{const c=e.target.closest('.work');c&&openW(c)});
 wGrid.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const c=e.target.closest('.work');if(c){e.preventDefault();openW(c)}}});
 x.onclick=closeW;lb.addEventListener('click',e=>{if(e.target===lb)closeW()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lb.classList.contains('open'))closeW()});
}
});
