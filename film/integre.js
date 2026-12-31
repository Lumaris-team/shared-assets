// Le film en HTML, sans fond ni commandes, affiché dans une page du site.
// La page envoie l'instant à dessiner { film: secondes } : elle seule gère la lecture, le curseur et le son
// (main-website/src/frontend/lib/film.js).
(() => {
  globalThis.FILM_WEB = true;
  const film = document.getElementById('film');
  FILM.monter(film);

  const cadrer = () => { film.style.transform = `scale(${innerWidth / 1920})`; };
  addEventListener('resize', cadrer);
  cadrer();

  let instant = 0, prevu = false;
  addEventListener('message', e => {
    if (e.source !== parent || !Number.isFinite(e.data?.film)) return;
    instant = e.data.film;
    if (prevu) return;
    prevu = true;
    requestAnimationFrame(() => { prevu = false; FILM.dessiner(instant); });
  });

  // Le logo et la police suffisent pour commencer : les captures arrivent pendant l'ouverture.
  Promise.allSettled([document.fonts.load('700 40px Manrope'), film.querySelector('img').decode()])
    .then(() => parent.postMessage({ duration: FILM.total }, '*'));
})();
