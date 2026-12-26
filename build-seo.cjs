const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const origin = 'https://'+fs.readFileSync('CNAME','utf8').trim()+'/';
const read = file => fs.readFileSync(file,'utf8');
const write = (file,data) => fs.writeFileSync(file,data);
const {trips,guides} = vm.runInNewContext(read('content/packages.js')+'\n'+read('content/destinations.js')+'\n({trips:packageList.filter(t=>t.enabled!==false),guides})');
const duration = days => (days.length-1)+' nights / '+days.length+' days';
const escape = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const brand = 'Traveliyn Buddy';
const urls = new Set();
const titles = new Set();
const agency = {'@type':'TravelAgency','@id':origin+'#agency',name:brand,logo:origin+'images/traveliyn-buddy.png',url:origin,...vm.runInNewContext(read('content/settings.js')+'\n({telephone:COMPANY.phone,email:COMPANY.email,address:COMPANY.address})')};
function publish(file,html,title,description,image,entity) {
 const url = origin+(file==='index.html'?'':file);
 const photo = origin+'images/'+image;
 assert(!urls.has(url) && !titles.has(title));
 urls.add(url);
 titles.add(title);
 const graph = [agency,{'@type':'WebSite','@id':origin+'#site',name:brand,url:origin,publisher:{'@id':agency['@id']}}];
 if(entity) graph.push({...entity,url,image:photo,description},
 {'@type':'BreadcrumbList',itemListElement:[brand,entity.name].map((name,i)=>({'@type':'ListItem',position:i+1,name,item:i?url:origin}))});
 const meta = [
 '<title>'+escape(title)+'</title>',
 '<link rel="canonical" href="'+url+'">',
 '<meta name="description" content="'+escape(description)+'">',
 '<meta name="robots" content="max-image-preview:large">',
 '<meta name="twitter:card" content="summary_large_image">',
 ...Object.entries({title,description,url,image:photo,type:'website',site_name:brand}).map(([key,value])=>'<meta property="og:'+key+'" content="'+escape(value)+'">'),
 '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')+'</script>'
 ];
 html=html.replace(/<title>[\s\S]*?(?=<link rel="stylesheet")/,()=>meta.join('\n')+'\n');
 assert.equal(html.match(/<h1\b/g)?.length,1);
 write(file,html);
}
const tourFile = t => t.id+'-tour.html';
const guideFile = g => g.slug+'-travel-guide.html';
const link = (file,text) => '<a href="'+file+'">'+escape(text)+'</a>';
let home=read('index.html');
for(const [id,list,path] of [['cards',trips,tourFile],['guides',guides,guideFile]]){
 const start='<div id="'+id+'">';
 const end='</div>';
 const i=home.indexOf(start)+start.length;
 assert(i>=start.length);
 home=home.slice(0,i)+list.map(item=>'<section><h3>'+link(path(item),item.name)+'</h3><p>'+escape(item.summary)+'</p></section>').join('\n')+home.slice(home.indexOf(end,i));
}
publish('index.html',home,'Kashmir, Jammu & Ladakh Tour Packages | '+brand,'Compare Kashmir, Jammu and Ladakh itineraries by route and duration. Explore Srinagar, Gulmarg, Vaishno Devi and Leh, then request a custom trip quote.','dal.jpg');
function detail(template,body){
 return read(template+'.html').replace(/<main[\s\S]*?<\/main>/,()=>'<main id="tour-content">'+body+'</main>')
 .replace(/<script defer src="(?:package|destinations)\.js"><\/script>/,template==='package'?'<script defer src="booking.js"></script>':'')
 .replace('<figure><img ','<figure><img fetchpriority="high" ');
}
for(const t of trips){
 const links=guides.filter(g=>t.destinations.includes(g.slug)).map(g=>link(guideFile(g),g.name));
 const body=require('./package-template.cjs')(t,duration)+(links.length?'<h2>Destination guides</h2><p>'+links.join(' &middot; ')+'</p>':'');
 publish(tourFile(t),detail('package',body).replace('<main ','<main data-trip-id="'+t.id+'" '),t.name+' Tour | '+t.days.length+' Days | '+brand,t.summary,t.image,{'@type':'TouristTrip',name:t.name,provider:{'@id':agency['@id']}});
}
for(const g of guides){
 const body=require('./destination-template.cjs')(g,duration,trips.filter(t=>t.destinations.includes(g.slug)));
 publish(guideFile(g),detail('destination',body),g.name+' Travel Guide & Tour Packages | '+brand,g.summary+' '+g.time,g.image,{'@type':'TouristDestination',name:g.name});
}
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'sitemap.xml\n');
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...urls].map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n');
for(const url of urls){
 const html=read(url.slice(origin.length)||'index.html');
 assert(html.includes('rel="canonical" href="'+url+'"'));
 JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1]);
 for(const [,path] of html.matchAll(/(?:href|src)="([^"#?]+)/g)){
  if(!path.includes(':')) assert(fs.existsSync(path),path);
 }
}
console.log('Checked '+urls.size+' pages');
