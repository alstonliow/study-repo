---
title: "Gaussian Integers and Sums of Two Squares"
sources: [camib-grm-2, camib-grms-3]
requires: [math/algebra/factorization/euclidean-domains-and-pids]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Section 2.6, in our own wording; proofs written out in steps. -->

Since $\mathbb Z[i]$ is Euclidean, it is a UFD, and factoring rational primes there decides which integers are sums of two squares.

::: {#def-gaussian-integers .definition name="Gaussian integers and norm"}

$\mathbb Z[i]=\{a+bi:a,b\in\mathbb Z\}$ with norm $N(z)=|z|^2=z\bar z$, which is multiplicative. Its units are $\{\pm1,\pm i\}$, the elements of norm $1$.

:::

::: {#prp-gaussian-primes .proposition name="Primes in $\mathbb Z[i]$"}

Up to associates, the primes of $\mathbb Z[i]$ are:

1. $1+i$ (which divides $2=-i(1+i)^2$);
2. rational primes $p\equiv3\pmod4$, which stay prime;
3. $a+bi$ and $a-bi$ for each rational prime $p\equiv1\pmod4$, where $p=a^2+b^2$.

:::

::: {.proof}

1. *Reduction to rational primes.* Every Gaussian prime $\pi$ divides $N(\pi)=\pi\bar\pi\in\mathbb Z$, hence divides a rational prime $p$ (as $\pi$ is prime). So we need only factor each $p$. If $p=\pi\sigma$ then $N(\pi)N(\sigma)=p^2$, so either $\pi$ is a unit, or $N(\pi)=p$, or $\pi\sim p$.

2. $p$ is *not* prime in $\mathbb Z[i]$ iff $p=\pi\sigma$ with $N(\pi)=p$, iff $p=a^2+b^2$.

3. Suppose $p\equiv3\pmod4$. Squares mod $4$ are $0,1$, so $a^2+b^2\not\equiv3$, and $p$ stays prime. For $p=2=1+1$, $2=(1+i)(1-i)$ with $1-i=-i(1+i)$.

4. Suppose $p\equiv1\pmod4$. The group $\mathbb F_p^\times$ is cyclic of order $p-1$, divisible by $4$, so it has an element of order $4$, i.e. $n$ with $n^2\equiv-1\pmod p$. Then $p\mid n^2+1=(n+i)(n-i)$ but $p\nmid n\pm i$, so $p$ is not prime in $\mathbb Z[i]$ (it is prime in a UFD only if irreducible elements are prime, @lem-ufd-irreducible-prime). Hence $p=a^2+b^2$, and $p=(a+bi)(a-bi)$ with both factors of norm $p$, hence prime.

:::

::: {#thm-two-squares .theorem name="Sums of two squares"}

A positive integer $n$ is a sum of two squares iff every prime $p\equiv3\pmod4$ divides $n$ to an even power.

:::

::: {.proof}

1. $n=x^2+y^2=N(x+iy)$. Conversely every norm is of this form.

2. Factor $z=x+iy$ into Gaussian primes. Then $N(z)$ is the product of the norms of the factors: $2$ for $1+i$, $p$ for a factor of a prime $p\equiv1\pmod4$, and $p^2$ for the prime $p\equiv3\pmod 4$ itself. So primes $\equiv3\pmod4$ occur to even powers in $N(z)$.

3. Conversely, if each prime $q\equiv3\pmod4$ has even exponent in $n$, write $n=2^a\prod p_i^{e_i}\prod q_j^{2f_j}$ with $p_i\equiv1$; then $n=N\bigl((1+i)^a\prod\pi_i^{e_i}\prod q_j^{f_j}\bigr)$ where $N(\pi_i)=p_i$.

:::

::: {#exm-two-squares .example name="Counting representations"}

$65=5\cdot13=(2+i)(2-i)(3+2i)(3-2i)$; choosing the factor of each pair gives $65=1^2+8^2=4^2+7^2$ (up to order, sign and swapping). In general the representations of $n=\prod p_i^{e_i}$ (all $p_i\equiv1\pmod4$) correspond to ways of distributing the conjugate primes.

:::
