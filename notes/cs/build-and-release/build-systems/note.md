---
title: "Build Systems and make"
sources: [missing20-8]
requires: [cs/shell/shell-scripts-and-functions]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2020), Lecture 8 "Metaprogramming: Build systems" (targets, dependencies, rules, make, pattern rules, the paper example); in our own wording, the example our own. -->

Most projects, whether they contain code or not, have a build process: a sequence of steps from inputs to outputs, such as running an experiment, plotting its results and compiling the paper that includes the plot. Doing these steps by hand is error-prone, and redoing all of them after every small change is slow; a build system automates them and redoes only what changed.

::: {#def-build-system .definition name="Build system"}

A *build system* is given *targets* (files to produce), their *dependencies* (files they are made from) and *rules* (commands that make a target from its dependencies). Asked for a target, it finds all the target's transitive dependencies and runs, in a valid order, the rules of those targets that are out of date, ideally skipping every rule whose result from a previous build is still valid.

:::

::: {#def-makefile .definition name="Makefile rules"}

`make` reads a file `Makefile` of rules

```make
target: dependency1 dependency2
	command
	command
```

(each command line starts with a tab). `make t` builds target `t`; plain `make` builds the first target in the file. A *pattern rule* uses `%` for any non-empty stem, the same on both sides: `plot-%.png: %.dat plot.py` says how to make `plot-x.png` from `x.dat` for every `x`. In the commands, `$@` is the target, `$<` the first dependency, `$^` all dependencies and `$*` the stem.

:::

::: {#prp-make-rebuild .proposition name="When make runs a rule"}

To bring a target $t$ up to date, `make` first brings each dependency of $t$ up to date (recursively), and then runs the rule of $t$ if and only if $t$ does not exist or some dependency is newer than $t$:

$$
\text{rebuild}(t) \iff \neg\,\text{exists}(t) \;\lor\; \exists\, d \in \operatorname{deps}(t):\ \operatorname{mtime}(d) > \operatorname{mtime}(t).
$$

:::

::: {.proof}

1. The rule follows from the definition of `make`'s algorithm, a post-order walk of the dependency graph from $t$; each target is visited once.
2. A dependency with no rule must exist as a file, otherwise `make` stops with "No rule to make target".
3. Because dependencies are visited first, by the time $t$ is checked every dependency has its final modification time for this build, so comparing times decides whether $t$ reflects the latest inputs.
4. If no dependency is newer and $t$ exists, its rule would recompute the same file from the same inputs (assuming the rule depends only on the listed dependencies), so skipping it is safe.

:::

The dependency graph must be acyclic, and the rules must list *every* input they read: a forgotten dependency means `make` does not notice changes to it and leaves a stale target.

::: {#exm-make-paper .example name="A paper with a generated plot"}

```make
paper.pdf: paper.tex plot-data.png
	pdflatex paper.tex

plot-%.png: %.dat plot.py
	./plot.py -i $*.dat -o $@
```

`make` builds `paper.pdf`. For its dependency `plot-data.png`, the pattern rule matches with stem `data` and needs `data.dat` and `plot.py`. After a first full build, running `make` again does nothing; editing `paper.tex` reruns only `pdflatex`; editing `plot.py` reruns the plot and then `pdflatex`, since the new plot is newer than the paper.

:::

::: {#fig-build-systems-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[hl box] (pdf) at (3,0) {\texttt{paper.pdf}};
\node[box] (tex) at (0.8,-1.5) {\texttt{paper.tex}};
\node[box] (png) at (5.2,-1.5) {\texttt{plot-data.png}};
\node[box] (dat) at (4,-3) {\texttt{data.dat}};
\node[box] (py) at (6.4,-3) {\texttt{plot.py}};
\draw[->] (pdf) -- (tex); \draw[->] (pdf) -- (png);
\draw[->] (png) -- (dat); \draw[->] (png) -- (py);
\node[tick] at (2.0,-0.55) {\texttt{pdflatex}}; \node[tick] at (6.6,-2.25) {\texttt{./plot.py}};
\node[tick, anchor=west] at (7.4,-3) {edited: rebuild \texttt{plot-data.png}, then \texttt{paper.pdf}};
\end{tikzpicture}
\end{center}
```

The dependency graph of @exm-make-paper. A change to a file forces a rebuild of exactly the targets above it

:::

::: {#def-phony-target .definition name="Phony target"}

A *phony* target names a task rather than a file, such as `clean` (delete everything that can be rebuilt), `test` or `all`. Declaring `.PHONY: clean` tells `make` to run its commands whenever asked, even if a file called `clean` happens to exist.

:::

`make` is everywhere and fine for small and medium projects. Larger ecosystems have their own build tools (`cargo` for Rust, `pip`/`uv` with a build back end for Python, Bazel and Nix for hermetic multi-language builds, @sec-cs-build-and-release-semantic-versioning), and *command runners* such as `just` or the `scripts` of `package.json` only give names to project commands without tracking dependencies.
