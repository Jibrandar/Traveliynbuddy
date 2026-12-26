const trips=packageList.filter(trip=>trip.enabled!==false);
const $ = s=>document.querySelector(s);
const modal=$('dialog'),content=$('article');
$('.close').onclick=()=>modal.close();
function show(html){
 content.hidden=html===null;
 $('#booking-panel').hidden=!content.hidden;
 content.innerHTML=html??'';
 if(!modal.open) modal.showModal();
 modal.scrollTop=0;
 $('.close').focus();
}
function duration(days){return (days.length-1)+' nights / '+days.length+' days'}
function book(i){
 const form=$('#booking-form');
 const packages=form.elements.namedItem('package');
 packages.options.length=1;
 trips.forEach(trip=>packages.add(new Option(trip.name,trip.name)));
 packages.selectedIndex=trips[i]?Number(i)+1:0;
 form.elements.namedItem('arrival').min=new Date(Date.now()+19800000).toISOString().slice(0,10);
 show(null);
}

function whatsappLink(message){
 const number=COMPANY.whatsapp.replace(/\D/g,'');
 return 'https://wa.me/'+number+'?text='+encodeURIComponent(message);
}
document.addEventListener('DOMContentLoaded',()=>{
 const button=document.createElement('a');
 button.className='whatsapp-float';
 button.title=COMPANY.whatsapp?'Chat with Traveliyn Buddy on WhatsApp':'Share an enquiry on WhatsApp';
 button.setAttribute('aria-label',button.title+' (opens in a new tab)');
 button.target='_blank';
 button.rel='noopener noreferrer';
 const topic=$('#tour-content h1')?.textContent || 'a trip to Jammu, Kashmir or Ladakh';
 button.href=whatsappLink('Hello Traveliyn Buddy, I would like to know more about '+topic+'.');
 button.innerHTML='<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.3" d="M5 23a13 13 0 1 1 4.5 4.2L3 29Z"/><path fill="currentColor" d="M11 8.8c.6 0 1 0 1.3.7l1.5 3.6c.2.5-.1.9-.5 1.4l-.9 1c-.2.3-.1.6.1.9a12 12 0 0 0 5.3 4.4c.5.2.8.1 1.1-.2l1.5-1.9c.3-.4.6-.4 1-.2l3.2 1.5c.5.2.6.4.5.9-.1 1.4-.6 2.4-1.9 3.1-1.5.8-3.3.6-5.3-.2C13.5 22 8.2 16.7 8 12.8c-.1-1.6.7-3 1.7-3.7.4-.3.7-.3 1.3-.3Z"/></svg>';
 document.body.append(button);
});
