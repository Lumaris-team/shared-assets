import { logError, errMsg } from "./log.js";

export default {
  async fetch(request, env) {
    try {
      return await env.ASSETS.fetch(request);
    } catch (e) {
      logError("assets.fetch.failed", { path: new URL(request.url).pathname, error: errMsg(e) });
      return new Response(null, { status: 503, headers: { "Cache-Control": "no-store" } });
    }
  }
};
