import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { devApi } from "./server/dev.js";

export default defineConfig(({ mode }) => {
  // Give the API the TIDB_ values. They are not exposed to the browser.
  const env = loadEnv(mode, process.cwd(), "TIDB_");
  Object.assign(process.env, env);
  return { plugins: [react(), devApi()] };
});
