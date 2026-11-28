const menu=document.querySelector('.menu'),links=document.querySelector('.navlinks');
if(menu&&links){menu.addEventListener('click',()=>{let o=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(o));menu.textContent=o?'×':'☰'});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}))}
document.querySelectorAll('.reveal').forEach(el=>{if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.1});io.observe(el)}else el.classList.add('visible')});
document.querySelectorAll('[data-brief-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const text=['Hello MekaGruppo, I would like to make an enquiry.','Name: '+d.get('name'),'Email: '+d.get('email'),'Organisation: '+(d.get('organisation')||'Not provided'),'Area: '+d.get('interest'),'Message: '+d.get('message')].join('\n');window.open('https://wa.me/233244673941?text='+encodeURIComponent(text),'_blank','noopener')}));
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const art=document.querySelector('[data-parallax]');
if(art&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&matchMedia('(pointer:fine)').matches){const hero=art.closest('.home-hero');hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;art.style.transform='rotateY('+x*5+'deg) rotateX('+(-y*4)+'deg)'});hero.addEventListener('pointerleave',()=>art.style.transform='rotateY(0) rotateX(0)')}
document.querySelectorAll('.navlinks a').forEach(a=>{if(a.getAttribute('href')===location.pathname.split('/').pop())a.classList.add('active')});

const pillars=[
 {title:"Strategy creates direction.",copy:"Build a clear point of view, define the opportunity and align every move.",href:"services.html#brand"},
 {title:"Experiences bring people together.",copy:"Turn ideas into memorable gatherings, cultural moments and activations.",href:"services.html#events"},
 {title:"Digital makes connection travel.",copy:"Shape campaigns, media conversations and audience engagement.",href:"services.html#digital"},
 {title:"An ecosystem multiplies possibility.",copy:"Connect platforms, communities and partners around shared interests.",href:"ecosystem.html"}
];
const hero=document.querySelector('.home-hero'),pillarButtons=[...document.querySelectorAll('[data-pillar]')];
pillarButtons.forEach(btn=>btn.addEventListener('click',()=>{const i=Number(btn.dataset.pillar),p=pillars[i];if(!p)return;hero.dataset.pillar=String(i);pillarButtons.forEach((b,n)=>{b.classList.toggle('active',n===i);b.setAttribute('aria-pressed',String(n===i))});const title=document.querySelector('[data-pillar-title]'),copy=document.querySelector('[data-pillar-copy]'),link=document.querySelector('[data-pillar-link]');if(title)title.textContent=p.title;if(copy)copy.textContent=p.copy;if(link)link.href=p.href}));
const track=document.querySelector('.initiative-track');let carouselIndex=0;
function moveInitiatives(dir){if(!track)return;const cards=[...track.querySelectorAll('.initiative')];if(!cards.length)return;const visible=matchMedia('(max-width:720px)').matches?1:matchMedia('(max-width:980px)').matches?2:4;const max=Math.max(0,cards.length-visible);carouselIndex=Math.max(0,Math.min(max,carouselIndex+dir));const gap=15,card=cards[0].getBoundingClientRect().width;track.style.transform='translateX(-'+(carouselIndex*(card+gap))+'px)'}
document.querySelector('[data-carousel-prev]')?.addEventListener('click',()=>moveInitiatives(-1));document.querySelector('[data-carousel-next]')?.addEventListener('click',()=>moveInitiatives(1));window.addEventListener('resize',()=>moveInitiatives(0));
const interestSelect=document.querySelector('select[name="interest"]');
if(interestSelect){const requested=new URLSearchParams(location.search).get('interest');if(requested){const match=[...interestSelect.options].find(o=>o.value.toLowerCase()===requested.toLowerCase()||o.text.toLowerCase()===requested.toLowerCase());if(match)interestSelect.value=match.value}}
