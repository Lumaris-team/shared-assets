// Récupère le film rangé dans la branche « film » et le place dans src/assets/presentation.
// Lancé tout seul avant chaque « wrangler deploy » (voir wrangler.jsonc) et avant « npm test ».
// Le plus récent gagne : un film refait sur cet ordinateur n'est pas remplacé par un plus ancien.
// Option : --facultatif (ne bloque pas si aucun film n'existe encore).
// Aucune dépendance : ce fichier doit marcher sans « npm install ».
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DEPOT = fileURLToPath(new URL('..', import.meta.url));
const CIBLE = join(DEPOT, 'src/assets/presentation');
const REF = 'refs/remotes/origin/film';

// GIT_TERMINAL_PROMPT : une erreur plutôt qu'une question qui bloquerait la mise en ligne.
const git = (...options) => execFileSync('git', options, {
  cwd: DEPOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, GIT_TERMINAL_PROMPT: '0' }
});
const enDate = texte => Date.parse(texte.trim()) || 0;

function dateLocale() {
  const complet = ['lumaris.mp4', 'film/index.html'].every(nom => existsSync(join(CIBLE, nom)));
  if (!complet) return -1;
  const fichier = join(CIBLE, 'date.txt');
  return existsSync(fichier) ? enDate(readFileSync(fichier, 'utf8')) : 0;
}

function dateDistante() {
  try {
    git('fetch', '--no-tags', '--quiet', 'origin', '+refs/heads/film:' + REF);
    return enDate(git('show', REF + ':date.txt'));
  } catch (erreur) {
    console.warn('Branche « film » non récupérée : ' + String(erreur.stderr || erreur.message).trim());
    return -1;
  }
}

function installer() {
  const temporaire = mkdtempSync(join(tmpdir(), 'lumaris-film-'));
  try {
    const archive = join(temporaire, 'film.tar'), contenu = join(temporaire, 'contenu');
    mkdirSync(contenu);
    git('archive', '--format=tar', '-o', archive, REF);
    execFileSync('tar', ['-xf', archive, '-C', contenu], { stdio: 'inherit' });
    // L'ancien film n'est effacé qu'une fois le nouveau entièrement extrait.
    mkdirSync(CIBLE, { recursive: true });
    for (const nom of readdirSync(CIBLE)) {
      if (nom !== 'README.md') rmSync(join(CIBLE, nom), { recursive: true, force: true });
    }
    cpSync(contenu, CIBLE, { recursive: true });
  } finally {
    rmSync(temporaire, { recursive: true, force: true });
  }
}

const distante = dateDistante(), locale = dateLocale();
if (distante > locale) {
  installer();
  console.log('Film récupéré depuis la branche « film ».');
} else if (locale >= 0) {
  console.log('Le film présent ici est déjà le plus récent.');
} else {
  console.error('Aucun film trouvé. Lance « npm run video » dans video-presentation.');
  if (!process.argv.includes('--facultatif')) process.exitCode = 1;
}
