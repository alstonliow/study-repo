---
title: "Integral Domains, Prime and Maximal Ideals"
sources: [camib-grm-2]
requires: [math/algebra/rings/ring-isomorphism-theorems]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Section 2.3, in our own wording; proofs written out in steps. -->

Whether $R/I$ is a field or merely a domain is read off from the ideal $I$; this is the basic dictionary between ideals and quotients.

::: {#def-integral-domain .definition name="Zero divisor, integral domain"}

$x\in R$ is a *zero divisor* if $x\ne0$ and $xy=0$ for some $y\ne0$. An *integral domain* is a non-zero ring with no zero divisors.

:::

::: {#prp-domain-facts .proposition name="Basic facts on domains"}

1. Every field is an integral domain, and a finite integral domain is a field.
2. If $R$ is an integral domain, so is $R[X]$.

:::

::: {.proof}

1. In a field, $xy=0$ with $x\ne0$ gives $y=x^{-1}xy=0$. If $R$ is finite and a domain and $x\ne0$, the map $y\mapsto xy$ is injective (since $xy=xz\Rightarrow x(y-z)=0$), hence surjective, so $xy=1$ for some $y$.

2. The leading coefficient of $fg$ is the product of the leading coefficients, which is non-zero.

:::

::: {#def-maximal-prime-ideal .definition name="Maximal and prime ideals"}

A proper ideal $I\trianglelefteq R$ is *maximal* if there is no ideal $J$ with $I\subsetneq J\subsetneq R$, and *prime* if $ab\in I$ implies $a\in I$ or $b\in I$.

:::

::: {#prp-quotient-characterisation .proposition name="Quotient characterisation"}

For a proper ideal $I$: $I$ is maximal iff $R/I$ is a field; $I$ is prime iff $R/I$ is an integral domain. Hence maximal ideals are prime.

:::

::: {.proof}

1. By the correspondence in @thm-third-isomorphism-ring, ideals of $R/I$ are $J/I$ with $I\subseteq J\subseteq R$. So $I$ is maximal iff $R/I$ has only the ideals $0$ and $R/I$, iff $R/I$ is a field (a non-zero ring with only trivial ideals: any $x\ne0$ has $(x)=R$, so $x$ is a unit).

2. $R/I$ is a domain iff ($\bar a\bar b=0\Rightarrow\bar a=0$ or $\bar b=0$), i.e. $ab\in I\Rightarrow a\in I$ or $b\in I$.

3. Fields are domains, so maximal implies prime.

:::

::: {#exm-prime-ideals .example name="Examples"}

In $\mathbb Z$ the prime ideals are $0$ and $(p)$; $(p)$ is maximal, $(0)$ is not. In $\mathbb Z\times\mathbb Z$, $\mathbb Z\times0$ is prime but not maximal. In $F[X,Y]$, $(X)$ is prime, and $(X,Y)$ is maximal with quotient $F$. In a finite ring every prime ideal is maximal, because a finite domain is a field.

:::

::: {#prp-max-ideal-exists .proposition name="Existence of maximal ideals"}

Every non-zero ring has a maximal ideal; every proper ideal lies in one.

:::

::: {.proof}

Order the proper ideals containing a given proper ideal $I$ by inclusion. A chain has an upper bound, its union, which is a proper ideal (@prp-union-chain-ideals). By Zorn's lemma there is a maximal element, which is a maximal ideal of $R$.

:::
