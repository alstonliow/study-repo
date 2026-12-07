---
title: "Mixed States and Density Matrices"
sources: [dewolfqc-15]
requires: [cs/quantum-foundations/measurement, cs/quantum-foundations/unitary-gates]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 15 (Mixed states and general measurements), in our own wording. -->

Classically we often only know a probability distribution over the possible states of a system; a mixed state is the quantum version, a distribution over pure states, and the density matrix packages it so that all measurement statistics can be read off from one matrix.

::: {#def-density-matrix .definition name="Density matrix"}

A system that is in the pure state $|\phi_i\rangle$ with probability $p_i$ ($i=1,\dots,\ell$) has the *density matrix*

$$
\rho=\sum_{i=1}^{\ell}p_i\,|\phi_i\rangle\langle\phi_i| ,
$$

a *mixture* of the $|\phi_i\rangle$. A pure state $|\phi\rangle$ is the rank-one matrix $|\phi\rangle\langle\phi|$; for $|\phi\rangle=\alpha|0\rangle+\beta|1\rangle$ it is $\begin{pmatrix}|\alpha|^2&\alpha\beta^*\\ \alpha^*\beta&|\beta|^2\end{pmatrix}$.

:::

Weighting the vectors $|\phi_i\rangle$ themselves by $p_i$ (or $\sqrt{p_i}$) would not give a unit vector in general, which is why the weights go on the projectors.

::: {#prp-density-matrices-characterised .proposition name="Density matrices are the positive semidefinite matrices of trace 1"}

A matrix $\rho$ is a density matrix if and only if $\rho\succeq0$ and $\mathrm{Tr}(\rho)=1$. It is a pure state exactly when $\mathrm{rank}(\rho)=1$.

:::

::: {.proof}

1. If $\rho=\sum_ip_i|\phi_i\rangle\langle\phi_i|$, then $\langle v|\rho|v\rangle=\sum_ip_i|\langle v|\phi_i\rangle|^2\ge0$ for every $v$, and $\mathrm{Tr}(\rho)=\sum_ip_i\langle\phi_i|\phi_i\rangle=\sum_ip_i=1$.

2. Conversely let $\rho\succeq0$ with trace $1$. By the spectral theorem (@thm-spectral-theorem-self-adjoint), $\rho=\sum_j\lambda_j|e_j\rangle\langle e_j|$ with an orthonormal eigenbasis, $\lambda_j\ge0$ and $\sum_j\lambda_j=\mathrm{Tr}(\rho)=1$. So $\rho$ is the mixture of the orthonormal states $|e_j\rangle$ with probabilities $\lambda_j$.

3. The rank is the number of nonzero $\lambda_j$. A single nonzero eigenvalue is $1$, so $\rho=|e\rangle\langle e|$ is pure; conversely a pure state has rank one.

:::

The decomposition of a mixed state into pure states is not unique: the same $\rho$ can be written as a mixture of orthogonal states (its eigendecomposition) and also of non-orthogonal ones. For example $\frac12|0\rangle\langle0|+\frac12|1\rangle\langle1|=\frac12|+\rangle\langle+|+\frac12|-\rangle\langle-|=I/2$, the *maximally mixed* qubit. No measurement can tell these descriptions apart, since all statistics depend on $\rho$ only.

## Evolution and measurement

::: {#prp-mixed-evolution .proposition name="Unitaries and measurements on mixed states"}

Let $\rho$ be a density matrix.

1. A unitary $U$ maps $\rho\mapsto U\rho U^*$.

2. A projective measurement $P_1,\dots,P_m$ (@def-projective-measurement) gives outcome $i$ with probability $p_i=\mathrm{Tr}(P_i\rho)$, and then the state collapses to $P_i\rho P_i/p_i$.

3. A POVM $E_1,\dots,E_m$ (@def-povm) gives outcome $i$ with probability $\mathrm{Tr}(E_i\rho)$.

:::

All three follow from the pure case by linearity in $\rho$: for a pure state $U|\phi\rangle\langle\phi|U^*=(U|\phi\rangle)(U|\phi\rangle)^*$, and $\mathrm{Tr}(P_i|\phi\rangle\langle\phi|)=\lVert P_i|\phi\rangle\rVert^2$, $P_i|\phi\rangle\langle\phi|P_i=(P_i|\phi\rangle)(P_i|\phi\rangle)^*$; summing with weights $p_j$ gives the mixed formulas. As a check, measuring $|\phi\rangle=\sum_j\alpha_j|j\rangle$ with $P_i=|i\rangle\langle i|$ gives $\mathrm{Tr}(P_i|\phi\rangle\langle\phi|)=|\langle i|\phi\rangle|^2=|\alpha_i|^2$ and the post-measurement state $\alpha_i|i\rangle\langle i|\alpha_i^*/|\alpha_i|^2=|i\rangle\langle i|$, which is the Born rule (@def-born-rule). Measuring only the first register of a two-register system uses $P_i=|i\rangle\langle i|\otimes I$.

## The Bloch ball

::: {#prp-bloch-ball .proposition name="Qubit states form the Bloch ball"}

Every qubit density matrix can be written uniquely as

$$
\rho=\tfrac12\big(I+r_1X+r_2Y+r_3Z\big),\qquad r=(r_1,r_2,r_3)\in\mathbb R^3,\ \ \lVert r\rVert\le1,
$$

with the Pauli matrices $X,Y,Z$. The state is pure iff $\lVert r\rVert=1$, and $\mathrm{Tr}(\rho^2)=\frac12(1+\lVert r\rVert^2)$.

:::

::: {.proof}

1. $I,X,Y,Z$ are a basis of the real vector space of Hermitian $2\times2$ matrices, so $\rho=\frac12(r_0I+r_1X+r_2Y+r_3Z)$ with real $r_j$.

2. $X,Y,Z$ are traceless, so $1=\mathrm{Tr}(\rho)=r_0$.

3. The Paulis square to $I$ and anticommute pairwise, so $\mathrm{Tr}(\rho^2)=\frac14\mathrm{Tr}\big((1+\lVert r\rVert^2)I\big)=\frac12(1+\lVert r\rVert^2)$.

4. $\mathrm{Tr}(\rho)=1$ and $\det\rho=\frac14(1-\lVert r\rVert^2)$, so the eigenvalues are $\frac12(1\pm\lVert r\rVert)$. They are nonnegative iff $\lVert r\rVert\le1$, and one of them vanishes (rank one, pure) iff $\lVert r\rVert=1$.

:::

::: {#fig-mixed-states-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[faint] (0,0) circle (2);
\draw[->, faint] (-2.5,0) -- (2.6,0) node[lab, anchor=west] {$r_1$};
\draw[->, faint] (0,-2.4) -- (0,2.6) node[lab, anchor=south] {$r_3$};
\fill (0,0) circle (0.07) node[lab, anchor=north east] {$I/2$};
\fill (1.2,0.9) circle (0.07) node[lab, anchor=south west] {mixed};
\fill (0,2) circle (0.07) node[lab, anchor=south west] {$|0\rangle\langle0|$};
\fill (0,-2) circle (0.07) node[lab, anchor=north west] {$|1\rangle\langle1|$};
\fill (2,0) circle (0.07) node[lab, anchor=south west] {$|+\rangle\langle+|$};
\fill (-2,0) circle (0.07) node[lab, anchor=south east] {$|-\rangle\langle-|$};
\end{tikzpicture}
\end{center}
```

A slice through the Bloch ball ($r_2=0$). Pure states lie on the boundary sphere, the maximally mixed state $I/2$ is the centre, and every other mixed state is an interior point.

:::

For more than one qubit the state space has no such simple picture, but the three facts used here (psd, trace one, pure iff rank one) hold in every dimension.
