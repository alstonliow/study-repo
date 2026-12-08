---
title: "The Gottesman-Knill Theorem"
sources: [dewolfqc-20]
requires: [cs/quantum-error-correction/clifford-circuits]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 20 (Efficient simulation of Cliffords), in our own wording; the measurement update is written out in steps. -->

A polynomial-size circuit can be simulated classically in polynomial space (@sec-cs-quantum-complexity-bqp-in-pspace) but, presumably, not in polynomial time, since otherwise Shor's algorithm would give fast classical factoring. Marking the boundary of efficient simulability is instructive, and Clifford circuits lie inside it.

::: {#thm-gottesman-knill .theorem name="Gottesman–Knill"}

There is a classical polynomial-time algorithm that, given an $n$-qubit measurement-controlled Clifford circuit $C$ and an initial basis state $|x\rangle$, samples from the same final distribution over stabilizer states as $C$, outputting a stabilizer description (the $n$ Paulis) of the sampled state.

:::

The idea is to track the $n$ stabilizers, $O(n^2)$ bits, instead of $2^n$ amplitudes. A basis state has an obvious description (e.g. $(-1)^{x_j}Z_j$), a Clifford gate is handled by @prp-clifford-stabilizers, so only measurements remain.

::: {.proof}

Suppose $|\psi\rangle$ is stabilized by independent commuting $P^{(1)},\dots,P^{(n)}$ and we measure the Pauli $M$, with projectors $M_\pm=(I\pm M)/2$.

1. *Case 1: $M$ commutes with all $P^{(j)}$.* By @prp-stabilizer-properties, $M=m\prod_{j\in J}P^{(j)}$ for a set $J$ and a phase $m$, which is real ($M$ is Hermitian), so $m=\pm1$. Hence $M|\psi\rangle=m|\psi\rangle$: the outcome is $m$ with probability $1$, computable from the description, and the state and its stabilizers are unchanged.

2. *Case 2: $M$ anticommutes with some $P^{(j)}$*, say $P^{(1)}$. Multiplying every other anticommuting $P^{(j)}$ by $P^{(1)}$ gives stabilizers (still independent and commuting) that commute with $M$, so assume $P^{(1)}$ is the only one that anticommutes with $M$.

3. Using $P^{(1)}|\psi\rangle=|\psi\rangle$, then $P^{(1)}M=-MP^{(1)}$ and cyclicity of the trace,

$$
\Pr[+1]=\mathrm{Tr}\Big(\tfrac{I+M}2|\psi\rangle\langle\psi|\Big)=\mathrm{Tr}\Big(\tfrac{I+M}2P^{(1)}|\psi\rangle\langle\psi|\Big)=\mathrm{Tr}\Big(P^{(1)}\tfrac{I-M}2|\psi\rangle\langle\psi|\Big)=\mathrm{Tr}\Big(\tfrac{I-M}2|\psi\rangle\langle\psi|P^{(1)}\Big)=\Pr[-1],
$$

where the last step uses $\langle\psi|P^{(1)}=\langle\psi|$. So both outcomes have probability $\frac12$, and the simulator flips a fair coin to choose $m$.

4. After the measurement the state is $|\psi'\rangle=\sqrt2\,M_m|\psi\rangle$, which is stabilized by $mM$. Every old stabilizer $P^{(j)}$, $j\ge2$, commutes with $M$ and still stabilizes $|\psi'\rangle$. Replace $P^{(1)}$ by $mM$: the result is $n$ independent commuting stabilizers of $|\psi'\rangle$.

5. The classical control (which gate or measurement comes next) is polynomial-time computable from earlier outcomes and is run as is. Each step costs polynomial time, so the whole simulation does.

:::

The output is the classical description of the final state rather than the state itself, but it has exactly the distribution of the circuit's final state. Since Clifford gates alone do not give universal computation, the theorem is consistent with BQP being believed larger than P; adding a single non-Clifford gate changes this (@sec-cs-quantum-error-correction-magic-states).
