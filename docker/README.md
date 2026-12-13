# Build image

`docker/Dockerfile` is the pinned toolchain for the site: TeX Live, poppler, rsvg,
fonts, Node, Chrome for Testing and Quarto. Not used by CI yet; see the plan below.

## Plan (needs the owner's go-ahead: it publishes to GHCR)

1. Add `.github/workflows/image.yml`: on changes under `docker/`, build the image and
   push it to `ghcr.io/<owner>/study-build:<hash of docker/Dockerfile>` (and `:latest`).
2. In `site.yml`, jobs `drawings`, `anim`, `visual` and `prepare` get
   `container: ghcr.io/<owner>/study-build:<tag>`. The apt cache action, the
   font-map step, `setup-node` and `setup-quarto` go. `check` stays as it is
   (it needs no TeX).
3. The Dockerfile hash goes into `tikz`'s cache key and the TOOLCHAIN salt
   when the image changes the TeX output.

Locally: `docker build -t study-build -f docker/Dockerfile docker`, then run
`make anim` or `python3 build/make_site.py` inside `docker run -v "$PWD":/work`.
