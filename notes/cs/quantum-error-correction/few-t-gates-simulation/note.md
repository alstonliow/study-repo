---
title: "Simulating Circuits with Few T-Gates"
sources: [dewolfqc-20]
requires: [cs/quantum-error-correction/gottesman-knill, cs/quantum-error-correction/magic-states]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 20 (Efficient simulation of circuits with few T-gates), in our own wording. The linear-time expectation value and the stabilizer-rank bounds are cited. -->

A useful algorithm needs many $T$-gates, but a circuit with only a few is "not very far" from Clifford, and its classical simulation cost grows only with the number $t$ of $T$-gates.

::: {#def-stabilizer-rank .definition name="Stabilizer rank"}

Replacing each $T$-gate by the gadget of @prp-magic-state-injection, a circuit with $t$ of them is a measurement-controlled Clifford circuit on the initial state $|x\rangle|R\rangle$ with $|R\rangle=|T\rangle^{\otimes t}$. The *stabilizer rank* of $|R\rangle$ is the least $r$ such that

$$
|R\rangle=\sum_{j=1}^r\alpha_j|S_j\rangle
$$

for stabilizer states $|S_j\rangle$.

:::

::: {#thm-few-t-simulation .theorem name="Simulation time $r\cdot\mathrm{poly}$"}

A measurement-controlled Clifford circuit with $t$ additional $T$-gates can be simulated classically in time $r\cdot\mathrm{poly}(n,t)$, where $r$ is the stabilizer rank of $|T\rangle^{\otimes t}$.

:::

Sketch of the algorithm.

1. Run the Gottesman–Knill algorithm (@thm-gottesman-knill) on each of the $r$ stabilizer states $|x\rangle|S_j\rangle$ in parallel, keeping the stabilizer descriptions $|S'_j\rangle$ and the coefficients $\alpha'_j$ of the current state $|\psi\rangle=\sum_j\alpha'_j|S'_j\rangle$. Clifford gates are applied to every term.

2. To measure a Pauli $M$ one needs $v=\langle\psi|M|\psi\rangle=\sum_{j,k}\alpha_j'^*\alpha'_k\langle S'_j|M|S'_k\rangle$, the difference between the probabilities of the outcomes $+1$ and $-1$. Naively this takes $r^2$ terms, but a method of Bravyi and Gosset computes $v$ in time proportional to $r$ (cited).

3. Sample the outcome $m=\pm1$ with these probabilities, update every stabilizer description with the outcome ($mM$ becomes one of the stabilizers of each term) and update each coefficient according to the probability of $m$ for that term (some may become $0$).

The smaller $r$, the faster. Tight bounds on the stabilizer rank are unknown. Writing $|T\rangle^{\otimes4}$ as a sum of $3$ stabilizer states gives $r\le3^{t/4}\approx2^{0.396t}$ (cited), and an *approximation* of $|R\rangle$ good enough for simulation has rank about $2^{0.228t}$ (cited); an exercise gives the weaker $2^{0.61t}$. All beat the trivial $2^t$ but remain exponential in $t$. Hence Clifford$+T$ circuits with $O(\log n)$ $T$-gates, or measurement-controlled Clifford circuits starting from $O(\log n)$ magic states, are classically simulable in polynomial time.
