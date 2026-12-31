// Fabrique lumaris-presentation.mp4 : captures du site à jour, musique, effets sonores et 30 images par seconde.
// Options : --essai (20 premières secondes), --sans-captures (garde les images actuelles du site),
// --si-change (s'arrête après les captures si le film publié est déjà à jour, utilisé par GitHub)
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ffmpeg from 'ffmpeg-static';
import { chromium } from 'playwright';
import './musique.js';
import './effets.js';
import { dejaPublie, empreinte, publier } from './publier.mjs';

const HZ = 48000, IPS = 30, DUREE_ESSAI = 20;
const essai = process.argv.includes('--essai');
const dossier = fileURLToPath(new URL('.', import.meta.url));
const sortie = join(dossier, essai ? 'essai.mp4' : 'lumaris-presentation.mp4');
const temporaire = mkdtempSync(join(tmpdir(), 'lumaris-video-'));

function ecrireWav(fichier, gauche, droite) {
  const b = Buffer.alloc(44 + gauche.length * 4);
  b.write('RIFF', 0); b.writeUInt32LE(b.length - 8, 4); b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22);
  b.writeUInt32LE(HZ, 24); b.writeUInt32LE(HZ * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34);
  b.write('data', 36); b.writeUInt32LE(b.length - 44, 40);
  const entier = v => Math.round(Math.max(-1, Math.min(1, v)) * 32767);
  for (let i = 0; i < gauche.length; i++) {
    b.writeInt16LE(entier(gauche[i]), 44 + i * 4);
    b.writeInt16LE(entier(droite[i]), 46 + i * 4);
  }
  writeFileSync(fichier, b);
}

function mixer(film) {
  const n = Math.ceil(film.total * HZ);
  const gauche = new Float32Array(n), droite = new Float32Array(n);

  // Effets sonores, placés à gauche ou à droite selon l'endroit de l'écran.
  const sons = creerEffets(HZ);
  for (const { t, son, volume, cote } of film.effets) {
    const depart = Math.round(t * HZ), s = sons[son];
    const g = volume * Math.cos(cote * Math.PI / 2), d = volume * Math.sin(cote * Math.PI / 2);
    for (let i = 0; i < s.length && depart + i < n; i++) {
      gauche[depart + i] += s[i] * g;
      droite[depart + i] += s[i] * d;
    }
  }

  const [mg, md] = creerMusique(HZ);
  for (let i = 0; i < n; i++) {
    // La musique entre et sort en douceur.
    const t = i / HZ;
    const m = 0.7 * Math.min(1, t, (film.total - t) / 2);
    gauche[i] += mg[i % mg.length] * m;
    droite[i] += md[i % md.length] * m;
  }
  const fichier = join(temporaire, 'son.wav');
  ecrireWav(fichier, gauche, droite);
  return fichier;
}

// Le film montre les captures du site : on les refait d'abord, sinon il garde d'anciens écrans.
function refaireCaptures() {
  console.log('Mise à jour des captures du site…');
  const { status, error } = spawnSync(process.execPath, ['scripts/capture-demo.mjs'], {
    cwd: fileURLToPath(new URL('../../main-website/', import.meta.url)), stdio: 'inherit'
  });
  if (error || status !== 0) {
    throw new Error('Les captures du site ont échoué : la vidéo n’a pas été refaite. L’erreur exacte est affichée au-dessus.');
  }
}

let navigateur;
async function fabriquer() {
  if (!process.argv.includes('--sans-captures')) refaireCaptures();
  const marque = empreinte();
  if (process.argv.includes('--si-change') && dejaPublie(marque)) {
    console.log('Rien n’a changé : le film publié est déjà à jour.');
    return;
  }
  navigateur = await chromium.launch();
  const page = await navigateur.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('Erreur dans la page :', e.message));
  await page.goto(new URL('./index.html?rendu', import.meta.url).href);
  const manquantes = await page.evaluate(() => FILM.pret());
  if (manquantes.length) throw new Error('Images introuvables :\n' + manquantes.join('\n'));

  const film = await page.evaluate(() => ({ total: FILM.total, effets: FILM.effets() }));
  const son = mixer(film);
  const duree = essai ? Math.min(DUREE_ESSAI, film.total) : film.total;
  const images = Math.floor(duree * IPS);
  console.log(`Durée : ${Math.floor(duree / 60)} min ${Math.round(duree % 60)} s, soit ${images} images à dessiner.`);

  const encodeur = spawn(ffmpeg, [
    '-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(IPS), '-i', 'pipe:0', '-i', son,
    '-t', String(images / IPS), '-vf', 'scale=in_range=full:out_range=tv,format=yuv420p',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', sortie
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const fini = new Promise((ok, erreur) => {
    encodeur.on('error', erreur);
    encodeur.on('close', code => code ? erreur(new Error('ffmpeg a échoué, code ' + code)) : ok());
  });
  fini.catch(() => {});
  encodeur.stdin.on('error', () => {});

  for (let i = 0; i < images; i++) {
    if (encodeur.exitCode !== null) break;
    await page.evaluate(t => FILM.dessiner(t), i / IPS);
    const vue = await page.screenshot({ type: 'jpeg', quality: 93 });
    if (!encodeur.stdin.write(vue)) await Promise.race([once(encodeur.stdin, 'drain'), fini]);
    if (i % IPS === 0) process.stdout.write(`\rImages : ${Math.round(i / images * 100)} %   `);
  }
  encodeur.stdin.end();
  await fini;
  console.log('\nVidéo prête :', sortie);
  if (!essai) publier(sortie, marque);
}

try {
  await fabriquer();
} catch (erreur) {
  console.error('\n' + erreur.message);
  process.exitCode = 1;
} finally {
  await navigateur?.close();
  rmSync(temporaire, { recursive: true, force: true });
}
