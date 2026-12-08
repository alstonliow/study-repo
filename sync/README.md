# Progress sync and online review

A Cloudflare Worker in front of one D1 table, `progress`, that keeps the
website's progress marks (`site/_assets/progress.html`) in step across devices.
It also runs the online review (`src/review.js`, `site/_assets/review.html`,
SPEC §6.2 item 7): from the website the owner marks a draft solution reviewed,
edits a solution, or sets a note's `status`, and the Worker commits that one
change to `main` through the GitHub Contents API. It is the repository's only
automated committer.
It has one owner: every request needs the sync key (`Authorization: Bearer
<key>`), and browsers are let in only from `ALLOWED_ORIGINS` in
`cloudflare.config.ts`. The Worker creates the table itself on first use.

| Request | Body |
|---|---|
| `GET /progress` | answers `{ "rows": [{ "item", "state", "t" }] }` |
| `POST /progress` | `{ "rows": [{ "item", "state", "t" }] }`, at most 500 rows; a row replaces the stored mark only when its `t` (ms since the epoch) is newer |
| `GET /review/auth` | `{ "ok": true }` when the key is right (the page shows the review buttons only then) |
| `GET /review/block?file=notes/…/solution.md&for=prob-…` | `{ "body", "draft", "sha" }`: the solution's Markdown and the file's blob sha |
| `GET /review/block?file=notes/…/note.md` | `{ "status", "sha" }` |
| `POST /review` | `{ "file", "sha", "for", "body"?, "reviewed"?: true }` or `{ "file", "sha", "status": "draft" \| "done" }`; answers `{ "ok", "commit" }` |

The review edits text only: the one solution block named by `for` (its
`status="draft"` attribute and its body) or the front-matter `status` line. It
refuses a change to any other line, a body whose `:::` fences do not balance or
that holds a `solution`/`problem` block, a changed id, and a file whose sha is
no longer the one the page read (409). Commits are titled `docs(review): <id> …`.
CI's `make check` checks every push before the site deploys. **After reviewing
online, run `git pull` before committing locally.**

## Set up (once)

Run these in `sync/`, signed in to Cloudflare (`npx cf auth whoami`). The
project uses its own `cf` (`npx cf`), a newer one than a global install may be.

1. `npm install`
2. Make a sync key and keep it in a password manager:
   `openssl rand -base64 32 | tr -d '/+=' > .sync-key`
3. Deploy with the key as the `SYNC_TOKEN` secret. The first deploy also
   creates the D1 database `study-progress`:
   `printf '{"SYNC_TOKEN":"%s"}' "$(cat .sync-key)" > secrets.json`,
   then `npx cf deploy --secrets-file secrets.json`, then delete
   `secrets.json` and `.sync-key`. Since the online review, a deploy also
   needs `GITHUB_TOKEN`: deploy as in "Online review token" below.
4. Put the Worker's address (`https://study-progress-sync.<account>.workers.dev`,
   printed by the deploy) in `SYNC_URL` in `site/_assets/progress.html`.
5. On each device, choose "Sync progress" at the bottom of the sidebar and
   enter the key.

To change the key, deploy again with a new `secrets.json`; every browser then
asks for the new key.

## Online review token (once)

1. On GitHub: Settings → Developer settings → Fine-grained tokens → Generate.
   Resource owner: your account; Repository access: only `study-repo`;
   Repository permissions: Contents **Read and write** (Metadata read-only is
   added by GitHub); nothing else. Pick an expiry and note it.
2. Deploy with both secrets, typed at hidden prompts so no file holds them:
   `read -rs SYNC_TOKEN && export SYNC_TOKEN` (the sync key),
   `read -rs GITHUB_TOKEN && export GITHUB_TOKEN` (the new token),
   `printf 'SYNC_TOKEN=\nGITHUB_TOKEN=\n' > secrets.env`,
   `npx cf deploy --secrets-file secrets.env` (values from the environment
   override the empty file), then `rm secrets.env` and
   `unset SYNC_TOKEN GITHUB_TOKEN`.
3. When the token expires, make a new one and repeat step 2.

## Develop

Put `SYNC_TOKEN=dev` in `.dev.vars`, then `npx cf dev --port 8788`. The local
database lives under `~/.config/cloudflare/state`. In `cf dev` (mode
`development`) the review is a dry run: it reads files from
`npm run mock-github` (this working tree, on port 8790), answers with the
changed lines instead of committing, and has no GitHub token. `npm test` runs
the review's tests.
