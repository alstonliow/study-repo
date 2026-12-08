---
title: "Irreducibles and Primes"
sources: [camib-grm-2, camib-grms-3]
requires: [math/algebra/rings/prime-and-maximal-ideals]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Section 2.4, in our own wording. -->

In $\mathbb Z$ "irreducible" and "prime" mean the same thing; in a general integral domain they come apart, and unique factorization is exactly the statement that they coincide (with enough factorizations to exist).

::: {#def-divisibility-associates .definition name="Divisibility, associates"}

Let $R$ be an integral domain. $a$ *divides* $b$, $a\mid b$, if $b=ac$ for some $c\in R$, equivalently $(b)\subseteq(a)$. $a,b$ are *associates* if $a=ub$ for a unit $u$, equivalently $(a)=(b)$.

:::

::: {#def-irreducible-prime .definition name="Irreducible and prime elements"}

A non-zero non-unit $a\in R$ is *irreducible* if $a=bc$ implies $b$ or $c$ is a unit. It is *prime* if $a\mid bc$ implies $a\mid b$ or $a\mid c$, i.e. if $(a)$ is a (non-zero) prime ideal.

:::

::: {#prp-prime-irreducible .proposition name="Prime implies irreducible"}

Every prime element of an integral domain is irreducible. In a PID the converse also holds (@prp-pid-irreducible-prime).

:::

::: {.proof}

If $p$ is prime and $p=ab$, then $p\mid ab$, so say $p\mid a$, $a=pc$. Then $p=pcb$, so $cb=1$ by cancellation, and $b$ is a unit.

:::

::: {#exm-nonunique-factorization .example name="Irreducible but not prime"}

In $R=\mathbb Z[\sqrt{-5}]$ use the norm $N(a+b\sqrt{-5})=a^2+5b^2$, which is multiplicative and has $N(u)=1$ exactly for units, so $R^\times=\{\pm1\}$. Then $2$, $3$, $1\pm\sqrt{-5}$ have norms $4,9,6,6$ and no element has norm $2$ or $3$, so all four are irreducible. But
$$6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5}),$$
and $2\mid(1+\sqrt{-5})(1-\sqrt{-5})$ without dividing either factor, so $2$ is irreducible but not prime, and factorization into irreducibles is not unique.

:::

::: {#def-gcd-ring .definition name="Greatest common divisor"}

For $a,b$ in an integral domain, $d$ is a *greatest common divisor* if $d\mid a$, $d\mid b$, and every common divisor of $a,b$ divides $d$. It is unique up to units when it exists. Greatest common divisors need not exist in a general integral domain, but do in a UFD (@prp-ufd-gcd) and, with $d=ra+sb$, in a PID.

:::
