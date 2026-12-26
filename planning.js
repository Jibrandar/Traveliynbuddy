const finder=$('#trip-search');
const areaChoice=finder.elements.region;
const durationChoice=finder.elements.namedItem('length');
const pickup=finder.elements.pickup;
for(const city of new Set(trips.map(t=>t.from)))pickup.add(new Option(city,city));
for(const region of new Set(trips.map(t=>t.region)))areaChoice.add(new Option(region,region));
function searchTrips(){
 const length=durationChoice.value;
 const matching=trips.filter(t=>{
  const count=t.days.length;
  return (areaChoice.value==='All'||areaChoice.value===t.region)
   && (!pickup.value||pickup.value===t.from)
   && (!length||(length==='short'?count<=4:length==='medium'?count>=5&&count<=6:count>=7));
 });
 filter(areaChoice.value);
 document.querySelectorAll('#cards .card').forEach(card=>{
  card.hidden=!matching.includes(trips[Number(card.querySelector('[data-book]').dataset.book)]);
 });
 $('#matches').hidden=false;
 $('#matches span').textContent=matching.length?matching.length+' matching '+(matching.length===1?'trip':'trips'):'No exact match. Try a different duration or request a custom trip.';
 $('#packages').scrollIntoView();
}
finder.onsubmit=e=>{e.preventDefault();searchTrips()};
function clearSearch(){
 finder.reset();
 $('#matches').hidden=true;
}
$('#matches button').onclick=()=>{clearSearch();filter('All')};
$('#filters').addEventListener('click',e=>{
 if(e.target.matches('button')){clearSearch();areaChoice.value=e.target.textContent}
});
document.querySelectorAll('[data-area]').forEach(a=>a.addEventListener('click',()=>{clearSearch();areaChoice.value=a.dataset.area}));
$('#styles-list').innerHTML=planning.experiences.map(item=>{
 const trip=trips.find(t=>t.id===item.trip);
 return trip?`<a href="${trip.id}-tour.html"><img loading="lazy" src="images/${item.image}" alt=""><div><h3>${item.title}</h3><span>${trip.name}</span></div></a>`:'';
}).join('');
if(!$('#styles-list').children.length)$('#styles').hidden=true;
function season(i){
 const item=planning.seasons[i];
 $('#season-photo').src='images/'+item.image;
 $('#season-photo').alt=item.title;
 $('#months').textContent=item.months;
 $('#season-title').textContent=item.title;
 $('#season-text').textContent=item.text;
 const guide=guides.find(g=>g.slug===item.place);
 const link=$('#season-guide');
 link.hidden=!guide;
 if(guide){link.href=guide.slug+'-travel-guide.html';link.textContent='Explore '+guide.name}
 Array.from($('#season-buttons').children).forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
}
planning.seasons.forEach((item,i)=>{
 const b=document.createElement('button');
 b.textContent=item.name;b.onclick=()=>season(i);$('#season-buttons').append(b);
});
if(planning.seasons.length)season(0);else $('#seasons').hidden=true;
function columns(selector,rows){
 $(selector).innerHTML=rows.map(([title,text])=>`<div><h3>${title}</h3><p>${text}</p></div>`).join('');
}
columns('#service-list',planning.services);
columns('#steps',planning.steps);
$('#questions').innerHTML=planning.questions.map(([q,a])=>`<details name="faq"><summary>${q}</summary><p>${a}</p></details>`).join('');
if(planning.reviews.length){
 $('#stories').hidden=false;
 $('#reviews').innerHTML=planning.reviews.map(r=>`<blockquote>“${r.quote}”<cite>${r.name}</cite></blockquote>`).join('');
}
reveal('#styles-list a,#service-list>div,#steps>div,#questions,#season-view');
