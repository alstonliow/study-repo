---
title: "Versions, Version Ranges and Lock Files"
sources: [missing26-6, missing20-8]
requires: [cs/build-and-release/dependencies-and-environments]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 6 "Releases & Versioning" and "Reproducibility" (SemVer, version specifiers, lock files, libraries versus applications, hermetic builds), with the 2020 Lecture 8 for the compatibility argument and lock files; in our own wording, with the compatibility rule stated as in the SemVer specification. -->

Libraries keep changing: bug fixes, new features, and sometimes changes that break the code using them. Following every change of every transitive dependency by reading changelogs is impossible, so version numbers are made to *carry* the most important information: whether an upgrade is safe.

::: {#def-semver .definition name="Semantic versioning"}

Under *semantic versioning* (SemVer) a release is numbered $\text{MAJOR}.\text{MINOR}.\text{PATCH}$, three non-negative integers, and a new release increments

- PATCH ($1.2.3 \to 1.2.4$) if it only fixes bugs, without changing the public interface;
- MINOR ($1.2.3 \to 1.3.0$, resetting PATCH) if it adds to the interface in a backwards-compatible way;
- MAJOR ($1.2.3 \to 2.0.0$, resetting the others) if it changes the interface incompatibly.

Versions are compared componentwise from the left (lexicographically on the triple). Major version $0$ is for initial development: anything may change at any time.

:::

::: {#prp-semver-compatible .proposition name="Which versions are safe to use"}

Suppose a project works with version $(M, m, p)$ of a library, $M \ge 1$, and the library follows SemVer. Then the project should work with every version $(M', m', p')$ such that

$$
M' = M \quad\text{and}\quad (m', p') \ge (m, p) \text{ lexicographically}.
$$

:::

::: {.proof}

1. Every release between $(M, m, p)$ and $(M, m', p')$ has the same major number, so none of them changed the interface incompatibly; each only fixed bugs or *added* to the interface.
2. Additions do not remove anything the project uses, so the interface of $(M, m', p')$ contains everything the project relied on in $(M, m, p)$.
3. A *lower* version is not covered: $(M, m-1, \cdot)$ may lack a feature added in minor release $m$ that the project uses, so $1.3.0$ is not safe for a project developed against $1.3.7$ either, as it may lack fixes the project depends on.
4. A version with $M' \neq M$ may have removed or changed what the project uses.

:::

So a dependency on version $1.3.7$ should accept $1.3.8$ and $1.6.1$ but neither $1.3.0$ nor $2.2.4$. The guarantee is only as good as the library's discipline; a "minor" release that accidentally breaks something is still possible, which is why tests run against new versions (@sec-cs-build-and-release-formatting-linting-and-ci).

::: {#def-version-constraint .definition name="Version constraints"}

A dependency is declared with a *version constraint*. In Python's notation:

| constraint | allowed versions |
|---|---|
| `requests==2.32.3` | exactly $2.32.3$ (*pinned*) |
| `click>=8.0` | $8.0$ or newer |
| `numpy>=1.24,<2.0` | from $1.24$ up to, not including, $2.0$ |
| `pandas~=2.1.0` | *compatible release*: $\ge 2.1.0$ and $< 2.2.0$ |
| `pandas~=2.1` | $\ge 2.1$ and $< 3.0$ |

`~=` keeps every component but the last fixed: `~=2.1.0` lets PATCH vary, `~=2.1` lets MINOR vary. Other ecosystems have the same ideas with other symbols, such as `^1.3.7` ($\ge 1.3.7$, $<2.0.0$) in npm and Cargo.

:::

::: {#fig-semantic-versioning-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.3cm,y=1cm]
\draw[->] (0,0) -- (8.2,0);
\foreach \v/\x in {1.2.9/0.5, 1.3.0/1.5, 1.3.7/2.5, 1.3.8/3.5, 1.6.1/4.8, 2.0.0/6.2, 2.2.4/7.4} { \draw (\x,0.1) -- (\x,-0.1) node[tick, below] {\v}; }
\draw[regionA] (2.5,0.3) rectangle (6.2,0.7); \node[tick] at (4.35,0.5) {SemVer-compatible with $1.3.7$};
\draw[regionB] (2.5,0.9) rectangle (4.1,1.3); \node[tick] at (3.3,1.1) {\texttt{\textasciitilde=1.3.7}};
\node[tick] at (6.2,1.0) {breaking};
\end{tikzpicture}
\end{center}
```

Versions safe for a project built against $1.3.7$: from $1.3.7$ up to, not including, $2.0.0$. The tighter constraint `~=1.3.7` allows only patch releases $1.3.x$, $x \ge 7$

:::

::: {#def-lock-file .definition name="Lock file"}

The package manager *resolves* the constraints of all direct and transitive dependencies to one concrete version of each package. A *lock file* (`uv.lock`, `package-lock.json`, `Cargo.lock`) records this resolution, with the hash of every artifact, so that every later installation uses exactly the same versions until someone deliberately updates the lock file.

:::

The right strictness depends on who installs the code. A *library* is installed next to other libraries, so it should accept wide version ranges, or it will conflict with them (@def-dependency-conflict). An *application* is the final consumer, so it should pin everything through a lock file, so that every developer, the tests and production all run the same versions. Tools such as Nix and Bazel go further, with *hermetic* builds in which even the compiler and system libraries are pinned. Pinning also freezes security holes in place, so projects update their locks regularly, test the update automatically, and keep a *rollback* plan: redeploy the last known good version if an upgrade breaks production. Not every project uses SemVer; *calendar versioning*, such as Ubuntu's `24.04` for April 2024, encodes the release date instead.
