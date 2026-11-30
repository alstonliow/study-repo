---
title: "The Bounded Differences Inequality and Azuma's Inequality"
sources: [mit18226-9]
requires: [math/probability/limit-theorems/chernoff-bounds, math/probability/martingales/martingales-and-stopping-times]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 9, Sections 9.1 and 9.2, in our own wording; proofs written out in steps. -->
<!-- Azuma's inequality for general martingales with bounded increments is here in the interval form for Doob martingales; Hoeffding's inequality (chernoff-bounds) is the case f = sum. -->

*A Lipschitz function of many independent random variables is concentrated.* This is the main message; the Chernoff–Hoeffding bound is the special case of a sum.

::: {#thm-bounded-differences .theorem name="Bounded differences inequality (McDiarmid; Azuma–Hoeffding)"}

Let $X_1\in\Omega_1,\dots,X_n\in\Omega_n$ be independent and let $f:\Omega_1\times\dots\times\Omega_n\to\mathbb R$ satisfy $|f(x)-f(x')|\le c_i$ whenever $x,x'$ differ only in the $i$-th coordinate. Then $Z=f(X_1,\dots,X_n)$ satisfies, for all $\lambda\ge0$,
$$
\Pr(Z-E[Z]\ge\lambda)\le\exp\Bigl(\frac{-2\lambda^2}{c_1^2+\dots+c_n^2}\Bigr),\qquad\Pr(Z-E[Z]\le-\lambda)\le\exp\Bigl(\frac{-2\lambda^2}{c_1^2+\dots+c_n^2}\Bigr).
$$
With all $c_i=1$ the window of fluctuation of $Z$ has length $O(\sqrt n)$.

:::

::: {#def-martingale-doob .definition name="Martingale and Doob martingale"}

A *martingale* is a sequence $Z_0,Z_1,\dots$ with $E|Z_n|<\infty$ and $E[Z_{n+1}\mid Z_0,\dots,Z_n]=Z_n$. Partial sums of independent mean-zero variables are martingales, and so is the balance of a gambler betting on fair coins whatever the strategy. The *Doob martingale* of a function is
$$
Z_i=E[f(X_1,\dots,X_n)\mid X_1,\dots,X_i],
$$
the expected value after revealing the first $i$ variables; $Z_0=E[Z]$ and $Z_n=Z$. For a random graph, exposing the edges one at a time gives the *edge-exposure martingale* and exposing the vertices one at a time (all edges inside the first $i$ vertices) the *vertex-exposure martingale*; one is shorter, the other has better control on the increments.

:::

::: {#thm-azuma-doob .theorem name="Azuma's inequality for Doob martingales"}

Let $Z_i=E[f(X_1,\dots,X_n)\mid X_1,\dots,X_i]$ and suppose that, conditioned on any values of $X_1,\dots,X_{i-1}$, the variable $Z_i$ lies in an interval of length $c_i$ (non-random, location may depend on the past). Then for all $\lambda>0$,
$$
\Pr(Z_n-Z_0\ge\lambda)\le\exp\Bigl(\frac{-2\lambda^2}{c_1^2+\dots+c_n^2}\Bigr),
$$
and the same for the lower tail; hence $\Pr(|Z_n-Z_0|\ge\lambda)\le2\exp\bigl(-2\lambda^2/\sum c_i^2\bigr)$.

:::

::: {.proof}

1. Fix $t\ge0$. Conditioned on $X_1,\dots,X_{i-1}$, the variable $Z_i-Z_{i-1}$ has mean $0$ and lies in an interval of length $c_i$. By Hoeffding's lemma (@lem-hoeffding), $E[e^{t(Z_i-Z_{i-1})}\mid X_1,\dots,X_{i-1}]\le e^{t^2c_i^2/8}$.

2. Condition on the past and iterate: $E[e^{t(Z_n-Z_0)}]=E\bigl[E[e^{t(Z_n-Z_{n-1})}\mid X_1,\dots,X_{n-1}]\,e^{t(Z_{n-1}-Z_0)}\bigr]\le e^{t^2c_n^2/8}E[e^{t(Z_{n-1}-Z_0)}]\le\dots\le e^{t^2\sum c_i^2/8}$.

3. By Markov's inequality $\Pr(Z_n-Z_0\ge\lambda)\le e^{-t\lambda+t^2\sum c_i^2/8}$. Take $t=4\lambda/\sum c_i^2$.

4. The lower tail follows by applying the result to $-f$. $\blacksquare$

:::

::: {.proof}

*Proof of @thm-bounded-differences.* The hypothesis implies that, given $X_1,\dots,X_{i-1}$, the value $Z_i$ lies in an interval of length $c_i$: two choices of $X_i$ change $f$ by at most $c_i$ pointwise, hence change the conditional expectation (an average over $X_{i+1},\dots,X_n$) by at most $c_i$. Apply @thm-azuma-doob. $\blacksquare$

:::

::: {#cor-azuma-plain .corollary name="Azuma for bounded increments"}

If $Z_0,\dots,Z_n$ is a martingale with $|Z_i-Z_{i-1}|\le c_i$, then $\Pr(Z_n-Z_0\ge\lambda)\le\exp\bigl(-\lambda^2/(2\sum c_i^2)\bigr)$. In particular, if $|Z_i-Z_{i-1}|\le1$ then $\Pr(Z_n-Z_0\ge\lambda\sqrt n)\le e^{-\lambda^2/2}$.

:::

::: {.proof}

Increments in $[-c_i,c_i]$ lie in an interval of length $2c_i$; the same proof as above with $c_i$ replaced by $2c_i$ gives $\exp(-2\lambda^2/(4\sum c_i^2))$. $\blacksquare$

:::

::: {#exm-coupon-missing .example name="Coupon collector"}

Let $s_1,\dots,s_n\in[n]$ be independent and uniform and $Z=|[n]\setminus\{s_1,\dots,s_n\}|$. Changing one $s_i$ changes $Z$ by at most $1$, so $\Pr(|Z-E[Z]|\ge\lambda)\le2e^{-2\lambda^2/n}$, where $E[Z]=n(1-\frac1n)^n\in[\frac{n-1}e,\frac ne]$.

:::

::: {#rmk-bounded-differences-1 .remark name="Why Azuma is more versatile"}

The worst-case change of $f$ in one coordinate may be large even if the change of the *conditional expectation* is small, so the interval lengths $c_i$ in @thm-azuma-doob can be smaller than the Lipschitz constants of @thm-bounded-differences. The Euclidean travelling salesman problem is an example (see its note).

:::

::: {#fig-bounded-differences-inequality-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0)--(6.2,0) node[right] {$i$};
\draw[hl] (0,1) -- (1,1.35) -- (2,0.9) -- (3,1.2) -- (4,0.85) -- (5,1.1) -- (6,1.3);
\node[small vertex] at (0,1) {}; \node[small vertex] at (6,1.3) {};
\node[lab] at (-0.45,1) {$Z_0$}; \node[lab] at (6.5,1.3) {$Z_n$};
\end{tikzpicture}
\end{center}
```

A Doob martingale $Z_0=E[Z],Z_1,\dots,Z_n=Z$ with bounded increments is a random walk with small steps, hence concentrated.

:::
