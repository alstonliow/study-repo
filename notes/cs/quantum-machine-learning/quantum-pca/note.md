---
title: "Quantum Principal Component Analysis"
sources: [dewolfqc-19]
requires: [cs/quantum-algorithms/phase-estimation, cs/quantum-information/mixed-states, cs/quantum-communication/swap-test, ai/unsupervised-learning/principal-component-analysis]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 19 (Unsupervised learning from quantum data), in our own wording; a sketch under strong assumptions, as in the source. The copy-count bound for implementing powers of e^{i rho} is cited. -->

Unsupervised learning looks for structure in unlabelled data. Principal component analysis reduces the dimension of data vectors $v_1,\dots,v_m\in\mathbb R^d$ (take unit vectors) by projecting onto the span of the top $k$ eigenvectors of the correlation matrix, and a quantum computer can find these eigenvectors as quantum states.

::: {#def-pca-correlation .definition name="Correlation matrix and principal components"}

The *correlation matrix* is $A=\sum_{i=1}^mv_iv_i^T$. Its eigenvectors for the $k$ largest eigenvalues are the *principal components*; projecting each $v_i$ onto their span keeps the most important directions of the data.

:::

Classically one diagonalises $A$ in time polynomial in $d$. Quantumly, assume (strongly) that the states $|v_i\rangle$ on $\lceil\log d\rceil$ qubits can be prepared efficiently, in time $\mathrm{polylog}(d)$. Preparing $|v_i\rangle$ for uniformly random $i$ gives the mixed state

$$
\rho=\frac1m\sum_{i=1}^m|v_i\rangle\langle v_i|=\frac1mA=\sum_{j=1}^d\lambda_j|c_j\rangle\langle c_j|,\qquad\lambda_1\ge\dots\ge\lambda_d\ge0 .
$$

::: {#prp-quantum-pca .proposition name="Quantum PCA (Lloyd, Mohseni, Rebentrost)"}

Assume $\lambda_1+\dots+\lambda_k\approx1$ and the top $k$ eigenvalues are at least $1/\mathrm{poly}(k)$ apart. Then, with $\mathrm{poly}(k)$ copies of $\rho$, one can sample the eigenpairs: with probability $\lambda_j$ one obtains $|c_j\rangle$ together with (an approximation of) $\lambda_j$.

:::

Sketch of the argument.

1. $U=e^{i\rho}$ has the same eigenvectors $|c_j\rangle$ as $\rho$, with eigenvalues $e^{i\lambda_j}$.

2. Powers $U^t$ can be implemented up to error $\varepsilon$ using $O(t^2/\varepsilon)$ copies of $\rho$ (cited; an exercise of this chapter shows the idea), without knowing $\rho$.

3. Run phase estimation (@sec-cs-quantum-algorithms-phase-estimation) with $U$, applied to a copy of $\rho$ itself, to additive error $\delta=1/\mathrm{poly}(k)$; it uses controlled $U^t$ for $t=O(1/\delta)$, so $\mathrm{poly}(k)=\mathrm{polylog}(d)$ time.

4. Ignoring the small error, phase estimation turns $\rho$ and ancilla qubits into $\sum_j\lambda_j|c_j\rangle\langle c_j|\otimes|\lambda_j\rangle\langle\lambda_j|$. Measuring the second register gives $|c_j\rangle|\lambda_j\rangle$ with probability $\lambda_j$.

5. Repeating $\mathrm{poly}(k)$ times yields $\lambda_1,\dots,\lambda_k$ and copies of the eigenstates $|c_1\rangle,\dots,|c_k\rangle$. The spacing assumption ensures the approximations of $\lambda_j$ identify which component was found.

The result is the $k$-dimensional subspace only as quantum states, not as explicit vectors. To express a vector $|v\rangle$ in it, the SWAP test (@prp-swap-test) applied to $|v\rangle$ and copies of $|c_j\rangle$ estimates $|\langle c_j|v\rangle|^2$, giving partial information on the coefficients. Quantum PCA has many drawbacks (strong state-preparation assumptions, and the method is a heuristic, since unlabelled data has no clear standard of correctness), but it shows genuinely quantum tricks. Quantum approaches to clustering also exist and are not covered.
