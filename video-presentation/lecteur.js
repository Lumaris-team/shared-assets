// Lecture dans le navigateur. L'export MP4 utilise la même page avec « ?rendu ».
(() => {
  const $ = id => document.getElementById(id);
  const film = $('film');
  FILM.monter(film);
  if (new URLSearchParams(location.search).has('rendu')) {
    document.body.classList.add('rendu');
    return;
  }

  const effets = FILM.effets();
  let position = 0, enLecture = false, avant = 0, son = true;
  let audio, general, musique, boucleMusique, source, sons;

  function cadrer() {
    const echelle = Math.min(innerWidth / 1920, innerHeight / 1080);
    film.style.transform = `translate(${(innerWidth - 1920 * echelle) / 2}px,${(innerHeight - 1080 * echelle) / 2}px) scale(${echelle})`;
  }
  const minutes = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

  function preparerSon() {
    if (audio) return;
    audio = new AudioContext();
    general = audio.createGain();
    general.gain.value = son ? 1 : 0;
    general.connect(audio.destination);
    const tampon = canaux => {
      const t = audio.createBuffer(canaux.length, canaux[0].length, audio.sampleRate);
      canaux.forEach((c, i) => t.copyToChannel(c, i));
      return t;
    };
    sons = Object.fromEntries(Object.entries(creerEffets(audio.sampleRate)).map(([nom, s]) => [nom, tampon([s])]));
    musique = audio.createGain();
    musique.connect(general);
    boucleMusique = tampon(creerMusique(audio.sampleRate));
  }

  // Reprend la musique au même endroit que l'image, pour que les changements tombent sur les notes.
  function calerMusique() {
    source?.stop();
    source = audio.createBufferSource();
    source.buffer = boucleMusique;
    source.loop = true;
    source.connect(musique);
    source.start(0, position % boucleMusique.duration);
  }
  const reglerMusique = () => { musique.gain.value = 0.7 * Math.max(0, Math.min(1, position, (FILM.total - position) / 2)); };

  function jouerEffet(e) {
    const source = audio.createBufferSource(), volume = audio.createGain(), cote = audio.createStereoPanner();
    source.buffer = sons[e.son];
    volume.gain.value = e.volume;
    cote.pan.value = e.cote * 2 - 1;
    source.connect(volume).connect(cote).connect(general);
    source.start();
  }

  function afficher() {
    FILM.dessiner(position);
    $('temps').value = position;
    $('duree').textContent = minutes(position) + ' / ' + minutes(FILM.total);
    $('scenes').value = FILM.sceneA(position);
  }

  function lire(actif) {
    enLecture = actif;
    $('lecture').textContent = actif ? 'Pause' : 'Lecture';
    if (actif) {
      if (position >= FILM.total - 0.05) position = 0;
      preparerSon();
      audio.resume();
      calerMusique();
      reglerMusique();
      avant = performance.now();
      requestAnimationFrame(boucle);
      reveiller();
    } else {
      audio?.suspend();
      $('commandes').classList.remove('cache');
    }
  }

  function boucle(maintenant) {
    if (!enLecture) return;
    const precedente = position;
    position += Math.min(0.1, Math.max(0, (maintenant - avant) / 1000));
    avant = maintenant;
    if (position >= FILM.total) {
      position = FILM.total - 1.2;
      afficher();
      position = FILM.total;
      lire(false);
      return;
    }
    for (const e of effets) if (e.t > precedente && e.t <= position) jouerEffet(e);
    reglerMusique();
    afficher();
    requestAnimationFrame(boucle);
  }

  function allerA(instant) {
    position = Math.max(0, Math.min(FILM.total - 0.1, instant));
    if (enLecture) calerMusique();
    afficher();
  }
  const allerScene = n => allerA(FILM.debuts[Math.max(0, Math.min(FILM.SCENES.length - 1, n))]);

  let sommeil;
  function reveiller() {
    $('commandes').classList.remove('cache');
    clearTimeout(sommeil);
    sommeil = setTimeout(() => { if (enLecture) $('commandes').classList.add('cache'); }, 2600);
  }

  $('lancer').onclick = () => {
    $('depart').hidden = true;
    $('commandes').hidden = false;
    position = 0;
    lire(true);
  };
  $('lecture').onclick = () => lire(!enLecture);
  $('temps').max = FILM.total;
  $('temps').oninput = e => allerA(Number(e.target.value));
  FILM.SCENES.forEach((s, i) => $('scenes').add(new Option(s.nom, i)));
  $('scenes').onchange = e => allerScene(Number(e.target.value));
  $('son').onclick = () => {
    son = !son;
    $('son').setAttribute('aria-pressed', son);
    if (general) general.gain.value = son ? 1 : 0;
  };
  $('plein').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  addEventListener('keydown', e => {
    if ($('commandes').hidden || /INPUT|SELECT|BUTTON/.test(e.target.tagName)) return;
    if (e.code === 'Space') { e.preventDefault(); lire(!enLecture); }
    if (e.code === 'ArrowRight') allerScene(FILM.sceneA(position) + 1);
    if (e.code === 'ArrowLeft') allerScene(FILM.sceneA(position) - 1);
  });
  addEventListener('pointermove', reveiller);
  addEventListener('resize', cadrer);
  cadrer();
  FILM.dessiner(2.2);
  FILM.pret().then(manquantes => {
    if (manquantes.length) $('info').textContent = `${manquantes.length} image(s) introuvable(s). Garde le dossier shared-assets à côté de main-website.`;
  });
})();
