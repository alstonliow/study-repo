// Progress sync for the website: a Worker in front of one D1 table (README.md).
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.js" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "study-progress-sync",
    compatibilityDate: "2026-12-01",
    entrypoint,
    env: {
      DB: bindings.d1({ name: "study-progress" }),   // created by the first `cf deploy`
      ALLOWED_ORIGINS: bindings.text("https://alstonliow.github.io,http://localhost:4321"),
      SYNC_TOKEN: bindings.secret(),
    },
  },
});
