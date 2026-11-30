---
title: "The Harris–FKG Inequality"
sources: [mit18226-7]
requires: [math/combinatorics/probabilistic-method/monotone-thresholds]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 7, in our own wording; proofs written out in steps. -->

An event $A\subseteq\{0,1\}^n$ is *increasing* (an up-set) if $x\in A$ and $x\le y$ coordinatewise imply $y\in A$; it is *decreasing* if its complement is increasing. The main theorem: increasing events of independent variables are positively correlated.

::: {#thm-harris .theorem name="Harris' inequality (1960)"}

Let $f,g$ be monotone increasing functions of independent random variables $x_1,\dots,x_n$, where each $x_i$ takes values in a linearly ordered set $\Omega_i$ (for example $\{0,1\}$ or $\mathbb R$). Then $E[fg]\ge E[f]E[g]$. In particular, for increasing events $A,B$ of independent Boolean variables, $\Pr(A\cap B)\ge\Pr(A)\Pr(B)$.

:::

::: {.proof}

1. *Case $n=1$.* Let $x,y$ be independent copies of the variable. Since $f,g$ are both increasing, $(f(x)-f(y))(g(x)-g(y))\ge0$, so $0\le E[(f(x)-f(y))(g(x)-g(y))]=2E[fg]-2E[f]E[g]$.

2. *Induction on $n\ge2$.* Put $h=fg$ and define the functions of $y_1\in\Omega_1$ given by conditional expectations $f_1(y_1)=E[f\mid x_1=y_1]$, $g_1$, $h_1$ likewise. For fixed $y_1$ the functions $(x_2,\dots,x_n)\mapsto f(y_1,x_2,\dots)$ and $g(y_1,\dots)$ are monotone in $n-1$ variables, so the induction hypothesis gives $h_1(y_1)\ge f_1(y_1)g_1(y_1)$.

3. The functions $f_1,g_1$ are increasing in $y_1$. Hence
$$
E[fg]=E[h_1]\ge E[f_1g_1]\ge E[f_1]E[g_1]=E[f]E[g],
$$
by step 2 and then the case $n=1$. $\blacksquare$

:::

::: {#cor-harris-decreasing .corollary name="Decreasing events and many events"}

Let $A,B$ be events of independent variables.

1. If $A,B$ are both decreasing, $\Pr(A\cap B)\ge\Pr(A)\Pr(B)$.
2. If $A$ is increasing and $B$ decreasing, $\Pr(A\cap B)\le\Pr(A)\Pr(B)$.
3. If $A_1,\dots,A_k$ are all increasing, or all decreasing, then $\Pr(A_1\cap\dots\cap A_k)\ge\prod\Pr(A_i)$.

:::

::: {.proof}

1. For (2), the complement $\overline B$ is increasing, so $\Pr(A\cap B)=\Pr(A)-\Pr(A\cap\overline B)\le\Pr(A)-\Pr(A)\Pr(\overline B)=\Pr(A)\Pr(B)$.

2. (1) is similar, using that the complements are increasing: $\Pr(A\cap B)=1-\Pr(\overline A)-\Pr(\overline B)+\Pr(\overline A\cap\overline B)\ge1-\Pr(\overline A)-\Pr(\overline B)+\Pr(\overline A)\Pr(\overline B)=\Pr(A)\Pr(B)$.

3. For (3) apply Harris' inequality repeatedly (an intersection of increasing events is increasing). $\blacksquare$

:::

::: {#exm-planar-connected .example name="Planarity and connectivity"}

In $G(n,p)$, being planar is decreasing and being connected is increasing, so $\Pr(\text{planar}\mid\text{connected})\le\Pr(\text{planar})$.

:::

::: {#thm-triangle-free-lower .theorem name="Probability of being triangle-free"}

$\Pr(G(n,p)\text{ is triangle-free})\ge(1-p^3)^{\binom n3}$.

:::

::: {.proof}

1. For each triple $ijk$ the event "$ijk$ is not a triangle" is decreasing in the edge variables, with probability $1-p^3$.

2. By @cor-harris-decreasing(3) the probability that all hold is at least the product $(1-p^3)^{\binom n3}$. $\blacksquare$

:::

::: {#rmk-harris-fkg-1 .remark name="Quality of the bound"}

For $p\le0.99$, $1-p^3=e^{-\Theta(p^3)}$, so the bound is $e^{-\Theta(n^3p^3)}$. The empty graph gives the other bound $\Pr\ge(1-p)^{\binom n2}=e^{-\Theta(n^2p)}$. The Harris bound is better when $p\ll n^{-1/2}$. The Janson inequality, in the next chapter, supplies matching upper bounds.

:::

::: {#rmk-harris-fkg-2 .remark name="Maximum degree and percolation"}

The events $\deg v\le n/2$ in $G(n,1/2)$ are decreasing of probability slightly above $\frac12$, so Harris gives $\Pr(\Delta(G)\le n/2)\ge2^{-n}$; the truth is $(0.6102\ldots+o(1))^n$ (Riordan–Selby), exponentially larger, because large degrees are positively correlated. The constant arises in a model with independent normal edge labels $Z_{uv}$ by conditioning on a common Gaussian component and applying Laplace's method. Harris' inequality was introduced for percolation: in bond percolation on $\mathbb Z^2$ there is no infinite component at $p\le\frac12$ (Harris), and there is one for $p>\frac12$ (Kesten 1980). The Fortuin–Kasteleyn–Ginibre inequality extends Harris to distributive lattices.

:::

::: {#fig-harris-fkg-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[box] (0,0) rectangle (3,3);
\draw[hl box] (1.1,1.1) rectangle (3,3);
\draw[faint] (0,1.6) rectangle (2.4,3);
\node[lab] at (1.5,-0.4) {increasing events $A$ (solid) and $B$ (faint) in $[0,1]^2$};
\end{tikzpicture}
\end{center}
```

Two up-sets in the unit square (two coordinates): both contain the top-right corner, and their overlap is larger than independence predicts.

:::
