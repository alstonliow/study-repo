---
title: "Gaussian Concentration and the Chi-Square Tail"
sources: [cmu36705-3]
requires: [math/probability/limit-theorems/sub-gaussian-variables]
status: draft
---

<!-- Added 2026-12-08 from CMU 36-705 Lecture 3 (sections 5 and 6), in our own wording. The Lipschitz concentration inequality is quoted without proof, as in the lecture. -->

Averages of bounded variables concentrate, and so do smooth functions of Gaussian variables and sums of squares of Gaussians. The second case is what controls random projections (@sec-math-probability-limit-theorems-johnson-lindenstrauss).

::: {#thm-gaussian-lipschitz-concentration .theorem name="Concentration of Lipschitz functions of a Gaussian vector, quoted"}

Let $f:\mathbb R^n\to\mathbb R$ satisfy $|f(x)-f(y)|\le L\|x-y\|_2$ for all $x,y$, and let $Z_1,\dots,Z_n$ be i.i.d. $N(0,1)$. Then for all $t\ge0$
$$\Pr\bigl(|f(Z)-E f(Z)|\ge t\bigr)\le2e^{-t^2/(2L^2)}.$$

:::

The bound has the same form as the tail of a single $N(0,L^2)$ variable and does not depend on the dimension $n$. It is the Gaussian counterpart of the bounded differences inequality (@sec-math-combinatorics-concentration-and-entropy-bounded-differences-inequality), where the changes of one coordinate are bounded instead.

::: {#thm-chi-square-tail .theorem name="Chi-square tail"}

Let $Z_1,\dots,Z_n$ be i.i.d. $N(0,1)$. For all $t\in(0,1)$
$$\Pr\Bigl(\Bigl|\frac1n\sum_{k=1}^nZ_k^2-1\Bigr|\ge t\Bigr)\le2e^{-nt^2/8}.$$

:::

::: {.proof}

1. For $s<\tfrac12$, $E[e^{sZ^2}]=(1-2s)^{-1/2}$, so $E\bigl[e^{s(Z^2-1)}\bigr]=\exp\bigl(-s-\tfrac12\ln(1-2s)\bigr)$.

2. Expanding $-\tfrac12\ln(1-2s)=s+s^2+\tfrac43s^3+\cdots$ shows that $-s-\tfrac12\ln(1-2s)\le2s^2$ for $|s|\le\tfrac14$ (a direct check of the remaining series; the value at $s=\frac14$ is about $0.097<\frac18$). Hence $E[e^{s(Z^2-1)}]\le e^{2s^2}$ for $|s|\le\frac14$.

3. By independence and Markov's inequality, for $0<s\le\frac14$,
   $$\Pr\Bigl(\sum_k(Z_k^2-1)\ge nt\Bigr)\le e^{-snt}\,e^{2ns^2}.$$

4. Take $s=t/4$, which is allowed because $t<1$: the exponent becomes $-nt^2/4+nt^2/8=-nt^2/8$.

5. The lower tail is the same with $-s$ in place of $s$, and the union bound gives the factor $2$.

:::

A $\chi^2_n$ variable is $\sum_kZ_k^2$, so the theorem says that $\chi^2_n/n$ is within $t$ of $1$ except with probability $2e^{-nt^2/8}$. Such a variable is *sub-exponential*: its tail is exponential, not Gaussian, for large deviations (the restriction $t<1$ reflects this), and Gaussian for small ones.

The tail bound is used together with the union bound $\Pr(\bigcup_iA_i)\le\sum_i\Pr(A_i)$: a failure probability that is exponentially small for each of polynomially many events remains small for all of them together.
