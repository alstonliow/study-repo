---
title: "Gauss's Lemma and Polynomial Rings over a UFD"
sources: [camib-grm-2, camib-grms-3]
requires: [math/algebra/factorization/unique-factorization-domains, math/algebra/rings/field-of-fractions]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Section 2.5, in our own wording; proofs written out in steps. -->

$F[X]$ is a PID for a field $F$, but $\mathbb Z[X]$ is not. Gauss's lemma transfers factorization between $R[X]$ and $\operatorname{Frac}(R)[X]$ and shows $R[X]$ is still a UFD.

::: {#def-content-primitive .definition name="Content and primitive polynomials"}

Let $R$ be a UFD and $f=a_0+\dots+a_nX^n\in R[X]$ non-zero. The *content* $c(f)$ is a greatest common divisor of $a_0,\dots,a_n$ (defined up to units); $f$ is *primitive* if $c(f)$ is a unit. Every non-zero $f\in\operatorname{Frac}(R)[X]$ is $c\cdot f_0$ with $c\in\operatorname{Frac}R$ and $f_0\in R[X]$ primitive.

:::

::: {#lem-gauss-product .lemma name="Gauss's lemma (product of primitives)"}

If $R$ is a UFD and $f,g\in R[X]$ are primitive, then $fg$ is primitive. Hence $c(fg)=c(f)c(g)$ for all non-zero $f,g\in R[X]$.

:::

::: {.proof}

1. Suppose $fg$ is not primitive: some irreducible (hence prime in the UFD) $p$ divides all coefficients of $fg$.

2. Reduce mod $p$: in $(R/p)[X]$, which is an integral domain since $(p)$ is prime, $\bar f\bar g=\overline{fg}=0$, so $\bar f=0$ or $\bar g=0$, i.e. $p$ divides every coefficient of $f$ or of $g$, contradicting primitivity.

3. For general $f=c(f)f_0$ and $g=c(g)g_0$, $fg=c(f)c(g)f_0g_0$ with $f_0g_0$ primitive.

:::

::: {#lem-gauss-irreducible .lemma name="Gauss's lemma (irreducibility)"}

Let $R$ be a UFD with fraction field $F$ and $f\in R[X]$ primitive. Then $f$ is irreducible in $R[X]$ iff it is irreducible in $F[X]$.

:::

::: {.proof}

1. Suppose $f$ is irreducible in $R[X]$ and $f=gh$ in $F[X]$ with $g,h$ non-constant. Clear denominators and write $g=\lambda g_0$, $h=\mu h_0$ with $\lambda,\mu\in F$ and $g_0,h_0\in R[X]$ primitive. Then $f=\lambda\mu\,g_0h_0$. Since $g_0h_0$ and $f$ are primitive (@lem-gauss-product), $\lambda\mu$ is a unit of $R$, so $f=(\lambda\mu g_0)h_0$ is a non-trivial factorization in $R[X]$, a contradiction.

2. Conversely, if $f$ is irreducible in $F[X]$ and $f=gh$ in $R[X]$, one of $g,h$ is a constant, which divides the content of $f$, so is a unit as $f$ is primitive.

:::

::: {#thm-ufd-polynomial .theorem name="$R$ UFD implies $R[X]$ UFD"}

If $R$ is a UFD, so is $R[X]$. Hence $\mathbb Z[X]$ and $F[X_1,\dots,X_n]$ are UFDs.

:::

::: {.proof}

1. *Existence.* Write $f=c(f)f_0$. Factor $c(f)$ into irreducibles of $R$ (still irreducible in $R[X]$). The primitive part $f_0$ factors in the Euclidean domain $F[X]$ into irreducibles; by Gauss's lemma each can be scaled to a primitive polynomial of $R[X]$, which is irreducible in $R[X]$ by @lem-gauss-irreducible.

2. *Uniqueness.* Given two factorizations in $R[X]$, the primitive irreducible factors correspond to the factorization in $F[X]$ (a UFD), up to scalars in $F$; scalars between primitive polynomials are units of $R$ by @lem-gauss-product. The constant factors correspond by uniqueness in $R$.

:::

Dually: if $R$ is a UFD and $f\in R[X]$ is primitive and has a root $a/b$ in $F$ in lowest terms, then $b$ divides the leading coefficient and $a$ the constant term.
