const bookingIndex = trips.findIndex(t => t.id === document.querySelector('main').dataset.tripId);
document.querySelectorAll('main button').forEach(button => {
 button.onclick = () => book(bookingIndex);
});
