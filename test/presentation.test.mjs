import test from 'node:test';
import assert from 'node:assert/strict';
import { stat } from 'node:fs/promises';

// Without these files the site can only show an error instead of the film.
test('the film is present and accepted by Cloudflare', async () => {
  for (const name of ['lumaris.mp4', 'lumaris-mobile.mp4', 'affiche.jpg']) {
    const file = await stat(new URL('../src/assets/presentation/' + name, import.meta.url)).catch(() => null);
    assert.ok(file?.size, `${name} manque : lance « npm run publier » dans video-presentation.`);
    assert.ok(file.size <= 25 * 1024 * 1024, `${name} dépasse 25 Mio.`);
  }
});
