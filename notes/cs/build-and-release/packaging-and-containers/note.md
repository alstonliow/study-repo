---
title: "Packaging, Containers and Configuration"
sources: [missing26-6]
requires: [cs/build-and-release/semantic-versioning]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 6 "Shipping Code" (artifacts and packaging, Python wheels, virtual machines and containers, Docker, configuration, services and orchestration, publishing); in our own wording. -->

Code that works on the developer's machine is not yet useful to anyone else: it must be turned into something others can install, and it must find on their machines the libraries, tools and settings it was written against.

::: {#def-artifact .definition name="Build artifact and package"}

A *build artifact* is the file a build produces for distribution: an executable, a library, an archive. A *package* bundles an artifact with *metadata* (name, version, dependencies with their constraints, entry points) so that a package manager can install it (@def-dependency). A *source* distribution ships the code and builds it on the user's machine; a *binary* distribution ships an already built artifact for one platform, which installs fast and needs no compiler.

:::

In Python a project describes itself in `pyproject.toml`: its name and version, its dependencies (@def-version-constraint), the commands it installs, and which *build backend* turns the source into a *wheel* (`.whl`), Python's binary package format. A wheel is a zip archive whose file name records the version, the Python version and the platform it was built for; `uv build` produces it and `uv publish` uploads it to a package repository such as PyPI.

::: {#def-container .definition name="Virtual machine and container"}

A *virtual machine* emulates a whole computer, with its own operating system kernel, on top of a *hypervisor*. A *container* instead runs as ordinary processes of the host kernel, isolated by kernel features so that it sees its own file system, process list and network. An *image* is the read-only file system and settings a container starts from; a *container* is a running (or stopped) instance of an image, and one image can run as many containers.

:::

Sharing the kernel makes containers start in well under a second and cost little memory, at the price of weaker isolation than a virtual machine and of running only programs for the host's kind of kernel. A container fixes everything above the kernel: the system libraries, the language runtime and every package, which is exactly what language-level environments (@def-virtual-environment) cannot fix.

::: {#def-dockerfile .definition name="Dockerfile and layers"}

A *Dockerfile* is a script that builds an image. It starts `FROM` a base image, and each further instruction (`RUN` a command, `COPY` files in, set `ENV` variables or the `WORKDIR`) adds one *layer*: the set of files that instruction changed. `CMD` sets the command a container runs by default. An image is the stack of its layers; when a Dockerfile is rebuilt, every layer before the first changed instruction is reused from the cache.

:::

::: {#exm-dockerfile-order .example name="Ordering a Dockerfile for the cache"}

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN pip install uv && uv sync --frozen
COPY . .
CMD ["uv", "run", "python", "-m", "myapp"]
```

The dependency files are copied and installed before the source code. Editing the code changes only the input of the second `COPY`, so a rebuild reuses the cached layers up to and including the slow install; copying everything first would reinstall all dependencies after every edit.

:::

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

::: {#def-runtime-configuration .definition name="Configuration and secrets"}

*Configuration* is whatever differs between deployments of the same code: database addresses, ports, feature switches. It is kept out of the code and passed in at run time, most simply through environment variables (@def-environment-variable) or a configuration file. *Secrets* such as passwords and API keys are configuration that must never be committed to version control, since every clone of the repository would hold them forever.

:::

A larger system runs as several containers, say a web server, a database and a cache, each a *service* that can be updated and scaled on its own. Docker Compose describes such a set in one file and starts it with one command; *orchestrators* such as Kubernetes run many containers across many machines, restarting those that fail. Finished images are published to a *registry* (Docker Hub, GitHub Container Registry) from which any machine can pull them.
