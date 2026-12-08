---
title: "Uniform Laws and Glivenko–Cantelli Classes"
sources: [cmu36705-7, cmu36705-8]
requires: [ai/learning-theory/vc-dimension, math/statistics/foundations/empirical-cdf]
status: draft
---

<!-- Added 2026-12-08 from CMU 36-705 Lectures 7 and 8, in our own wording. The VC theorem and Sauer's lemma are quoted; the proof of the VC theorem goes through the Rademacher note. -->

The law of large numbers says that for one event $A$ the empirical frequency $P_n(A)$ approaches $P(A)$. Learning needs it simultaneously for a whole family of events, such as all classifiers in a class. Uniform convergence of the empirical CDF (@thm-glivenko-cantelli) is the first example.

::: {#def-uniform-deviation .definition name="Uniform deviation and Glivenko–Cantelli class"}

Let $X_1,\dots,X_n\sim P$ be i.i.d. and $\mathcal F$ a class of integrable functions. The *uniform deviation* (empirical process) is
$$\Delta_n(\mathcal F)=\sup_{f\in\mathcal F}\Bigl|\frac1n\sum_{i=1}^nf(X_i)-E f(X)\Bigr|.$$
For a class $\mathcal A$ of sets, $\Delta_n(\mathcal A)=\sup_{A\in\mathcal A}|P_n(A)-P(A)|$ with $P_n(A)=\frac1n\sum_i\mathbf 1[X_i\in A]$. The class is a *Glivenko–Cantelli class* (for $P$) if $\Delta_n(\mathcal F)\to0$ in probability.

:::

The empirical CDF corresponds to the class $\mathcal A=\{(-\infty,x]:x\in\mathbb R\}$, for which $\Delta_n=\sup_x|F_n(x)-F(x)|$, so the Glivenko–Cantelli theorem says that this class is Glivenko–Cantelli for every $P$.

Pointwise control does not give uniform control. For each fixed $x$, Hoeffding's inequality gives $\Pr(|F_n(x)-F(x)|\ge\varepsilon)\le2e^{-2n\varepsilon^2}$, but compare $g_n=\mathbf 1_{\{n\}}$ with $g=0$: $g_n(x)\to g(x)$ at every $x$, yet $\sup_x|g_n-g|=1$.

::: {#exm-gc-failure .example name="A class that is too large"}

Let $P$ be continuous on $[0,1]$ and $\mathcal A$ all finite subsets of $[0,1]$. Then $P(A)=0$ for every $A\in\mathcal A$, but the set $A=\{X_1,\dots,X_n\}\in\mathcal A$ has $P_n(A)=1$. So $\Delta_n(\mathcal A)=1$ for every $n$, and $\mathcal A$ is not Glivenko–Cantelli.

:::

::: {#thm-uniform-finite-class .theorem name="Finite classes pay a logarithm"}

If $\mathcal A=\{A_1,\dots,A_N\}$, then for every $\delta\in(0,1)$, with probability at least $1-\delta$,
$$\Delta_n(\mathcal A)\le\sqrt{\frac{\ln(2N/\delta)}{2n}}.$$

:::

::: {.proof}

1. By Hoeffding's inequality (@thm-hoeffding-inequality) for the $\{0,1\}$-valued variables $\mathbf 1[X_i\in A_j]$, $\Pr(|P_n(A_j)-P(A_j)|\ge t)\le2e^{-2nt^2}$.

2. By the union bound over $j\le N$, $\Pr(\Delta_n(\mathcal A)\ge t)\le2Ne^{-2nt^2}$.

3. Set the right side equal to $\delta$ and solve for $t$.

:::

This is the same bound as for ERM with a finite class (@thm-uniform-convergence-finite). To handle infinite classes the cardinality $N$ is replaced by a combinatorial count.

::: {#def-shatter-coefficient .definition name="Shatter coefficient"}

For points $z_1,\dots,z_n$ let $N_{\mathcal A}(z_1,\dots,z_n)=\bigl|\{\{z_1,\dots,z_n\}\cap A:A\in\mathcal A\}\bigr|\le2^n$, the number of subsets of the points picked out by $\mathcal A$. The *$n$-th shatter coefficient* is $s(\mathcal A,n)=\max_{z_1,\dots,z_n}N_{\mathcal A}(z_1,\dots,z_n)$.

:::

For left half-lines in $\mathbb R$, $s(\mathcal A,n)=n+1$: $n$ ordered points are cut into a left part and a right part in $n+1$ ways.

::: {#thm-vc-theorem .theorem name="VC theorem, quoted"}

For every distribution $P$ and class $\mathcal A$ of sets,
$$\Pr\bigl(\Delta_n(\mathcal A)\ge t\bigr)\le8\,s(\mathcal A,n)\,e^{-nt^2/32}.$$

:::

The proof uses a ghost sample and symmetrization (@sec-ai-learning-theory-rademacher-complexity). The bound is distribution-free, and it turns uniform convergence into a counting problem. For the empirical CDF, $s(\mathcal A,n)=n+1$ gives $\Pr(\sup_x|F_n-F|\ge t)\le8(n+1)e^{-nt^2/32}\to0$, a new proof of the Glivenko–Cantelli theorem with a rate.

::: {#thm-sauer .theorem name="Sauer's lemma, quoted"}

If $\mathcal A$ has VC dimension $d<\infty$ (@def-vc-dimension), then $s(\mathcal A,n)\le(n+1)^d$ for $n>d$.

:::

So $s(\mathcal A,n)$ equals $2^n$ up to $n=d$ and is polynomial afterwards. With probability at least $1-\delta$, $\Delta_n(\mathcal A)\le\sqrt{\frac{32}n[d\ln(n+1)+\ln(8/\delta)]}$, of order $\sqrt{d\ln n/n}$. If $d=\infty$ there is a distribution for which uniform convergence fails.

Some VC dimensions: left half-lines $1$; intervals $2$; half-spaces in $\mathbb R^d$ $d+1$; axis-parallel rectangles in $\mathbb R^d$ $2d$; closed balls in $\mathbb R^d$ at most $d+2$; convex polygons in $\mathbb R^2$ infinite; a finite class of $N$ sets at most $\log_2N$. For binary classification, a class $\mathcal H$ of classifiers induces the sets $\{(x,y):h(x)\ne y\}$, and uniform convergence of the empirical risk over $\mathcal H$ is $\Delta_n$ of that set system, so the VC dimension of $\mathcal H$ controls ERM (@thm-vc-uniform-convergence).
