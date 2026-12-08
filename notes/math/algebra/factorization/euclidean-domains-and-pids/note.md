---
title: "Euclidean Domains and Principal Ideal Domains"
sources: [camib-grm-2, camib-grms-3]
requires: [math/algebra/factorization/irreducibles-and-primes]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Section 2.4, in our own wording; proofs written out in steps. -->

Division with remainder is all that the proof of "every ideal of $\mathbb Z$ is principal" uses; abstracting it gives Euclidean domains.

::: {#def-euclidean-domain .definition name="Euclidean domain"}

An integral domain $R$ is *Euclidean* if there is a function $\varphi:R\setminus\{0\}\to\mathbb Z_{\ge0}$ such that for all $a,b\in R$ with $b\ne0$ there exist $q,r$ with $a=qb+r$ and either $r=0$ or $\varphi(r)<\varphi(b)$.

:::

::: {#def-pid .definition name="Principal ideal domain"}

An integral domain is a *principal ideal domain* (PID) if every ideal is principal.

:::

::: {#thm-euclidean-pid .theorem name="Euclidean domains are PIDs"}

Every Euclidean domain is a PID.

:::

::: {.proof}

1. Let $I\trianglelefteq R$ be non-zero. Choose $b\in I\setminus\{0\}$ with $\varphi(b)$ minimal.

2. For $a\in I$ write $a=qb+r$ with $r=0$ or $\varphi(r)<\varphi(b)$.

3. $r=a-qb\in I$, so $\varphi(r)<\varphi(b)$ is impossible by minimality; hence $r=0$ and $a\in(b)$. So $I=(b)$.

:::

::: {#exm-euclidean-examples .example name="Examples of Euclidean domains"}

$\mathbb Z$ with $\varphi=|\cdot|$; $F[X]$ for a field $F$ with $\varphi=\deg$ (division of polynomials by a polynomial with invertible leading coefficient); and the Gaussian integers $\mathbb Z[i]$ with $\varphi(z)=|z|^2$.

:::

::: {#prp-gaussian-euclidean .proposition name="$\mathbb Z[i]$ is Euclidean"}

For $a,b\in\mathbb Z[i]$, $b\ne0$, there are $q,r$ with $a=qb+r$ and $|r|^2<|b|^2$.

:::

::: {.proof}

1. Write $a/b=x+iy\in\mathbb Q(i)$ and let $q$ be the Gaussian integer with real and imaginary parts the integers nearest $x,y$, so $|a/b-q|^2\le\frac14+\frac14=\frac12<1$.

2. Put $r=a-qb\in\mathbb Z[i]$. Then $|r|^2=|b|^2\,|a/b-q|^2\le\frac12|b|^2<|b|^2$.

:::

The same argument with a lattice-covering estimate shows that $\mathbb Z[\sqrt{-2}]$ and $\mathbb Z[\tfrac{1+\sqrt{-3}}2]$ are Euclidean for the norm; $\mathbb Z[\sqrt{-3}]$ and $\mathbb Z[\sqrt{-5}]$ are not Euclidean for the norm.

::: {#prp-pid-irreducible-prime .proposition name="In a PID, irreducible is prime"}

In a PID, $a$ is irreducible iff $(a)$ is maximal iff $a$ is prime. If $(a,b)=(d)$, then $d=ra+sb$ for some $r,s$, and $d$ is a greatest common divisor of $a,b$.

:::

::: {.proof}

1. Let $a$ be irreducible and $(a)\subseteq(c)\subsetneq R$. Then $a=cd$, so $c$ or $d$ is a unit; $c$ is not (the ideal is proper), so $d$ is a unit and $(c)=(a)$. So $(a)$ is maximal, hence prime, hence $a$ is prime (@prp-quotient-characterisation).

2. Prime implies irreducible always (@prp-prime-irreducible).

3. For $(a,b)=(d)$: $d\mid a,b$; and if $c\mid a,b$ then $(a,b)\subseteq(c)$, so $c\mid d$. Also $d\in(a,b)$ gives $d=ra+sb$.

:::

The Euclidean algorithm, as in $\mathbb Z$, finds the gcd in any Euclidean domain by repeated division with remainder, since $\varphi$ of the remainders decreases.
