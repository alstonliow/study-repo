// Online review (SPEC §6.2 item 7, owner decision 2026-12-08): the only automated
// committer of the repository. It changes, through the GitHub Contents API,
//   - one solution block of a solution.md: its status="draft" attribute and its body;
//   - the front-matter `status` line of a note.md;
// and nothing else. The edits are textual (build/model.py stays the only parser of
// notes); CI's `make check` checks the result again before the site deploys.
//   GET  /review/auth                          -> { ok }
//   GET  /review/block?file=…/solution.md&for=prob-…  -> { body, draft, sha }
//   GET  /review/block?file=…/note.md          -> { status, sha }
//   POST /review { file, sha, for, body?, reviewed? }  (a solution)
//   POST /review { file, sha, status }                 (a note)
//        -> { ok, commit }, or with REVIEW_DRY_RUN=1 { ok, dryRun, message, before, after }
// Env: GITHUB_TOKEN (secret, contents:write on this repository only), GITHUB_REPO,
// GITHUB_BRANCH, GITHUB_API (tests and local development only), REVIEW_DRY_RUN.

export const FILE = /^notes\/(?:[a-z0-9][a-z0-9-]*\/)+(solution|note)\.md$/;
const PID = /^[A-Za-z0-9][A-Za-z0-9-]{0,200}$/;
const OPEN = /^(:{3,})\s*\{(.*)\}\s*$/;      // as OPEN and CLOSE in build/model.py
const CLOSE = /^(:{3,})\s*$/;
const NOTE_STATES = new Set(["draft", "done"]);
const MAX_BODY = 64 * 1024;

export class ReviewError extends Error {
  constructor(message, status = 400) { super(message); this.status = status; }
}

// ---------------------------------------------------------------- text edits
const classesOf = attrs => (attrs.replace(/[\w-]+=("[^"]*"|'[^']*')/g, "").match(/(?:^|\s)\.[\w-]+/g) || []).map(c => c.trim().slice(1));
const forOf = attrs => (attrs.match(/(?:^|\s)for="([^"]*)"/) || [])[1];

// The top-level solution block for `pid`: indices of its opening and closing fence.
export function findSolution(lines, pid) {
  const found = [];
  const stack = [];
  lines.forEach((line, i) => {
    const m = line.match(OPEN);
    if (m) { stack.push({ i, attrs: m[2] }); return; }
    if (CLOSE.test(line) && stack.length) {
      const d = stack.pop();
      if (!stack.length && classesOf(d.attrs).includes("solution") && forOf(d.attrs) === pid) found.push({ start: d.i, end: i });
    }
  });
  if (found.length !== 1) throw new ReviewError(found.length ? "solution block is not unique" : "no such solution", found.length ? 409 : 404);
  return found[0];
}

// ids a body declares (#id on a fence or an attribute) and solution targets: they must not change
function idsOf(text) {
  const out = [];
  for (const m of text.matchAll(/\{[^}\n]*\}/g)) {
    for (const id of m[0].matchAll(/(?:^\{|\s)#([\w-]+)/g)) out.push("#" + id[1]);
    const f = forOf(m[0].slice(1, -1));
    if (f !== undefined) out.push("for=" + f);
  }
  return out.sort().join(" ");
}

// A new solution body: fences balanced inside it, no problem or solution block, the same ids.
export function checkBody(body, old) {
  if (typeof body !== "string") throw new ReviewError("body must be text");
  body = body.replace(/\r\n?/g, "\n").replace(/\s+$/, "");
  if (!body.trim()) throw new ReviewError("body is empty");
  if (new TextEncoder().encode(body).length > MAX_BODY) throw new ReviewError("body too long");
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(body)) throw new ReviewError("control character in body");
  const bare = body.replace(/<!--[\s\S]*?-->/g, "");
  if (bare.includes("<!--")) throw new ReviewError("unclosed <!-- comment");
  let depth = 0, code = "", maths = 0;
  for (const line of bare.split("\n")) {             // as structure_problems in build/model.py
    const s = line.trim();
    if (code) { if (s.startsWith(code) && !s.split(code[0]).join("")) code = ""; continue; }
    const f = s.match(/^(`{3,}|~{3,})/);
    if (f) { code = f[1]; continue; }
    maths += line.replace(/\\\$/g, "").replace(/`[^`]*`/g, "").split("$$").length - 1;
    const m = line.match(OPEN);
    if (m) {
      const cls = classesOf(m[2]);
      if (cls.includes("solution") || cls.includes("problem")) throw new ReviewError("a solution holds no solution or problem block");
      depth++;
    } else if (CLOSE.test(line)) {
      if (depth === 0) throw new ReviewError("unbalanced ::: fence");
      depth--;
    }
  }
  if (depth) throw new ReviewError("unbalanced ::: fence");
  if (code) throw new ReviewError("unclosed code fence");
  if (maths % 2) throw new ReviewError("odd number of $$");
  if (idsOf(body) !== idsOf(old)) throw new ReviewError("ids in the body changed");
  return body;
}

// Replace lines [a, b) of `lines` by `repl`, and make sure nothing else moved.
function splice(lines, a, b, repl) {
  const out = [...lines.slice(0, a), ...repl, ...lines.slice(b)];
  const same = (x, y) => x.length === y.length && x.every((l, i) => l === y[i]);
  if (!same(out.slice(0, a), lines.slice(0, a)) || !same(out.slice(a + repl.length), lines.slice(b))) {
    throw new ReviewError("edit would change other lines", 500);
  }
  return out;
}

export function readSolution(text, pid) {
  const lines = text.split("\n");
  const { start, end } = findSolution(lines, pid);
  const attrs = lines[start].match(OPEN)[2];
  return { body: lines.slice(start + 1, end).join("\n"), draft: /(?:^|\s)status="draft"/.test(attrs) };
}

// -> { text, what } with what for the commit message
export function editSolution(text, pid, { body, reviewed }) {
  if (body === undefined && reviewed !== true) throw new ReviewError("nothing to change");
  if (reviewed !== undefined && reviewed !== true) throw new ReviewError("reviewed must be true");
  const lines = text.split("\n");
  const { start, end } = findSolution(lines, pid);
  const old = lines.slice(start + 1, end).join("\n");
  let open = lines[start];
  if (reviewed) {
    if (!/\sstatus="draft"/.test(open)) throw new ReviewError("solution is already reviewed", 409);
    open = open.replace(/\s+status="draft"/, "");
  }
  let inner = lines.slice(start + 1, end);
  if (body !== undefined) inner = checkBody(body, old).split("\n");
  const out = splice(lines, start, end + 1, [open, ...inner, lines[end]]).join("\n");
  if (out === text) throw new ReviewError("nothing changed");
  const what = body !== undefined ? (reviewed ? "solution edited and reviewed" : "solution edited") : "reviewed";
  return { text: out, what };
}

function frontStatus(lines) {
  if (lines[0] !== "---") throw new ReviewError("note has no front matter", 409);
  const close = lines.indexOf("---", 1);
  if (close < 0) throw new ReviewError("note has no front matter", 409);
  const at = [];
  for (let i = 1; i < close; i++) if (/^status:/.test(lines[i])) at.push(i);
  if (at.length !== 1) throw new ReviewError("front matter needs exactly one status line", 409);
  return at[0];
}

export function readNoteStatus(text) {
  const lines = text.split("\n");
  return lines[frontStatus(lines)].replace(/^status:\s*/, "").replace(/\s+#.*$/, "").trim();
}

export function editNoteStatus(text, status) {
  if (!NOTE_STATES.has(status)) throw new ReviewError("status must be draft or done");
  const lines = text.split("\n");
  const i = frontStatus(lines);
  const comment = (lines[i].match(/\s+#.*$/) || [""])[0];   // keeps a trailing comment
  const out = splice(lines, i, i + 1, [`status: ${status}${comment}`]).join("\n");
  if (out === text) throw new ReviewError("nothing changed");
  return { text: out, what: `status ${status}` };
}

// ---------------------------------------------------------------- GitHub
const b64decode = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, "")), c => c.charCodeAt(0)));
function b64encode(text) {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

function github(env) {
  const api = (env.GITHUB_API || "https://api.github.com").replace(/\/+$/, "");
  const repo = env.GITHUB_REPO || "alstonliow/study-repo";
  const branch = env.GITHUB_BRANCH || "main";
  const headers = {
    "Accept": "application/vnd.github+json",
    "User-Agent": "study-review-worker",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (env.GITHUB_TOKEN) headers.Authorization = "Bearer " + env.GITHUB_TOKEN;
  const url = path => `${api}/repos/${repo}/contents/${path}`;
  return {
    async get(path) {
      const r = await fetch(url(path) + "?ref=" + encodeURIComponent(branch), { headers });
      if (r.status === 404) throw new ReviewError("no such file", 404);
      if (!r.ok) throw new ReviewError("GitHub read failed: " + r.status, 502);
      const j = await r.json();
      if (j.type !== "file" || typeof j.content !== "string" || j.encoding !== "base64") throw new ReviewError("not a readable file", 502);
      return { text: b64decode(j.content), sha: j.sha };
    },
    async put(path, text, sha, message) {
      const r = await fetch(url(path), {
        method: "PUT", headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({ message, content: b64encode(text), sha, branch }),
      });
      if (r.status === 409 || r.status === 422) throw new ReviewError("file changed", 409);
      if (!r.ok) throw new ReviewError("GitHub write failed: " + r.status, 502);
      const j = await r.json();
      return j.commit && j.commit.sha;
    },
  };
}

// ---------------------------------------------------------------- requests
function target(file, pid) {
  if (typeof file !== "string" || !FILE.test(file)) throw new ReviewError("bad file");
  const kind = file.endsWith("/solution.md") ? "solution" : "note";
  if (kind === "solution" && (typeof pid !== "string" || !PID.test(pid))) throw new ReviewError("bad for");
  return kind;
}

// Answers a /review request (the caller has checked the sync key).
export async function handleReview(request, env) {
  const path = new URL(request.url).pathname;
  const dry = env.REVIEW_DRY_RUN === "1";
  if (path === "/review/auth" && request.method === "GET") return { ok: true };
  if (!env.GITHUB_TOKEN && !dry) throw new ReviewError("review is not set up", 503);
  const gh = github(env);

  if (path === "/review/block" && request.method === "GET") {
    const q = new URL(request.url).searchParams;
    const file = q.get("file");
    const kind = target(file, q.get("for"));
    const { text, sha } = await gh.get(file);
    return kind === "solution" ? { ...readSolution(text, q.get("for")), sha } : { status: readNoteStatus(text), sha };
  }

  if (path === "/review" && request.method === "POST") {
    let req;
    try { req = await request.json(); } catch { throw new ReviewError("bad json"); }
    if (!req || typeof req !== "object") throw new ReviewError("bad json");
    const kind = target(req.file, req.for);
    if (typeof req.sha !== "string" || !/^[0-9a-f]{40}$/.test(req.sha)) throw new ReviewError("bad sha");
    const { text, sha } = await gh.get(req.file);
    if (sha !== req.sha) throw new ReviewError("file changed", 409);
    const edit = kind === "solution"
      ? editSolution(text, req.for, { body: req.body, reviewed: req.reviewed })
      : editNoteStatus(text, req.status);
    const id = kind === "solution" ? req.for : req.file.slice("notes/".length, -"/note.md".length);
    const message = `docs(review): ${id} ${edit.what}`;
    if (dry) return { ok: true, dryRun: true, message, ...changed(text, edit.text) };
    const commit = await gh.put(req.file, edit.text, sha, message);
    return { ok: true, commit };
  }
  throw new ReviewError("not found", 404);
}

// the changed lines, for a dry run
function changed(a, b) {
  const x = a.split("\n"), y = b.split("\n");
  let i = 0;
  while (i < x.length && i < y.length && x[i] === y[i]) i++;
  let j = 0;
  while (j < x.length - i && j < y.length - i && x[x.length - 1 - j] === y[y.length - 1 - j]) j++;
  return { line: i + 1, before: x.slice(i, x.length - j).join("\n"), after: y.slice(i, y.length - j).join("\n") };
}
