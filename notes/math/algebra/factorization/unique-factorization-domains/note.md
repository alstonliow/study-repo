---
title: "Unique Factorization Domains"
sources: [camib-grm-2, camib-grms-3]
requires: [math/algebra/factorization/euclidean-domains-and-pids]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Section 2.4, in our own wording; proofs written out in steps. -->

The fundamental theorem of arithmetic says every non-zero integer is a product of primes, uniquely. The class of rings with that property is the right setting for factorization.

::: {#def-ufd .definition name="Unique factorization domain"}

An integral domain $R$ is a *unique factorization domain* (UFD) if every non-zero non-unit is a product of irreducibles, and the factorization is unique up to order and associates: if $p_1\cdots p_m=q_1\cdots q_n$ with all $p_i,q_j$ irreducible, then $m=n$ and after reordering $p_i,q_i$ are associates.

:::

::: {#lem-ufd-irreducible-prime .lemma name="Irreducibles are prime in a UFD"}

In a UFD every irreducible element is prime.

:::

::: {.proof}

Let $p$ be irreducible with $p\mid ab$, $ab=pc$. Factor $a$, $b$, $c$ into irreducibles; then $ab$ and $pc$ have two factorizations, so $p$ is associate to an irreducible factor of $a$ or of $b$ by uniqueness. Hence $p\mid a$ or $p\mid b$.

:::

::: {#lem-acc-pid .lemma name="Chains of ideals in a PID"}

In a PID every ascending chain of ideals $I_1\subseteq I_2\subseteq\cdots$ is eventually constant.

:::

::: {.proof}

1. $I=\bigcup I_n$ is an ideal (@prp-union-chain-ideals), so $I=(a)$ for some $a$.

2. $a\in I_N$ for some $N$, so $I=(a)\subseteq I_N\subseteq I_n\subseteq I$ for all $n\ge N$.

:::

::: {#thm-pid-ufd .theorem name="PIDs are UFDs"}

Every PID is a UFD. Hence so is every Euclidean domain, such as $\mathbb Z$, $F[X]$ and $\mathbb Z[i]$.

:::

::: {.proof}

1. *Existence.* Suppose a non-zero non-unit $a$ is not a product of irreducibles. Then $a$ is not irreducible, so $a=a_1b_1$ with neither a unit, and one factor, say $a_1$, is again not a product of irreducibles. Repeating, $(a)\subsetneq(a_1)\subsetneq(a_2)\subsetneq\cdots$ is a strictly ascending chain (strict because $b_i$ is not a unit), contradicting @lem-acc-pid.

2. *Uniqueness.* In a PID irreducibles are prime (@prp-pid-irreducible-prime). Let $p_1\cdots p_m=q_1\cdots q_n$. Since $p_1$ is prime and divides the right side, $p_1\mid q_j$ for some $j$; as $q_j$ is irreducible, $q_j=up_1$ with $u$ a unit. Cancel $p_1$ and induct on $m$.

:::

::: {#prp-ufd-gcd .proposition name="gcd in a UFD"}

In a UFD any non-zero $a,b$ have a greatest common divisor, obtained by taking, for each irreducible, the smaller of its exponents in the two factorizations.

:::

The converse of "PID implies UFD" fails: $\mathbb Z[X]$ is a UFD (@thm-ufd-polynomial) but $(2,X)$ is not principal, and there $\gcd(2,X)=1$ cannot be written as $2r+Xs$.
