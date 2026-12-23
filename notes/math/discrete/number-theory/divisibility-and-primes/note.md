---
title: "Divisibility and Primes"
sources: [fit1058-cn-7.1, fit1058-cn-7.2, clrs3e-31]
requires: [math/discrete/proof/induction]
status: draft
---

<!-- Migrated from 1058note notes/chapters/07-number-theory.tex: Multiples and divisors; Prime numbers. -->

## Multiples and divisors

::: {#def-divisibility .definition name="Divisibility"}

For $d\in\mathbb{Z}\setminus\{0\}$ and $n\in\mathbb{Z}$, $d$ *divides* $n$, written $d\mid n$, if $n=qd$ for some $q\in\mathbb{Z}$. Then $d$ is a *divisor* (or *factor*) of $n$, and $n$ is a *multiple* of $d$; otherwise we write $d\nmid n$. The set of all multiples of $d$ is
$$d\mathbb{Z}=\{kd : k\in\mathbb{Z}\}.$$
A divisor of $n$ is *proper* if it is neither $1$ nor $n$.

:::

::: {#exm-divisibility-and-primes-1 .example}

$2\mathbb{Z}$ is the set of even integers, and $10\mathbb{Z}=\{\dots,-20,-10,0,10,20,\dots\}$.

:::

Factoring $6000$ and counting its divisors, and trial division on $561$, are worked in @exm-factor-6000 and @exm-trial-division-561.

::: {#rmk-divisibility-and-primes-1 .remark name="Zero is a special case"}

Every $d\ne0$ divides $0$, since $0=0\cdot d$. So whenever divisors are involved, $0$ often needs separate treatment.

:::

::: {#prp-divlinear .proposition name="Linearity of divisibility"}

For all $d,m,n,x,y\in\mathbb{Z}$ with $d\ne0$,
$$d\mid m \ \wedge\ d\mid n \quad\Longrightarrow\quad d\mid (xm+yn).$$
In particular $d\mid(m+n)$ and $d\mid(m-n)$.

:::

::: {.proof}

Write $m=q_1d$ and $n=q_2d$. Then $xm+yn=(xq_1+yq_2)d$, and $xq_1+yq_2\in\mathbb{Z}$, so $d\mid(xm+yn)$.

:::

::: {#rmk-divisibility-and-primes-2 .remark name="The converse fails"}

$2\mid(3+5)$, but $2\nmid3$ and $2\nmid5$. Knowing that $d$ divides a sum tells you nothing about the individual terms.

:::

::: {#rmk-divisibility-and-primes-3 .remark name="Divisibility tests from the last digits"}

Some divisors can be detected from the decimal representation alone:

- $10\mid n$ iff $n$ ends in $0$;

- $5\mid n$ iff $n$ ends in $0$ or $5$;

- $2\mid n$ iff $n$ ends in one of $0,2,4,6,8$;

- $4\mid n$ iff the last two digits of $n$ form a multiple of $4$.

Only a fixed number of digits at the end matter, however large $n$ is (Exercise 7.9).

:::

## Prime numbers

::: {#def-prime-composite .definition name="Prime, composite"}

An integer $p>1$ is *prime* if it has no proper divisors. An integer $n>1$ that is not prime is *composite*.

:::

::: {#rmk-divisibility-and-primes-4 .remark name="$1$ is neither"}

$1$ is neither prime nor composite. Excluding it is what makes prime factorisations unique (@thm-fta): otherwise $6=2\cdot3=1\cdot2\cdot3=1\cdot1\cdot2\cdot3=\cdots$.

:::

::: {#thm-primefactexists .theorem name="Existence of prime factorisation"}

Every integer $n\ge2$ is a product of primes.

:::

::: {.proof}

We use strong induction on $n$.

**Base case** ($n=2$): $2$ is prime, so it is a product of one prime.

**Inductive step**: Let $n\ge2$ and assume every $k$ with $2\le k\le n$ is a product of primes. If $n+1$ is prime, it is a product of one prime. Otherwise $n+1$ has a proper divisor $a$, so $n+1=ab$ with $1<a,b<n+1$ (if $b$ were $1$ or $n+1$, then $a$ would be $n+1$ or $1$). Since $a,b\le n$, the inductive hypothesis makes each of them a product of primes, and hence so is $n+1=ab$.

By the Principle of Strong Induction, the claim holds for all $n\ge2$.

:::

::: {#thm-infprimes .theorem name="Infinitude of primes, Euclid"}

There are infinitely many primes.

:::

::: {.proof}

This is the proof of @exm-infinitely-many-primes, the standard example of a proof by contradiction (@sec-math-discrete-proof-contradiction); it uses @thm-primefactexists and @prp-divlinear from this note.

<!-- Merged 2026-11-17 (SPEC §7.8): the full proof is kept once, in @exm-infinitely-many-primes. -->

:::

::: {#prp-sqrtbound .proposition name="Trial division bound"}

If $n>1$ is composite, then $n$ has a prime divisor $p\le\sqrt n$.

:::

::: {.proof}

Write $n=ab$ with $1<a\le b<n$. Then $a^2\le ab=n$, so $a\le\sqrt n$. By @thm-primefactexists, $a$ has a prime divisor $p$, and $p\le a\le\sqrt n$ with $p\mid a\mid n$.

:::

::: {#rmk-divisibility-and-primes-5 .remark name="Using the bound"}

To test whether $n$ is prime, it is enough to try dividing by the primes up to $\sqrt n$. For example, $97$ is prime because none of $2,3,5,7$ divides it, and $11^2=121>97$.

:::

<!-- Shortened 2026-11-17 (SPEC §7.8): the statement of the Prime Number Theorem is kept once, in @thm-prime-number-theorem (CS70 Note 7). -->

::: {#rmk-divisibility-and-primes-6 .remark name="Density of primes (extra)"}

Primes thin out, but only slowly: by the Prime Number Theorem (@thm-prime-number-theorem), an integer near $x$ is prime with probability about $1/\ln x$. This is why searching randomly for large primes (as needed in @sec-math-discrete-number-theory-diffie-hellman) is practical.

:::

::: {#fig-divisibility-and-primes-1}

```{=latex}
\begin{tikzpicture}[x=0.62cm, y=0.62cm]
  \foreach \k in {1,...,60} {
    \pgfmathtruncatemacro{\c}{mod(\k-1,10)} \pgfmathtruncatemacro{\r}{div(\k-1,10)}
    \filldraw[cell frame] (\c,-\r) rectangle (\c+0.9,-\r-0.9);
  }
  \foreach \k in {2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59} {
    \pgfmathtruncatemacro{\c}{mod(\k-1,10)} \pgfmathtruncatemacro{\r}{div(\k-1,10)}
    \filldraw[hl cell] (\c,-\r) rectangle (\c+0.9,-\r-0.9);
  }
  \foreach \k in {1,...,60} {
    \pgfmathtruncatemacro{\c}{mod(\k-1,10)} \pgfmathtruncatemacro{\r}{div(\k-1,10)}
    \node[lbl] at (\c+0.45,-\r-0.45) {\k};
  }
\end{tikzpicture}
```

The primes up to $60$ (shaded): $17$ of the first $60$ integers

:::

## The exponent of a prime in a factorial

<!-- Added 2026-12-24 in our own words (owner decision 2026-12-24). No registered source states it; TODO: add a source if one is integrated later. -->

::: {#prp-factorial-prime-exponent .proposition name="Exponent of a prime in $n!$"}

For a prime $p$ and an integer $m\ge1$, let $\nu_p(m)$ be the largest $e$ with $p^e\mid m$. For every $n\ge0$,
$$\nu_p(n!)=\sum_{k\ge1}\Bigl\lfloor\frac n{p^k}\Bigr\rfloor,$$
a finite sum, since the terms with $p^k>n$ are $0$.

:::

::: {.proof}

1. We use Euclid's lemma (@thm-euclidlemma), proved later in this chapter from the gcd and without this formula: a product of integers that $p$ does not divide is not divisible by $p$.

2. Let $q=\lfloor n/p\rfloor$. The multiples of $p$ among $1,\dots,n$ are $p,2p,\dots,qp$, with product $p^q\,q!$. So $n!=p^q\,q!\,c$, where $c$ is the product of the other numbers, so $p\nmid c$ by step 1.

3. Write $q!=p^ar$ with $a=\nu_p(q!)$, so $p\nmid r$. Then $n!=p^{q+a}\,rc$, and $p\nmid rc$ by step 1. Hence $\nu_p(n!)=q+\nu_p(q!)$.

4. For $k\ge1$ and every integer $t$: $t\le q/p^k\iff tp^k\le q\iff tp^{k+1}\le n\iff t\le n/p^{k+1}$. Hence $\lfloor q/p^k\rfloor=\lfloor n/p^{k+1}\rfloor$.

5. Induction on $n$. For $n<p$ both sides are $0$, by step 1. For $n\ge p$ we have $q<n$, so by steps 3 and 4
$$\nu_p(n!)=q+\sum_{k\ge1}\Bigl\lfloor\frac q{p^k}\Bigr\rfloor=\Bigl\lfloor\frac np\Bigr\rfloor+\sum_{k\ge1}\Bigl\lfloor\frac n{p^{k+1}}\Bigr\rfloor=\sum_{k\ge1}\Bigl\lfloor\frac n{p^k}\Bigr\rfloor.$$

:::
