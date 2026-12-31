import { logError, errMsg } from "./log.js";
import { serveMedia } from "./range.js";

export default {
  async fetch(request, env) {
    try {
      if (new URL(request.url).pathname.startsWith("/presentation/")) {
        return await serveMedia(request, (req) => env.ASSETS.fetch(req));
      }
      return await env.ASSETS.fetch(request);
    } catch (e) {
      logError("assets.fetch.failed", { path: new URL(request.url).pathname, error: errMsg(e) });
      return new Response(null, { status: 503, headers: { "Cache-Control": "no-store" } });
    }
  }
};
