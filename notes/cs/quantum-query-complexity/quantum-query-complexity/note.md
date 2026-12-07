---
title: "The Quantum Query Model"
sources: [dewolfqc-11]
requires: [cs/quantum-foundations/quantum-oracles]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 11 (Introduction), in our own wording. -->

Deutsch–Jozsa, Simon, Grover and the walk algorithms all work in the query model, in which the input is a memory that can only be read through queries, and only the queries are counted. Lower bounds in this model are the only unconditional separations between quantum and classical computation that can be proved.

::: {#def-query-algorithm .definition name="Quantum query algorithm"}

Let $f:\{0,1\}^N\to\{0,1\}$ (or a function on a subset of inputs, a promise problem) and let $O_x:|i,b\rangle\mapsto|i,b\oplus x_i\rangle$ be the query of @def-query-oracle, tensored with the identity on an arbitrary workspace register. A *$T$-query quantum algorithm* starts in $|0\dots0\rangle$ and applies the sequence
$$
U_T\,O_x\,U_{T-1}\,O_x\cdots O_x\,U_1\,O_x\,U_0\,|0\dots0\rangle ,
$$
with fixed unitaries $U_0,\dots,U_T$ independent of $x$, and then measures, for example the first qubit. It *computes $f$ with bounded error* if the output equals $f(x)$ with probability at least $2/3$ for every $x$ in the domain. The *quantum query complexity* of $f$ is the least $T$ for which this is possible; it is *exact* if the error is $0$.

:::

::: {#fig-quantum-query-complexity-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw (-1,0) -- (9.5,0);
\foreach \x/\l in {0/U_0,2.4/U_1,4.8/U_{T-1},7.2/U_T} { \node[box] at (\x,0) {$\l$}; }
\foreach \x in {1.2,3.6,6.0} { \node[hl box] at (\x,0) {$O_x$}; }
\node[lab] at (5.4,0) {$\cdots$};
\node[lab, anchor=east] at (-1,0) {$|0\ldots0\rangle$};
\end{tikzpicture}
\end{center}
```

A $T$-query algorithm: fixed unitaries (free) alternate with the $T$ oracle calls $O_x$ (the only cost).

:::

The unitaries $U_t$ cost nothing; the final state depends on $x$ only through the $T$ queries. Since $N$ queries reveal $x$ completely, the complexity is at most $N$. Non-binary input items are simulated by querying their bits.

Query complexity is a proxy for time: for the algorithms of this part the total gate count exceeds the number of queries only by small factors. Even Shor's algorithm uses only a few queries to the periodic function. Two lower-bound techniques follow, the polynomial method (@sec-cs-quantum-query-complexity-polynomial-method) and the adversary method (@sec-cs-quantum-query-complexity-adversary-method), with the optimal generalised adversary bound in @sec-cs-quantum-query-complexity-generalized-adversary-bound.
