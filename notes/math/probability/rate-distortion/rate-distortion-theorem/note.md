---
title: "Shannon's Rate-Distortion Theorem"
sources: [mit6441-24]
requires: [math/probability/rate-distortion/rate-distortion-function, math/probability/binary-hypothesis-testing/information-projection-and-sanov]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 24, in our own wording. The achievability proof is the lecture's intuition (random codebook) with the one-shot bound cited, not reproved. -->

The converse of the last note says $R(D)\ge R_{\rm i}(D)$. For i.i.d. sources the two are equal and the information quantity has no $n$ in it.

::: {#thm-rd-single-letter .theorem name="Single-letterisation"}

For a stationary memoryless source and separable distortion, $R_{\rm i}(D)=\phi_S(D)$.

:::

::: {.proof}

1. "$\le$": for the product channel $P_{\hat S^n|S^n}=P_{\hat S|S}^n$ the distortion is the single-letter one and $I(S^n;\hat S^n)=nI(S;\hat S)$, so $\phi_{S^n}(D)\le n\phi_S(D)$.

2. "$\ge$": take any $P_{\hat S^n|S^n}$ with $\mathbb E\,d(S^n,\hat S^n)\le D$. Since the $S_j$ are independent, $I(S^n;\hat S^n)\ge\sum_jI(S_j;\hat S_j)$.

3. Each term is $\ge\phi_S(\mathbb E\,d(S_j,\hat S_j))$, and by convexity of $\phi_S$ the sum is $\ge n\,\phi_S\bigl(\frac1n\sum_j\mathbb E\,d(S_j,\hat S_j)\bigr)\ge n\phi_S(D)$, the last step because $\phi_S$ is non-increasing.

:::

::: {#thm-rate-distortion-theorem .theorem name="Shannon's rate-distortion theorem"}

Let $S^n$ be i.i.d. $P_S$, $d\ge0$ separable, $D>D_0$ and $D_{\max}<\infty$. Then
$$R(D)=R_{\rm i}(D)=\inf_{P_{\hat S|S}:\ \mathbb E\,d(S,\hat S)\le D}I(S;\hat S).$$

:::

The converse direction is @thm-rate-distortion-converse. For achievability, draw $M$ codewords $c_1,\dots,c_M$ i.i.d. from $Q_{\hat S}^n$, encode $s^n$ as the index of the nearest codeword and decode to it.

::: {.proof}

This is the lecture's heuristic; the rigorous argument is the one-shot bound below.

1. For a typical $s^n$, a fixed independent codeword is within distortion $D$ with probability about $2^{-nE(Q_{\hat S})}$, where, as in Sanov's theorem (@thm-sanov), the exponent is the divergence $E(Q_{\hat S})=\min_{P_{\hat S|S}:\ \mathbb E\,d\le D}D(P_{\hat S|S}\|Q_{\hat S}\mid P_S)$.

2. The probability that none of the $M$ independent codewords is good is $(1-2^{-nE})^M$, which tends to $0$ as soon as $M=2^{n(E+\delta)}$.

3. Minimising over $Q_{\hat S}$ gives $\min_QE(Q)=\min_{P_{\hat S|S}}\bigl[I(S;\hat S)+\min_QD(P_{\hat S}\|Q)\bigr]=\phi_S(D)$, with the inner minimum zero at $Q=P_{\hat S}$ (the golden formula, @thm-capacity-information-radius).

4. Rigorous form: for any $P_X$, $P_{Y|X}$, $\gamma>0$, $y_0$ there is a code with $M+1$ codewords and
$$\mathbb E\,d(X,\hat X)\le\mathbb E\,d(X,Y)+\mathbb E\,d(X,y_0)\,e^{-M/\gamma}+\mathbb E\bigl[d(X,y_0)\mathbf 1\{i(X;Y)>\log\gamma\}\bigr];$$
take $\log\gamma=n(I+\delta)$, $\log M=n(I+2\delta)$ and use the weak law for $i(S^n;\hat S^n)$ (with $d(X,\hat X)\le d(X,y_0)$ guaranteed by the extra codeword).

:::

If $D_{\max}=\infty$, for example Cauchy $S$ under squared error, a finite codebook cannot achieve any finite $D$ and $R(D)=\infty$ even though $R_{\rm i}(D)<\infty$; the rate can then only be approached by variable-length codes of bounded entropy. The proof extends to stationary ergodic sources with the changes familiar from channel coding.
