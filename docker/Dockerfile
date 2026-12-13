# Pinned build image for the site: TeX Live (TikZ -> SVG), poppler, Node and Chrome
# (animations), Quarto, Python. One image for CI and, optionally, for local builds,
# so both give the same drawings and key frames.
#
#   docker build -t study-build -f docker/Dockerfile docker
#   docker run --rm -v "$PWD":/work -w /work study-build make anim
#
# Everything that changes output is pinned: the base image digest, TeX Live (the
# Ubuntu release's packages, frozen by the base digest), Chrome for Testing, Node,
# Quarto, and the fonts. Bump the ARGs below on purpose, then rebuild.
# The base digest is filled in when the image is first built (docker buildx imagetools
# inspect ubuntu:24.04); until then the tag is used.
ARG UBUNTU=ubuntu:24.04
FROM ${UBUNTU}

ARG NODE_MAJOR=24
ARG QUARTO_VERSION=1.11.9
# Check this version exists on chrome-for-testing before the first build.
ARG CHROME_VERSION=140.0.7339.80

ENV DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8 LC_ALL=C.UTF-8

# TeX: the same packages CI installed one by one, now with dpkg's triggers, so the
# font maps exist and pdflatex uses vector fonts. poppler gives pdftocairo/pdffonts.
# Fonts: Latin Modern for TeX; DejaVu and Liberation are what Chrome falls back to,
# listed so the fallback is the same on every machine (it sets the size of `ex`,
# and with it the size of the pseudocode maths in key frames).
# The Chrome libraries are the ones Chrome for Testing needs on Ubuntu 24.04.
RUN apt-get update && apt-get install -y --no-install-recommends \
      ca-certificates curl unzip xz-utils git make \
      python3 python3-pip python3-venv python3-yaml python3-numpy python3-pil \
      texlive-latex-base texlive-latex-recommended texlive-latex-extra \
      texlive-pictures texlive-science texlive-fonts-recommended texlive-xetex \
      fonts-lmodern lmodern poppler-utils librsvg2-bin \
      fonts-dejavu-core fonts-liberation fontconfig \
      libasound2t64 libatk-bridge2.0-0t64 libatk1.0-0t64 libcairo2 libcups2t64 libdbus-1-3 \
      libdrm2 libgbm1 libglib2.0-0t64 libnspr4 libnss3 libpango-1.0-0 libx11-6 \
      libxcb1 libxcomposite1 libxdamage1 libxext6 libxfixes3 libxkbcommon0 libxrandr2 \
    && mktexlsr && updmap-sys \
    && kpsewhich pdftex.map \
    && fc-cache -f \
    && rm -rf /var/lib/apt/lists/*

# mypy for `make test`
RUN pip3 install --no-cache-dir --break-system-packages mypy types-PyYAML

RUN curl -fsSL https://deb.nodesource.com/setup_${NODE_MAJOR}.x | bash - \
    && apt-get install -y --no-install-recommends nodejs \
    && rm -rf /var/lib/apt/lists/*

RUN curl -fsSL "https://storage.googleapis.com/chrome-for-testing-public/${CHROME_VERSION}/linux64/chrome-linux64.zip" -o /tmp/chrome.zip \
    && unzip -q /tmp/chrome.zip -d /opt && rm /tmp/chrome.zip \
    && ln -s /opt/chrome-linux64/chrome /usr/local/bin/google-chrome
ENV CHROME=/usr/local/bin/google-chrome

RUN curl -fsSL "https://github.com/quarto-dev/quarto-cli/releases/download/v${QUARTO_VERSION}/quarto-${QUARTO_VERSION}-linux-amd64.deb" -o /tmp/quarto.deb \
    && apt-get update && apt-get install -y /tmp/quarto.deb && rm /tmp/quarto.deb \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /work
