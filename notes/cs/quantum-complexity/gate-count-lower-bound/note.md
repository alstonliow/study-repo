---
title: "Most Functions Need Exponentially Many Gates"
sources: [dewolfqc-13]
requires: [cs/quantum-foundations/universal-gate-sets]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 13 (Most functions need exponentially many gates), in our own wording; a variant of the Riordan–Shannon counting argument. -->

Quantum computers give large speed-ups for factoring and quadratic ones for search, but not for most problems: there are too few small circuits to compute all functions.

::: {#def-circuit-computes .definition name="A circuit computes a function"}

Fix a finite gate set with $k$ types of gates, each acting on at most $3$ qubits (for example $\{H,T,\mathrm{CNOT}\}$ or $\{H,\mathrm{Toffoli}\}$). A circuit *computes* $f:\{0,1\}^n\to\{0,1\}$ if for every $x$, applying it to $|x,0\dots0\rangle$ and measuring the first qubit gives $f(x)$ with probability at least $2/3$.

:::

::: {#thm-gate-count-lower-bound .theorem name="Counting lower bound"}

Even $1\%$ of all Boolean functions $f:\{0,1\}^n\to\{0,1\}$ cannot be computed with $o(2^n/n)$ gates: some constant fraction of all functions needs $\Omega(2^n/n)$ gates.

:::

::: {.proof}

1. Count circuits with at most $C$ gates, counting the initial qubits as a $(k+1)$-st gate type. The types of the $C$ gates can be chosen in $(k+1)^C$ ways.

2. Each gate has at most $3$ outgoing wires, and for each we choose one ingoing wire of a following gate in at most $3C$ ways: at most $(3C)^{3C}$ choices. So there are at most $(k+1)^C(3C)^{3C}=C^{O(C)}$ circuits, counting generously.

3. Each circuit computes at most one function $f$ (some none), so at most $C^{O(C)}$ functions are computable with $C$ gates.

4. To compute $1\%$ of all $2^{2^n}$ functions we need $C^{O(C)}\ge\frac1{100}2^{2^n}$, that is $O(C\log C)\ge2^n-\log_2100$. Since $\log C\le O(n)$ in the relevant range ($C\le2^{O(n)}$, otherwise already $C\ge2^n/n$), this gives $C\ge\Omega(2^n/n)$. $\square$

:::

::: {#fig-gate-count-lower-bound-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[regionA] (0,0) ellipse (3.2 and 1.5); \node[lab] at (0,1.0) {all $2^{2^n}$ functions};
\draw[regionB] (-1.2,-0.3) ellipse (0.9 and 0.5); \node[lab, note] at (-1.2,-0.3) {$C^{O(C)}$};
\node[lab, align=left, anchor=west] at (3.5,0) {circuits with $C$ gates\\ reach only few functions};
\end{tikzpicture}
\end{center}
```

Counting: circuits with $C$ gates compute at most $C^{O(C)}$ of the $2^{2^n}$ functions.

:::

So very few computational problems are efficiently solvable on a quantum computer, and one asks which are, using complexity classes (@sec-cs-quantum-complexity-quantum-complexity-classes).
