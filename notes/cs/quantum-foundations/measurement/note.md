---
title: "Measurement: Projective Measurements, Observables and POVMs"
sources: [dewolfqc-1]
requires: [cs/quantum-foundations/quantum-states, math/linear-algebra/inner-product-spaces/spectral-theorem]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 1 (Measurement), in our own wording. The projector facts used are those of @thm-projection-onto-subspace and @prp-projection-matrix-properties. -->

We cannot see a superposition itself, only a classical outcome; a measurement is the rule that turns amplitudes into outcome probabilities and a new state.

## Computational basis and projective measurements

::: {#def-born-rule .definition name="Measurement in the computational basis (Born rule)"}

Measuring $|\phi\rangle=\sum_j\alpha_j|j\rangle$ in the computational basis gives outcome $j$ with probability $|\alpha_j|^2$, and the state then *collapses* to $|j\rangle$.

:::

Because $e^{i\theta}|\phi\rangle$ has the same outcome probabilities as $|\phi\rangle$, a *global phase* $e^{i\theta}$ has no physical meaning. A relative phase between amplitudes does matter, because it changes how amplitudes interfere under later gates.

::: {#def-projective-measurement .definition name="Projective measurement"}

A *projective measurement* with $m$ outcomes is a collection of projectors $P_1,\dots,P_m$ on the same space with $\sum_jP_j=I$; then $P_iP_j=0$ for $i\ne j$. Applied to $|\phi\rangle$ it gives outcome $j$ with probability

$$
p_j=\lVert P_j|\phi\rangle\rVert^2=\langle\phi|P_j|\phi\rangle=\mathrm{Tr}\big(P_j|\phi\rangle\langle\phi|\big),
$$

and the state collapses to $P_j|\phi\rangle/\lVert P_j|\phi\rangle\rVert$.

:::

The probabilities sum to $1$: by linearity of the trace, $\sum_j\mathrm{Tr}(P_j|\phi\rangle\langle\phi|)=\mathrm{Tr}\big((\sum_jP_j)|\phi\rangle\langle\phi|\big)=\mathrm{Tr}(|\phi\rangle\langle\phi|)=\langle\phi|\phi\rangle=1$. If $|\phi\rangle$ lies inside the range of one $P_j$, the outcome is that $j$ with certainty.

::: {#exm-measurement-types .example name="Basis, partial and coarse measurements"}

1. *Computational basis:* $P_j=|j\rangle\langle j|$; then $P_j|\phi\rangle=\alpha_j|j\rangle$, recovering @def-born-rule. Any other orthonormal basis $|\psi_j\rangle$ gives the projectors $|\psi_j\rangle\langle\psi_j|$ and probabilities $|\langle\psi_j|\phi\rangle|^2$.

2. *First qubit only:* on $n$ qubits, $P_b=|b\rangle\langle b|\otimes I_{2^{n-1}}$ for $b\in\{0,1\}$. For $\frac1{\sqrt3}|0\rangle|\phi\rangle+\sqrt{\tfrac23}|1\rangle|\psi\rangle$ with unit vectors $|\phi\rangle,|\psi\rangle$, outcome $0$ has probability $1/3$ and leaves $|0\rangle|\phi\rangle$; outcome $1$ has probability $2/3$ and leaves $|1\rangle|\psi\rangle$.

3. *First $n$ qubits of $n+m$:* $P_j=|j\rangle\langle j|\otimes I_{2^m}$ for $j\in\{0,1\}^n$.

4. *Coarse:* on $\mathbb C^N$ with $N$ even, $P_1=\sum_{j<N/2}|j\rangle\langle j|$ and $P_2=\sum_{j\ge N/2}|j\rangle\langle j|$ have rank $N/2$ and only tell the half in which the basis state lies.

:::

## Observables

::: {#def-observable .definition name="Observable"}

A projective measurement with projectors $P_i$ and distinct real outcomes $\lambda_i$ is encoded as the *observable* $M=\sum_i\lambda_iP_i$. This $M$ is Hermitian, and conversely every Hermitian matrix has a spectral decomposition of this form (@thm-spectral-theorem-self-adjoint). The expected outcome on $|\phi\rangle$ is

$$
\sum_i\lambda_i\,\mathrm{Tr}\big(P_i|\phi\rangle\langle\phi|\big)=\mathrm{Tr}\big(M|\phi\rangle\langle\phi|\big)=\langle\phi|M|\phi\rangle .
$$

:::

For example $Z=|0\rangle\langle0|-|1\rangle\langle1|$ is the computational-basis measurement with outcomes $+1,-1$. An observable $A$ on the first part of a bipartite state acts as $A\otimes I$, one on the second part as $I\otimes B$. Measuring $A$ and $B$ separately is different from measuring $A\otimes B$ (one outcome instead of two, and a different post-measurement state), but the product of the two separate outcomes has the distribution of the joint outcome.

## POVMs

::: {#def-povm .definition name="POVM"}

If only the outcome distribution matters, the most general measurement is a *positive-operator-valued measure*: positive semidefinite matrices $E_1,\dots,E_m$ with $\sum_iE_i=I$, giving outcome $i$ with probability $\mathrm{Tr}(E_i|\phi\rangle\langle\phi|)$. A projective measurement is the case where every $E_i$ is a projector; every POVM can be simulated by a projective measurement on a larger space (Neumark's theorem).

:::

::: {#exm-povm-unambiguous .example name="Unambiguous discrimination of $|0\rangle$ and $|+\rangle$"}

The states $|0\rangle$ and $|+\rangle=\frac1{\sqrt2}(|0\rangle+|1\rangle)$ are not orthogonal, so no projective measurement tells them apart without error. With $|-\rangle=\frac1{\sqrt2}(|0\rangle-|1\rangle)$ take

$$
E_0=\tfrac12|-\rangle\langle-|,\qquad E_1=\tfrac12|1\rangle\langle1|,\qquad E_2=I-E_0-E_1=\tfrac14\begin{pmatrix}3&1\\1&1\end{pmatrix}.
$$

1. $E_0,E_1\succeq0$ by construction, and $E_2$ has trace $1$ and determinant $\frac18>0$, hence is positive semidefinite; so this is a POVM.

2. On $|0\rangle$: $p_0=\frac12|\langle0|-\rangle|^2=\frac14$, $p_1=\frac12|\langle0|1\rangle|^2=0$, $p_2=\frac34$. On $|+\rangle$: $p_0=\frac12|\langle+|-\rangle|^2=0$, $p_1=\frac12|\langle+|1\rangle|^2=\frac14$, $p_2=\frac34$.

So outcome $0$ or $1$ is never wrong, and outcome $2$ means "don't know". The success probability $\frac14$ can be improved (exercise).

:::

::: {#fig-measurement-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->, faint] (-0.5,0) -- (3.4,0); \draw[->, faint] (0,-2.2) -- (0,3.4);
\draw[->, emph] (0,0) -- (3,0) node[lab, anchor=west] {$|0\rangle$};
\draw[->, emph] (0,0) -- (0,3) node[lab, anchor=south] {$|1\rangle$};
\draw[->, bold] (0,0) -- (2.1,2.1) node[lab, anchor=south west] {$|+\rangle$};
\draw[->, bold] (0,0) -- (2.1,-2.1) node[lab, anchor=north west] {$|-\rangle$};

\end{tikzpicture}
\end{center}
```

The real plane of qubit states. $|0\rangle\perp|1\rangle$ and $|+\rangle\perp|-\rangle$, while $|0\rangle$ and $|+\rangle$ make an angle of $45^\circ$. The POVM element $E_0$ lives on $|-\rangle$, which is orthogonal to $|+\rangle$, and $E_1$ on $|1\rangle$, orthogonal to $|0\rangle$.

:::
