---
title: "One-Way Quantum Computing"
sources: [dewolfqc-20]
requires: [cs/quantum-error-correction/magic-states]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 20 (One-way quantum computing), in our own wording; the one-qubit step was recomputed by hand. The CZ gadget is an exercise and only stated. -->

Two-qubit gates are much harder to realise than one-qubit gates, since they make two physical systems interact. One-way quantum computing (Raussendorf and Briegel) avoids them during the computation: after preparing a large entangled *cluster state* in advance, the computation consists only of single-qubit measurements whose bases depend on earlier outcomes. It is the main example of measurement-based quantum computing.

::: {#def-cluster-state .definition name="Cluster state"}

Take $n(d+1)$ qubits arranged in a rectangular grid, all in $|+\rangle$, and apply a controlled-$Z$ ($\mathrm{CZ}$, which only puts $-1$ in front of $|11\rangle$ and is symmetric in its two qubits) on each horizontal edge and on each vertical edge that corresponds to a $\mathrm{CZ}$ of the circuit being implemented. Column $0$ plays the role of the initial state and each further column the qubits after another layer of gates.

:::

Assume the circuit acts on $|+\rangle^{\otimes n}$ (any product state is reached from it by one-qubit unitaries) and uses only $\mathrm{CZ}$ and the one-qubit gates

$$
J(\alpha)=H\begin{pmatrix}1&0\\0&e^{i\alpha}\end{pmatrix},\qquad\alpha\in[0,2\pi),
$$

which map $|0\rangle\mapsto|+\rangle$ and $|1\rangle\mapsto e^{i\alpha}|-\rangle$. Since $J(0)=H$, $J(0)J(\pi/2)=S$ and $J(0)J(\pi/4)=T$, this set generates Clifford$+T$ and is universal.

::: {#prp-one-qubit-by-measurement .proposition name="A $J(\alpha)$ gate by one measurement"}

Start from the two-qubit cluster state $\mathrm{CZ}|+\rangle|+\rangle=\frac1{\sqrt2}(|0\rangle|+\rangle+|1\rangle|-\rangle)$ and measure the first qubit in the basis $B(\alpha)=\{|0\rangle_\alpha,|1\rangle_\alpha\}$ with $|b\rangle_\alpha=J(\alpha)^{-1}|b\rangle=\frac1{\sqrt2}(|0\rangle+(-1)^be^{-i\alpha}|1\rangle)$. On outcome $b$ the second qubit is left in $X^bJ(\alpha)|+\rangle$.

:::

::: {.proof}

1. Project the first qubit on $|b\rangle_\alpha$, i.e. apply $\langle b|_\alpha=\frac1{\sqrt2}(\langle0|+(-1)^be^{i\alpha}\langle1|)$:

$$
\langle b|_\alpha\tfrac1{\sqrt2}\big(|0\rangle|+\rangle+|1\rangle|-\rangle\big)=\tfrac12\big(|+\rangle+(-1)^be^{i\alpha}|-\rangle\big).
$$

2. Since $J(\alpha)|+\rangle=\frac1{\sqrt2}(|+\rangle+e^{i\alpha}|-\rangle)$ and $X|+\rangle=|+\rangle$, $X|-\rangle=-|-\rangle$, the right side is $\frac1{\sqrt2}X^bJ(\alpha)|+\rangle$, each outcome having probability $\frac12$.

:::

So the gate $J(\alpha)$ is applied to the next qubit up to the *Pauli correction* $X^b$, which is tracked classically. For two gates $J(\beta)J(\alpha)$ on a chain of three qubits one uses $J(-\beta)X=ZJ(\beta)$: if $b=1$ the second qubit is measured in $B(-\beta)$ instead of $B(\beta)$, which is how an earlier outcome controls a later basis. After outcome $c$ the third qubit is in $X^cZ^bJ(\beta)J(\alpha)|+\rangle$. Identity gates are measurements in $B(0)$, which apply $H$ that can be absorbed into the next gate.

::: {#prp-cz-by-measurement .proposition name="A CZ gate by two measurements (exercise)"}

If qubits $1,2$ hold $|\psi\rangle$ and carry the cluster-state edges $\mathrm{CZ}_{12}\mathrm{CZ}_{13}\mathrm{CZ}_{24}$ to fresh qubits $3,4$, then measuring qubits $1,2$ in the $J(0)$ basis with outcomes $b_1,b_2$ leaves qubits $3,4$ in $(X^{b_1}H\otimes X^{b_2}H)\,\mathrm{CZ}\,|\psi\rangle$.

:::

Together these implement every gate of the circuit by single-qubit measurements, up to Pauli corrections and Hadamards that are tracked and absorbed. The final computational-basis measurement is affected by the accumulated corrections only trivially: $Z$ changes signs of amplitudes and does not change probabilities, and $X$ is undone by flipping the measured bit.

The cluster state is a stabilizer state with much entanglement. As $\mathrm{CZ}$ gates commute and each qubit has $O(1)$ neighbours, it is prepared by a constant-depth circuit, but that needs two-qubit gates; the point is that it can be prepared in advance. The full cluster has $n(d+1)$ qubits, much more than $n$, but one can start with a constant-depth piece and add columns on the right while recycling measured columns on the left, a "conveyor belt" with only $O(n)$ qubits present at once. For photons this is useful since a failed attempt to attach qubits can be retried, while a failed gate in the middle of a circuit may destroy the computation.
