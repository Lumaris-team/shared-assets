// Prépare tout ce que le site affiche et le range dans shared-assets/src/assets/presentation :
//  - film/ : le film en HTML, sans fond, avec des images allégées (dans la page) ;
//  - lumaris.m4a : sa bande-son ;
//  - lumaris.mp4 et lumaris-mobile.mp4 : le film en vidéo (en plein écran).
// Lancé à la fin de « npm run video », ou seul avec « npm run publier » (le film n'est pas redessiné).
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ffmpeg from 'ffmpeg-static';
import './film.js';

// Cloudflare refuse tout fichier statique de plus de 25 Mio.
const LIMITE = 25 * 1024 * 1024;
const ici = chemin => fileURLToPath(new URL(chemin, import.meta.url));
const FILM_MP4 = ici('./lumaris-presentation.mp4');
const CIBLE = ici('../src/assets/presentation/');
const MARQUE = join(CIBLE, 'empreinte.txt');
const POLICE = '../../main-website/src/frontend/assets/orbit/manrope.woff2';
const CODE = ['film.js', 'style.css', 'integre.html', 'integre.js', 'index.html', 'musique.js', 'effets.js', 'creer-video.mjs', 'publier.mjs'];

const video = (crf, debit, son) => [
  '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-maxrate', debit + 'k', '-bufsize', debit * 2 + 'k',
  // Une image complète par seconde : le curseur répond tout de suite.
  '-g', '30', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', son + 'k', '-movflags', '+faststart'
];
const SORTIES = [
  ['lumaris.mp4', video(23, 1700, 128)],
  ['lumaris-mobile.mp4', ['-vf', 'scale=1280:-2', ...video(25, 850, 96)]],
  ['lumaris.m4a', ['-vn', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart']],
  // Une image nette du titre, affichée pendant le chargement de la vidéo.
  ['affiche.jpg', ['-ss', '2.2', '-frames:v', '1', '-q:v', '3', '-update', '1']]
];

function convertir(source, options, sortie) {
  const { status, error } = spawnSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', source, ...options, sortie], { stdio: 'inherit' });
  if (error || status !== 0) throw new Error('Ce fichier n’a pas pu être créé : ' + sortie);
}

// Résume tout ce qui change l'aspect du film : son code, la police et ses images.
export function empreinte() {
  const resume = createHash('sha256');
  for (const fichier of [...CODE, POLICE, ...FILM.images()]) resume.update(fichier).update(readFileSync(ici(fichier)));
  return resume.digest('hex');
}
export const dejaPublie = marque => existsSync(MARQUE) && readFileSync(MARQUE, 'utf8').trim() === marque;

function preparerHtml(dossier) {
  mkdirSync(join(dossier, 'images'), { recursive: true });
  for (const src of FILM.images()) {
    // Deux fois la taille affichée sur un grand écran : net, mais bien plus léger que la capture d'origine.
    const largeur = /preview/.test(src.split('/').at(-2)) ? 1160 : 900;
    const options = ['-vf', `scale='min(iw,${largeur})':-2:flags=lanczos`, '-frames:v', '1', '-update', '1'];
    const nom = FILM.nomWeb(src);
    if (nom.endsWith('.jpg')) options.push('-pix_fmt', 'yuvj420p', '-q:v', '3');
    convertir(ici(src), options, join(dossier, nom));
  }
  copyFileSync(ici(POLICE), join(dossier, 'manrope.woff2'));
  for (const nom of ['film.js', 'integre.js']) copyFileSync(ici(nom), join(dossier, nom));
  const style = readFileSync(ici('style.css'), 'utf8');
  if (!style.includes(POLICE)) throw new Error('La police est introuvable dans style.css.');
  writeFileSync(join(dossier, 'style.css'), style.replace(POLICE, 'manrope.woff2'));
  // Une nouvelle version change d'adresse : le navigateur ne garde pas l'ancien code.
  writeFileSync(join(dossier, 'index.html'), readFileSync(ici('integre.html'), 'utf8').replaceAll('VERSION', empreinte().slice(0, 10)));
}

// marque : l'empreinte du film qui vient d'être dessiné, sinon rien ne prouve que la vidéo est à jour.
export function publier(film = FILM_MP4, marque = '') {
  if (!existsSync(film)) throw new Error('Le film est introuvable. Lance d’abord : npm run video');
  const temporaire = mkdtempSync(join(tmpdir(), 'lumaris-web-'));
  try {
    console.log('Préparation des versions web…');
    for (const [nom, options] of SORTIES) {
      convertir(film, options, join(temporaire, nom));
      const taille = statSync(join(temporaire, nom)).size;
      if (!taille || taille > LIMITE) throw new Error(`${nom} pèse ${(taille / 1048576).toFixed(1)} Mio, la limite est de 25 Mio.`);
      console.log(`  ${nom} : ${(taille / 1048576).toFixed(1)} Mio`);
    }
    preparerHtml(join(temporaire, 'film'));
    console.log('  film/ : version HTML');

    // Les anciens fichiers ne sont remplacés que si tout a réussi.
    mkdirSync(CIBLE, { recursive: true });
    // Une seule version du film : toute autre vidéo ou bande-son restée dans le dossier est supprimée.
    const attendus = SORTIES.map(([nom]) => nom);
    for (const nom of readdirSync(CIBLE)) {
      if (/\.(mp4|webm|mov|m4a)$/i.test(nom) && !attendus.includes(nom)) rmSync(join(CIBLE, nom), { force: true });
    }
    for (const [nom] of SORTIES) copyFileSync(join(temporaire, nom), join(CIBLE, nom));
    rmSync(join(CIBLE, 'film'), { recursive: true, force: true });
    cpSync(join(temporaire, 'film'), join(CIBLE, 'film'), { recursive: true });
    if (marque) writeFileSync(MARQUE, marque + '\n');
    else rmSync(MARQUE, { force: true });
    // Lue par recuperer.mjs, pour garder le film le plus récent entre cet ordinateur et GitHub.
    writeFileSync(join(CIBLE, 'date.txt'), new Date().toISOString() + '\n');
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
