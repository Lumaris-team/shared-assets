import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import '../video-presentation/film.js';

const file = name => new URL('../src/assets/presentation/' + name, import.meta.url);

// Without these files the site can only show an error instead of the film.
test('the film is present, as a page and as a video, and accepted by Cloudflare', async () => {
  const names = ['lumaris.mp4', 'lumaris-mobile.mp4', 'lumaris.m4a', 'affiche.jpg',
    ...['index.html', 'film.js', 'integre.js', 'style.css', 'manrope.woff2', ...FILM.images().map(FILM.nomWeb)].map(name => 'film/' + name)];
  for (const name of names) {
    const info = await stat(file(name)).catch(() => null);
    assert.ok(info?.size, `${name} manque : lance « npm run video » dans video-presentation.`);
    assert.ok(info.size <= 25 * 1024 * 1024, `${name} dépasse 25 Mio.`);
  }
});

test('the published page only uses files published next to it', async () => {
  const [html, css] = await Promise.all(['film/index.html', 'film/style.css'].map(name => readFile(file(name), 'utf8')));
  assert.doesNotMatch(html + css, /\.\.\/|VERSION/);
});
