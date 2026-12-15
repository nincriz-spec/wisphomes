// Runs the live site on Cloudflare: /api goes to the database, everything else is the website.
import { handle } from "../server/api.js";
import { useSettings } from "../server/db.js";

export default {
  async fetch(request, env) {
    if (!new URL(request.url).pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    useSettings(env);
    return handle(request);
  },
};
