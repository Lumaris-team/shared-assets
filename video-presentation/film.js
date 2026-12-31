// Le film : scènes, textes et dessin d'une image à un instant donné.
// Tout dépend uniquement du temps, pour que la lecture et l'export MP4 soient identiques.
(() => {
  const SITE = '../../main-website/src/frontend/assets/';
  const APPLE = '../src/assets/swfit-preview-app/';
  const LOGO = SITE + 'logo/lumaris.png';
  const ecran = nom => SITE + 'preview/' + nom + '-desktop.png';

  // Vitesse des animations seulement : la musique et les effets gardent leur débit naturel.
  const VITESSE = 1.7;
  const FONDU = 0.5;
  // Durée du glissement d'une capture à la suivante.
  const PASSAGE = 1;

  // duree : en secondes réelles, par demi-seconde pour que chaque changement tombe sur une note.
  // ecrans : [fichier, légende]
  const SCENES = [
    {
      nom: 'Ouverture', type: 'logo',
      titre: 'Lumaris', texte: 'Tes cours et tes révisions, au même endroit.',
      duree: 3
    },
    {
      nom: 'Le problème', type: 'chaos',
      titre: 'Tout est <em>éparpillé.</em>',
      duree: 3.5
    },
    {
      nom: 'Accueil', type: 'ecran', sur: 'Accueil', titre: 'La journée<br><em>en un regard.</em>',
      texte: 'Les priorités du jour et la charge de la semaine.',
      points: ['Échéances et retards', 'Nouvelles notes', 'Charge des 7 prochains jours'],
      ecrans: [['home', 'Accueil']],
      duree: 3.5
    },
    {
      nom: 'Tâches', type: 'ecran', inverse: true, sur: 'Organisation', titre: 'Chaque tâche<br><em>à sa place.</em>',
      texte: 'De l’idée à la case cochée.',
      points: ['Échéance, durée et priorité', 'Sous-tâches et pièces jointes', 'Routines et modèles'],
      ecrans: [['all', 'Toutes les tâches'], ['creation', 'Créer'], ['detail', 'Détail d’une tâche']],
      duree: 4.5
    },
    {
      nom: 'ÉcoleDirecte', type: 'ecran', sur: 'ÉcoleDirecte', titre: 'Ton établissement<br><em>dans Lumaris.</em>',
      texte: 'Une connexion facultative, que tu peux suspendre.',
      points: ['Emploi du temps et salles', 'Devoirs importés en tâches', 'Notes et moyennes'],
      ecrans: [['timetable', 'Emploi du temps'], ['slot', 'Créneau libre'], ['devoirs', 'Devoirs à importer']],
      duree: 4.5
    },
    {
      nom: 'Matières', type: 'ecran', inverse: true, sur: 'Matières et chapitres', titre: 'Un chapitre,<br><em>tout le cours.</em>',
      texte: 'Leçons, documents et progression, matière par matière.',
      points: ['Chapitres et lectures', 'Maîtrise du chapitre', 'Prochaines évaluations'],
      ecrans: [['subjects', 'Toutes les matières'], ['subject', 'Dans une matière'], ['chapter', 'Un chapitre']],
      duree: 4.5
    },
    {
      nom: 'Import', type: 'ecran', sur: 'Import et IA', titre: 'Du cahier<br><em>à la fiche.</em>',
      texte: 'Ton cours entre comme tu l’as pris.',
      points: ['Photo ou PDF', 'Dictée vocale', 'Texte ou lien'],
      ecrans: [['import', 'Importer un cours'], ['course', 'Le cours mis en forme']],
      duree: 3.5
    },
    {
      nom: 'Supports visuels', type: 'ecran', inverse: true, sur: 'Supports visuels', titre: 'Voir les idées<br><em>se relier.</em>',
      texte: 'Le même cours, sous plusieurs formes.',
      points: ['Cartes mentales', 'Schémas animés', 'Lexique et traductions'],
      ecrans: [['mindmap', 'Carte mentale'], ['diagram', 'Schéma'], ['definitions', 'Lexique'], ['translations', 'Traductions']],
      duree: 9
    },
    {
      nom: 'Méthodes', type: 'ecran', sur: 'Révisions', titre: 'Ta façon<br><em>d’apprendre.</em>',
      texte: 'Plus de 60 méthodes, classées par objectif.',
      points: ['Méthode Feynman', 'Rappel actif', 'Interrogation orale'],
      ecrans: [['path', 'Parcours du chapitre'], ['methods', 'Méthodes'], ['learn', 'Séance guidée']],
      duree: 4.5
    },
    {
      nom: 'Flashcards', type: 'ecran', inverse: true, sur: 'Flashcards', titre: 'La bonne carte<br><em>au bon moment.</em>',
      texte: 'Les cartes difficiles reviennent plus souvent.',
      points: ['Encore, Dur, Bien, Facile', 'Prochaine date calculée', 'Reprise des lacunes'],
      ecrans: [['flashcards-review', 'Révision des cartes']],
      duree: 3.5
    },
    {
      nom: 'Contrôles', type: 'ecran', sur: 'Contrôles et examens', titre: 'Prêt<br><em>le jour J.</em>',
      texte: 'Réviser un peu chaque jour, sans panique.',
      points: ['Étapes datées', 'Exercices réglables', 'Bilan de chaque séance'],
      ecrans: [['examplan', 'Planning de révision'], ['session-exercise', 'Exercices'], ['quiz', 'Quiz'], ['session-dashboard', 'Historique']],
      duree: 5
    },
    {
      nom: 'LumaQuiz', type: 'quiz', sur: 'LumaQuiz', titre: 'Révise<br><em>avec ta classe.</em>',
      texte: 'Un pseudo, un code. Pas besoin de compte.',
      points: ['Questions préparées par l’IA', 'Classement en direct', 'Podium final'],
      duree: 5
    },
    {
      nom: 'Assistant IA', type: 'ia', sur: 'Assistant IA', titre: 'Une notion<br><em>à éclaircir ?</em>',
      texte: 'Tu choisis le modèle, et l’ordre des priorités.',
      points: ['Explications et exemples', 'Recherche sur le web', 'Suivi de la consommation'],
      duree: 5.5
    },
    {
      nom: 'Luma', type: 'luma', sur: 'Luma · assistante vocale', titre: 'Parle-lui.<br><em>Elle connaît Lumaris.</em>',
      texte: 'Par défaut, rien n’est modifié sans ton accord.',
      points: [],
      duree: 6.5
    },
    {
      nom: 'Outils', type: 'ecran', sur: 'Fichiers et outils', titre: 'Le reste<br><em>est déjà là.</em>',
      texte: 'Moins d’onglets, plus de concentration.',
      points: ['Fichiers et sites favoris', 'Minuteur Pomodoro', 'Calculatrice et convertisseur'],
      ecrans: [['tout', 'Toutes les pages'], ['calculator', 'Calculatrice'], ['converter', 'Convertisseur'], ['export', 'Exporter un chapitre']],
      duree: 5
    },
    {
      nom: 'Confiance', type: 'cartes', titre: 'Ton espace. <em>Tes règles.</em>',
      cartes: [
        ['01', 'Espace parents', 'Un accès en lecture seule pour suivre le travail et les résultats.'],
        ['02', 'Connexions maîtrisées', 'Les échanges avec ÉcoleDirecte se suspendent quand tu veux.'],
        ['03', 'Données exportables', 'Une sauvegarde de tes données, que tu peux réimporter.'],
        ['04', 'Apparence', 'Thème, couleurs et police s’adaptent à toi.']
      ],
      duree: 5
    },
    {
      nom: 'iPhone', type: 'telephones', sur: 'Application iPhone', titre: 'Aussi dans<br><em>ta poche.</em>',
      texte: 'Bientôt sur l’App Store.',
      points: ['Planning et tâches', 'Matières et chapitres', 'Dernières données hors ligne'],
      duree: 3.5
    },
    {
      nom: 'Appareils Apple', type: 'appareils', titre: 'Le même espace, <em>à chaque écran.</em>',
      duree: 3.5
    },
    {
      nom: 'Une journée', type: 'journee', titre: 'Une journée <em>avec Lumaris.</em>',
      etapes: [
        ['07:45', 'Je regarde ma journée', 'home'], ['12:30', 'J’importe mon cours', 'import'],
        ['17:30', 'Je termine mes tâches', 'all'], ['18:30', 'Je révise mes cartes', 'flashcards-review'],
        ['20:00', 'Je sais ce qui m’attend', 'timetable']
      ],
      duree: 6.5
    },
    {
      nom: 'Fin', type: 'fin',
      titre: 'Tout pour apprendre.<br><em>Au même endroit.</em>', texte: 'lumaris.fr.eu.org',
      duree: 4.5
    }
  ];

  // ---------- Outils ----------
  const borne = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const doux = v => 1 - Math.pow(1 - borne(v), 3);
  const lisse = v => { v = borne(v); return v * v * (3 - 2 * v); };
  // Départ et arrivée en douceur, pour les glissements.
  const glissement = v => { v = borne(v); return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(2 - 2 * v, 3) / 2; };
  // Début du passage vers la capture i : chacune reste immobile aussi longtemps que les autres.
  const debutPassage = (i, nombre, duree) => i * (duree - PASSAGE * (nombre - 1)) / nombre + (i - 1) * PASSAGE;
  const hasard = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const image = (src, classe = '') => `<img class="${classe}" src="${src}" alt="" decoding="sync">`;
  const entree = (delai, contenu, classe = '', balise = 'div') =>
    `<${balise} class="${classe}" data-entree="${delai}">${contenu}</${balise}>`;

  function texteScene(s) {
    return `<div class="textes">
      ${entree(0.05, s.sur, 'sur')}
      ${entree(0.1, s.titre, 'titre', 'h2')}
      ${entree(0.3, s.texte, 'phrase', 'p')}
      <ul>${s.points.map((p, i) => entree(0.7 + i * 0.3, p, '', 'li')).join('')}</ul>
    </div>`;
  }

  const fenetre = (contenu, legende) => `<div class="fenetre">
    <div class="barre"><i></i><i></i><i></i><span>${legende}</span></div><div class="vue">${contenu}</div></div>`;

  const DISPERSES = [
    ['Contrôle jeudi ?', 250, 190, -7], ['cours_final_v3.pdf', 1370, 170, 5], ['Exercices p. 92', 90, 540, 4],
    ['Fiche de SVT', 1560, 470, -5], ['Mot de passe oublié', 330, 760, -3], ['Photo du tableau', 1290, 770, 6],
    ['Oral à préparer', 800, 130, 3], ['Moyenne du trimestre', 780, 800, -4]
  ];
  const JOUEURS = [['Camille', 2450, '#a3e0f0'], ['Noé', 2180, '#c8b6ff'], ['Inès', 1960, '#8ef2a2'], ['Léo', 1540, '#ffdb83']];
  const FOURNISSEURS = ['Gemini', 'Groq', 'Workers AI', 'OpenRouter', 'OpenAI', 'Claude'];
  const REPONSE = 'Sans lumière, la photosynthèse s’arrête : la plante ne produit plus de dioxygène. En revanche, elle continue de respirer, donc elle en consomme.';

  function contenu(s) {
    switch (s.type) {
      case 'logo':
        return `<div class="centre">${image(LOGO, 'logo')}${entree(0.6, s.titre, 'marque', 'h1')}${entree(1.1, s.texte, 'phrase grande', 'p')}</div>`;
      case 'chaos':
        return DISPERSES.map(d => `<div class="note">${d[0]}</div>`).join('') +
          `<div class="centre"><h2 class="titre geant question">${s.titre}</h2>${image(LOGO, 'logo aimant')}</div>`;
      case 'ecran':
        return texteScene(s) + fenetre(s.ecrans.map(e => image(ecran(e[0]))).join(''), s.ecrans[0][1]);
      case 'quiz':
        return texteScene(s) + `<div class="panneau" data-entree="0.1"><small>Code de la partie</small>
          <div class="code">${'482915'.split('').map(c => `<b>${c}</b>`).join('')}</div>
          <div class="scores">${JOUEURS.map(j => `<div class="joueur"><span>${j[0]}</span><div><i style="background:${j[2]}"></i></div><b></b></div>`).join('')}</div>
          <em class="mention">Partie d’exemple</em></div>`;
      case 'ia':
        return texteScene(s) + `<div class="panneau" data-entree="0.1">
          <div class="bulle moi" data-entree="0.6">Que se passe-t-il si on place une plante dans le noir ?</div>
          <div class="bulle elle" data-entree="1.5"><span class="frappe"></span></div>
          <div class="fournisseurs">${FOURNISSEURS.map((f, i) => entree(5 + i * 0.2, f, '', 'span')).join('')}</div>
          <em class="mention">Conversation d’exemple</em></div>`;
      case 'luma':
        return `<canvas class="galaxie" width="1100" height="900"></canvas>` + texteScene(s) + `<div class="dialogue">
          ${entree(0.9, 'Luma, qu’est-ce que j’ai pour demain ?', 'bulle moi')}
          ${entree(2.7, 'Un exercice de maths et ton oral de SVT.', 'bulle elle')}
          ${entree(4.6, 'Ajoute 20 minutes de révision ce soir.', 'bulle moi')}
          ${entree(6.4, 'Révision de SVT, ce soir, 20 min. Je l’ajoute ?<div class="choix"><b>Oui</b><span>Non</span></div>', 'bulle elle')}
          </div>`;
      case 'cartes':
        return `<div class="entete">${entree(0.2, s.titre, 'titre', 'h2')}</div><div class="cartes">
          ${s.cartes.map((c, i) => entree(0.5 + i * 0.6, `<small>${c[0]}</small><h3>${c[1]}</h3><p>${c[2]}</p>`, 'carte')).join('')}</div>`;
      case 'telephones':
        return texteScene(s) + `<div class="telephones">${['planning', 'home', 'tasks'].map((n, i) =>
          `<div class="telephone t${i}">${image(APPLE + 'iphone/' + n + '.png')}</div>`).join('')}</div>`;
      case 'appareils':
        return `<div class="entete">${entree(0.2, s.titre, 'titre', 'h2')}</div><div class="appareils">
          ${entree(0.4, image(APPLE + 'ipad/home.png') + '<p>iPad</p>', 'ipad')}
          ${entree(1, image(SITE + 'app/widgets-dark.png') + '<p>Widgets iOS</p>', 'widgets')}
          ${entree(1.6, image(APPLE + 'apple-watch/main.png') + '<p>Apple Watch</p>', 'montre')}</div>`;
      case 'journee':
        return `<div class="entete">${entree(0.2, s.titre, 'titre', 'h2')}</div>
          <div class="heures">${s.etapes.map(e => `<div class="heure"><b>${e[0]}</b><span>${e[1]}</span></div>`).join('')}</div>` +
          fenetre(s.etapes.map(e => image(ecran(e[2]))).join(''), 'Lumaris');
      case 'fin':
        return `<div class="centre">${image(LOGO, 'logo')}${entree(0.5, s.titre, 'titre geant', 'h2')}
          ${entree(1.1, s.texte, 'adresse')}${entree(1.7, 'Démo sans compte · 14 jours offerts à la création d’un compte', 'phrase', 'p')}</div>`;
    }
  }

  // ---------- Images qui se succèdent dans une fenêtre ----------
  // Les captures sont posées côte à côte, jamais agrandies ni superposées : la suivante pousse la précédente.
  function defiler(el, t, duree, legendes, { cote = 1, vertical = false } = {}) {
    const images = el.querySelectorAll('.vue img');
    let position = 0;
    for (let i = 1; i < images.length; i++) position += glissement((t - debutPassage(i, images.length, duree)) / PASSAGE);
    images.forEach((img, i) => {
      const ecart = i - position;
      img.style.visibility = Math.abs(ecart) < 1 ? 'visible' : 'hidden';
      // 40 px de vide séparent deux captures.
      img.style.transform = vertical ? `translateY(${ecart * 779}px)` : `translateX(${ecart * 1060}px)`;
    });
    const actif = Math.round(position);
    const legende = el.querySelector('.barre span');
    if (legende.textContent !== legendes[actif]) legende.textContent = legendes[actif];
    // La légende s'efface à mi-chemin, au moment où son texte change.
    legende.style.opacity = 1 - 2 * Math.abs(position - actif);
    // La fenêtre arrive de son côté de l'écran et repart par le même.
    const decalage = (1 - doux(t / 0.9)) * 140 + lisse((t - duree + 0.6) / 0.6) * 90;
    el.querySelector('.fenetre').style.transform = `translateX(${cote * decalage}px)`;
    return actif;
  }

  // ---------- Le modèle 3D de Luma ----------
  // Le ruban de Möbius du site, point par point : même géométrie, mêmes couleurs et même projection que
  // main-website/src/frontend/account-pages/luma/galaxy.js. Copié ici car la page s'ouvre aussi sans serveur.
  let modele;
  function creerModeleLuma() {
    const TOUR = Math.PI * 2;
    const alea = n => { const x = Math.sin(n) * 43758.5453; return x - Math.floor(x); };
    const ruban = (u, v) => {
      const r = 1 + v * Math.cos(u / 2);
      return [r * Math.cos(u), r * Math.sin(u), -v * Math.sin(u / 2)];
    };
    const unitaire = v => { const n = Math.hypot(...v) || 1; return v.map(a => a / n); };
    const points = [];

    // La surface.
    for (let bande = 0; bande < 27; bande++) {
      const v = (bande + 0.5) / 27 * 1.12 - 0.56;
      for (let pas = 0; pas < 576; pas++) {
        const u = pas / 576 * TOUR, k = alea((bande + 1) * 127.1 + (pas + 1) * 311.7);
        const p = ruban(u, v), flou = (0.016 + k * 0.038) * 2;
        points.push({
          u, v, eclat: 0.46 + 0.54 * k,
          x: p[0] + (hasard(bande * 12.9 + pas * 0.37 + 1) - 0.5) * flou,
          y: p[1] + (hasard(bande * 39.7 + pas * 0.11 + 2) - 0.5) * flou,
          z: p[2] + (hasard(bande * 71.3 + pas * 0.53 + 3) - 0.5) * flou
        });
      }
    }
    // Les bords arrondis.
    for (const cote of [-1, 1]) {
      for (let pas = 0; pas < 480; pas++) {
        const u = pas / 480 * TOUR, v = cote * 0.56;
        const centre = ruban(u, v), avant = ruban(u - 0.012, v), apres = ruban(u + 0.012, v);
        const [a, b, c] = unitaire(apres.map((n, i) => n - avant[i]));
        const large = unitaire([Math.cos(u / 2) * Math.cos(u), Math.cos(u / 2) * Math.sin(u), -Math.sin(u / 2)]);
        const [d, e, f] = large;
        const normale = unitaire([b * f - c * e, c * d - a * f, a * e - b * d]);
        for (let autour = 0; autour < 8; autour++) {
          const k = alea((cote + 2) * 71.9 + (pas + 1) * 19.19 + (autour + 1) * 91.73);
          const angle = autour / 8 * TOUR + (k - 0.5) * 0.28, r = 0.044 + k * 0.034;
          const [x, y, z] = centre.map((n, i) => n + r * (Math.cos(angle) * large[i] + Math.sin(angle) * normale[i]));
          points.push({ u, v, x, y, z, eclat: 0.38 + k * 0.62 });
        }
      }
    }
    // Palette « aurora », celle de Luma par défaut.
    const teintes = [[77, 201, 255], [161, 108, 255], [98, 255, 211]];
    const couleurs = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63 * 2, n = t < 1 ? 0 : 1;
      return `rgb(${teintes[n].map((a, j) => Math.round(a + (teintes[n + 1][j] - a) * (t - n))).join(',')})`;
    });
    return { points, couleurs };
  }

  // Animations propres à certaines scènes.
  const ANIMATIONS = {
    logo(el, t) {
      const logo = el.querySelector('.logo');
      logo.style.opacity = doux(t / 0.9);
      logo.style.transform = `translateY(${Math.sin(t * 1.3) * 7}px) scale(${0.7 + 0.3 * doux(t / 1.3)}) rotate(${(1 - doux(t / 1.4)) * -25}deg)`;
    },
    fin(el, t) { ANIMATIONS.logo(el, t); },
    chaos(el, t, duree) {
      const reunion = lisse((t / duree - 0.68) / 0.17);
      el.querySelectorAll('.note').forEach((n, i) => {
        const [, x, y, angle] = DISPERSES[i];
        const arrivee = doux((t - 0.2 - i * 0.2) / 0.8);
        const px = x + Math.sin(t * 0.8 + i) * 12, py = y + Math.cos(t * 0.7 + i * 2) * 12;
        n.style.opacity = arrivee * (1 - lisse((reunion - 0.65) / 0.35));
        n.style.transform = `translate(${px + (850 - px) * reunion}px,${py + (460 - py) * reunion}px) rotate(${angle * (1 - reunion)}deg) scale(${(0.8 + 0.2 * arrivee) * (1 - 0.6 * reunion)})`;
      });
      const titre = el.querySelector('.question'), logo = el.querySelector('.aimant');
      titre.style.opacity = doux((t - 0.4) / 1) * (1 - lisse(reunion / 0.5));
      logo.style.opacity = lisse((reunion - 0.35) / 0.5);
      logo.style.transform = `scale(${0.6 + 0.4 * doux((reunion - 0.35) / 0.65)})`;
    },
    ecran(el, t, duree, s) { defiler(el, t, duree, s.ecrans.map(e => e[1]), { cote: s.inverse ? -1 : 1 }); },
    quiz(el, t, duree) {
      el.querySelectorAll('.code b').forEach((b, i) => {
        const p = doux((t - 0.6 - i * 0.15) / 0.5);
        b.style.opacity = p;
        b.style.transform = `translateY(${(1 - p) * 30}px)`;
      });
      const partie = lisse((t - duree * 0.35) / (duree * 0.4));
      el.querySelectorAll('.joueur').forEach((j, i) => {
        j.style.opacity = doux((t - 1.6 - i * 0.3) / 0.6);
        // Les scores montent par paliers, comme à chaque question.
        const avance = borne(partie * (1 + 0.12 * Math.sin(i * 2 + partie * 9) * (1 - partie)));
        const score = Math.round(JOUEURS[i][1] * avance / 10) * 10;
        j.querySelector('i').style.width = score / 24.5 + '%';
        j.querySelector('b').textContent = score;
      });
    },
    ia(el, t) {
      const total = Math.floor(borne((t - 1.8) / 3) * REPONSE.length);
      const zone = el.querySelector('.frappe');
      if (zone.textContent.length !== total) zone.textContent = REPONSE.slice(0, total);
    },
    luma(el, t) {
      const toile = el.querySelector('canvas'), c = toile.getContext('2d');
      modele ||= creerModeleLuma();
      c.clearRect(0, 0, 1100, 900);
      // Elle tourne sans arrêt, comme sur le site, un peu plus vite pour que ça se voie dans une scène courte.
      const lacet = -0.6 + t * 0.45;
      const ecoute = Math.max(...[0.9, 4.6].map(d => lisse((t - d) / 0.4) * (1 - lisse((t - d - 1.2) / 0.5))));
      const voix = ecoute * (0.6 + 0.4 * Math.sin(t * 9));
      const tangage = Math.sin(t * 0.5) * 0.05, roulis = Math.sin(t * 0.4) * 0.03;
      const pouls = 1 + voix * 0.015 + Math.sin(t * 1.6) * 0.012;
      const echelle = 275 * pouls * (0.82 + 0.18 * doux(t / 1.8));
      const cl = Math.cos(lacet), sl = Math.sin(lacet), ct = Math.cos(tangage), st = Math.sin(tangage);
      const cr = Math.cos(roulis), sr = Math.sin(roulis);
      for (const p of modele.points) {
        const x = p.x * cl + p.z * sl, z1 = -p.x * sl + p.z * cl;
        const y = p.y * ct - z1 * st, z = p.y * st + z1 * ct;
        const profondeur = 1 / (1 + z * 0.16);
        const px = 550 + (x * cr - y * sr) * pouls * echelle * profondeur;
        const py = 450 + (x * sr + y * cr) * pouls * 0.7 * echelle * profondeur;
        const teinte = (p.u / (Math.PI * 2) + (p.v + 0.56) * 0.14 + t * 0.025) % 1;
        const r = Math.max(0.65, (0.95 + p.eclat * 1.25 + voix * 0.12) * (0.82 + profondeur * 0.2) / 2);
        c.globalAlpha = Math.min(0.98, (0.29 + p.eclat * 0.65) * (0.72 + Math.max(0, z) * 0.22));
        c.fillStyle = modele.couleurs[Math.round(teinte * 63)];
        c.fillRect(px - r, py - r, r * 2, r * 2);
      }
      c.globalAlpha = 1;
      toile.style.opacity = doux(t / 1.6);
    },
    telephones(el, t) {
      el.querySelectorAll('.telephone').forEach((p, i) => {
        const k = doux((t - 0.1 - [0.3, 0, 0.6][i]) / 1.1);
        p.style.opacity = k;
        p.style.transform = `translateY(${(1 - k) * 160 + Math.sin(t * 0.9 + i * 1.7) * 9}px) rotate(${[-5, 0, 5][i] * k}deg)`;
      });
    },
    journee(el, t, duree, s) {
      // À la verticale, dans le même sens que la liste des heures.
      const actif = defiler(el, t, duree, s.etapes.map(e => e[1]), { vertical: true });
      el.querySelectorAll('.heure').forEach((h, i) => h.classList.toggle('actif', i === actif));
    }
  };

  // ---------- Montage ----------
  let racine, ciel, elements = [], total = 0;
  const durees = SCENES.map(s => s.duree), debuts = [];
  for (const d of durees) { debuts.push(total); total += d; }

  function dessinerCiel(t) {
    const c = ciel.getContext('2d');
    c.fillStyle = '#070913';
    c.fillRect(0, 0, 1920, 1080);
    for (const [x, y, r, couleur] of [
      [1400 + Math.sin(t * 0.07) * 260, 380 + Math.cos(t * 0.09) * 130, 950, '35,45,125'],
      [350 + Math.cos(t * 0.06) * 200, 850, 800, '13,68,98']
    ]) {
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${couleur},.6)`);
      g.addColorStop(1, `rgba(${couleur},0)`);
      c.fillStyle = g;
      c.fillRect(0, 0, 1920, 1080);
    }
    for (let i = 0; i < 190; i++) {
      const vitesse = 2 + hasard(i + 60) * 7;
      const x = (hasard(i) * 1920 + t * vitesse) % 1920;
      c.fillStyle = `rgba(190,220,255,${(0.2 + hasard(i + 90) * 0.5) * (0.7 + 0.3 * Math.sin(t * 1.4 + i))})`;
      const taille = 1 + hasard(i + 30) * 1.8;
      c.fillRect(x, hasard(i + 500) * 1080, taille, taille);
    }
  }

  function sceneA(t) {
    let i = debuts.length - 1;
    while (i > 0 && t < debuts[i]) i--;
    return i;
  }

  // Place chaque effet sonore sur l'animation qu'il accompagne.
  // cote : 0 à gauche, 1 à droite.
  function effets() {
    const liste = [];
    SCENES.forEach((s, n) => {
      const fin = durees[n] * VITESSE;
      // « quand » suit le temps des animations, donc la vitesse de l'image.
      const jouer = (quand, son, volume, cote = 0.5) => {
        if (quand < fin) liste.push({ t: Math.max(0, debuts[n] + quand / VITESSE), son, volume, cote });
      };
      const plans = (nombre, son, volume, cote) => {
        for (let i = 1; i < nombre; i++) jouer(debutPassage(i, nombre, fin) + PASSAGE * 0.2, son, volume, cote);
      };
      if (n) jouer(-0.6, 'souffle', 0.17, n % 2 ? 0.35 : 0.65);
      if (s.points) s.points.forEach((_, i) => jouer(0.75 + i * 0.3, 'goutte', 0.075, s.inverse ? 0.7 : 0.3));
      switch (s.type) {
        case 'logo': jouer(0.3, 'eclat', 0.26); break;
        case 'chaos':
          DISPERSES.forEach((d, i) => jouer(0.25 + i * 0.2, 'pop', 0.13, 0.15 + d[1] / 1920 * 0.8));
          // L'aspiration dure 1,9 s : elle se termine pile sur le logo.
          jouer(fin * 0.83 - 1.9 * VITESSE, 'aspiration', 0.2);
          jouer(fin * 0.83, 'eclat', 0.24);
          break;
        case 'ecran': plans(s.ecrans.length, 'glisse', 0.12, s.inverse ? 0.35 : 0.65); break;
        case 'quiz':
          for (let i = 0; i < 6; i++) jouer(0.6 + i * 0.15, 'touche', 0.13, 0.55 + i * 0.05);
          JOUEURS.forEach((_, i) => jouer(1.6 + i * 0.3, 'pop', 0.12, 0.65));
          for (let i = 0; i < 9; i++) jouer(fin * (0.35 + i * 0.042), 'tic', 0.07, 0.7);
          jouer(fin * 0.75, 'victoire', 0.22);
          break;
        case 'ia':
          jouer(0.6, 'envoi', 0.14, 0.7);
          jouer(1.5, 'pop', 0.12, 0.55);
          for (let i = 0; i < 22; i++) jouer(1.8 + i * 0.135 + hasard(i) * 0.05, 'frappe', 0.03 + hasard(i + 50) * 0.025, 0.6);
          FOURNISSEURS.forEach((_, i) => jouer(5 + i * 0.2, 'tic', 0.07, 0.5 + i * 0.06));
          break;
        case 'luma':
          jouer(0.2, 'aura', 0.16, 0.6);
          [0.9, 2.7, 4.6, 6.4].forEach((quand, i) => jouer(quand, i % 2 ? 'pop' : 'envoi', 0.14, 0.35));
          break;
        case 'cartes': s.cartes.forEach((_, i) => jouer(0.5 + i * 0.6, 'glisse', 0.13, i % 2 ? 0.7 : 0.3)); break;
        case 'telephones': [0.1, 0.4, 0.7].forEach((quand, i) => jouer(quand, 'glisse', 0.13, [0.6, 0.45, 0.8][i])); break;
        case 'appareils': [0.4, 1, 1.6].forEach((quand, i) => jouer(quand, 'glisse', 0.14, [0.25, 0.55, 0.8][i])); break;
        case 'journee': jouer(0.4, 'cloche', 0.12, 0.3); plans(s.etapes.length, 'cloche', 0.12, 0.3); break;
        case 'fin': jouer(0.3, 'eclat', 0.24); jouer(1.1, 'victoire', 0.17); break;
      }
    });
    return liste.sort((a, b) => a.t - b.t);
  }

  function dessiner(temps) {
    const t = borne(temps, 0, total - 0.001);
    const n = sceneA(t), s = SCENES[n], local = t - debuts[n], duree = durees[n];
    const anime = local * VITESSE, dureeAnimee = duree * VITESSE;
    dessinerCiel(t * VITESSE);
    elements.forEach((el, i) => { el.style.display = i === n ? 'block' : 'none'; });
    const el = elements[n];
    const sortie = n === SCENES.length - 1 ? 1.2 : FONDU;
    el.style.opacity = lisse(anime / FONDU) * lisse((dureeAnimee - anime) / sortie);
    el.querySelectorAll('[data-entree]').forEach(e => {
      const p = doux((anime - Number(e.dataset.entree)) / 0.7);
      e.style.opacity = p;
      e.style.transform = `translateY(${(1 - p) * 34}px)`;
    });
    ANIMATIONS[s.type]?.(el, anime, dureeAnimee, s);
  }

  window.FILM = {
    SCENES, debuts, total, sceneA, dessiner, effets,
    monter(cible) {
      racine = cible;
      racine.innerHTML = '<canvas class="ciel" width="1920" height="1080"></canvas>' +
        SCENES.map(s => `<section class="scene s-${s.type}${s.inverse ? ' inverse' : ''}">${contenu(s)}</section>`).join('');
      ciel = racine.querySelector('.ciel');
      elements = [...racine.querySelectorAll('.scene')];
    },
    // Attend la police et les images, puis renvoie la liste de celles qui manquent.
    async pret() {
      await document.fonts.load('700 40px Manrope').catch(() => {});
      const images = [...racine.querySelectorAll('img')];
      await Promise.all(images.map(i => i.decode().catch(() => {})));
      return images.filter(i => !i.naturalWidth).map(i => i.getAttribute('src'));
    }
  };
})();
