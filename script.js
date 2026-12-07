// Veg / non-veg filter for the food menu page
const buttons = document.querySelectorAll('.filter button');
const cards = document.querySelectorAll('.card[data-type]');

buttons.forEach(function (button) {
  button.addEventListener('click', function () {
    const choice = button.dataset.filter;

    // Highlight the chosen button
    buttons.forEach(function (b) { b.classList.remove('active'); });
    button.classList.add('active');

    // Show or hide each veg / non-veg card
    cards.forEach(function (card) {
      const hide = choice !== 'all' && card.dataset.type !== choice;
      card.classList.toggle('hidden', hide);
    });
  });
});
