// Musique originale, calculée note par note : aucun droit d'auteur à gérer.
// Renvoie une boucle stéréo de 32 secondes, sans coupure entre la fin et le début.
globalThis.creerMusique = frequence => {
  const longueur = 32 * frequence;
  const gauche = new Float32Array(longueur), droite = new Float32Array(longueur);

  function note(midi, debut, duree, volume, cote, attaque, harmonique) {
    const hz = 440 * 2 ** ((midi - 69) / 12);
    const depart = Math.round(debut * frequence), taille = Math.round(duree * frequence);
    for (let i = 0; i < taille; i++) {
      const t = i / frequence;
      const montee = Math.min(1, t / attaque);
      const chute = attaque < 0.1 ? Math.exp(-t * 2.6) : 1;
      const fin = Math.min(1, (duree - t) / Math.min(2, duree / 2));
      const phase = 2 * Math.PI * hz * t;
      const son = (Math.sin(phase) + harmonique * Math.sin(phase * 2) + harmonique * 0.4 * Math.sin(phase * 3.003)) *
        volume * montee * chute * fin;
      const k = (depart + i) % longueur;
      gauche[k] += son * (1 - cote);
      droite[k] += son * cote;
    }
  }

  const accords = [[45, 57, 60, 64, 71], [41, 53, 57, 60, 67], [48, 55, 60, 64, 71], [43, 55, 59, 62, 69]];
  const dessin = [2, 3, 4, 3, 1, 3, 4, 2];
  accords.forEach((accord, a) => {
    const debut = a * 8;
    accord.forEach((midi, i) => note(midi, debut, 10, i ? 0.05 : 0.1, 0.3 + i * 0.1, 2, 0.18));
    for (let pas = 0; pas < 16; pas++) {
      const midi = accord[dessin[pas % 8]] + 12;
      const quand = debut + pas * 0.5;
      // La note, puis deux échos plus discrets.
      [[0, 0.055, 0.4], [0.375, 0.024, 0.75], [0.75, 0.011, 0.25]].forEach(([retard, volume, cote]) =>
        note(midi, quand + retard, 1.6, volume, cote, 0.008, 0.3));
    }
  });
  return [gauche, droite];
};
