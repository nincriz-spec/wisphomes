import { handle } from "./api.js";

// Lets "npm run dev" answer /api requests, the same way Cloudflare does when live.
export function devApi() {
  return {
    name: "dev-api",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url.startsWith("/api/")) return next();
        try {
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const hasBody = !["GET", "HEAD"].includes(req.method);
          const reply = await handle(new Request(`http://localhost${req.url}`, {
            method: req.method,
            body: hasBody ? Buffer.concat(chunks) : undefined,
          }));
          res.statusCode = reply.status;
          reply.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(await reply.text());
        } catch (err) {
          next(err);
        }
      });
    },
  };
}
