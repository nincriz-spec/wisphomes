import { connect } from "@tidbcloud/serverless";

// Locally the TIDB_ values come from .env.local. On Cloudflare they are handed over per request.
let settings = globalThis.process?.env ?? {};
export const useSettings = (values) => { settings = values; };

const read = (name) => (settings[name] ?? "").trim();

export const databaseName = () => read("TIDB_DATABASE") || "wisp_homes";
export const isConfigured = () => ["TIDB_HOST", "TIDB_USER", "TIDB_PASSWORD"].every(read);

export function db(database = databaseName()) {
  return connect({
    host: read("TIDB_HOST").replace(/:\d+$/, ""),
    username: read("TIDB_USER"),
    password: read("TIDB_PASSWORD"),
    database,
  });
}
