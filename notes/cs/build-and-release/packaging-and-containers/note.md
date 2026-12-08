---
title: "Packaging, Containers and Configuration"
sources: [missing26-6]
requires: [cs/build-and-release/semantic-versioning]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 6 "Packaging and shipping code": packages, containers, configuration); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-artifact to cpt-artifact, def-container to cpt-container, def-dockerfile to cmd-dockerfile, exm-dockerfile-order to pit-dockerfile-order, def-runtime-configuration to cpt-runtime-configuration. The session ses-wheel-demo is real output of `pip wheel` with setuptools (Python 3 from Anaconda on macOS). TODO: a container session; Docker is not installed on the machine that ran the sessions. -->

Code that works on the developer's machine is not yet useful to anyone else: it must be turned into something others can install, and it must find on their machines the libraries, tools and settings it was written against.

## Concepts

::: {#cpt-artifact .concept name="Build artifact and package"}

A *build artifact* is the file a build produces for distribution: an executable, a library, an archive. A *package* bundles an artifact with *metadata* (name, version, dependencies with their constraints, entry points) so that a package manager can install it (@cpt-dependency). A *source* distribution ships the code and builds it on the user's machine; a *binary* distribution ships an already built artifact for one platform, which installs fast and needs no compiler.

:::

In Python a project describes itself in `pyproject.toml`: its name and version, its dependencies (@cmd-version-constraint), the commands it installs, and which *build backend* turns the source into a *wheel* (`.whl`), Python's binary package format. A wheel is a zip archive whose file name records the version, the Python version and the platform it was built for.

::: {#cpt-container .concept name="Virtual machine and container"}

A *virtual machine* emulates a whole computer, with its own operating system kernel, on top of a *hypervisor*. A *container* instead runs as ordinary processes of the host kernel, isolated by kernel features so that it sees its own file system, process list and network. An *image* is the read-only file system and settings a container starts from; a *container* is a running (or stopped) instance of an image, and one image can run as many containers.

:::

Sharing the kernel makes containers start in well under a second and cost little memory, at the price of weaker isolation than a virtual machine and of running only programs for the host's kind of kernel. A container fixes everything above the kernel: the system libraries, the language runtime and every package, which is exactly what language-level environments (@cpt-virtual-environment) cannot fix.

::: {#fig-packaging-and-containers-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=0.75cm]
\node[box, anchor=west, text width=5.2cm] (l1) at (0,0) {\texttt{FROM python:3.12-slim}};
\node[box, anchor=west, text width=5.2cm] (l2) at (0,1) {\texttt{COPY pyproject.toml uv.lock}};
\node[box, anchor=west, text width=5.2cm] (l3) at (0,2) {\texttt{RUN uv sync} (slow)};
\node[hl box, anchor=west, text width=5.2cm] (l4) at (0,3) {\texttt{COPY . .}};
\node[tick, anchor=west] at (6.3,1) {reused from cache};
\draw[emph, decorate, decoration={brace, amplitude=4pt}] (6.1,2.3) -- (6.1,-0.3);
\node[tick, anchor=west] at (6.3,3) {rebuilt after a code edit};
\end{tikzpicture}
\end{center}
```

An image as a stack of layers, one per instruction. After a source edit only the layers from the first changed instruction upwards are rebuilt

:::


::: {#cpt-runtime-configuration .concept name="Configuration and secrets"}

*Configuration* is whatever differs between deployments of the same code: database addresses, ports, feature switches. It is kept out of the code and passed in at run time, most simply through environment variables (@cpt-environment-variable) or a configuration file. *Secrets* such as passwords and API keys are configuration that must never be committed to version control, since every clone of the repository would hold them forever.

:::

## Commands

::: {#cmd-uv-build .command name="uv build, pip wheel"}

`uv build` (or `pip wheel . --no-deps -w dist`) builds the package of the current directory into `dist/`; `uv publish` uploads it to a package repository such as PyPI.

:::

::: {#cmd-dockerfile .command name="Dockerfile"}

A *Dockerfile* is a script that builds an image (@cpt-container). It starts `FROM` a base image, and each further instruction adds one *layer*: the set of files that instruction changed. An image is the stack of its layers; when a Dockerfile is rebuilt, every layer before the first changed instruction is reused from the cache.

`RUN <command>`
: run a command at build time and keep the result as a layer

`COPY <src> <dst>`
: copy files from the build directory into the image

`ENV`, `WORKDIR`
: set environment variables and the working directory

`CMD ["<prog>", ...]`
: the command a container runs by default

:::

`docker build -t <name> .` builds an image, `docker run <name>` starts a container from it, and finished images are published to a *registry* (Docker Hub, GitHub Container Registry) from which any machine can pull them. A larger system runs as several containers, say a web server, a database and a cache, each a *service* that can be updated and scaled on its own: Docker Compose describes such a set in one file, and *orchestrators* such as Kubernetes run many containers across many machines, restarting those that fail.

## Walkthrough

::: {#ses-wheel-demo .session name="Building a wheel"}

The project `myapp` declares its name, version, one dependency with a constraint and one command in `pyproject.toml` (@cpt-artifact):

```
$ cat pyproject.toml
[build-system]
requires = ["setuptools"]
build-backend = "setuptools.build_meta"

[project]
name = "myapp"
version = "1.2.3"
dependencies = ["requests>=2.31,<3"]

[project.scripts]
myapp = "myapp:main"
$ python3 -m pip wheel . --no-deps --no-build-isolation -w dist -q; ls dist
myapp-1.2.3-py3-none-any.whl
$ unzip -Z1 dist/*.whl
myapp/__init__.py
myapp-1.2.3.dist-info/METADATA
myapp-1.2.3.dist-info/WHEEL
myapp-1.2.3.dist-info/entry_points.txt
myapp-1.2.3.dist-info/top_level.txt
myapp-1.2.3.dist-info/RECORD
$ unzip -p dist/*.whl "*/METADATA" | head -6
Metadata-Version: 2.4
Name: myapp
Version: 1.2.3
Requires-Dist: requests<3,>=2.31
```

The file name `myapp-1.2.3-py3-none-any.whl` records the version, the Python version and the platform (`any`: pure Python). The wheel is a zip archive with the module and a `dist-info` directory, whose `METADATA` repeats the dependency with its constraint, which `pip` reads when it installs the package.

:::

## Pitfalls

::: {#pit-dockerfile-order .pitfall name="Ordering a Dockerfile for the cache"}

Copy the dependency files and install them before copying the source code:

```dockerfile
COPY pyproject.toml uv.lock ./
RUN pip install uv && uv sync --frozen
COPY . .
```

Editing the code then changes only the input of the second `COPY`, so a rebuild reuses the cached layers up to and including the slow install; copying everything first would reinstall all dependencies after every edit.

:::

::: {#pit-secret-in-image .pitfall name="Secrets in an image or repository"}

A key copied into an image or committed stays in every layer and clone. Pass secrets at run time (`docker run -e KEY ...`) or through a secret store.

:::

::: {#pit-container-latest-tag .pitfall name="The latest tag"}

`FROM python:latest` changes under you. Pin a version, as in `python:3.12-slim`, so that builds are repeatable (@sec-cs-build-and-release-semantic-versioning).

:::

::: {.callout-note collapse="true" title="Optional: virtual machine or container"}

A container shares the host kernel, so a Linux image does not run unchanged on a macOS kernel; Docker Desktop therefore runs a small Linux virtual machine in which the containers run.

:::
