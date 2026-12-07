---
title: "Dependencies and Environments"
sources: [missing26-6, missing20-8]
requires: [cs/shell/environment-variables]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 6 "Dependencies & Environments" (pip, PyPI, transitive dependencies, dependency conflicts, virtual environments, uv), with the 2020 Lecture 8 for package repositories and vendoring; in our own wording, the conflict example taken from the lecture's numbers and checked by hand. -->

Getting code to work is hard; getting the same code to run on someone else's machine is often harder. Programs build on libraries that are not part of the language, and every such library is an assumption about the machine the program will run on.

::: {#def-dependency .definition name="Dependency and package manager"}

A *dependency* of a program is a library (or program, or system package) it needs in order to run. A *package manager* (`pip` or `uv` for Python, `npm`, `cargo`, `apt`, Homebrew) installs packages from a *package repository* (PyPI, the npm registry, the Ubuntu archive). Installing a package means: find it in the repository, choose an artifact that fits the platform, *resolve* its dependencies, the dependencies of those, and so on (its *transitive* dependencies), then download and unpack everything into place.

:::

`pip install requests`, for instance, also installs `certifi`, `charset-normalizer`, `idna` and `urllib3`, the packages `requests` itself depends on, before `requests`.

::: {#def-dependency-conflict .definition name="Dependency conflict"}

Each package states a *version constraint* for each of its dependencies (@def-version-constraint). A set of packages is installable together only if, for every shared dependency, some version satisfies all constraints on it at once. When none does, the packages *conflict*; a project caught in many such conflicts is said to be in *dependency hell*.

:::

::: {#exm-numpy-conflict .example name="Intersecting constraints"}

If one package requires `numpy>=1.16.0,<1.19.0` and another `numpy>=1.16.5`, every version in

$$
[1.16.0,\ 1.19.0) \cap [1.16.5,\ \infty) = [1.16.5,\ 1.19.0)
$$

works for both. A third package requiring `numpy>=1.19` adds $[1.19, \infty)$, and the intersection with $[1.16.5, 1.19.0)$ is empty: no version of NumPy satisfies all three, so the three packages cannot share one installation.

:::

::: {#fig-dependencies-and-environments-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.4cm,y=1cm]
\draw[->] (0,0) -- (7,0) node[lab, right] {numpy version};
\foreach \v/\x in {1.16.0/0.5, 1.16.5/1.5, 1.19.0/4.0} { \draw (\x,0.1) -- (\x,-0.1) node[tick, below] {\v}; }
\draw[regionA] (0.5,0.3) rectangle (4.0,0.6); \node[tick, anchor=west] at (4.1,0.45) {package A};
\draw[regionB] (1.5,0.8) rectangle (6.8,1.1); \node[tick, anchor=west] at (6.85,0.95) {package B};
\draw[regionC] (4.0,1.3) rectangle (6.8,1.6); \node[tick, anchor=west] at (6.85,1.45) {package C};
\draw[hl] (1.5,-0.55) -- (4.0,-0.55); \node[tick] at (2.75,-0.85) {A and B: $[1.16.5, 1.19.0)$};
\end{tikzpicture}
\end{center}
```

The versions allowed by three packages: A and B overlap, but C's range starts where A's ends, so no version satisfies all three

:::

::: {#def-virtual-environment .definition name="Virtual environment"}

A *virtual environment* is a directory holding its own copy (or link) of the language runtime and its own set of installed packages. *Activating* it, `source venv/bin/activate` for Python, puts its `bin` directory first in `PATH` (@def-path-lookup), so `python` and `pip` now mean the environment's programs and packages install into it; `deactivate` restores the old `PATH`.

:::

One environment per project keeps the projects' dependencies apart, so two projects needing incompatible versions of a library no longer conflict, and the operating system's own Python installation, which system tools may rely on, stays untouched. Environments can also hold different versions of the language itself (`uv venv --python 3.12`), for testing a project against several versions. `uv` implements the same standardised interface as `pip` and is much faster.

At the extreme, a project can *vendor* its dependencies: copy their source into its own repository. It then controls every change, at the cost of applying every upstream fix by hand. In the other direction, dependencies beyond what a language's package manager handles, such as compilers, system libraries or GPU drivers, call for containers (@sec-cs-build-and-release-packaging-and-containers).
