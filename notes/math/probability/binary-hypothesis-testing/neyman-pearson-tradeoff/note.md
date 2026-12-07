---
title: "The Tradeoff Between the Two Error Probabilities"
sources: [mit6441-10]
requires: [math/probability/information-measures/data-processing-inequality]
status: draft
---

<!-- Added 2026-12-07 from MIT 6.441 (Spring 2016), Lecture 10 (Sections 10.1 to 10.5), in our own wording, for finite alphabets; proofs written out in steps. -->

A test between two distributions makes two kinds of error and one can be reduced only at the expense of the other. The lectures study the whole tradeoff curve, which the Neyman–Pearson lemma describes exactly, and bound it by divergence. These bounds are the non-asymptotic tools from which the exponents of the next notes follow.

Let $P$ and $Q$ be distributions on a finite set $\mathcal X$. A (possibly randomised) *test* is a kernel $P_{Z\mid X}$ with values $Z\in\{0,1\}$; $Z=0$ means "decide $P$". Its *power* is $P[Z=0]$ and its *false-alarm probability* is $Q[Z=0]$.

::: {#def-beta-function .definition name="The optimal tradeoff"}

For $\alpha\in[0,1]$,
$$\beta_\alpha(P,Q)=\min\bigl\{Q[Z=0]\ :\ P[Z=0]\ge\alpha\bigr\},$$
the smallest false-alarm probability of a test with power at least $\alpha$. The *achievable region* is $\mathcal R(P,Q)=\{(Q[Z=0],P[Z=0])\}$ over all tests.

:::

The region $\mathcal R(P,Q)$ is a closed convex subset of the unit square containing the diagonal and the corners $(0,0)$ and $(1,1)$: convexity holds because mixing two tests by a coin flip mixes both coordinates. Its upper-left boundary is the graph of $\alpha\mapsto\beta_\alpha$ read the other way (@fig-neyman-pearson-tradeoff-1).

::: {#fig-neyman-pearson-tradeoff-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=3.2]
\draw[->] (0,0) -- (1.1,0) node[lab, right] {$Q[Z=0]$};
\draw[->] (0,0) -- (0,1.1) node[lab, above] {$P[Z=0]$};
\fill[tintA] (0,0) -- plot[domain=0:1, samples=40] (\x,{sqrt(\x)}) -- (1,0) -- cycle;
\draw[emph, primary] plot[domain=0:1, samples=40] (\x,{sqrt(\x)});
\draw[faint, dashed] (0,0) -- (1,1);
\node[hl dot] at (0.25,0.5) {};
\draw[faint] (0.25,0) -- (0.25,0.5) -- (0,0.5);
\node[tick, below] at (0.25,0) {$\beta_\alpha$}; \node[tick, left] at (0,0.5) {$\alpha$};
\node[lab] at (0.7,0.3) {$\mathcal R(P,Q)$};
\end{tikzpicture}
\end{center}
```

The achievable region of (false alarm, power). The curve is traced by likelihood-ratio tests as the threshold varies; the diagonal is what a test that ignores the data achieves.

:::

By the Neyman–Pearson lemma (@thm-neyman-pearson), the boundary is traced by likelihood-ratio tests that decide $P$ ($Z=0$) when $P(x)/Q(x)>\tau$ (randomised at the threshold), so $\beta_\alpha(P,Q)$ is attained by a threshold test.

::: {#prp-total-variation-bayes-error .proposition name="Sum of errors and total variation"}

$$\min_Z\bigl\{P[Z=1]+Q[Z=0]\bigr\}=1-\operatorname{TV}(P,Q).$$

:::

::: {.proof}

1. For any test $P[Z=1]+Q[Z=0]=1-\bigl(P[Z=0]-Q[Z=0]\bigr)$, and $P[Z=0]-Q[Z=0]=\sum_xz(x)(P(x)-Q(x))$, with $z(x)=P[Z=0\mid X=x]$, is largest for $z=\mathbf 1\{P>Q\}$, where it equals $\operatorname{TV}(P,Q)$ by @prp-total-variation-formula.

:::

Two bounds on $\beta_\alpha$ complete the picture. The first is a converse, from data processing.

::: {#thm-beta-converse .theorem name="Converse bound from divergence"}

For every test, $d\bigl(P[Z=0]\,\|\,Q[Z=0]\bigr)\le D(P\,\|\,Q)$. Consequently
$$\log\frac1{\beta_\alpha(P,Q)}\ \le\ \frac{D(P\,\|\,Q)+h(\alpha)}{\alpha}.$$

:::

::: {.proof}

1. The first claim is data processing (@thm-data-processing-divergence) for the kernel $P_{Z\mid X}$.

2. With $a=P[Z=0]\ge\alpha$ and $b=Q[Z=0]$, $d(a\,\|\,b)=a\log\frac1b+(1-a)\log\frac1{1-b}-h(a)\ge a\log\frac1b-h(a)$, because $\log\frac1{1-b}\ge0$.

3. Taking the test attaining $\beta_\alpha$ with $P[Z=0]=\alpha$ gives $\alpha\log\frac1{\beta_\alpha}-h(\alpha)\le D(P\,\|\,Q)$.

:::

The second is an achievability bound from a single threshold.

::: {#thm-beta-achievability .theorem name="Achievability bound from a threshold"}

For every $\tau>0$, with $\alpha_\tau=P\bigl[\frac{P(X)}{Q(X)}\ge\tau\bigr]$,
$$\beta_{\alpha_\tau}(P,Q)\ \le\ \frac{\alpha_\tau}{\tau}\ \le\ \frac1\tau .$$

:::

::: {.proof}

1. Let $A=\{x:P(x)\ge\tau Q(x)\}$ and use the test that sets $Z=0$ exactly on $A$, whose power is $\alpha_\tau$.

2. Its false-alarm probability is $Q(A)=\sum_{x\in A}Q(x)\le\frac1\tau\sum_{x\in A}P(x)=\frac{\alpha_\tau}\tau$.

:::

The weak converse says that a test reaching power $\alpha$ cannot have $\log\frac1\beta$ above about $D(P\,\|\,Q)/\alpha$, and the threshold test reaches $\log\frac1\tau$ at power $P[\log\frac PQ\ge\log\tau]$. For $n$ independent observations $\log\frac{P^n}{Q^n}$ is a sum, concentrates near $nD(P\,\|\,Q)$ and the two bounds meet, which is @sec-math-probability-binary-hypothesis-testing-stein-and-chernoff-regimes.
