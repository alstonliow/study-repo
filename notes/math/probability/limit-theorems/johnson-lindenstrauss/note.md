---
title: "The Johnson–Lindenstrauss Lemma"
sources: [cmu36705-3]
requires: [math/probability/limit-theorems/gaussian-and-chi-square-concentration]
status: draft
---

<!-- Added 2026-12-08 from CMU 36-705 Lecture 3 (section 7), in our own wording. -->

A data set of $n$ points in $\mathbb R^d$ with $d$ very large is expensive to store. A random linear map to $\mathbb R^m$ with $m\ll d$ can keep all pairwise distances almost exactly, and $m$ depends on $n$ only logarithmically.

::: {#thm-johnson-lindenstrauss .theorem name="Johnson–Lindenstrauss lemma"}

Let $x_1,\dots,x_n\in\mathbb R^d$, $\varepsilon\in(0,1)$ and $\delta\in(0,1)$. Let $Z\in\mathbb R^{m\times d}$ have i.i.d. $N(0,1)$ entries and $F(x)=\frac1{\sqrt m}Zx$. If
$$m\ge\frac{16\ln(n/\delta)}{\varepsilon^2},$$
then with probability at least $1-\delta$, simultaneously for all pairs $j,k$,
$$(1-\varepsilon)\|x_j-x_k\|_2^2\le\|F(x_j)-F(x_k)\|_2^2\le(1+\varepsilon)\|x_j-x_k\|_2^2.$$

:::

::: {.proof}

1. Fix a pair $j\ne k$ and put $a=(x_j-x_k)/\|x_j-x_k\|_2$, a unit vector. Then $\|F(x_j)-F(x_k)\|_2^2/\|x_j-x_k\|_2^2=\frac1m\sum_{i=1}^m\langle Z_i,a\rangle^2$, where $Z_i$ is the $i$-th row of $Z$.

2. The inner products $T_i=\langle Z_i,a\rangle=\sum_la_lZ_{il}$ are Gaussian with mean $0$ and variance $\sum_la_l^2=1$, and they are independent across rows. So $T_1,\dots,T_m$ are i.i.d. $N(0,1)$.

3. By @thm-chi-square-tail, the pair fails the $(1\pm\varepsilon)$ condition with probability at most $2e^{-m\varepsilon^2/8}$.

4. There are $\binom n2\le n^2/2$ pairs. By the union bound, the probability that some pair fails is at most $n^2e^{-m\varepsilon^2/8}$.

5. With $m\ge16\ln(n/\delta)/\varepsilon^2$ we have $n^2e^{-m\varepsilon^2/8}\le n^2(\delta/n)^2=\delta^2\le\delta$.

:::

The target dimension $m$ does not depend on $d$ and grows only like $\log n$; this comes entirely from the exponential tail, since a Chebyshev-type tail would force $m$ to grow polynomially in $n$. The map is oblivious: $Z$ is drawn without looking at the data.
