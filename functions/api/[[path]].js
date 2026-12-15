import { handle } from "../../server/api.js";
import { useSettings } from "../../server/db.js";

export function onRequest({ request, env }) {
  useSettings(env);
  return handle(request);
}
