---
title: "The Shannon–McMillan Theorem"
sources: [mit6441-8]
requires: [math/probability/lossless-compression/fixed-length-compression, math/probability/information-measures/entropy-rate, math/probability/measure-theoretic/ergodic-theorems]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 8 (Theorem 8.1, Corollaries 8.1 and 8.2, Section 8.2 for Markov chains), in our own wording; the general proof (maximal ergodic lemma, Sinai generator theorem) is not reproduced. -->

Real sources are not i.i.d., but the compression limit survives: for a stationary ergodic source the per-symbol information $\frac1n\log\frac1{P_{S^n}(S^n)}$ converges to the entropy rate, exactly as the law of large numbers gives for an i.i.d. source.

::: {#thm-shannon-mcmillan .theorem name="Shannon–McMillan (–Breiman)"}

Let $S_1,S_2,\dots$ be a stationary ergodic process on a finite alphabet with entropy rate $\bar H=\lim_n\frac1nH(S^n)$ (@def-entropy-rate). Then
$$\frac1n\log\frac1{P_{S^n}(S^n)}\longrightarrow\bar H$$
in probability, in $L^1$ and almost surely.

:::

The three modes of convergence are due to Shannon (1948, Markov chains, in probability), McMillan (1953, $L^1$) and Breiman (1957, almost surely). We prove the Markov case, which shows where ergodicity enters, and quote the general case.

::: {.proof}

*Stationary ergodic Markov chain with transition matrix $P$ and stationary law $\pi$ (@prp-markov-entropy-rate).*

1. By the Markov property, $\log\frac1{P_{S^n}(S^n)}=\log\frac1{\pi(S_1)}+\sum_{i=1}^{n-1}\log\frac1{P(S_i,S_{i+1})}$.

2. The function $f(S_i,S_{i+1})=\log\frac1{P(S_i,S_{i+1})}$ of two consecutive coordinates is integrable (finite alphabet). Birkhoff's ergodic theorem (@thm-birkhoff-ergodic) gives
$$\frac1n\sum_{i=1}^{n-1}f(S_i,S_{i+1})\to\mathbb E f(S_1,S_2)=H(S_2\mid S_1)=\bar H$$
almost surely and in $L^1$.

3. The first term $\frac1n\log\frac1{\pi(S_1)}$ tends to $0$. $\square$

:::

The general case is approximated by $m$-th order Markov chains: for fixed $m$ the same argument shows $\frac1n\log\frac1{P^{(m)}(S^n)}\to H(S_{m+1}\mid S^m)$, and one controls the difference between $P_{S^n}$ and its $m$-th order approximation uniformly in $n$ with the maximal ergodic lemma, then lets $m\to\infty$.

::: {#cor-aep-ergodic .corollary name="AEP for stationary ergodic sources"}

For $\delta>0$ let $T_n^\delta=\{s^n:|\frac1n\log\frac1{P_{S^n}(s^n)}-\bar H|\le\delta\}$. Then $\Pr[S^n\in T_n^\delta]\to1$ and
$$2^{n(\bar H-\delta)}(1+o(1))\le|T_n^\delta|\le2^{n(\bar H+\delta)}.$$

:::

::: {.proof}

1. The first claim is @thm-shannon-mcmillan.

2. Each element of $T_n^\delta$ has probability at least $2^{-n(\bar H+\delta)}$, so $|T_n^\delta|\le2^{n(\bar H+\delta)}$.

3. For the lower bound, $\Pr[S^n\in T_n^\delta]\to1$ and each element has probability at most $2^{-n(\bar H-\delta)}$, so $|T_n^\delta|\ge(1-o(1))2^{n(\bar H-\delta)}$. $\square$

:::

::: {#cor-compression-ergodic .corollary name="Source coding for ergodic sources"}

For a stationary ergodic source, $\frac1n\ell(f^*(S^n))\to\bar H$ in probability, and
$$\lim_{n\to\infty}\epsilon^*(S^n,nR)=\begin{cases}0,&R>\bar H,\\1,&R<\bar H.\end{cases}$$

:::

::: {.proof}

1. By @thm-code-length-distribution with $k=nu$ and $\tau=\sqrt n$, the distribution function of $\frac1n\ell(f^*(S^n))$ at $u$ is squeezed between those of $\frac1n\log\frac1{P_{S^n}(S^n)}$ at $u$ and at $u+n^{-1/2}$, up to $2^{1-\sqrt n}$.

2. By @thm-shannon-mcmillan these converge to $\mathbf 1\{u\ge\bar H\}$ at every $u\neq\bar H$.

3. The statement for $\epsilon^*$ follows from @thm-fixed-length-limit, since $\epsilon^*(S^n,k)=\Pr[\ell(f^*(S^n))\ge k]$. $\square$

:::

Ergodicity cannot be dropped: if $S_i=S_1$ for all $i$ with $S_1$ non-constant, the process is stationary but $\frac1n\log\frac1{P_{S^n}(S^n)}=\log\frac1{P_{S_1}(S_1)}$ does not converge to a constant. For a non-ergodic stationary source the limit is the random entropy of the ergodic component (see @prob-mit6441ps-3-q5 for a two-component chain).
