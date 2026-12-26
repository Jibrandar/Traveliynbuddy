module.exports = ({slug,image,caption,name,region,summary,intro,first,second,time}, duration, tours) => `
  <div class="overview"><figure><img src="images/${image}" alt="${caption}"><figcaption>${caption}</figcaption></figure>
  <div><div class="label">${region} · Destination guide</div><h1>${name}</h1>
  <strong>${summary}</strong><p>${intro}</p><p><strong>Suggested visit</strong><br>${time}</p>
  <div class="actions"><a class="green" href="#related">View packages</a><a href="index.html#destinations">All destinations</a></div></div></div>
  <div class="journey"><div><h2>Plan your visit</h2><p>${first}</p><p>${second}</p></div>
  <aside id="related"><h3>Trips to ${name}</h3>${tours.length?"":'<a href="index.html#packages">Browse all packages</a>'}${tours.map(({image:photo,name:title,days,id})=>`<a class="related-trip" href="${id}-tour.html"><img src="images/${photo}" alt=""><span><strong>${title}</strong><br>${duration(days)}</span></a>`).join('')}</aside></div>`;
