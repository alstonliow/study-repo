---
title: "Universal Compression and Redundancy"
sources: [mit6441-9]
requires: [math/probability/lossless-compression/optimal-variable-length-codes, math/probability/information-measures/information-radius-and-saddle-point]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 9 (Sections 9.3, 9.5, 9.6 in outline), in our own wording. Skipped: arithmetic coding, Fitingof's combinatorial scheme and the full Jeffreys-prior analysis (Sections 9.1, 9.2, 9.4); Lempel–Ziv is only quoted. -->

A real compressor does not know the source distribution. A compressor for a class of sources must do well for every member; the price of not knowing is the redundancy, and it turns out to be a channel capacity.

Whatever construction is used (sort by $Q$ and apply @thm-optimal-compressor, Shannon lengths $\lceil\log\frac1Q\rceil$ with @thm-kraft-mcmillan, or arithmetic coding), a distribution $Q_{X^n}$ on $\mathcal X^n$ yields a code with
$$\ell(f(x^n))\le\log_2\frac1{Q_{X^n}(x^n)}+\text{const}.$$
Conversely, a prefix code defines $Q(x^n)=2^{-\ell(f(x^n))}$. So designing a universal compressor means choosing $Q_{X^n}$.

::: {#def-redundancy .definition name="Minimax redundancy"}

For a class $\{P_{X^n\mid\theta}:\theta\in\Theta\}$ of sources, the *redundancy of $Q_{X^n}$* at $\theta$ is $\mathbb E_\theta\ell-H(X^n\mid\theta)\approx D(P_{X^n\mid\theta}\Vert Q_{X^n})$, and the *minimax redundancy* is
$$R_n^*=\min_{Q_{X^n}}\ \sup_{\theta\in\Theta}D\bigl(P_{X^n\mid\theta}\,\big\|\,Q_{X^n}\bigr).$$

:::

::: {#thm-redundancy-capacity .theorem name="Redundancy equals capacity"}

If $R_n^*<\infty$, then
$$R_n^*=\sup_{P_\theta}I(\theta;X^n),$$
the capacity of the channel $\theta\to X^n$, and the minimiser $Q^*_{X^n}$ is the capacity-achieving output distribution.

:::

::: {.proof}

1. This is the minimax identity "capacity equals information radius" of @thm-capacity-information-radius applied to the channel $P_{X^n\mid\theta}$.

2. Its minimiser is the output law $\int P_{X^n\mid\theta}\,dP^*_\theta$ of a capacity-achieving prior $P_\theta^*$. $\square$

:::

For the class of all Bernoulli($\theta$) sources on $\{0,1\}^n$ the capacity is $\frac12\log n+O(1)$, so the redundancy cannot be below $\frac12\log n$ bits for large $n$; each unknown parameter costs about $\frac12\log n$ bits.

## Krichevsky–Trofimov

::: {#def-kt-estimator .definition name="Krichevsky–Trofimov probability assignment"}

On $\{0,1\}^n$ define $Q_{\rm KT}$ sequentially by $Q_{\rm KT}(X_1=1)=\tfrac12$ and
$$Q_{\rm KT}(X_{t+1}=1\mid x^t)=\frac{n_1(x^t)+\frac12}{t+1},$$
where $n_1(x^t)$ is the number of ones in $x^t$.

:::

This is the "add-$\tfrac12$" estimator; Laplace's rule adds $1$ instead. It is computed one symbol at a time, so it supports on-the-fly encoding (with arithmetic coding in place of the Kraft construction).

::: {#thm-kt-redundancy .theorem name="Redundancy of the KT code (quoted)"}

For every $x^n$, with $n_0,n_1$ the counts of zeros and ones,
$$Q_{\rm KT}(x^n)\ \ge\ \frac1{2\sqrt{n_0+n_1}}\Bigl(\frac{n_0}{n_0+n_1}\Bigr)^{n_0}\Bigl(\frac{n_1}{n_0+n_1}\Bigr)^{n_1},$$
hence $\ell(f_{\rm KT}(x^n))\le n\,h\!\bigl(\tfrac{n_1}n\bigr)+\tfrac12\log_2n+1$, and
$$\sup_{0\le\theta\le1}\Bigl\{\mathbb E\,\ell\bigl(f_{\rm KT}(S_\theta^n)\bigr)-n\,h(\theta)\Bigr\}\le\tfrac12\log_2n+O(1).$$

:::

The first inequality is proved by induction on $n$ (@prob-mit6441ps-4-q5). The right-hand side of the first bound is the maximum likelihood $\max_\theta P_\theta(x^n)=2^{-n\,h(n_1/n)}$ divided by $2\sqrt n$, so KT loses only $\frac12\log n+1$ bits against the best Bernoulli source chosen in hindsight. By @thm-redundancy-capacity this matches the lower bound: $\frac12\log n+O(1)$ is optimal for the class of Bernoulli sources.

A simpler scheme, enumerative coding, first sends $n_1$ and then the index of $x^n$ among sequences with $n_1$ ones. It costs $\log n+O(1)$ over the entropy, a factor two worse than KT (@prob-mit6441ps-5-q3).

## Lempel–Ziv

The Lempel–Ziv compressor parses the sequence into phrases, each a previous phrase extended by one symbol, and encodes phrases by pointers; it uses no model of the source at all.

::: {#thm-lempel-ziv .theorem name="Lempel–Ziv is universal (quoted)"}

For every stationary ergodic finite-alphabet source with entropy rate $\bar H$, the Lempel–Ziv code length satisfies $\frac1n\ell\bigl(f_{\rm LZ}(X^n)\bigr)\to\bar H$ almost surely.

:::

So the same code compresses every stationary ergodic source to its entropy rate (@cor-compression-ergodic) without knowing the law.
