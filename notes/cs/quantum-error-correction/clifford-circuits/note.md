---
title: "Clifford Circuits"
sources: [dewolfqc-20]
requires: [cs/quantum-error-correction/stabilizer-states, cs/quantum-foundations/measurement]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 20 (Clifford circuits), in our own wording. The conjugation tables were checked by hand; the converse (Pauli-preserving unitaries are Clifford circuits) is an exercise. -->

Clifford circuits are the circuits that map Paulis to Paulis; they carry stabilizer states to stabilizer states and are the natural class of "easy" quantum circuits.

::: {#def-clifford-circuit .definition name="Clifford circuit"}

An $n$-qubit *Clifford circuit* uses Pauli gates, Hadamard gates $H$, phase gates $S=\mathrm{diag}(1,i)$ and CNOT gates. These unitaries are exactly those that preserve the Pauli group under conjugation: $UPU^*\in\mathcal P_n$ for all $P\in\mathcal P_n$.

:::

The three generating gates act on Paulis by conjugation as follows (phases from $\{\pm1,\pm i\}$ matter).

| Gate | Action by conjugation |
|---|---|
| $H$ | $X\leftrightarrow Z$, $Y\mapsto -Y$ |
| $S$ | $X\mapsto Y$, $Y\mapsto -X$, $Z\mapsto Z$ |
| CNOT (control $1$, target $2$) | $X\otimes I\mapsto X\otimes X$, $I\otimes X\mapsto I\otimes X$, $Z\otimes I\mapsto Z\otimes I$, $I\otimes Z\mapsto Z\otimes Z$ |

For $H$: $HXH=Z$, $HZH=X$, $HYH=-Y$. Since conjugation is multiplicative, these rules determine the image of every product, so every Clifford circuit maps $\mathcal P_n$ to itself. Conversely, every Pauli-preserving unitary is a Clifford circuit of $O(n^2)$ gates (an exercise).

::: {#prp-clifford-stabilizers .proposition name="Cliffords map stabilizer states to stabilizer states"}

If $|\psi\rangle$ is stabilized by $P^{(1)},\dots,P^{(n)}$ and $U$ is Clifford, then $U|\psi\rangle$ is stabilized by $UP^{(1)}U^*,\dots,UP^{(n)}U^*$, and these lie in $\mathcal P_n$.

:::

::: {.proof}

1. $\big(UP^{(j)}U^*\big)U|\psi\rangle=UP^{(j)}|\psi\rangle=U|\psi\rangle$.

2. Conjugation by a unitary preserves products and the relation $PQ=\pm QP$, so the new Paulis are independent and commute, and $UP^{(j)}U^*\in\mathcal P_n$ because $U$ is Clifford.

:::

For example, if $|\psi\rangle$ is stabilized by $X\otimes X$ and $Z\otimes Z$ (the EPR pair), then $(H\otimes I)|\psi\rangle$ is stabilized by $Z\otimes X$ and $X\otimes Z$. One gate acts on at most two positions, so updating the $n$ stabilizers takes time $O(n)$ per gate.

::: {#def-measurement-controlled-clifford .definition name="Measurement-controlled Clifford circuit"}

Besides Clifford gates the circuit may measure a Pauli $M\in\{I,X,Y,Z\}^{\otimes n}$, that is, perform the projective measurement $M_\pm=(I\pm M)/2$ with outcomes $\pm1$ (for instance $M=Z\otimes I$ measures the first qubit in the computational basis), and the next gate or measurement may be a polynomial-time classical (possibly randomised) function of the earlier outcomes. For polynomial-time to make sense one considers families $\{C_n\}$.

:::

Such a circuit no longer produces one specific stabilizer state but a probability distribution over stabilizer states.
