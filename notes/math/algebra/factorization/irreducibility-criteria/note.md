---
title: "Irreducibility Criteria"
sources: [camib-grm-2, camib-grms-3]
requires: [math/algebra/factorization/gauss-lemma-and-polynomial-rings]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Section 2.5, in our own wording; the polynomial examples were checked by computer algebra. -->

By Gauss's lemma, irreducibility over $\mathbb Z$ (for primitive polynomials) and over $\mathbb Q$ are the same question, so criteria that work modulo primes are enough.

::: {#thm-eisenstein .theorem name="Eisenstein's criterion"}

Let $R$ be a UFD and $f=a_0+a_1X+\dots+a_nX^n\in R[X]$ primitive. Suppose a prime $p\in R$ satisfies $p\nmid a_n$, $p\mid a_i$ for $0\le i<n$, and $p^2\nmid a_0$. Then $f$ is irreducible in $R[X]$, hence in $\operatorname{Frac}(R)[X]$.

:::

::: {.proof}

1. Suppose $f=gh$ with $g=\sum_{i\le r}b_iX^i$, $h=\sum_{j\le s}c_jX^j$ of degrees $r,s\ge1$ in $R[X]$ (by Gauss's lemma it suffices to rule this out in $R[X]$).

2. Reduce mod $p$: $\bar f=\bar a_nX^n$, so $\bar g\bar h=\bar a_nX^n$ in the domain $(R/p)[X]$. By unique factorization in $\operatorname{Frac}(R/p)[X]$, $\bar g$ and $\bar h$ are monomials, $\bar g=\bar b_rX^r$, $\bar h=\bar c_sX^s$. Hence $p\mid b_0$ and $p\mid c_0$ since $r,s\ge1$.

3. Then $p^2\mid b_0c_0=a_0$, a contradiction.

:::

::: {#prp-reduction-mod-p .proposition name="Reduction modulo $p$"}

Let $f\in\mathbb Z[X]$ be primitive and $p$ a prime not dividing its leading coefficient. If $\bar f\in\mathbb F_p[X]$ is irreducible, then $f$ is irreducible in $\mathbb Q[X]$.

:::

::: {.proof}

A factorization $f=gh$ in $\mathbb Z[X]$ (Gauss) with non-constant $g,h$ has $\deg\bar g=\deg g$ and $\deg\bar h=\deg h$, since the leading coefficients are factors of the leading coefficient of $f$, not divisible by $p$. So $\bar f=\bar g\bar h$ is a non-trivial factorization.

:::

::: {#exm-irreducibility-examples .example name="Examples over $\mathbb Q$"}

1. $2X^5-6X^3+9X^2-15$ is Eisenstein at $p=3$ ($3\nmid2$, $3$ divides $-6,9,-15$, $9\nmid15$). Likewise $X^n-p$ is Eisenstein at $p$, so irreducible over $\mathbb Q$ for every $n\ge1$.

2. $X^3+X+1$ has no root in $\mathbb F_2$ ($f(0)=f(1)=1$), so it is irreducible in $\mathbb F_2[X]$ (a cubic is reducible iff it has a root), hence irreducible in $\mathbb Q[X]$ by @prp-reduction-mod-p.

3. A criterion can fail without the polynomial being reducible: $X^2+1$ at $p=2$ is not Eisenstein, yet the substitution $X\mapsto X+1$ gives $X^2+2X+2$, which is. Substitutions $X\mapsto X+a$ are automorphisms of $R[X]$, so they preserve irreducibility.

4. For a prime $p$, $\Phi_p(X)=X^{p-1}+\dots+X+1$ is irreducible: $\Phi_p(X+1)=\frac{(X+1)^p-1}{X}=\sum_{k=1}^p\binom pkX^{k-1}$ is Eisenstein at $p$.

:::
