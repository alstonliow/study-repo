// Progress sync and online review for the website: a Worker in front of one D1 table (README.md).
// `cf dev` runs in mode "development": the review then reads a local stand-in for
// GitHub (test/mock-github.mjs) and commits nothing (dry run, no token).
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.js" with { type: "cf-worker" };

export default defineConfig(({ mode }) => {
  const dev = mode === "development";
  return {
    worker: {
      name: "study-progress-sync",
      compatibilityDate: "2026-12-01",
      entrypoint,
      env: {
        DB: bindings.d1({ name: "study-progress" }),   // created by the first `cf deploy`
        ALLOWED_ORIGINS: bindings.text("https://alstonliow.github.io,http://localhost:4321" + (dev ? ",http://localhost:4323" : "")),
        SYNC_TOKEN: bindings.secret(),
        // online review (src/review.js): commits to this repository through the GitHub Contents API
        GITHUB_REPO: bindings.text("alstonliow/study-repo"),
        GITHUB_BRANCH: bindings.text("main"),
        GITHUB_TOKEN: dev ? undefined : bindings.secret(),   // fine-grained, contents:write on GITHUB_REPO only; set by the owner
        GITHUB_API: bindings.text(dev ? "http://localhost:8790" : "https://api.github.com"),
        REVIEW_DRY_RUN: bindings.text(dev ? "1" : "0"),     // 1: answer with the change, commit nothing
      },
    },
  };
});
