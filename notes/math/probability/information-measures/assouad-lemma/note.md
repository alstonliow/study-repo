---
title: "Assouad's Lemma"
sources: [mit6441-14]
requires: [math/probability/information-measures/fano-and-le-cam]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 14 (Section 14.2.2), in our own wording; the minimax form is the lecture's closing remark, proved here in steps. Not covered: Yang–Barron metric-entropy method (not in the lecture notes). -->

Fano's method packs the parameter space with few well-separated points; when the unknown is a vector of $k$ coordinates, Assouad's lemma instead reduces the whole problem to $k$ independent two-point tests, one per coordinate, and loses only a constant.

::: {#thm-assouad-bit-error .theorem name="Assouad's lemma (bit-error form)"}

Let $W=(S_1,\dots,S_k)$ be $k$ bits and $\hat W=(\hat S_1,\dots,\hat S_k)$ any decision, with bit error rate $P_b=\frac1k\sum_{i}P[S_i\ne\hat S_i]$. Then
$$P_b\ \ge\ \min\bigl\{P[\hat W=c'\mid W=c]\ :\ c,c'\in\mathbb F_2^k,\ d_H(c,c')=1\bigr\}.$$
More generally, for $A,B\in\mathbb F_2^k$ with arbitrary joint law and any $r\ge1$,
$$\frac1k\,\mathbb E\,d_H(A,B)\ \ge\ \binom{k-1}{r-1}P_{r,\min},\qquad P_{r,\min}=\min\{P[B=c'\mid A=c]:\ d_H(c,c')=r\}.$$

:::

::: {.proof}

1. Let $e_i$ be the $i$-th unit vector. If $\hat W=W+e_i$ then exactly the bit $i$ is wrong, so $\mathbf 1\{S_i\ne\hat S_i\}\ge\mathbf 1\{\hat W=W+e_i\}$.

2. Sum over $i$, divide by $k$ and take expectations: $P_b\ge\frac1k\sum_iP[\hat W=W+e_i]$.

3. Each term is an average over $c$ of $P[\hat W=c+e_i\mid W=c]$, hence at least the minimum over neighbouring pairs $(c,c')$. This is the first claim.

4. General form: given $A=a$, the number of $b$ at distance $r$ from $a$ is $\binom kr$, so $P[d_H(A,B)=r\mid A=a]\ge\binom krP_{r,\min}$. Also $d_H\ge r\,\mathbf 1\{d_H=r\}$, so $\frac1k\mathbb E\,d_H\ge\frac rk\binom krP_{r,\min}=\binom{k-1}{r-1}P_{r,\min}$.

:::

::: {#thm-assouad-minimax .theorem name="Assouad's lemma (minimax form)"}

Let $\{P_\theta:\theta\in\{0,\epsilon\}^k\}$ be a model on a hypercube and $\hat\theta$ any estimator. Then
$$\inf_{\hat\theta}\ \sup_{\theta}\ \mathbb E_\theta\|\hat\theta-\theta\|_1\ \ge\ \frac{k\epsilon}{4}\ \min_{d_H(\theta,\theta')=1}\bigl(1-\operatorname{TV}(P_\theta,P_{\theta'})\bigr).$$

:::

::: {.proof}

1. The supremum is at least the average over $\theta$ uniform on the cube. Round each $\hat\theta_i$ to the nearer point $\psi_i\in\{0,\epsilon\}$. If $\psi_i\ne\theta_i$ then $|\hat\theta_i-\theta_i|\ge\epsilon/2$, so $\mathbb E\|\hat\theta-\theta\|_1\ge\frac\epsilon2\sum_iP[\psi_i\ne\theta_i]$.

2. Fix $i$. Conditioned on the other coordinates $\theta_{-i}$, the bit $\theta_i$ is uniform and $\psi_i$ is a test between $P_{(\theta_{-i},0)}$ and $P_{(\theta_{-i},\epsilon)}$. By @thm-le-cam its error probability under the uniform prior is at least $\frac12\bigl(1-\operatorname{TV}(P_{(\theta_{-i},0)},P_{(\theta_{-i},\epsilon)})\bigr)$.

3. These two laws are neighbours on the cube, so the bound is at least $\frac12\min_{d_H=1}(1-\operatorname{TV})$ for every $\theta_{-i}$; average over $\theta_{-i}$.

4. Summing over the $k$ coordinates gives $\frac\epsilon2\cdot k\cdot\frac12\min(1-\operatorname{TV})$.

:::

With $\operatorname{TV}\le\sqrt{D/2}$ (@thm-pinsker) the minimum is computable from the Kullback–Leibler divergence between neighbours, which for $n$ i.i.d. samples is $n$ times the single-sample divergence; this recovers rates such as $k/\sqrt n$-type bounds for $k$-dimensional location problems.
