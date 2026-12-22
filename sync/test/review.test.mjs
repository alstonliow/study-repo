// Tests of the online review (src/review.js and its route in src/index.js): `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { editSolution, editNoteStatus, readSolution, readNoteStatus, checkBody, handleReview } from "../src/review.js";
import worker from "../src/index.js";

const SOL = `<!-- a comment -->

::: {.solution for="prob-a-01" status="draft"}
1. First step.

::: {.proof}
Inner proof.
:::

2. Done.
:::

::: {.solution for="prob-a-02"}
Reviewed already.
:::
`;

const NOTE = `---
title: A note
sources: [x-1.1]
requires: []
status: draft
---

Body with
status: draft
`;

test("reviewed removes only the draft attribute", () => {
  const { text, what } = editSolution(SOL, "prob-a-01", { reviewed: true });
  assert.equal(what, "reviewed");
  assert.equal(text, SOL.replace(' status="draft"', ""));
});

test("reading a block gives its raw body", () => {
  const r = readSolution(SOL, "prob-a-01");
  assert.equal(r.draft, true);
  assert.equal(r.body, "1. First step.\n\n::: {.proof}\nInner proof.\n:::\n\n2. Done.");
  assert.equal(readSolution(SOL, "prob-a-02").draft, false);
});

test("editing a body changes only that block", () => {
  const { text, what } = editSolution(SOL, "prob-a-02", { body: "New text,\r\nline two.\n\n" });
  assert.equal(what, "solution edited");
  assert.equal(text, SOL.replace("Reviewed already.", "New text,\nline two."));
  const both = editSolution(SOL, "prob-a-01", { body: "1. Only.", reviewed: true });
  assert.equal(both.what, "solution edited and reviewed");
  assert.ok(both.text.startsWith('<!-- a comment -->\n\n::: {.solution for="prob-a-01"}\n1. Only.\n:::\n\n::: {.solution for="prob-a-02"}'));
});

test("bad bodies are refused", () => {
  const no = (body, re) => assert.throws(() => editSolution(SOL, "prob-a-02", { body }), re);
  no(":::\nescape", /unbalanced/);
  no("::: {.proof}\nopen", /unbalanced/);
  no("x\n:::\n\n::: {.solution for=\"prob-a-01\"}\ny", /unbalanced|solution/);
  no("::: {.problem}\nx\n:::", /problem/);
  no("```python\nx = 1", /code fence/);
  no("$$x = 1", /\$\$/);
  no("a <!-- b", /comment/);
  assert.equal(checkBody("```text\n:::\n$$\n```\n$$x$$ costs \\$5", ""), "```text\n:::\n$$\n```\n$$x$$ costs \\$5");
  no("::: {#lem-new .lemma}\nx\n:::", /ids/);
  no("   \n", /empty/);
  no("a\u0007b", /control/);
  no("x".repeat(70000), /too long/);
  assert.throws(() => checkBody("::: {.proof}\n:::", "::: {#thm-x .theorem}\n:::"), /ids/);
});

test("unknown, duplicate and reviewed targets are refused", () => {
  assert.throws(() => editSolution(SOL, "prob-a-09", { reviewed: true }), /no such/);
  assert.throws(() => editSolution(SOL + SOL, "prob-a-01", { reviewed: true }), /not unique/);
  assert.throws(() => editSolution(SOL, "prob-a-02", { reviewed: true }), /already/);
  assert.throws(() => editSolution(SOL, "prob-a-02", {}), /nothing/);
  assert.throws(() => editSolution(SOL, "prob-a-02", { body: "Reviewed already." }), /nothing changed/);
});

test("nested solution-looking text does not match", () => {
  const t = '::: {.hint}\n::: {.solution for="prob-a-01" status="draft"}\nx\n:::\n:::\n';
  assert.throws(() => editSolution(t, "prob-a-01", { reviewed: true }), /no such/);
});

test("note status: only the front-matter line", () => {
  assert.equal(readNoteStatus(NOTE), "draft");
  const { text, what } = editNoteStatus(NOTE, "done");
  assert.equal(what, "status done");
  assert.equal(text, NOTE.replace("status: draft\n---", "status: done\n---"));
  assert.throws(() => editNoteStatus(NOTE, "draft"), /nothing changed/);
  assert.throws(() => editNoteStatus(NOTE, "waiting"), /draft or done/);
  assert.throws(() => editNoteStatus("no front\n", "done"), /front matter/);
  assert.equal(editNoteStatus(NOTE.replace("status: draft", "status: draft  # owner"), "done").text,
               NOTE.replace("status: draft\n---", "status: done  # owner\n---"));
});

// ---- the request handler against a fake GitHub
const blobSha = t => createHash("sha1").update(`blob ${Buffer.byteLength(t)}\0`).update(t).digest("hex");
function fakeGitHub(files) {
  const puts = [];
  globalThis.fetch = async (url, init = {}) => {
    const m = String(url).match(/^https:\/\/gh\.test\/repos\/o\/r\/contents\/([^?]+)/);
    const path = m && m[1];
    if (!path || !(path in files)) return new Response("{}", { status: 404 });
    if ((init.method || "GET") === "GET") {
      return Response.json({ type: "file", encoding: "base64", sha: blobSha(files[path]),
        content: Buffer.from(files[path]).toString("base64").replace(/(.{60})/g, "$1\n") });
    }
    const body = JSON.parse(init.body);
    if (body.sha !== blobSha(files[path])) return new Response("{}", { status: 409 });
    files[path] = Buffer.from(body.content, "base64").toString("utf8");
    puts.push({ path, message: body.message, branch: body.branch, auth: init.headers.Authorization });
    return Response.json({ commit: { sha: "c".repeat(40) } });
  };
  return puts;
}
const ENV = { GITHUB_API: "https://gh.test", GITHUB_REPO: "o/r", GITHUB_BRANCH: "main", GITHUB_TOKEN: "tok" };
const S = "notes/t/a/solution.md", N = "notes/t/a/note.md";
const get = (q, env = ENV) => handleReview(new Request("https://w.test/review/block?" + new URLSearchParams(q)), env);
const post = (b, env = ENV) => handleReview(new Request("https://w.test/review", { method: "POST", body: JSON.stringify(b) }), env);

test("read, then commit with the file sha", async () => {
  const files = { [S]: SOL, [N]: NOTE };
  const puts = fakeGitHub(files);
  const r = await get({ file: S, for: "prob-a-01" });
  assert.equal(r.draft, true);
  assert.equal(r.sha, blobSha(SOL));
  const w = await post({ file: S, for: "prob-a-01", sha: r.sha, reviewed: true });
  assert.deepEqual(w, { ok: true, commit: "c".repeat(40) });
  assert.deepEqual(puts, [{ path: S, message: "docs(review): prob-a-01 reviewed", branch: "main", auth: "Bearer tok" }]);
  assert.equal(files[S], SOL.replace(' status="draft"', ""));
  // the page's sha is now stale
  await assert.rejects(post({ file: S, for: "prob-a-01", sha: r.sha, body: "x" }), e => e.status === 409);
  const n = await get({ file: N });
  assert.equal(n.status, "draft");
  await post({ file: N, sha: n.sha, status: "done" });
  assert.equal(puts[1].message, "docs(review): t/a status done");
});

test("dry run commits nothing", async () => {
  const files = { [S]: SOL };
  const puts = fakeGitHub(files);
  const env = { ...ENV, GITHUB_TOKEN: "", REVIEW_DRY_RUN: "1" };
  const r = await get({ file: S, for: "prob-a-02" }, env);
  const w = await post({ file: S, for: "prob-a-02", sha: r.sha, body: "Better." }, env);
  assert.equal(w.dryRun, true);
  assert.equal(w.message, "docs(review): prob-a-02 solution edited");
  assert.equal(w.before, "Reviewed already.");
  assert.equal(w.after, "Better.");
  assert.equal(puts.length, 0);
  assert.equal(files[S], SOL);
});

test("bad requests", async () => {
  fakeGitHub({ [S]: SOL });
  const bad = async (p, status) => assert.rejects(p, e => e.status === status);
  await bad(get({ file: "notes/../x/solution.md", for: "prob-a-01" }), 400);
  await bad(get({ file: "notes/t/a/exercise.md", for: "prob-a-01" }), 400);
  await bad(get({ file: "private/t/solution.md", for: "prob-a-01" }), 400);
  await bad(get({ file: S, for: "prob a" }), 400);
  await bad(get({ file: "notes/t/b/solution.md", for: "prob-a-01" }), 404);
  await bad(post({ file: S, for: "prob-a-01", sha: "x", reviewed: true }), 400);
  await bad(post({ file: S, for: "prob-a-01", sha: "a".repeat(40), reviewed: true }), 409);
  await bad(get({ file: S, for: "prob-a-01" }, { ...ENV, GITHUB_TOKEN: "" }), 503);
});

test("the Worker routes /review behind the sync key", async () => {
  crypto.subtle.timingSafeEqual ||= (a, b) => Buffer.from(a).equals(Buffer.from(b));
  const env = { ...ENV, SYNC_TOKEN: "key", ALLOWED_ORIGINS: "https://site.test" };
  const call = (path, key, init = {}) => worker.fetch(new Request("https://w.test" + path,
    { ...init, headers: { Origin: "https://site.test", ...(key ? { Authorization: "Bearer " + key } : {}) } }), env);
  assert.equal((await call("/review/auth", "wrong")).status, 401);
  assert.equal((await call("/review/auth", "key")).status, 200);
  assert.equal((await call("/reviewx", "key")).status, 404);
  fakeGitHub({ [S]: SOL });
  const r = await call("/review/block?file=" + S + "&for=prob-a-09", "key");
  assert.equal(r.status, 404);
  assert.deepEqual(await r.json(), { error: "no such solution" });
  assert.equal(r.headers.get("Access-Control-Allow-Origin"), "https://site.test");
});
