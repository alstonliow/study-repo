---
title: "Unitary Evolution and Elementary Gates"
sources: [dewolfqc-1]
requires: [cs/quantum-foundations/quantum-states, math/linear-algebra/inner-product-spaces/adjoints-and-isometries]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 1 (Unitary evolution; Elementary gates), in our own wording. -->

A closed quantum system can only change by operations that keep the total probability equal to one; this forces them to be unitary, hence reversible.

## Unitary evolution

::: {#def-unitary-evolution .definition name="Unitary evolution"}

A closed system evolves by *linear* maps $|\phi\rangle\mapsto U|\phi\rangle$ that send unit vectors to unit vectors. By @thm-isometry-characterisations these are exactly the *unitary* matrices, $U^{-1}=U^*$. Every such operation is reversible: $U^{-1}=U^*$ undoes it. A measurement (@sec-cs-quantum-foundations-measurement) is not reversible.

:::

A unitary acting on at most about three qubits is a *gate*. Gates on different qubits applied in parallel combine by the tensor product of matrices, $(U\otimes V)(|\phi\rangle\otimes|\psi\rangle)=U|\phi\rangle\otimes V|\psi\rangle$, gates applied one after the other by the matrix product.

## Single-qubit gates

::: {#def-pauli-phase-gates .definition name="Bit flip, phase flip, phase gates"}

$$
X=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad
Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad
R_\varphi=\begin{pmatrix}1&0\\0&e^{i\varphi}\end{pmatrix}.
$$

$X$ (the NOT gate) swaps $|0\rangle$ and $|1\rangle$; $Z$ puts a minus sign in front of $|1\rangle$; $R_\varphi$ multiplies $|1\rangle$ by $e^{i\varphi}$, so $Z=R_\pi$, and $T=R_{\pi/4}$ is the "$T$-gate". Together with $Y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}$ and $I$, the matrices $I,X,Y,Z$ are the *Pauli matrices*.

:::

::: {#def-hadamard .definition name="Hadamard gate"}

$$
H=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad H|0\rangle=\tfrac1{\sqrt2}(|0\rangle+|1\rangle),\quad H|1\rangle=\tfrac1{\sqrt2}(|0\rangle-|1\rangle).
$$

$H$ is Hermitian and unitary, so $H=H^{-1}$.

:::

Applied to $|0\rangle$ and measured, $H$ gives each outcome with probability $\frac12$. But applied to $\frac1{\sqrt2}(|0\rangle+|1\rangle)$ it gives $\frac12(|0\rangle+|1\rangle)+\frac12(|0\rangle-|1\rangle)=|0\rangle$: the positive and negative amplitudes of $|1\rangle$ cancel. This is *interference*, the effect that quantum algorithms exploit.

::: {#fig-unitary-gates-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[hl cell] (0.0,0) rectangle (1.0,0.8);
\node[lab] at (0.5,0.4) {$1$};
\node[lab, note] at (0.5,-0.3) {$|0\rangle$};
\draw[cell frame] (1.0,0) rectangle (2.0,0.8);
\node[lab] at (1.5,0.4) {$0$};
\node[lab, note] at (1.5,-0.3) {$|1\rangle$};
\draw[map] (2.2,0.4) -- (3.6,0.4) node[midway, above, lab] {$H$};
\draw[cell frame] (4.0,0) rectangle (5.0,0.8);
\node[lab] at (4.5,0.4) {$\tfrac1{\sqrt2}$};
\node[lab, note] at (4.5,-0.3) {$|0\rangle$};
\draw[cell frame] (5.0,0) rectangle (6.0,0.8);
\node[lab] at (5.5,0.4) {$\tfrac1{\sqrt2}$};
\node[lab, note] at (5.5,-0.3) {$|1\rangle$};
\draw[map] (6.2,0.4) -- (7.6,0.4) node[midway, above, lab] {$H$};
\draw[hl cell] (8.0,0) rectangle (9.0,0.8);
\node[lab] at (8.5,0.4) {$1$};
\node[lab, note] at (8.5,-0.3) {$|0\rangle$};
\draw[cell frame] (9.0,0) rectangle (10.0,0.8);
\node[lab] at (9.5,0.4) {$0$};
\node[lab, note] at (9.5,-0.3) {$|1\rangle$};
\end{tikzpicture}
\end{center}
```

Amplitudes under $H$ twice: the two equal amplitudes after the first $H$ interfere in the second, the amplitude of $|1\rangle$ cancelling and that of $|0\rangle$ adding up.

:::

::: {#thm-hadamard-transform .theorem name="The $n$-fold Hadamard transform"}

For $i\in\{0,1\}^n$,

$$
H^{\otimes n}|i\rangle=\frac1{\sqrt{2^n}}\sum_{j\in\{0,1\}^n}(-1)^{i\cdot j}|j\rangle,\qquad i\cdot j=\sum_{k=1}^ni_kj_k .
$$

In particular $H^{\otimes n}|0^n\rangle$ is the uniform superposition of all $n$-bit strings.

:::

::: {.proof}

1. For one qubit, $H|b\rangle=\frac1{\sqrt2}\sum_{c\in\{0,1\}}(-1)^{bc}|c\rangle$: this is the definition of $H$ for $b=0,1$.

2. $H^{\otimes n}|i\rangle=H|i_1\rangle\otimes\cdots\otimes H|i_n\rangle=\prod_k\frac1{\sqrt2}\sum_{j_k}(-1)^{i_kj_k}|j_k\rangle$.

3. Multiplying out gives $\frac1{\sqrt{2^n}}\sum_{j}(-1)^{\sum_ki_kj_k}|j_1\dots j_n\rangle$.

:::

## Two-qubit gates

::: {#def-cnot .definition name="Controlled-NOT and controlled-$U$"}

The *controlled-NOT* gate flips the second (*target*) bit if the first (*control*) bit is $1$: $\mathrm{CNOT}|0\rangle|b\rangle=|0\rangle|b\rangle$ and $\mathrm{CNOT}|1\rangle|b\rangle=|1\rangle|1-b\rangle$, i.e.

$$
\mathrm{CNOT}=\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix}.
$$

More generally, for an $n$-qubit unitary $U$ the *controlled-$U$* gate is the $(n+1)$-qubit unitary $\begin{pmatrix}I&0\\0&U\end{pmatrix}$: it applies $U$ to the last $n$ qubits if the first qubit is $|1\rangle$.

:::

::: {#thm-no-cloning .theorem name="No-cloning theorem"}

There is no unitary $U$ on two qubits with $U|\phi\rangle|0\rangle=|\phi\rangle|\phi\rangle$ for every qubit $|\phi\rangle$.

:::

::: {.proof}

1. Suppose $U$ clones $|\phi\rangle$ and $|\psi\rangle$. Unitaries preserve inner products, so $\langle\phi|\langle0|\,\cdot\,|\psi\rangle|0\rangle=\langle\phi|\psi\rangle$ equals $(\langle\phi|\langle\phi|)(|\psi\rangle|\psi\rangle)=\langle\phi|\psi\rangle^2$.

2. Hence $\langle\phi|\psi\rangle\in\{0,1\}$ for all cloned pairs. This fails for $|\phi\rangle=|0\rangle$ and $|\psi\rangle=|+\rangle$, where $\langle\phi|\psi\rangle=1/\sqrt2$.

:::

The same inner-product argument shows that unitaries cannot "delete" information: no single unitary maps every state to $|0\rangle$. Cloning is impossible for unknown states, but a qubit can be moved, as in teleportation (@sec-cs-quantum-foundations-teleportation).
