---
title: "Quantum Errors and the Pauli Basis"
sources: [dewolfqc-21]
requires: [cs/quantum-error-correction/classical-error-correction, cs/quantum-foundations/unitary-gates]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 21 (Quantum errors), in our own wording. The statement that the squared coefficients of a unitary sum to 1 is an exercise. -->

Error correction is harder in the quantum world. Repeating a state is forbidden by no-cloning (@thm-no-cloning), errors form a continuum rather than only bit flips, and a measurement testing whether a state is correct may collapse it. The first two difficulties are tamed by writing every error in the Pauli basis.

::: {#def-error-model .definition name="Error model"}

Consider circuits on $S$ qubits and $T$ time steps, in each of which gates on disjoint sets of qubits may act in parallel. After each time step, independently on every qubit, a unitary error hits that qubit with probability $p$. The gates themselves are perfect; a perfect gate followed by errors can be viewed as an imperfect gate.

:::

The Pauli matrices have an interpretation as errors: $I$ is no error, $X$ a *bit flip*, $Z$ a *phase flip*, and $Y=iXZ$ a phase flip followed by a bit flip (up to the irrelevant global phase $i$). They span the space of $2\times2$ matrices, so every one-qubit error is $E=\alpha_0I+\alpha_1X+\alpha_2Y+\alpha_3Z$; more generally every $2^k\times2^k$ matrix is a unique linear combination of tensor products of $k$ Paulis.

::: {#exm-phase-error .example name="A small phase error"}

$E=\mathrm{diag}(1,e^{i\phi})=e^{i\phi/2}\cos(\phi/2)\,I-ie^{i\phi/2}\sin(\phi/2)\,Z$. For small $\phi$ nearly all the weight is on $I$, consistent with $E$ being close to $I$; the squared moduli of the coefficients sum to $1$, as they do for every unitary (exercise).

:::

::: {#prp-pauli-discretisation .proposition name="Correcting Paulis corrects all errors"}

If a code can correct bit-flip errors $X$ and phase-flip errors $Z$ (hence also $Y$) on each of its qubits, it can correct every error on those qubits, and likewise joint errors on several qubits, which are linear combinations of products of Paulis.

:::

The reason is linearity of quantum mechanics: a correction procedure that undoes each Pauli error acts on a linear combination by undoing each term, and the syndrome measurement collapses the superposition to a single Pauli error. The next note makes this precise for Shor's code. Errors due to unwanted interaction with the environment, which are not unitary, can also be corrected but are not treated here.
