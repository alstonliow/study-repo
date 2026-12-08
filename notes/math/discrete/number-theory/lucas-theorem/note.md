---
title: "Lucas' Theorem"
sources: []
requires: [math/combinatorics/foundations/combinations, math/discrete/number-theory/modular-arithmetic]
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

Binomial coefficients modulo a prime $p$ factor over the base-$p$ digits of their arguments.

::: {#thm-lucas .theorem name="Lucas' theorem"}

Let $p$ be prime and write $n=\sum_i n_ip^i$, $k=\sum_i k_ip^i$ with digits $0\le n_i,k_i<p$. Then
$$\binom{n}{k}\equiv\prod_i\binom{n_i}{k_i}\pmod p,$$
with $\binom{n_i}{k_i}=0$ when $k_i>n_i$.

:::

::: {.proof}

1. In $\mathbb F_p[x]$ we have $(1+x)^p=1+x^p$, because the middle binomial coefficients are divisible by $p$.

2. Iterating, $(1+x)^n=\prod_i(1+x^{p^i})^{n_i}$.

3. Compare the coefficient of $x^k$. A term of the right side picks $k_i'\le n_i$ from the $i$-th factor and contributes $x^{\sum k_i'p^i}$. Since $k_i'<p$, uniqueness of base-$p$ expansion forces $k_i'=k_i$.

4. So the coefficient is $\prod_i\binom{n_i}{k_i}$, and it equals $\binom nk$ mod $p$.

:::

::: {#exm-lucas-binary .example name="Parity of a binomial coefficient"}

For $p=2$, $\binom nk$ is odd exactly when every binary digit of $k$ is at most the matching digit of $n$, that is $k\,\&\,n=k$. The same test decides the parity of the entries of Pascal's triangle and of repeated XOR of neighbours (an XOR pyramid): the entry in row $r$, position $j$ is the XOR of those $a_i$ with $\binom{r}{i-j}$ odd.

:::
