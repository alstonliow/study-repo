// Progress sync: the website's progress marks in one D1 table, for one owner.
//   GET  /progress  -> { rows: [{ item, state, t }] }
//   POST /progress  <- { rows: [{ item, state, t }] }   (t: ms since the epoch)
// A posted mark replaces the stored one only when it is newer.
// Every request needs "Authorization: Bearer <SYNC_TOKEN>"; browsers are let in
// only from ALLOWED_ORIGINS (comma-separated).
// /review and /review/* are the online review (review.js, SPEC §6.2 item 7).

import { handleReview, ReviewError } from "./review.js";

const STATES = new Set(["new", "learned", "reviewing", "mastered"]);
const ITEM = /^[^\x00-\x1f\x7f]{1,300}$/;   // ids are bound, never spliced into SQL
const MAX_ROWS = 500;     // per POST; the page sends smaller chunks
const PER_INSERT = 30;    // 3 bound values per row, D1 allows 100 per statement

// One row per item: a knowledge point id (math/discrete/counting/derangements) or
// a problem id (prob-counting-03); updated_at is ms since the epoch.
const SCHEMA = `CREATE TABLE IF NOT EXISTS progress (
  item       TEXT    PRIMARY KEY,
  state      TEXT    NOT NULL CHECK (state IN ('new', 'learned', 'reviewing', 'mastered')),
  updated_at INTEGER NOT NULL
)`;
let ready = null;   // the table is created once per Worker instance

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request, env);
    if (!cors) return new Response(null, { status: 403 });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    const reply = (body, status = 200) => Response.json(body, { status, headers: cors });

    const path = new URL(request.url).pathname;
    if (path !== "/progress" && path !== "/review" && !path.startsWith("/review/")) return reply({ error: "not found" }, 404);
    if (!(await authorised(request, env))) return reply({ error: "unauthorised" }, 401);
    if (path !== "/progress") {
      try { return reply(await handleReview(request, env)); }
      catch (e) {
        if (e instanceof ReviewError) return reply({ error: e.message }, e.status);
        console.error("review failed:", e);
        return reply({ error: "review failed" }, 500);
      }
    }
    ready ||= env.DB.prepare(SCHEMA).run().catch(e => { ready = null; throw e; });
    await ready;

    if (request.method === "GET") {
      const { results } = await env.DB.prepare("SELECT item, state, updated_at AS t FROM progress").all();
      return reply({ rows: results });
    }
    if (request.method === "POST") {
      let rows;
      try { rows = (await request.json()).rows; } catch { return reply({ error: "bad json" }, 400); }
      const bad = check(rows);
      if (bad) return reply({ error: bad }, 400);
      const stmts = [];
      for (let i = 0; i < rows.length; i += PER_INSERT) {
        const chunk = rows.slice(i, i + PER_INSERT);
        stmts.push(env.DB.prepare(
          "INSERT INTO progress (item, state, updated_at) VALUES " +
          chunk.map(() => "(?, ?, ?)").join(", ") +
          " ON CONFLICT (item) DO UPDATE SET state = excluded.state, updated_at = excluded.updated_at" +
          " WHERE excluded.updated_at > progress.updated_at"
        ).bind(...chunk.flatMap(r => [r.item, r.state, r.t])));
      }
      if (stmts.length) await env.DB.batch(stmts);
      return reply({ ok: true, rows: rows.length });
    }
    return reply({ error: "method not allowed" }, 405);
  },
};

function check(rows) {
  if (!Array.isArray(rows)) return "rows must be a list";
  if (rows.length > MAX_ROWS) return `at most ${MAX_ROWS} rows`;
  const soon = Date.now() + 86400000;
  const seen = new Set();
  for (const r of rows) {
    if (!r || typeof r.item !== "string" || !ITEM.test(r.item)) return "bad item";
    if (seen.has(r.item)) return "duplicate item";
    seen.add(r.item);
    if (!STATES.has(r.state)) return "bad state";
    if (!Number.isSafeInteger(r.t) || r.t < 0 || r.t > soon) return "bad time";
  }
  return null;
}

// Compare SHA-256 digests in constant time, so neither length nor content leaks.
async function authorised(request, env) {
  const m = (request.headers.get("Authorization") || "").match(/^Bearer (.+)$/);
  if (!m || !env.SYNC_TOKEN) return false;
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([m[1], env.SYNC_TOKEN].map(s => crypto.subtle.digest("SHA-256", enc.encode(s))));
  return crypto.subtle.timingSafeEqual(a, b);
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin");
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
  if (origin && !allowed.includes(origin)) return null;
  const h = { "Vary": "Origin" };
  if (origin) {
    h["Access-Control-Allow-Origin"] = origin;
    h["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS";
    h["Access-Control-Allow-Headers"] = "Authorization, Content-Type";
    h["Access-Control-Max-Age"] = "86400";
  }
  return h;
}
