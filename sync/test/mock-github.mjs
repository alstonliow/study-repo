// A read-only stand-in for the GitHub Contents API, for `npm run dev` with
// REVIEW_DRY_RUN=1: it serves notes/**/{note,solution}.md from this working tree
// and refuses every write. Usage: `npm run mock-github` (port 8790), with
// GITHUB_API=http://localhost:8790 in .dev.vars (README.md).
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PORT = Number(process.env.PORT || 8790);
const FILE = /^\/repos\/[^/]+\/[^/]+\/contents\/(notes\/(?:[a-z0-9][a-z0-9-]*\/)+(?:solution|note)\.md)$/;

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const m = url.pathname.match(FILE);
  const send = (status, body) => { res.writeHead(status, { "Content-Type": "application/json" }); res.end(JSON.stringify(body)); };
  if (req.method !== "GET") return send(405, { message: "the mock is read-only" });
  if (!m) return send(404, { message: "Not Found" });
  let buf;
  try { buf = await readFile(join(ROOT, m[1])); } catch { return send(404, { message: "Not Found" }); }
  const sha = createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");
  send(200, { type: "file", encoding: "base64", path: m[1], sha, content: buf.toString("base64") });
}).listen(PORT, () => console.log(`mock GitHub on http://localhost:${PORT}`));
