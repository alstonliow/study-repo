---
title: "The Rate-Distortion Function"
sources: [mit6441-23]
requires: [math/probability/information-measures/information-radius-and-saddle-point]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 23 (Sections 23.1-23.3), in our own wording; proofs in steps. The excess-to-average conversion (23.3) is stated in one sentence only. -->

Lossless compression of a continuous or very noisy source is impossible or wasteful; if some distortion is tolerable the source can be described by a finite codebook. The question is how many codewords are needed for a given average distortion $D$, and the answer is a minimum of mutual information.

::: {#def-lossy-code .definition name="Lossy code and operational rate-distortion function"}

A rate-distortion problem consists of alphabets $\mathcal A,\hat{\mathcal A}$, a single-letter distortion $d\colon\mathcal A\times\hat{\mathcal A}\to\mathbb R\cup\{+\infty\}$ and a source $S_1,S_2,\dots$; for $n$ letters the distortion is separable, $d(a^n,\hat a^n)=\frac1n\sum_id(a_i,\hat a_i)$. An $(n,M,D)$ code is an encoder $f\colon\mathcal A^n\to[M]$ and decoder $g\colon[M]\to\hat{\mathcal A}^n$ with $\mathbb E\,d(S^n,g(f(S^n)))\le D$. Put $M^*(n,D)=\min M$ and
$$R(D)=\limsup_{n\to\infty}\tfrac1n\log M^*(n,D).$$

:::

::: {#def-information-rate-distortion .definition name="Information rate-distortion function"}

For a random variable $X$ and $D\ge0$,
$$\phi_X(D)=\inf_{P_{Y|X}:\ \mathbb E\,d(X,Y)\le D}I(X;Y),\qquad R_{\rm i}(D)=\limsup_{n\to\infty}\tfrac1n\phi_{S^n}(D).$$

:::

::: {#thm-rate-distortion-converse .theorem name="General converse"}

For every lossy code $X\to W\to\hat X$ with $W\in[M]$ and $\mathbb E\,d(X,\hat X)\le D$, $\ \log M\ge\phi_X(D)$. Consequently $\log M^*(n,D)\ge\phi_{S^n}(D)$ and $R(D)\ge R_{\rm i}(D)$.

:::

::: {.proof}

1. $\log M\ge H(W)\ge I(X;W)$.

2. By data processing for mutual information (@thm-data-processing-mutual-information), $I(X;W)\ge I(X;\hat X)$.

3. The conditional law $P_{\hat X|X}$ of the code is feasible in the definition of $\phi_X(D)$, so $I(X;\hat X)\ge\phi_X(D)$.

:::

::: {#prp-phi-properties .proposition name="Properties of $\phi_X$"}

Let $D_0=\inf\{D:\phi_X(D)<\infty\}$ and $D_{\max}=\inf_{\hat x}\mathbb E\,d(X,\hat x)$.

1. $\phi_X$ is convex and non-increasing, hence continuous on $(D_0,\infty)$.
2. $\phi_X(D)=0$ for $D>D_{\max}$.
3. If $d(x,y)=D_0$ exactly when $x=y$, then $\phi_X(D_0)=I(X;X)$, which is $H(X)$ for discrete $X$.

:::

::: {.proof}

1. Convexity: $P_{Y|X}\mapsto I(P_X,P_{Y|X})$ is convex (the counterpart of @thm-mutual-information-concavity), and the constraint set is convex; a mixture of two feasible channels with distortions $D_1,D_2$ has distortion $\lambda D_1+(1-\lambda)D_2$. Monotonicity holds because the feasible set grows with $D$.

2. For $D>D_{\max}$ take $\hat X=\hat x$ deterministic with $\mathbb E\,d(X,\hat x)\le D$; then $I(X;\hat X)=0$.

3. The only feasible channel at $D_0$ is $Y=X$.

:::

For $X\sim\mathcal N(0,\sigma^2)$ and squared error, $\phi_X(D)=\frac12\log^+\frac{\sigma^2}{D}$, with $D_0=0$ and $D_{\max}=\sigma^2$ (see @sec-math-probability-rate-distortion-evaluating-rate-distortion). The function $R_{\rm i}$ inherits all of these properties, and for a stationary ergodic discrete source with the distortion of property 3, $R_{\rm i}(D_0)$ is the entropy rate.

The operational and information quantities coincide for memoryless sources (next note). A code for *excess* distortion, $P[d(X,\hat X)>D]\le\epsilon$, becomes a code for average distortion by adding one more codeword $\hat x_0$ sent whenever the distortion is exceeded; if $(\mathbb E\,d(X,\hat x_0)^p)^{1/p}<\infty$ for some $p>1$, Hölder's inequality bounds the extra distortion by $\epsilon^{1-1/p}$ times that moment, so the two notions give the same rate.
