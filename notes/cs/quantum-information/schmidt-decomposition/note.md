---
title: "Reduced Density Matrices and the Schmidt Decomposition"
sources: [dewolfqc-18]
requires: [cs/quantum-information/mixed-states]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 18 (Reduced density matrices and the Schmidt decomposition), in our own wording; the existence proof is arranged so that it also gives the corollary used for bit commitment. -->

An entangled pure state of Alice and Bob is not a product, yet each party's own part has a perfectly good description as a mixed state. The Schmidt decomposition writes any bipartite pure state in the simplest possible form and makes these local states easy to read off.

::: {#def-partial-trace .definition name="Partial trace and reduced density matrix"}

The *partial trace* over Bob's part is the linear map with $\mathrm{Tr}_B(C\otimes D)=C\cdot\mathrm{Tr}(D)$ on product matrices, extended linearly. For a bipartite state $\rho_{AB}$ (pure or mixed, entangled or not), $\rho_A=\mathrm{Tr}_B(\rho_{AB})$ is Alice's *reduced* (local) density matrix; it contains all that she can observe by acting on her part only. Similarly $\rho_B=\mathrm{Tr}_A(\rho_{AB})$.

:::

Two facts follow directly. Since $\mathrm{Tr}\big(|a\rangle\langle b|\big)=\langle b|a\rangle$, the partial trace of a pure state is easy to compute. And for every matrix $M$ on Bob's space, $\mathrm{Tr}\big(\rho_{AB}(I\otimes M)\big)=\mathrm{Tr}(\rho_BM)$ (true for product matrices, hence by linearity for all).

::: {#exm-epr-reduced .example name="Reduced state of an EPR pair"}

For $|\phi\rangle=\frac1{\sqrt2}(|00\rangle+|11\rangle)$,

$$
|\phi\rangle\langle\phi|=\tfrac12\big(|0\rangle\langle0|\otimes|0\rangle\langle0|+|0\rangle\langle1|\otimes|0\rangle\langle1|+|1\rangle\langle0|\otimes|1\rangle\langle0|+|1\rangle\langle1|\otimes|1\rangle\langle1|\big),
$$

and tracing out Bob kills the two cross terms, since $\mathrm{Tr}(|0\rangle\langle1|)=0$, leaving $\rho_A=\frac12(|0\rangle\langle0|+|1\rangle\langle1|)=I/2$: Alice's local state is a fair coin flip. Likewise $\rho_B=I/2$, and $\rho_{AB}\ne\rho_A\otimes\rho_B$; tracing out removes the entanglement.

:::

::: {#thm-schmidt .theorem name="Schmidt decomposition"}

For every bipartite pure state $|\phi\rangle$ there are an integer $d\ge1$ (the *Schmidt rank*), orthonormal states $|a_1\rangle,\dots,|a_d\rangle$ of Alice, orthonormal states $|b_1\rangle,\dots,|b_d\rangle$ of Bob, and reals $\lambda_1,\dots,\lambda_d>0$ with $\sum_i\lambda_i^2=1$ (the *Schmidt coefficients*) such that

$$
|\phi\rangle=\sum_{i=1}^d\lambda_i\,|a_i\rangle|b_i\rangle .
$$

Moreover $\rho_B=\sum_i\lambda_i^2|b_i\rangle\langle b_i|$ and $\rho_A=\sum_i\lambda_i^2|a_i\rangle\langle a_i|$, so $d=\mathrm{rank}(\rho_A)=\mathrm{rank}(\rho_B)$ and the $\lambda_i^2$ are their nonzero eigenvalues.

:::

::: {.proof}

1. Let $\rho_B=\sum_{i=1}^d\mu_i|b_i\rangle\langle b_i|$ be a spectral decomposition (@thm-spectral-theorem-self-adjoint) with orthonormal $|b_i\rangle$ and positive eigenvalues $\mu_i$ ($\rho_B$ is a density matrix, @prp-density-matrices-characterised); $d$ is its rank and $\sum_i\mu_i=1$. Put $\lambda_i=\sqrt{\mu_i}$.

2. The component of $|\phi\rangle$ in (Alice)$\otimes$(orthogonal complement of the range of $\rho_B$) has squared norm $\mathrm{Tr}\big(\rho_B\,\Pi\big)=0$, where $\Pi$ projects onto that complement, so $|\phi\rangle=(I\otimes\sum_i|b_i\rangle\langle b_i|)|\phi\rangle=\sum_i\big((I\otimes\langle b_i|)|\phi\rangle\big)|b_i\rangle$.

3. Define Alice's vectors $|a_i\rangle=\lambda_i^{-1}(I\otimes\langle b_i|)|\phi\rangle$. Then $|\phi\rangle=\sum_i\lambda_i|a_i\rangle|b_i\rangle$.

4. The $|a_i\rangle$ are orthonormal: $\langle a_j|a_i\rangle=(\lambda_i\lambda_j)^{-1}\langle\phi|(I\otimes|b_j\rangle\langle b_i|)|\phi\rangle=(\lambda_i\lambda_j)^{-1}\mathrm{Tr}(\rho_B|b_j\rangle\langle b_i|)=(\lambda_i\lambda_j)^{-1}\langle b_i|\rho_B|b_j\rangle=\delta_{ij}$.

5. Tracing out Alice (resp. Bob) in $\sum_{i,j}\lambda_i\lambda_j|a_i\rangle\langle a_j|\otimes|b_i\rangle\langle b_j|$ and using orthonormality gives $\rho_B=\sum_i\lambda_i^2|b_i\rangle\langle b_i|$ and $\rho_A=\sum_i\lambda_i^2|a_i\rangle\langle a_i|$.

:::

The Schmidt rank and the coefficients are unique (they are determined by $\rho_B$), while the bases are not if some $\lambda_i$ coincide. For example $\frac1{\sqrt2}(|00\rangle+|11\rangle)=\frac1{\sqrt2}(|{+}{+}\rangle+|{-}{-}\rangle)$ are two Schmidt decompositions of the EPR pair, which has Schmidt rank $2$ and coefficients $\lambda_1=\lambda_2=1/\sqrt2$. A product state has rank $1$.

The proof of @thm-schmidt starts from $\rho_B$ alone, so the Bob-side data $\{\lambda_i,|b_i\rangle\}$ depend only on $\rho_B$. This is what is needed for bit commitment:

::: {#cor-same-reduced-state .corollary name="Same reduced state, same Bob side"}

If two bipartite pure states $|\phi_0\rangle,|\phi_1\rangle$ have the same reduced state $\rho_B$ on Bob's side, then they have Schmidt decompositions with the same coefficients $\lambda_i$ and the same Bob vectors $|b_i\rangle$:

$$
|\phi_0\rangle=\sum_i\lambda_i|a_i\rangle|b_i\rangle,\qquad|\phi_1\rangle=\sum_i\lambda_i|a'_i\rangle|b_i\rangle,
$$

and then $|\phi_1\rangle=(U\otimes I)|\phi_0\rangle$ for the unitary $U$ on Alice's space with $U|a_i\rangle=|a'_i\rangle$ (extended arbitrarily to a unitary).

:::

The proof is the proof of @thm-schmidt applied to both states with the same spectral decomposition of $\rho_B$; $U$ is unitary because it maps one orthonormal set to another, which can be extended to orthonormal bases.
