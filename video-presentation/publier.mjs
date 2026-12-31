// Prépare les versions web du film et les range dans shared-assets/src/assets/presentation.
// Lancé à la fin de « npm run video », ou seul avec « npm run publier » (le film n'est pas redessiné).
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ffmpeg from 'ffmpeg-static';

// Cloudflare refuse tout fichier statique de plus de 25 Mio.
const LIMITE = 25 * 1024 * 1024;
const FILM = fileURLToPath(new URL('./lumaris-presentation.mp4', import.meta.url));
const CIBLE = fileURLToPath(new URL('../src/assets/presentation/', import.meta.url));

const video = (crf, debit, son) => [
  '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-maxrate', debit + 'k', '-bufsize', debit * 2 + 'k',
  // Une image complète par seconde : le curseur répond tout de suite.
  '-g', '30', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', son + 'k', '-movflags', '+faststart'
];
const SORTIES = [
  ['lumaris.mp4', video(23, 1700, 128)],
  ['lumaris-mobile.mp4', ['-vf', 'scale=1280:-2', ...video(25, 850, 96)]],
  // Une image nette du titre, affichée avant la lecture sur la page Démo.
  ['affiche.jpg', ['-ss', '2.2', '-frames:v', '1', '-q:v', '3', '-update', '1']]
];

export function publier(film = FILM) {
  if (!existsSync(film)) throw new Error('Le film est introuvable. Lance d’abord : npm run video');
  const temporaire = mkdtempSync(join(tmpdir(), 'lumaris-web-'));
  try {
    console.log('Préparation des versions web…');
    for (const [nom, options] of SORTIES) {
      const { status, error } = spawnSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', film, ...options, join(temporaire, nom)], { stdio: 'inherit' });
      if (error || status !== 0) throw new Error('La version web n’a pas pu être créée : ' + nom);
      const taille = statSync(join(temporaire, nom)).size;
      if (!taille || taille > LIMITE) throw new Error(`${nom} pèse ${(taille / 1048576).toFixed(1)} Mio, la limite est de 25 Mio.`);
      console.log(`  ${nom} : ${(taille / 1048576).toFixed(1)} Mio`);
    }
    // Les anciens fichiers ne sont remplacés que si tout a réussi.
    mkdirSync(CIBLE, { recursive: true });
    for (const [nom] of SORTIES) copyFileSync(join(temporaire, nom), join(CIBLE, nom));
    console.log('Fichiers rangés dans', CIBLE);
  } finally {
    rmSync(temporaire, { recursive: true, force: true });
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    publier();
  } catch (erreur) {
    console.error('\n' + erreur.message);
    process.exitCode = 1;
  }
}
