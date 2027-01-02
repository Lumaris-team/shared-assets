import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const headerText = await readFile(new URL('../src/assets/_headers', import.meta.url), 'utf8');
const navbarSource = await readFile(new URL('../src/assets/navbar.js', import.meta.url), 'utf8');

function headersFor(path) {
  const found = new Map();
  for (const block of headerText.split('\n').filter(line => !line.startsWith('#')).join('\n').split(/\n(?=\/)/)) {
    const [pattern, ...lines] = block.trim().split('\n');
    const expression = '^' + pattern.replace(/[.]/g, '\\$&').replace(/:\w+/g, '[^/]+').replace('*', '.*') + '$';
    if (!new RegExp(expression).test(path)) continue;
    for (const line of lines.map(line => line.trim()).filter(Boolean)) {
      if (line.startsWith('! ')) found.delete(line.slice(2).toLowerCase());
      else found.set(line.slice(0, line.indexOf(':')).toLowerCase(), line.slice(line.indexOf(':') + 1).trim());
    }
  }
  return found;
}

test('static assets use a bounded cache while mutable entry points revalidate', () => {
  assert.equal(headersFor('/logo/logo.png').get('cache-control'), 'public, max-age=86400, stale-while-revalidate=604800');
  assert.equal(headersFor('/icons/home.svg').get('cache-control'), 'public, max-age=86400, stale-while-revalidate=604800');
  assert.equal(headersFor('/presentation/lumaris.mp4').get('cache-control'), 'public, max-age=86400, stale-while-revalidate=604800');
  assert.equal(headersFor('/presentation/film/film.js').get('cache-control'), 'public, max-age=86400, stale-while-revalidate=604800');
  assert.match(headersFor('/presentation/film/').get('cache-control'), /must-revalidate/);
  assert.match(headersFor('/presentation/film/index.html').get('cache-control'), /must-revalidate/);
  assert.match(headersFor('/navbar.js').get('cache-control'), /stale-while-revalidate=/);
  assert.equal(headersFor('/logo/logo.png').get('access-control-allow-origin'), '*');
});

test('navbar reduces height on smaller laptop screens', () => {
  assert.match(navbarSource, /@media \(min-width:881px\) and \(max-height:920px\)/);
  assert.match(navbarSource, /@media \(min-width:881px\) and \(max-height:760px\)/);
});
