# Progress sync

A Cloudflare Worker in front of one D1 table, `progress`, that keeps the
website's progress marks (`site/_assets/progress.html`) in step across devices.
It has one owner: every request needs the sync key (`Authorization: Bearer
<key>`), and browsers are let in only from `ALLOWED_ORIGINS` in
`cloudflare.config.ts`. The Worker creates the table itself on first use.

| Request | Body |
|---|---|
| `GET /progress` | answers `{ "rows": [{ "item", "state", "t" }] }` |
| `POST /progress` | `{ "rows": [{ "item", "state", "t" }] }`, at most 500 rows; a row replaces the stored mark only when its `t` (ms since the epoch) is newer |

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
   `secrets.json` and `.sync-key`.
4. Put the Worker's address (`https://study-progress-sync.<account>.workers.dev`,
   printed by the deploy) in `SYNC_URL` in `site/_assets/progress.html`.
5. On each device, choose "Sync progress" at the bottom of the sidebar and
   enter the key.

To change the key, deploy again with a new `secrets.json`; every browser then
asks for the new key.

## Develop

Put `SYNC_TOKEN=dev` in `.dev.vars`, then `npx cf dev --port 8788`. The local
database lives under `~/.config/cloudflare/state`.
