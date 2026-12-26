const grid=$('#guides');
if(grid){
 grid.innerHTML=guides.map(({slug,image,caption,name,region,summary})=>`
 <a class="guide" href="${slug}-travel-guide.html">
 <div class="picture"><img loading="lazy" src="images/${image}" alt="${caption}"></div>
 <div class="details"><small>${region}</small><h3>${name}</h3><p>${summary}</p><span class="explore">View details</span></div></a>`).join('');
 reveal('.guide');
}else{
 const guide=guides.find(g=>g.slug===new URLSearchParams(location.search).get('place'));
 if(guide) location.replace(guide.slug+'-travel-guide.html'+location.hash);
}
