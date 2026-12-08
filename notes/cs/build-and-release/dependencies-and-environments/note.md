---
title: "Dependencies and Environments"
sources: [missing26-6, missing20-8]
requires: [cs/shell/environment-variables]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 6 "Packaging and shipping code", 2020 Lecture 8: dependencies, virtual environments); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-dependency to cpt-dependency, def-dependency-conflict to cpt-dependency-conflict, exm-numpy-conflict to ses-venv-demo, def-virtual-environment to cpt-virtual-environment. -->

Getting code to work is hard; getting the same code to run on someone else's machine is often harder. Programs build on libraries that are not part of the language, and every such library is an assumption about the machine the program will run on.

## Concepts

::: {#cpt-dependency .concept name="Dependency and package manager"}

A *dependency* of a program is a library (or program, or system package) it needs in order to run. A *package manager* (`pip` or `uv` for Python, `npm`, `cargo`, `apt`, Homebrew) installs packages from a *package repository* (PyPI, the npm registry, the Ubuntu archive). Installing a package means: find it in the repository, choose an artifact that fits the platform, *resolve* its dependencies, the dependencies of those, and so on (its *transitive* dependencies), then download and unpack everything into place. `pip install requests`, for instance, also installs `certifi`, `charset-normalizer`, `idna` and `urllib3` before `requests`.

:::

::: {#cpt-dependency-conflict .concept name="Dependency conflict"}

Each package states a *version constraint* for each of its dependencies (@cmd-version-constraint). A set of packages is installable together only if, for every shared dependency, some version satisfies all constraints on it at once. When none does, the packages *conflict*; a project caught in many such conflicts is said to be in *dependency hell*.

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


::: {#cpt-virtual-environment .concept name="Virtual environment"}

A *virtual environment* is a directory holding its own copy (or link) of the language runtime and its own set of installed packages. *Activating* it puts its `bin` directory first in `PATH` (@cpt-path-lookup), so `python` and `pip` now mean the environment's programs and packages install into it; `deactivate` restores the old `PATH`.

:::

One environment per project keeps the projects' dependencies apart, so two projects needing incompatible versions of a library no longer conflict, and the operating system's own Python installation, which system tools may rely on, stays untouched. Environments can also hold different versions of the language itself (`uv venv --python 3.12`), for testing a project against several versions.

## Commands

::: {#cmd-venv .command name="python3 -m venv"}

`python3 -m venv <dir>` creates a virtual environment in `dir`; `source <dir>/bin/activate` activates it (@cpt-virtual-environment) and `deactivate` leaves it. `uv venv` does the same faster.

:::

::: {#cmd-pip .command name="pip"}

`pip install <package>[<constraint>]` installs a package with its transitive dependencies into the active environment (@cpt-dependency).

`pip list`
: the installed packages and versions

`pip freeze`
: the same as lines `name==version`, the input of `pip install -r requirements.txt`

`pip install -r <file>`
: install everything listed in a file

`uv pip install ...`
: the same interface in `uv`, which is much faster

:::

At the extreme, a project can *vendor* its dependencies: copy their source into its own repository. It then controls every change, at the cost of applying every upstream fix by hand. In the other direction, dependencies beyond what a language's package manager handles, such as compilers, system libraries or GPU drivers, call for containers (@sec-cs-build-and-release-packaging-and-containers).

## Walkthrough

::: {#ses-venv-demo .session name="An environment of its own, and constraints that cannot all hold"}

Before activation `python3` is the interpreter on the `PATH`; after it, `python` is the environment's own, found first, and the environment contains only `pip`:

```
$ which python3
/opt/anaconda3/bin/python3
$ python3 -m venv venv
$ source venv/bin/activate
$ which python
/private/tmp/demo/v/venv/bin/python
$ pip list 2>/dev/null | head -4
Package Version
------- -------
pip     25.2
$ echo $PATH | cut -c1-40
/private/tmp/demo/v/venv/bin:/opt/anacon
$ deactivate; which python3
/opt/anaconda3/bin/python3
```

Now the constraints. One package requires `numpy>=1.16.0,<1.19.0` and another `numpy>=1.16.5`; the intersection of the two ranges is $[1.16.5, 1.19.0)$. A third package requiring `numpy>=1.19` has an empty intersection with it, so no version satisfies all three (@cpt-dependency-conflict). The `packaging` library, which `pip` uses, filters candidate versions by the combined constraint:

```
$ python3 -c "from packaging.specifiers import SpecifierSet as S; c=['1.16.0','1.16.5','1.18.9','1.19.0','1.20.0']; ab=S('>=1.16.0,<1.19.0')&S('>=1.16.5'); print(list(ab.filter(c))); print(list((ab&S('>=1.19')).filter(c)))"
['1.16.5', '1.18.9']
[]
```

:::

## Pitfalls

::: {#pit-venv-wrong-active .pitfall name="Installing into the wrong environment"}

`pip install` goes to the active environment, or to the system interpreter if none is active. Check `which python` first; `python3 -m pip` makes sure that `pip` belongs to the interpreter.

:::

::: {#pit-venv-commit .pitfall name="Committing the environment"}

The environment directory is large and tied to one machine. Keep it out of version control (@sec-cs-version-control-staging-and-commits) and record the dependencies in `pyproject.toml` or `requirements.txt` instead.

:::

::: {#pit-venv-moved .pitfall name="Moving an environment"}

Scripts inside it contain absolute paths. Create a new one instead of copying or renaming the directory.

:::

::: {.callout-note collapse="true" title="Optional: other ecosystems"}

`npm install` keeps packages in the project directory `node_modules`, and `cargo` in a shared cache with a per-project lock file, so JavaScript and Rust projects rarely need a separate environment tool (@sec-cs-build-and-release-semantic-versioning).

:::
