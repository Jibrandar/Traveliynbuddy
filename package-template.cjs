module.exports = ({region,image,caption,name,route,days,summary,ideal,from,to,stays,overview,tip}, duration, tours) => `
 <div class="overview"><figure><img src="images/${image}" alt="${caption}"><figcaption>${caption}</figcaption></figure>
 <div><div class="label">${region} · ${duration(days)}</div><h1>${name}</h1>
 <strong>${route}</strong><p>${summary}</p><p>${overview}</p>
 <div class="actions"><button class="green">Book Now</button><a href="#days">View itinerary</a></div></div></div>
 <div class="journey"><div id="days"><h2>Day by day</h2><ol>${days.map((d,n)=>`<li><strong>Day ${n+1}</strong>${d}</li>`).join('')}</ol></div>
 <aside><h3>Trip details</h3><dl><dt>Best for</dt><dd>${ideal}</dd><dt>Arrival / departure</dt><dd>${from} / ${to}</dd><dt>Suggested stays</dt><dd>${stays}</dd></dl>
 <h3>Before you book</h3><p>${tip}</p><p>This is a sample route. Ask for a quote confirming hotels, meals, transfers, permits and entry fees for your dates.</p>
 <button class="green">Book Now</button></aside></div>`;
