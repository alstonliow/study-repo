---
title: "T-Gates and Magic States"
sources: [dewolfqc-20]
requires: [cs/quantum-error-correction/clifford-circuits, cs/quantum-foundations/universal-gate-sets]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 20 ($T$-gates and magic states), in our own wording. The gadget that applies a T-gate from a magic state is an exercise and not written out. -->

Clifford circuits are classically simulable, so they are not universal (@def-universal-gate-set). Adding one non-Clifford gate restores universality, and in error-corrected machines the cost of that gate is the one that matters.

::: {#def-t-gate .definition name="The $T$-gate and Clifford$+T$"}

$T=\mathrm{diag}(1,e^{i\pi/4})$. It is not Clifford: $TXT^*=\begin{pmatrix}0&e^{-i\pi/4}\\ e^{i\pi/4}&0\end{pmatrix}\notin\mathcal P_1$. The gate set $\{H,S,\mathrm{CNOT},T\}$ is universal ("Clifford$+T$").

:::

The $T$-gate only adds the phase $e^{i\pi/4}$ to $|1\rangle$, like $Z$ (phase $-1$) and $S$ (phase $i$), but in quantum error correction (@sec-cs-quantum-error-correction-fault-tolerant-computation) Clifford gates are comparatively easy to make fault-tolerant and $T$ is hard.

::: {#def-magic-state .definition name="Magic state"}

The *magic state* is

$$
|T\rangle=T|+\rangle=\frac1{\sqrt2}\big(|0\rangle+e^{i\pi/4}|1\rangle\big).
$$

:::

::: {#prp-magic-state-injection .proposition name="A $T$-gate from a magic state"}

There is a measurement-controlled Clifford circuit that, given one copy of $|T\rangle$, applies a $T$-gate to an arbitrary qubit (the circuit and its correctness are an exercise of this chapter).

:::

Consequently measurement-controlled Clifford circuits that start with $t$ copies of $|T\rangle$ can simulate $t$ $T$-gates, and so are universal. The magic states are a consumable resource, like EPR pairs consumed by teleportation: their production moves from the circuit to a preprocessing phase or a "magic-state factory" running beside the computation, and the cost of the computation is largely the number of $T$-gates.
