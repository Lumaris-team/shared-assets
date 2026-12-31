// Static Assets ignores the Range header, but Safari only plays a video when
// the server can send it in pieces (206). This module cuts the full response.
type Range = { start: number; end: number };

// null: no usable range, send the whole file. "invalid": outside the file.
export function parseRange(header: string | null, size: number): Range | "invalid" | null {
  const match = /^bytes=(\d*)-(\d*)$/.exec((header || "").trim());
  if (!match || (!match[1] && !match[2])) return null;
  if (!match[1]) {
    const length = Number(match[2]);
    return length && size ? { start: Math.max(0, size - length), end: size - 1 } : "invalid";
  }
  const start = Number(match[1]);
  const end = match[2] ? Number(match[2]) : size - 1;
  if (start >= size) return "invalid";
  return end < start ? null : { start, end: Math.min(end, size - 1) };
}

// Cut the stream as it goes: the file is never held in memory.
function slice(body: ReadableStream, { start, end }: Range): ReadableStream {
  let offset = 0;
  const part = body.pipeThrough(new TransformStream({
    transform(chunk: Uint8Array, controller) {
      const from = Math.max(0, start - offset);
      const to = Math.min(chunk.byteLength, end + 1 - offset);
      offset += chunk.byteLength;
      if (to > from) controller.enqueue(chunk.subarray(from, to));
      if (offset > end) controller.terminate();
    },
  }));
  if (typeof FixedLengthStream === "undefined") return part;
  // Lets Workers announce the exact Content-Length.
  const fixed = new FixedLengthStream(end - start + 1);
  part.pipeTo(fixed.writable).catch(() => { /* the visitor left */ });
  return fixed.readable;
}

export async function serveMedia(request: Request, fetchAsset: (request: Request) => Promise<Response>): Promise<Response> {
  const forwarded = new Headers(request.headers);
  forwarded.delete("Range");
  forwarded.delete("If-Range");
  const asset = await fetchAsset(new Request(request.url, { method: request.method, headers: forwarded }));

  const headers = new Headers(asset.headers);
  headers.set("Access-Control-Allow-Origin", "*");
  headers.set("Accept-Ranges", "bytes");
  // Same file names after each new film: never cache them for a year.
  // The HTML page points to the current version of its files: always check it.
  const page = headers.get("Content-Type")?.includes("text/html");
  headers.set("Cache-Control", !asset.ok && asset.status !== 304 ? "no-store" : page ? "no-cache" : "public, max-age=3600");
  const whole = () => new Response(asset.body, { status: asset.status, headers });

  const ifRange = request.headers.get("If-Range");
  if (request.method !== "GET" || asset.status !== 200 || !asset.body || !request.headers.has("Range") ||
      (ifRange && ifRange !== asset.headers.get("ETag"))) return whole();

  let body: ReadableStream = asset.body;
  let size = Number(asset.headers.get("Content-Length"));
  if (!size) {
    const bytes = await asset.arrayBuffer();
    size = bytes.byteLength;
    body = new Response(bytes).body;
  }
  const range = parseRange(request.headers.get("Range"), size);
  if (range === null) return new Response(body, { status: 200, headers });
  if (range === "invalid") {
    await body?.cancel();
    headers.delete("Content-Length");
    headers.set("Content-Range", `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${range.start}-${range.end}/${size}`);
  headers.set("Content-Length", String(range.end - range.start + 1));
  return new Response(slice(body, range), { status: 206, headers });
}
