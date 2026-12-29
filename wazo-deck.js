(() => {
  const deck = document.querySelector('#wazo-deck');
  const cards = [...deck.querySelectorAll('[data-deck-card]')];
  const galleries = [...deck.querySelectorAll('.deck-gallery')];

  galleries.forEach((gallery) => {
    gallery.hidden = true;
  });
  cards.forEach((card) =>
    card.addEventListener('click', () => {
      const target = document.getElementById(
        card.getAttribute('aria-controls'),
      );
      cards.forEach((item) =>
        item.setAttribute('aria-expanded', String(item === card)),
      );
      galleries.forEach((gallery) => {
        gallery.hidden = gallery !== target;
        if (gallery.hidden)
          gallery.querySelectorAll('video').forEach((video) => video.pause());
      });
    }),
  );
})();
