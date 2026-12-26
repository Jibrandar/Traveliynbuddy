const observer = 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches
 ? new IntersectionObserver(entries=>{
   for(const entry of entries) if(entry.isIntersecting){
    entry.target.classList.add('arrived');
    observer.unobserve(entry.target);
   }
 }) : null;
function reveal(selector){
 if(!observer)return;
 document.querySelectorAll(selector).forEach((item,i)=>{
  item.style.setProperty('--delay', (i%3)*65+'ms');
  observer.observe(item);
 });
}
const photos=galleryPhotos.map(photo=>photo.image);
const places=Object.fromEntries(galleryPhotos.map(photo=>[photo.image,photo.caption]));
function controls(selector,move){
 const [prev,next]=document.querySelectorAll(selector+' .controls > button');
 prev.onclick=()=>move(-1);
 next.onclick=()=>move(1);
}
// Keep the same two image layers throughout autoplay. Only the upper layer fades.
const back=$('#cover');
const front=document.createElement('img');
front.className='hero-photo';
front.alt='';
front.setAttribute('aria-hidden','true');
back.after(front);
let current=0,heroTimer,heroReady=false,frontVisible=false,requestId=0;
async function hero(i){
 clearTimeout(heroTimer);
 const request=++requestId;
 current=(i+slides.length)%slides.length;
 const {image:key,name,copy,caption}=slides[current];
 const url='images/'+key;
 const visible=frontVisible?front:back;
 if(visible.getAttribute('src')!==url){
  const next=frontVisible?back:front;
  next.src=url;
  try{await next.decode()}catch{
   if(request===requestId && heroReady)scheduleHero();
   return;
  }
  if(request!==requestId)return;
  frontVisible=!frontVisible;
  front.classList.toggle('show-photo',frontVisible);
 }
 back.alt=caption;
 $('#region').textContent=name;
 $('#description').textContent=copy;
 $('#location').textContent=caption;
 if(heroReady) scheduleHero();
 const strip=$('#dots');
 [...strip.children].forEach((b,n)=>b.setAttribute('aria-pressed',n===current));
 const active=strip.children[current];
 strip.scrollTo({left:active.offsetLeft+(active.offsetWidth-strip.clientWidth)/2,
  behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
slides.forEach(({name},i)=>{
 const dot=document.createElement('button');
 dot.setAttribute('aria-label',name);
 const preview=document.createElement('img');
 preview.src='images/'+slides[i].image;
 preview.alt='';
 dot.append(preview);
 dot.title=name;
 dot.onclick=()=>hero(i);
 $('#dots').append(dot);
});
controls('header',d=>hero(current+d));
hero(0);
function menu(open){
 $('#links').classList.toggle('open',open);
 $('#menu').setAttribute('aria-expanded',open);
}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'));
$('nav').addEventListener('click',e=>{if(e.target!==$('#menu'))menu(false)});
function itinerary(i){
 const {region,image:key,name,route,days,summary,caption,id}=trips[i];
 show(`<div class="label">${duration(days)}</div><h2>${name}</h2><ol>${days.map((day,n)=>`<li><strong>Day ${n+1}</strong> ${day}</li>`).join('')}</ol>
 <p>Sample itinerary. Pricing, stays and transport are confirmed by quote. Routes depend on weather, permits and availability.</p><button class="gold">Book Now</button>`);
 $('article button').onclick=()=>book(i);
}
function filter(area){
 document.querySelectorAll('.card').forEach(card=>observer?.unobserve(card));
 [...$('#filters').children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===area));
 $('#cards').innerHTML=trips.map(({region,image:key,name,route,days,summary,caption,id},i)=>area!=='All'&&region!==area?'':`
 <div class="card"><div class="picture"><img loading="lazy" src="images/${key}" alt="${caption}"><span>${duration(days)}</span></div>
 <div class="details"><small>${region}</small><h3>${name}</h3><p class="route">${route}</p><p>${summary}</p>
 <a class="explore" href="${id}-tour.html">Explore package</a><div class="row"><button data-trip="${i}">View itinerary</button><button class="green" data-book="${i}">Book Now</button></div></div></div>`).join('');
 reveal('.card');
}
for(const area of ['All',...new Set(trips.map(t=>t.region))]){
 const button=document.createElement('button');
 button.textContent=area;
 button.onclick=()=>filter(area);
 $('#filters').append(button);
}
filter('All');
reveal('section>.row,#about,.foot-grid>div');
document.querySelectorAll('[data-area]').forEach(a=>a.onclick=()=>filter(a.dataset.area));
$('#cards').onclick=e=>{
 const {trip,book:index}=e.target.dataset;
 if(trip!==undefined)itinerary(+trip);
 if(index!==undefined)book(+index);
};
document.querySelectorAll('.plan').forEach(b=>b.onclick=()=>book(-1));
let photoIndex=0;
function photo(i){
 clearTimeout(photoTimer);
 photoIndex=(i+photos.length)%photos.length;
 const key=photos[photoIndex];
 show(`<img class="full" src="images/${key}" alt="${places[key]}"><div class="row"><strong>${places[key]}</strong><div class="controls"><button aria-label="Previous image">‹</button><button aria-label="Next image">›</button></div></div>`);
 controls('article',d=>photo(photoIndex+d));
 const pause=document.createElement('button');
 pause.className='slide-toggle';
 $('article .controls').before(pause);
 pause.onclick=()=>{photoPaused=!photoPaused;schedulePhoto()};
 schedulePhoto();
}
photos.forEach((key,i)=>{
 const b=document.createElement('button');
 b.innerHTML=`<img loading="lazy" src="images/${key}" alt=""><span>${places[key]}</span>`;
 b.onclick=()=>photo(i);
 $('#photos').append(b);
});

const gallery=$('#gallery'),track=$('#photos'),toggle=$('#autoplay');
const motion=matchMedia('(prefers-reduced-motion: reduce)');

let photoTimer,photoPaused=motion.matches,heroPaused=motion.matches,heroVisible=true;
const heroToggle=document.createElement('button');
heroToggle.className='slide-toggle';
$('header .controls').prepend(heroToggle);
function label(button,paused,name){
 button.textContent=paused?'▶':'Ⅱ';
 button.setAttribute('aria-label',(paused?'Play ':'Pause ')+name);
}
function scheduleHero(){
 clearTimeout(heroTimer);
 label(heroToggle,heroPaused,'destinations');
 if(heroVisible&&!heroPaused&&!modal.open&&!document.hidden)
  heroTimer=setTimeout(()=>hero(current+1),SLIDE_MS);
}
function schedulePhoto(){
 clearTimeout(photoTimer);
 if(!modal.open||!$('.full'))return;
 label($('article .slide-toggle'),photoPaused,'full-screen slideshow');
 if(!photoPaused&&!document.hidden)photoTimer=setTimeout(()=>{
  photoIndex=(photoIndex+1)%photos.length;
  const key=photos[photoIndex];
  $('.full').src='images/'+key;
  $('.full').alt=$('article strong').textContent=places[key];
  schedulePhoto();
 },SLIDE_MS);
}
heroReady=true;
heroToggle.onclick=()=>{heroPaused=!heroPaused;scheduleHero()};
if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
 heroVisible=entry.isIntersecting;
 scheduleHero();
}).observe($('header'));
scheduleHero();
function refreshSlides(){scheduleHero();schedulePhoto();schedule()}
new MutationObserver(refreshSlides).observe(modal,{attributes:true,attributeFilter:['open']});
document.addEventListener('visibilitychange',refreshSlides);
motion.addEventListener('change',()=>{heroPaused=photoPaused=motion.matches;refreshSlides()});
let paused=motion.matches,visible=false,hover=false,timer,direction=1;
function advance(step,automatic=false){
 const end=track.scrollWidth-track.clientWidth;
 if(end<1)return;
 const atEnd=track.scrollLeft>=end-2,atStart=track.scrollLeft<=2;
 if(automatic && (atEnd||atStart))step=atEnd?-1:1;
 direction=step;
 const width=track.firstChild.getBoundingClientRect().width+16;
 const target=step>0&&atEnd?0:step<0&&atStart?end:
   (step>0?Math.floor((track.scrollLeft+2)/width)+1:Math.ceil((track.scrollLeft-2)/width)-1)*width;
 track.scrollTo({left:target,behavior:Math.abs(track.scrollLeft-target)>width*1.5?'instant':'auto'});
 schedule();
}
function schedule(){
 clearTimeout(timer);
 if(paused||!visible||hover||document.hidden||modal.open||track.matches(':focus-within'))return;
 timer=setTimeout(()=>advance(direction,true),SLIDE_MS);
}
function setPaused(value){
 paused=value;
 toggle.textContent=paused?'Play':'Pause';
 toggle.setAttribute('aria-label',toggle.textContent+' gallery slideshow');
 schedule();
}
controls('#gallery',step=>advance(step));
toggle.onclick=()=>setPaused(!paused);
motion.addEventListener('change',()=>setPaused(motion.matches));
track.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches){hover=true;schedule()}});
track.addEventListener('mouseleave',()=>{hover=false;schedule()});
track.addEventListener('touchstart',()=>clearTimeout(timer),{passive:true});
track.addEventListener('touchend',schedule);
track.addEventListener('touchcancel',schedule);
track.addEventListener('focusin',schedule);
track.addEventListener('focusout',()=>requestAnimationFrame(schedule));
modal.addEventListener('close',schedule);

if('IntersectionObserver' in window){
 new IntersectionObserver(([entry])=>{
  visible=entry.intersectionRatio>=.25;
  schedule();
 },{threshold:[0,.25]}).observe(track);
}else visible=true;
setPaused(paused);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false);
 if(modal.open&&$('.full')&&['ArrowLeft','ArrowRight'].includes(e.key))photo(photoIndex+(e.key==='ArrowLeft'?-1:1));
});


for(const field of ['address','email','phone']){
 const value=COMPANY[field].trim();
 if(!value)continue;
 const target=$('#company-'+field);
 if(field==='address')target.textContent=value;
 else{
  const link=document.createElement('a');
  link.textContent=value;
  link.href=field==='email'?'mailto:'+value:'tel:'+value.replace(/[^+0-9]/g,'');
  target.append(link);
 }
}
const contactForm=$('#contact-form');
if(ENQUIRY_EMAIL.trim()){
 contactForm.action='https://formsubmit.co/'+ENQUIRY_EMAIL.trim();
 $('#contact-form p').textContent='Your message will be sent to Traveliyn Buddy via FormSubmit.';
 $('#contact-form button').textContent='Send message';
}else{
 contactForm.onsubmit=event=>{
  event.preventDefault();
  const data=new FormData(contactForm);
  const phone=data.get('phone');
  shareMessage('Hello Traveliyn Buddy, I am '+data.get('name')+' ('+data.get('email')+(phone?', '+phone:'')+').\n'+data.get('message'));
 };
}
$('#contact-form button').disabled=false;
reveal('#contact-form,.contact-info');
