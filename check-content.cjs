const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = __dirname;
const context = vm.createContext({});
for (const file of ['settings','packages','destinations','photos']) {
  const filename = path.join(root,'content',file+'.js');
  vm.runInContext(fs.readFileSync(filename,'utf8'),context,{filename});
}
const {packageList, guides, slides, galleryPhotos, SLIDE_MS} =
  vm.runInContext('({packageList,guides,slides,galleryPhotos,SLIDE_MS})',context);
const images = fs.readdirSync(path.join(root,'images'));
function check(ok, message) {
  if (!ok) { console.error(message); process.exitCode = 1; }
}
function verify(list, field, fields) {
  const ids = new Set();
  for (const record of list) {
    const id = record[field];
    check(id && /^[a-z0-9-]+$/.test(id) && !ids.has(id),'Invalid or duplicate '+field+' '+id);
    ids.add(id);
    for (const key of fields.split(' ')) check(record[key]?.trim?.(),id+' needs '+key);
  }
  return ids;
}
const slugs = verify(guides,'slug','name region summary intro first second time');
verify(packageList,'id','name region route summary overview ideal from to stays tip');
for (const tour of packageList) {
  check(typeof tour.enabled==='boolean',tour.id+' needs enabled true or false');
  check(Array.isArray(tour.days) && tour.days.length && tour.days.every(day=>day.trim()),tour.id+' needs itinerary days');
  check(Array.isArray(tour.destinations) && tour.destinations.every(slug=>slugs.has(slug)),tour.id+' has an invalid destination');
}
for (const item of [...packageList,...guides,...slides,...galleryPhotos]) {
  check(images.includes(item.image),'Missing photo '+item.image);
  check(item.caption?.trim(),'Missing caption for '+item.image);
}
check(slides.length && galleryPhotos.length && SLIDE_MS>0,'Check the slides, gallery and timer');
if (!process.exitCode) console.log('Content checked:',packageList.length,'packages,',guides.length,'guides,',galleryPhotos.length,'gallery photos');
