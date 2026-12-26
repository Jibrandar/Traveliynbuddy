const trips=packageList.filter(trip=>trip.enabled!==false);
const $ = s=>document.querySelector(s);
const modal=$('dialog'),content=$('article');
$('.close').onclick=()=>modal.close();
function show(html){
 content.innerHTML=html;
 if(!modal.open) modal.showModal();
 modal.scrollTop=0;
 $('.close').focus();
}
function duration(days){return (days.length-1)+' nights / '+days.length+' days'}
function book(i){
 show(`<div class="label">Booking enquiry</div><h2>Plan your trip</h2>
 <form method="post">
 <input type="hidden" name="_subject" value="Traveliyn Buddy | New trip enquiry">
 <input type="hidden" name="_template" value="table">
 <input type="text" name="_honey" hidden tabindex="-1" autocomplete="off">
 <label>Package<select name="package"><option>Custom trip</option>${trips.map((t,n)=>`<option ${i===n?'selected':''}>${t.name}</option>`).join('')}</select></label>
 <div class="pair"><label>Your name<input name="name" autocomplete="name" required maxlength="100"></label>
 <label>Email<input name="email" type="email" autocomplete="email" required></label></div>
 <label>Phone or WhatsApp (optional)<input name="phone" type="tel" autocomplete="tel" maxlength="30"></label>
 <div class="pair"><label>Arrival date<input name="arrival" required type="date" min="${new Date(Date.now()+19800000).toISOString().slice(0,10)}"></label>
 <label>Travellers<input name="people" required min="1" type="number" value="2"></label></div>
 <label>Pickup point and preferences<textarea name="notes" placeholder="e.g. Srinagar airport, a night on Dal Lake"></textarea></label>
 <p>${ENQUIRY_EMAIL?'Your enquiry will be sent to Traveliyn Buddy via FormSubmit.':'Prepare a message to copy or share with Traveliyn Buddy on WhatsApp.'} No payment is taken. Your trip is confirmed only after the agency responds.</p>
 <button class="green">${ENQUIRY_EMAIL?'Send enquiry':'Prepare enquiry'}</button></form>`);
 if(ENQUIRY_EMAIL){
  $('dialog form').action='https://formsubmit.co/'+ENQUIRY_EMAIL.trim();
  return;
 }
 $('dialog form').onsubmit=e=>{
  e.preventDefault();
  const data=new FormData(e.target);
  const message='Hello Traveliyn Buddy, I am '+data.get('name')+' ('+data.get('email')+(data.get('phone')?', '+data.get('phone'):'')+'). Please quote for '+data.get('package')+'. Arrival date: '+data.get('arrival')+'. Travellers: '+data.get('people')+'. '+data.get('notes');
  shareMessage(message);
 };
}

function shareMessage(message){
  show('<h2>Your message</h2><p>Send this message to your Traveliyn Buddy contact. It hasn’t been sent yet.</p><textarea readonly aria-label="Enquiry message" rows="5"></textarea><div class="row"><button class="green">Copy message</button><a class="gold" target="_blank" rel="noopener">Share on WhatsApp</a></div>');
  $('article textarea').value=message;
  $('article a').href=whatsappLink(message);
  $('article button').onclick=async ev=>{
   const b=ev.target;
   try{await navigator.clipboard.writeText(message);b.textContent='Copied'}
   catch{$('article textarea').select();b.textContent='Select and copy'}
  };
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
