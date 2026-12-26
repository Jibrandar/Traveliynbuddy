const requested=new URLSearchParams(location.search).get('trip');
const index=trips.findIndex(t=>t.id===requested);
if(index>=0) location.replace(trips[index].id+'-tour.html'+location.hash);
