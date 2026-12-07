---
title: "Information Projection and Sanov's Theorem"
sources: [mit6441-12]
requires: [math/probability/information-measures/variational-characterizations]
status: draft
---

<!-- Added 2026-12-07 from MIT 6.441 (Spring 2016), Lecture 12 (Sections 12.1 to 12.4), in our own wording, for finite alphabets via the method of types; proofs written out in steps. -->

Cramér's theorem gives the probability that a sample mean is far from its expectation. Sanov's theorem does the same for the whole empirical distribution: the probability that i.i.d. samples from $Q$ look like some other distribution decays at a rate given by a divergence. The minimiser of that divergence over a set of distributions is its *information projection*.

Let $\mathcal A$ be a finite alphabet with $k$ symbols, and $Q$ a distribution with $Q(a)>0$ for all $a$. Logarithms are natural. The *type* of $x^n\in\mathcal A^n$ is its empirical distribution $\hat P_{x^n}(a)=\frac1n\#\{i:x_i=a\}$; write $\mathcal P_n$ for the set of types and $T_P$ for the *type class* of $P\in\mathcal P_n$.

::: {#lem-method-of-types .lemma name="Counting types"}

1. $\lvert\mathcal P_n\rvert\le(n+1)^k$.
2. For $P\in\mathcal P_n$ and $x^n\in T_P$, $Q^n(x^n)=\exp\bigl(-n[H(P)+D(P\,\|\,Q)]\bigr)$.
3. $(n+1)^{-k}e^{nH(P)}\le\lvert T_P\rvert\le e^{nH(P)}$.
4. Consequently $(n+1)^{-k}e^{-nD(P\,\|\,Q)}\le Q^n(T_P)\le e^{-nD(P\,\|\,Q)}$.

:::

::: {.proof}

1. A type is determined by the $k$ counts, each in $\{0,\dots,n\}$.

2. $Q^n(x^n)=\prod_aQ(a)^{nP(a)}=\exp\bigl(n\sum_aP(a)\log Q(a)\bigr)$ and $\sum_aP\log Q=-H(P)-D(P\,\|\,Q)$.

3. (Upper) $1\ge P^n(T_P)=\lvert T_P\rvert e^{-nH(P)}$, by part 2 with $Q=P$. (Lower) For another type $P'$ we have $\lvert T_{P'}\rvert/\lvert T_P\rvert=\prod_a\frac{(nP(a))!}{(nP'(a))!}\le\prod_a(nP(a))^{n(P(a)-P'(a))}$, using $m!/l!\le m^{m-l}$ for integers $m,l\ge0$. Then $P^n(T_{P'})/P^n(T_P)=\frac{\lvert T_{P'}\rvert}{\lvert T_P\rvert}\prod_aP(a)^{n(P'(a)-P(a))}\le n^{n\sum_a(P(a)-P'(a))}=1$, so $T_P$ has the largest $P^n$-probability of all type classes. As there are at most $(n+1)^k$ of them, $P^n(T_P)\ge(n+1)^{-k}$.

4. Multiply part 3 by the value in part 2.

:::

::: {#thm-sanov .theorem name="Sanov's theorem"}

Let $X_1,\dots,X_n$ be i.i.d. with law $Q$, with empirical distribution $\hat P_n$, and $E$ a set of distributions on $\mathcal A$.

1. $Q^n[\hat P_n\in E]\le(n+1)^k\exp\bigl(-n\inf_{P\in E}D(P\,\|\,Q)\bigr)$.
2. If $E$ is the closure of its interior, then
$$\lim_{n\to\infty}-\frac1n\log Q^n[\hat P_n\in E]=\min_{P\in E}D(P\,\|\,Q).$$

:::

::: {.proof}

1. Sum @lem-method-of-types part 4 over the types in $E$: $Q^n[\hat P_n\in E]=\sum_{P\in E\cap\mathcal P_n}Q^n(T_P)\le(n+1)^k\max e^{-nD(P\,\|\,Q)}$.

2. By part 1, $\liminf-\frac1n\log Q^n\ge\inf_ED$, and the infimum is a minimum since $D(\cdot\,\|\,Q)$ is continuous on the compact $E$.

3. Conversely let $P^\circ$ be a point of the interior of $E$ and $\varepsilon>0$. Types are dense, so for large $n$ there is $P_n\in\mathcal P_n\cap E$ with $P_n\to P^\circ$, and $D(P_n\,\|\,Q)\to D(P^\circ\,\|\,Q)$ by continuity. By @lem-method-of-types part 4, $Q^n[\hat P_n\in E]\ge(n+1)^{-k}e^{-nD(P_n\,\|\,Q)}$, so $\limsup-\frac1n\log Q^n\le D(P^\circ\,\|\,Q)$.

4. Taking the infimum over interior points, which is the same as over $E$ since $E$ is the closure of its interior and $D(\cdot\,\|\,Q)$ is continuous, gives the claim.

:::

When $E$ is closed and convex the minimiser has more structure.

::: {#def-information-projection .definition name="Information projection"}

For a closed convex set $E$ of distributions, the *information projection* of $Q$ on $E$ is the distribution
$$P^*=\arg\min_{P\in E}D(P\,\|\,Q).$$
It exists and is unique, since $D(\cdot\,\|\,Q)$ is continuous and strictly convex in the first argument.

:::

::: {#thm-pythagorean-identity .theorem name="Pythagorean inequality"}

For every $P\in E$,
$$D(P\,\|\,Q)\ \ge\ D(P\,\|\,P^*)+D(P^*\,\|\,Q).$$

:::

::: {.proof}

1. For $P\in E$ let $P_t=(1-t)P^*+tP\in E$. The function $f(t)=D(P_t\,\|\,Q)$ is minimised over $[0,1]$ at $t=0$, so $f'(0)\ge0$.

2. Differentiating, $f'(0)=\sum_a(P(a)-P^*(a))\log\frac{P^*(a)}{Q(a)}$ (the term from differentiating the logarithm sums to $\sum_a(P-P^*)=0$).

3. Write $\sum_aP\log\frac{P^*}Q=D(P\,\|\,Q)-D(P\,\|\,P^*)$ and $\sum_aP^*\log\frac{P^*}Q=D(P^*\,\|\,Q)$. Then $f'(0)\ge0$ is the inequality.

:::

So $P^*$ plays the role of the foot of a perpendicular from $Q$ to $E$, with divergence in place of squared distance. It also says that, given that $\hat P_n\in E$, the empirical distribution is most likely near $P^*$.

::: {#fig-information-projection-and-sanov-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.1]
\draw[regionB] (2.2,-0.6) -- (4,-0.6) -- (4,1.8) -- (2.2,1.8) -- cycle;
\node[lab] at (3.4,1.35) {$E$};
\node[hl dot] (q) at (0,0.6) {}; \node[lab, left] at (-0.1,0.6) {$Q$};
\node[hl dot] (p) at (2.2,0.6) {}; \node[lab, above] at (2.1,0.7) {$P^*$};
\node[dot] (r) at (3.2,-0.2) {}; \node[lab, right] at (3.3,-0.2) {$P$};
\draw[emph] (q) -- (p); \draw[emph] (p) -- (r); \draw[faint, dashed] (q) -- (r);
\node[lab, below] at (1.1,0.55) {$D(P^*\|Q)$};
\node[lab, right] at (2.7,0.15) {$D(P\|P^*)$};
\end{tikzpicture}
\end{center}
```

The information projection $P^*$ of $Q$ on a convex set $E$, and the Pythagorean inequality $D(P\,\|\,Q)\ge D(P\,\|\,P^*)+D(P^*\,\|\,Q)$ for $P\in E$.

:::

For the sets cut out by a mean constraint, the projection is an exponential tilt and Sanov's theorem contains Cramér's theorem (@thm-cramer).

::: {#prp-projection-tilting .proposition name="Projection onto a half-space"}

Let $g:\mathcal A\to\mathbb R$ and $E=\{P:E_P[g]\ge a\}$ with $a>E_Q[g]$ in the range of $g$. Then
$$\min_{P\in E}D(P\,\|\,Q)=\sup_{\lambda\ge0}\bigl\{\lambda a-\ln E_Q[e^{\lambda g}]\bigr\},$$
and the minimiser is the tilted law $Q_{\lambda^*}(x)\propto Q(x)e^{\lambda^*g(x)}$ for the maximising $\lambda^*$.

:::

::: {.proof}

1. ($\ge$) For $P\in E$ and $\lambda\ge0$, @thm-donsker-varadhan gives $D(P\,\|\,Q)\ge\lambda E_P[g]-\ln E_Q[e^{\lambda g}]\ge\lambda a-\ln E_Q[e^{\lambda g}]$.

2. ($\le$) The function $\lambda\mapsto\lambda a-\ln E_Q[e^{\lambda g}]$ is concave with derivative $a-E_{Q_\lambda}[g]$, which is positive at $\lambda=0$ and tends to $a-\max g\le0$. So the maximum is at $\lambda^*>0$ with $E_{Q_{\lambda^*}}[g]=a$, hence $Q_{\lambda^*}\in E$.

3. Since $\ln\frac{Q_{\lambda^*}}Q=\lambda^*g-\ln E_Q[e^{\lambda^*g}]$, $D(Q_{\lambda^*}\,\|\,Q)=\lambda^*a-\ln E_Q[e^{\lambda^*g}]$, the supremum. So $Q_{\lambda^*}$ attains the lower bound.

:::

Taking $E=\{P:E_P[g]\ge a\}$ turns $Q^n[\hat P_n\in E]$ into $Q^n\bigl[\frac1n\sum_ig(X_i)\ge a\bigr]$, so @thm-sanov and @prp-projection-tilting recover the exponent $\sup_\lambda(\lambda a-\ln E_Qe^{\lambda g})$ of Cramér's theorem, now with the extra information that the conditional empirical distribution concentrates on the tilted law.
