---
title: "Build Systems and make"
sources: [missing20-8]
requires: [cs/shell/shell-scripts-and-functions]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (2020 Lecture 8 "Metaprogramming": build systems, make); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-build-system to cpt-build-system, def-makefile to cmd-make, exm-make-paper to ses-make-demo, def-phony-target to cpt-phony-target. The proposition on when make runs a rule and its proof are kept. -->

Most projects, whether they contain code or not, have a build process: a sequence of steps from inputs to outputs, such as running an experiment, plotting its results and compiling the paper that includes the plot. Doing these steps by hand is error-prone, and redoing all of them after every small change is slow; a build system automates them and redoes only what changed.

## Concepts

::: {#cpt-build-system .concept name="Build system"}

A *build system* is given *targets* (files to produce), their *dependencies* (files they are made from) and *rules* (commands that make a target from its dependencies). Asked for a target, it finds all the target's transitive dependencies and runs, in a valid order, the rules of those targets that are out of date, ideally skipping every rule whose result from a previous build is still valid.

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

The dependency graph of @ses-make-demo. A change to a file forces a rebuild of exactly the targets above it

:::


::: {#cpt-phony-target .concept name="Phony target"}

A *phony* target names a task rather than a file, such as `clean` (delete everything that can be rebuilt), `test` or `all`. Declaring `.PHONY: clean` tells `make` to run its commands whenever asked, even if a file called `clean` happens to exist.

:::

## Commands

::: {#cmd-make .command name="make"}

`make [<target>]` reads the file `Makefile` and brings the target (by default the first one in the file) up to date. A rule has the form `target: dependency1 dependency2`, followed by command lines that each start with a tab. A *pattern rule* uses `%` for any non-empty stem, the same on both sides: `plot-%.txt: %.dat plot.sh` says how to make `plot-x.txt` from `x.dat` for every `x`.

`$@`, `$<`, `$^`, `$*`
: in a command, the target, the first dependency, all dependencies and the stem

`-n`
: print the commands without running them

`-j <n>`
: run up to `n` rules at the same time

:::

`make` is everywhere and fine for small and medium projects. Larger ecosystems have their own build tools (`cargo` for Rust, `pip`/`uv` with a build back end for Python, Bazel and Nix for hermetic multi-language builds, @sec-cs-build-and-release-semantic-versioning), and *command runners* such as `just` or the `scripts` of `package.json` only give names to project commands without tracking dependencies.

## Walkthrough

::: {#ses-make-demo .session name="A paper with a generated plot"}

The target `paper` is made from the plot `plot-data.txt` and the text `body.txt`; the plot is made from `data.dat` by the script `plot.sh` through a pattern rule with stem `data` (@cpt-build-system). A toy `cat` stands in for the typesetting command. Each `make` prints the commands it runs:

```
$ cat Makefile
paper: plot-data.txt body.txt
	cat body.txt plot-data.txt > paper

plot-%.txt: %.dat plot.sh
	./plot.sh $*.dat > $@

.PHONY: clean
clean:
	rm -f paper plot-*.txt
$ make
./plot.sh data.dat > plot-data.txt
cat body.txt plot-data.txt > paper
$ make
make: `paper' is up to date.
$ touch body.txt; make
cat body.txt plot-data.txt > paper
$ touch plot.sh; make
./plot.sh data.dat > plot-data.txt
cat body.txt plot-data.txt > paper
$ make -n clean
rm -f paper plot-*.txt
$ make clean
rm -f paper plot-*.txt
$ ls
Makefile
body.txt
data.dat
plot.sh
$ make nothing
make: *** No rule to make target `nothing'.  Stop.
```

The first `make` built the plot and then the paper; the second found nothing to do. Touching `body.txt` reran only the last rule, touching `plot.sh` reran the plot and then the paper, since the new plot is newer than the paper (@fig-build-systems-1). `make -n clean` showed the phony rule without running it, and a name with no rule is an error.

:::

## Pitfalls

::: {#pit-make-tab .pitfall name="Spaces instead of a tab"}

A command line indented with spaces fails with "missing separator". Use a tab character.

:::

::: {#pit-make-missing-dependency .pitfall name="A forgotten dependency"}

If a rule reads a file that is not listed, `make` does not see its changes and leaves a stale target. List every input, including the script that makes the file.

:::

::: {#pit-make-timestamps .pitfall name="Decisions by modification time"}

A file restored from a backup or a clone with an old time looks up to date. `make clean` and a full rebuild repair it, and `touch` forces one file.

:::

::: {.callout-note collapse="true" title="Optional: variables and automatic dependencies"}

`CC = gcc` defines a variable used as `$(CC)`, and `gcc -MMD` writes the header dependencies of a C file into a `.d` file that the Makefile includes with `-include *.d`.

:::
