---
title: "The Vector-in-Subspace Problem"
sources: [dewolfqc-16]
requires: [cs/quantum-communication/quantum-communication-models]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 16 (Example 3), in our own wording. The classical lower bound of Klartag and Regev is cited. -->

Distributed Deutsch–Jozsa has an exponential gap only against errorless classical protocols, and intersection has only a quadratic gap. The vector-in-subspace problem has both an exponential gap and a gap against randomised classical protocols, by compressing a vector into a state.

::: {#def-vector-in-subspace .definition name="Vector-in-subspace problem"}

Alice receives a unit vector $v\in\mathbb R^m$. Bob receives two projectors $P_0,P_1$ on $\mathbb R^m$ with $P_0+P_1=I$. Promise: $P_0v=v$ or $P_1v=v$. Question: which one?

:::

The input is continuous but is discretised by writing each real number with $O(\log m)$ bits, so the total input length is $n=O(m^2\log m)$ bits.

::: {#thm-vector-in-subspace-protocol .theorem name="A one-message quantum protocol"}

The problem has an errorless quantum protocol with one message of $\lceil\log m\rceil$ qubits, i.e. $O(\log n)$ qubits.

:::

::: {.proof}

1. Alice views $v=(v_1,\dots,v_m)$ as the $\lceil\log m\rceil$-qubit state $|v\rangle=\sum_jv_j|j\rangle$, which is normalised since $v$ is a unit vector, and sends it to Bob.

2. Bob performs the projective measurement $\{P_0,P_1\}$ (@def-projective-measurement) and outputs the index of the outcome.

3. If $P_bv=v$, then $|v\rangle$ lies in the range of $P_b$, so outcome $b$ has probability $\lVert P_b|v\rangle\rVert^2=1$ (and $P_{1-b}|v\rangle=0$ since $P_0P_1=0$ for complementary projectors). So Bob is always right.

:::

The efficiency comes from representing an $m$-dimensional unit vector by $\log m$ qubits, a compression that bits do not allow. Accordingly any classical protocol has to send $v$ more or less literally. This is true but the proof is hard (Klartag and Regev): every bounded-error classical protocol needs $\Omega(m^{1/3})$ bits (cited). In terms of the input length $n=\tilde O(m^2)$ this is $n^{\Omega(1)}$ bits against $O(\log n)$ qubits, an exponential gap that holds against randomised protocols.
