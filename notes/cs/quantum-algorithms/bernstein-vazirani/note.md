---
title: "The Bernstein–Vazirani Algorithm"
sources: [dewolfqc-2]
requires: [cs/quantum-algorithms/deutsch-jozsa]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 2 (The early algorithms: Bernstein-Vazirani), in our own wording. The recursive version of the problem is not covered. -->

The Deutsch–Jozsa circuit finds more than whether $x$ is constant: if the input is a linear function of its index, the same circuit reads off the coefficients.

::: {#def-bernstein-vazirani-problem .definition name="Bernstein–Vazirani problem"}

Given $x\in\{0,1\}^N$ with $N=2^n$ such that for some unknown $a\in\{0,1\}^n$ we have $x_i=(i\cdot a)\bmod2$ for all $i\in\{0,1\}^n$, find $a$.

:::

::: {#thm-bernstein-vazirani .theorem name="Bernstein–Vazirani algorithm"}

The Deutsch–Jozsa circuit $H^{\otimes n}O_{x,\pm}H^{\otimes n}$ applied to $|0^n\rangle$ ends in the state $|a\rangle$, so measuring it outputs $a$ with certainty using one query and $O(n)$ other gates.

:::

::: {.proof}

1. As in @thm-deutsch-jozsa, the state after the first Hadamard layer and the phase query is $\frac1{\sqrt{2^n}}\sum_i(-1)^{x_i}|i\rangle$.

2. Here $(-1)^{x_i}=(-1)^{i\cdot a}$, so this state is $\frac1{\sqrt{2^n}}\sum_i(-1)^{i\cdot a}|i\rangle=H^{\otimes n}|a\rangle$ by @thm-hadamard-transform.

3. Since $H=H^{-1}$, the second Hadamard layer maps it to $H^{\otimes n}H^{\otimes n}|a\rangle=|a\rangle$.

:::

::: {#fig-bernstein-vazirani-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.0,0) rectangle (1.0,0.8);
\node[lab] at (0.5,0.4) {$+$};
\node[lab, note] at (0.5,-0.3) {$|00\rangle$};
\draw[cell frame] (1.0,0) rectangle (2.0,0.8);
\node[lab] at (1.5,0.4) {$+$};
\node[lab, note] at (1.5,-0.3) {$|01\rangle$};
\draw[cell frame] (2.0,0) rectangle (3.0,0.8);
\node[lab] at (2.5,0.4) {$-$};
\node[lab, note] at (2.5,-0.3) {$|10\rangle$};
\draw[cell frame] (3.0,0) rectangle (4.0,0.8);
\node[lab] at (3.5,0.4) {$-$};
\node[lab, note] at (3.5,-0.3) {$|11\rangle$};
\node[lab, anchor=east] at (-0.2,0.4) {$(-1)^{i\cdot a}$ (times $\frac12$)};
\draw[map] (4.3,0.4) -- (5.9,0.4) node[midway, above, lab] {$H^{\otimes2}$};
\draw[cell frame] (6.2,0) rectangle (7.2,0.8);
\node[lab] at (6.7,0.4) {$0$};
\node[lab, note] at (6.7,-0.3) {$|00\rangle$};
\draw[cell frame] (7.2,0) rectangle (8.2,0.8);
\node[lab] at (7.7,0.4) {$0$};
\node[lab, note] at (7.7,-0.3) {$|01\rangle$};
\draw[hl cell] (8.2,0) rectangle (9.2,0.8);
\node[lab] at (8.7,0.4) {$1$};
\node[lab, note] at (8.7,-0.3) {$|10\rangle$};
\draw[cell frame] (9.2,0) rectangle (10.2,0.8);
\node[lab] at (9.7,0.4) {$0$};
\node[lab, note] at (9.7,-0.3) {$|11\rangle$};
\end{tikzpicture}
\end{center}
```

Bernstein–Vazirani for $n=2$, $a=10$: after the query the amplitudes have signs $(-1)^{i\cdot a}$, which is $H^{\otimes2}|10\rangle$, so the second Hadamard layer returns $|a\rangle=|10\rangle$.

:::

::: {#prp-bv-classical .proposition name="Classical cost"}

Every classical algorithm, even a randomized one with small error probability, needs $n$ queries to solve the Bernstein–Vazirani problem; $n$ queries suffice, by querying $i=e_1,\dots,e_n$ where $e_k$ is the $k$-th unit vector.

:::

::: {.proof}

1. Upper bound: $x_{e_k}=a_k$.

2. Lower bound: the answer $a$ has $n$ bits and is uniformly distributed over $2^n$ possibilities if $a$ is chosen at random; a classical query returns a single bit, which carries at most one bit of information, so $n-1$ queries leave at least two candidates, each equally likely, and the success probability is at most $1/2$.

:::

The quantum advantage is thus $n$ queries against $1$, polynomial and valid even against bounded-error algorithms. Bernstein and Vazirani also gave a recursive version, solved exactly by a quantum algorithm in polynomial time but needing $n^{\Omega(\log n)}$ classical queries; a much better separation comes next, in @sec-cs-quantum-algorithms-simon.
