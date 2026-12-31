import test from 'node:test';
import assert from 'node:assert/strict';
import { serveMedia } from '../src/range.ts';

const file = Uint8Array.from({ length: 100 }, (_, i) => i);
// Like Static Assets: the whole file, in several chunks, whatever the range.
const asset = (withLength = true) => async () => new Response(new ReadableStream({
  start(controller) {
    for (let i = 0; i < 100; i += 30) controller.enqueue(file.slice(i, i + 30));
    controller.close();
  }
}), { headers: { ETag: '"a"', ...(withLength ? { 'Content-Length': '100' } : {}) } });
const ask = (headers, fetchAsset = asset()) =>
  serveMedia(new Request('https://assets.test/presentation/lumaris.mp4', { headers }), fetchAsset);
const bytes = async response => [...new Uint8Array(await response.arrayBuffer())];

test('each range returns exactly the requested bytes', async () => {
  for (const [range, start, end] of [['0-1', 0, 1], ['25-64', 25, 64], ['90-', 90, 99], ['-5', 95, 99], ['0-999', 0, 99]]) {
    for (const withLength of [true, false]) {
      const response = await ask({ Range: 'bytes=' + range }, asset(withLength));
      assert.equal(response.status, 206, range);
      assert.equal(response.headers.get('Content-Range'), `bytes ${start}-${end}/100`);
      assert.deepEqual(await bytes(response), [...file.slice(start, end + 1)]);
    }
  }
});

test('the whole file is sent without a usable range', async () => {
  for (const headers of [{}, { Range: 'bytes=5-2' }, { Range: 'bytes=0-1,4-5' }, { Range: 'bytes=0-1', 'If-Range': '"old"' }]) {
    const response = await ask(headers);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('Accept-Ranges'), 'bytes');
    assert.equal((await bytes(response)).length, 100);
  }
});

test('a range outside the file is refused and a missing file is not cached', async () => {
  const outside = await ask({ Range: 'bytes=100-' });
  assert.equal(outside.status, 416);
  assert.equal(outside.headers.get('Content-Range'), 'bytes */100');
  const missing = await ask({ Range: 'bytes=0-1' }, async () => new Response(null, { status: 404 }));
  assert.equal(missing.status, 404);
  assert.equal(missing.headers.get('Cache-Control'), 'no-store');
});
