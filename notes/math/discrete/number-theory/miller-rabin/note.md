---
title: "Miller-Rabin Primality Test"
sources: [clrs3e-31.8]
requires: [math/discrete/number-theory/modular-exponentiation]
status: draft
---

<!-- Added 2026-12-09 from CLRS 3e, Section 31.8 (Primality testing), in our own words; the case split of the density proof follows the book, the prime-power step uses an elementary argument of our own; examples in example.md (checked by computation). -->

Large primes are needed for RSA and are not rare: by the prime number theorem (@thm-prime-number-theorem) a random number near $n$ is prime with probability about $1/\ln n$, so about $\ln n$ random candidates must be tested. Trial division up to $\sqrt n$ is exponential in the bit length, so a fast randomised test is used instead. It never calls a prime composite, and calls a composite prime with probability at most $2^{-s}$.

Runs of the test on $561$ and $221$ are worked in @exm-miller-rabin-561-221.

## Witnesses

A first idea is the Fermat test: if $a^{n-1}\not\equiv1\pmod n$ for some $a$, then $n$ is composite by @cor-flt. A composite $n$ with $a^{n-1}\equiv1$ is a *base-$a$ pseudoprime*. Base $2$ errs rarely (the first errors are $341,561,645,1105$), but *Carmichael numbers* such as $561,1105,1729$ satisfy $a^{n-1}\equiv1$ for every $a$ coprime to $n$, so no base fixes the test. Miller–Rabin adds a second source of evidence.

::: {#def-nontrivial-square-root .definition name="Nontrivial square root of 1"}

$x$ is a *nontrivial square root of $1$ modulo $n$* if $x^2\equiv1\pmod n$ and $x\not\equiv\pm1\pmod n$.

:::

If $n$ is prime there is none: $n\mid x^2-1=(x-1)(x+1)$ forces $n\mid x-1$ or $n\mid x+1$ by @thm-euclidlemma. So a nontrivial square root proves $n$ composite.

::: {#def-miller-rabin-witness .definition name="Witness"}

Let $n>2$ be odd, $n-1=2^tu$ with $t\ge1$ and $u$ odd. For $1\le a\le n-1$ put
$$x_0=a^u\bmod n,\qquad x_i=x_{i-1}^2\bmod n\ (1\le i\le t),$$
so $x_i\equiv a^{2^iu}$ and $x_t\equiv a^{n-1}$. Then $a$ is a *witness* for $n$ if $x_t\ne1$, or if some $i\ge1$ has $x_i=1$ while $x_{i-1}\notin\{1,n-1\}$. Otherwise $a$ is a *nonwitness*.

:::

The sequence $x_0,\dots,x_t$ costs one modular exponentiation (@def-binary-square-and-multiply-exponentiation) and $t$ squarings. Equivalently $a$ is a nonwitness exactly when the sequence is $1,1,\dots,1$, or when the last term different from $1$ is $n-1$.

::: {#thm-witness-sound .theorem name="Witnesses prove compositeness"}

If $a$ is a witness for $n$, then $n$ is composite.

:::

::: {.proof}

1. If $x_t=a^{n-1}\bmod n\ne1$, then $n$ is not prime, since for a prime $n$ and $a\not\equiv0$ we would have $a^{n-1}\equiv1$ by @cor-flt.

2. If $x_i=1$ and $x_{i-1}\notin\{1,n-1\}$, then $x_{i-1}^2\equiv1$ with $x_{i-1}\not\equiv\pm1$, a nontrivial square root of $1$. By the remark after @def-nontrivial-square-root, $n$ is composite.

:::

## The test

::: {#def-miller-rabin .definition name="Miller–Rabin test"}

Input: odd $n>2$ and $s\ge1$. Repeat $s$ times: pick $a$ uniformly from $\{1,\dots,n-1\}$; if $a$ is a witness, return COMPOSITE. If none was a witness, return PRIME.

:::

COMPOSITE is always correct (@thm-witness-sound). For a prime $n$ the answer is PRIME. The cost is $s$ modular exponentiations, $O(s\beta)$ arithmetic operations and $O(s\beta^3)$ bit operations for a $\beta$-bit $n$.

## Error probability

::: {#thm-witness-density .theorem name="Many witnesses"}

If $n$ is odd and composite, at least $(n-1)/2$ of the numbers $1,\dots,n-1$ are witnesses.

:::

::: {.proof}

The nonwitnesses lie in $\mathbb Z_n^*$, because $a\cdot a^{n-2}\equiv1$ makes $a$ invertible. We show that they all lie in a proper subgroup $B$ of $\mathbb Z_n^*$. By Lagrange, $|B|$ divides $\varphi(n)$ and so $|B|\le\varphi(n)/2\le(n-1)/2$, which gives the claim.

1. *Case 1: some $x\in\mathbb Z_n^*$ has $x^{n-1}\not\equiv1$.* Put $B=\{b\in\mathbb Z_n^*:b^{n-1}\equiv1\}$. It contains $1$ and is closed under multiplication, so it is a subgroup; $x\notin B$, so it is proper; and every nonwitness has $x_t=1$, so lies in $B$.

2. *Case 2: $x^{n-1}\equiv1$ for all $x\in\mathbb Z_n^*$ (a Carmichael number).* First, $n$ is not a prime power. If $n=p^e$ with $e\ge2$, the number $1+p^{e-1}$ is coprime to $n$ and, by the binomial theorem with $2(e-1)\ge e$,
$$(1+p^{e-1})^{n-1}\equiv1+(n-1)p^{e-1}\pmod{p^e}.$$
This is $\equiv1$ only if $p\mid n-1$, impossible as $p\mid n$.

3. So $n=n_1n_2$ with $n_1,n_2>1$ odd and coprime. Call $(v,j)$ *acceptable* if $v\in\mathbb Z_n^*$, $0\le j\le t$ and $v^{2^ju}\equiv-1\pmod n$. Since $u$ is odd, $(n-1,0)$ is acceptable. Choose an acceptable pair with $j$ maximal and put $B=\{x\in\mathbb Z_n^*:x^{2^ju}\equiv\pm1\pmod n\}$, a subgroup (closed under multiplication, contains $1$).

4. *Nonwitnesses lie in $B$.* Take a nonwitness $a$. Either $x_0=1$, so $a^{2^ju}\equiv1$; or the last term $\ne1$ is $x_i\equiv-1$ with $i<t$, so $(a,i)$ is acceptable, $i\le j$, and $a^{2^ju}$ equals $-1$ (if $i=j$) or $1$ (if $i<j$).

5. *$B$ is proper.* With $(v,j)$ maximal, the Chinese remainder theorem gives $w$ with $w\equiv v\pmod{n_1}$ and $w\equiv1\pmod{n_2}$. Then $w^{2^ju}\equiv-1\pmod{n_1}$ and $\equiv1\pmod{n_2}$. As $n_1,n_2$ are odd and above $1$, $-1\not\equiv1$ modulo each, so $w^{2^ju}\not\equiv\pm1\pmod n$. Also $\gcd(w,n_1)=\gcd(v,n_1)=1$ and $\gcd(w,n_2)=1$, so $w\in\mathbb Z_n^*\setminus B$.

:::

::: {#cor-miller-rabin-error .corollary name="Error bound"}

For odd $n>2$, $\textsc{Miller-Rabin}(n,s)$ errs with probability at most $2^{-s}$, and only by answering PRIME for a composite $n$.

:::

The $s$ bases are independent and each is a witness with probability at least $1/2$ (@thm-witness-density), so a composite $n$ passes all rounds with probability at most $2^{-s}$. The bound holds for every $n$: there are no bad inputs, unlike for the Fermat test.
