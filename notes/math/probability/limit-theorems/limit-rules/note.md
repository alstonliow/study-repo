---
title: "Limit Rules for Random Variables"
sources: [eecs126-2, mit18650-1]
requires: [math/probability/limit-theorems/modes-of-convergence]
status: draft
---

<!-- Sources: UC Berkeley EECS 126 Fall 2021 "Modes of Convergence" (eecs126-2) for the continuous mapping theorem; MIT 18.650 (Fall 2016), Chapter 1 (mit18650-1) for sums and products and the tests for convergence in distribution; own wording. Split from modes-of-convergence 2026-12-07 (block ids unchanged; the remark on distributions is now prose). -->

Limits of real sequences can be pushed through continuous functions, sums and products. For random variables this works for almost sure convergence and for convergence in probability, but needs care for convergence in distribution.

::: {#thm-continuous-mapping .theorem name="Continuous mapping"}

Let $f$ be continuous. If $X_n\to X$ almost surely, in probability, or in distribution, then $f(X_n)\to f(X)$ in the same sense.

:::

::: {.proof}

1. Almost surely: on the event $X_n\to X$, continuity gives $f(X_n)\to f(X)$.

2. In probability: fix $\varepsilon,\delta>0$ and choose $K$ with $\Pr(|X|>K)<\delta$. On $[-K-1,K+1]$, $f$ is uniformly continuous, so there is $\eta\in(0,1)$ with $|f(x)-f(y)|\le\varepsilon$ when $|x|\le K$ and $|x-y|\le\eta$. Then $\Pr(|f(X_n)-f(X)|>\varepsilon)\le\Pr(|X|>K)+\Pr(|X_n-X|>\eta)<2\delta$ for large $n$.

3. In distribution: we state this case without proof (it follows from the characterisation by bounded continuous functions, $E[h(X_n)]\to E[h(X)]$).

:::

::: {#prp-limits-of-sums-products .proposition name="Sums and products of limits"}

Suppose $U_n\to U$ and $V_n\to V$, both almost surely or both in probability. Then, in the same sense,
$$U_n+V_n\to U+V,\qquad U_nV_n\to UV,$$
and $U_n/V_n\to U/V$ if moreover $\Pr(V=0)=0$.

:::

::: {.proof}

1. *Almost surely.* The two events $\{U_n\to U\}$ and $\{V_n\to V\}$ have probability $1$, so their intersection does. On it the ordinary limit rules for real sequences give all three statements (the quotient where $V\ne0$, which also has probability $1$).

2. *In probability.* The pair $(U_n,V_n)$ converges in probability to $(U,V)$ in the plane: $\Pr(\|(U_n,V_n)-(U,V)\|>\varepsilon)\le\Pr(|U_n-U|>\varepsilon/2)+\Pr(|V_n-V|>\varepsilon/2)\to0$.

3. The maps $(u,v)\mapsto u+v$ and $(u,v)\mapsto uv$ are continuous on $\mathbb{R}^2$, and $(u,v)\mapsto u/v$ is continuous where $v\ne0$. The proof of @thm-continuous-mapping, part 2, works word for word for random vectors (choose $K$ with $\Pr(\|(U,V)\|>K)<\delta$; for the quotient, also choose $\kappa>0$ with $\Pr(|V|<\kappa)<\delta$ and work on the compact set $\{\|(u,v)\|\le K+1,\ |v|\ge\kappa/2\}$), which proves the claim.

:::

The rules of @prp-limits-of-sums-products fail for convergence in distribution. Take $X\sim N(0,1)$, $U_n=X$ and $V_n=-X$. Then $U_n\to X$ and $V_n\to X$ in distribution (since $-X$ has the law of $X$), but $U_n+V_n=0$ does not converge in distribution to $X+X\sim N(0,4)$. Convergence in distribution concerns each law separately and says nothing about the joint law; the rules hold when the pair $(U_n,V_n)$ converges in distribution to $(U,V)$, and in the important case where one limit is a constant (Slutsky's theorem, @thm-slutsky).

::: {#prp-convergence-in-distribution-tests .proposition name="Other ways to check convergence in distribution"}

Each of the following is equivalent to $X_n\to X$ in distribution (stated without proof).

1. $E[h(X_n)]\to E[h(X)]$ for every bounded continuous function $h$; it is even enough to check this for bounded uniformly continuous $h$.
2. The characteristic functions converge: $E[e^{itX_n}]\to E[e^{itX}]$ for every $t\in\mathbb{R}$ (Lévy's continuity theorem, @thm-levy-continuity).

Both carry over to random vectors in $\mathbb{R}^d$, with $t\in\mathbb{R}^d$ and $e^{i\,t^{\mathsf T}X_n}$; the definition by CDFs does too, with $\Pr(X_n\le x)$ read componentwise.

:::
