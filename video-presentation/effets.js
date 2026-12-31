// Effets sonores originaux, calculés ici : aucun fichier à télécharger, aucun droit à gérer.
// Les notes suivent l'harmonie de la musique (la mineur), pour ne jamais sonner faux.
globalThis.creerEffets = frequence => {
  const TAU = 2 * Math.PI;

  // Fabrique un son, adoucit sa fin et ramène son volume maximal à 1.
  function son(duree, calcul) {
    const s = new Float32Array(Math.round(duree * frequence));
    let maximum = 0;
    for (let i = 0; i < s.length; i++) {
      const t = i / frequence;
      s[i] = calcul(t) * Math.min(1, t / 0.002, (duree - t) / 0.03);
      maximum = Math.max(maximum, Math.abs(s[i]));
    }
    return s.map(v => v / (maximum || 1));
  }

  // Bruit d'air filtré, dont la hauteur et la force évoluent avec l'avancement (0 à 1).
  function air(duree, hauteur, force) {
    let graine = 12345, bas = 0, bande = 0;
    return son(duree, t => {
      graine = (Math.imul(graine, 1664525) + 1013904223) | 0;
      const p = t / duree;
      const f = 2 * Math.sin(Math.PI * hauteur(p) / frequence);
      bas += f * bande;
      bande += f * (graine / 2147483648 - bas - 0.8 * bande);
      return bande * force(p);
    });
  }

  // Son dont la note glisse d'une hauteur à une autre.
  function glissando(duree, depart, arrivee, vitesse, chute) {
    let phase = 0;
    return son(duree, t => {
      phase += TAU * (arrivee + (depart - arrivee) * Math.exp(-t * vitesse)) / frequence;
      return (Math.sin(phase) + 0.15 * Math.sin(phase * 2)) * Math.exp(-t * chute);
    });
  }

  // Notes de carillon : [note MIDI, instant de départ].
  const carillon = (duree, notes, chute) => son(duree, t => notes.reduce((total, [midi, debut]) => {
    const x = t - debut;
    if (x < 0) return total;
    const phase = TAU * 440 * 2 ** ((midi - 69) / 12) * x;
    return total + Math.min(1, x / 0.006) * Math.exp(-x * chute) *
      (Math.sin(phase) + 0.3 * Math.sin(phase * 2) * Math.exp(-x * 4) + 0.1 * Math.sin(phase * 3.01) * Math.exp(-x * 8));
  }, 0));

  const cloche = Math.PI;
  return {
    souffle: air(0.85, p => 260 + 1500 * Math.sin(cloche * p), p => Math.sin(cloche * p) ** 2),
    glisse: air(0.42, p => 700 + 1900 * p, p => Math.sin(cloche * p) ** 2),
    aspiration: air(1.9, p => 180 + 2600 * p * p, p => p * p * Math.min(1, (1 - p) * 12)),
    pop: glissando(0.2, 280, 620, 45, 24),
    goutte: glissando(0.24, 1320, 880, 40, 20),
    envoi: glissando(0.28, 440, 1046, 14, 15),
    tic: glissando(0.07, 1760, 1500, 60, 75),
    touche: glissando(0.13, 900, 660, 60, 36),
    frappe: air(0.045, () => 2600, p => Math.exp(-p * 7)),
    cloche: carillon(1.6, [[76, 0], [84, 0.07]], 3.6),
    eclat: carillon(3.2, [[69, 0], [76, 0.09], [81, 0.18], [84, 0.27], [88, 0.36]], 1.8),
    victoire: carillon(2.8, [[72, 0], [76, 0.11], [79, 0.22], [84, 0.33], [88, 0.33]], 2),
    aura: son(4, t => Math.sin(Math.PI * t / 4) ** 2 * [57, 64, 69, 71].reduce((total, midi, i) =>
      total + Math.sin(TAU * 440 * 2 ** ((midi - 69) / 12) * t + 0.8 * Math.sin(TAU * (0.6 + i * 0.17) * t)), 0))
  };
};
