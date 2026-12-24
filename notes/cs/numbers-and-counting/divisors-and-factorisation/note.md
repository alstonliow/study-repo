---
title: "Divisors and Factorisation"
sources: []
requires: [math/discrete/number-theory/gcd-and-euclidean-algorithm]
aliases: [cs/algorithm-patterns/divisors-and-factorisation]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-24 in our own words (owner decision 2026-12-24: techniques get their own notes). No registered source states these; TODO: add a source if one is integrated later. The examples are our own. -->

How does a program find all divisors of a number, or its prime factors? Trying every number up to $n$ is too slow for $n=10^{12}$. Trying the numbers up to $\sqrt n$, only $10^6$ of them, is enough for both.

## All divisors

::: {#prp-divisor-pairs .proposition name="Divisors come in pairs"}

Let $n\ge1$. For $d=1,2,\dots,\lfloor\sqrt n\rfloor$, whenever $d\mid n$, record $d$ and $n/d$. This finds every positive divisor of $n$.

:::

::: {.proof}

Let $e$ be a divisor and $e'=n/e$ its partner. If both were larger than $\sqrt n$, then $ee'>n$. So the smaller of the two is at most $\sqrt n$ and is found by the loop, and the other one is recorded with it.

:::

For $n=36$ the pairs are $(1,36),(2,18),(3,12),(4,9)$ and $(6,6)$. When $n$ is a square, $\sqrt n$ is its own partner and must be recorded once: $36$ has $9$ divisors.

In C++ write the loop condition as `d * d <= n` with a `long long` `d`. As an `int`, `d * d` overflows from $d=46341$ on.

## Prime factors

```{=latex}
\begin{algorithm}
\caption{Factorisation by trial division}
\begin{algorithmic}
\INPUT An integer $n\ge2$
\OUTPUT The prime factors of $n$ in increasing order, each as often as it occurs
\STATE $m\gets n$; $p\gets2$
\WHILE{$p^2\le m$}
    \WHILE{$p\mid m$}
        \STATE output $p$; $m\gets m/p$
    \ENDWHILE
    \STATE $p\gets p+1$
\ENDWHILE
\IF{$m>1$}
    \STATE output $m$ \COMMENT{the rest is a prime}
\ENDIF
\end{algorithmic}
\end{algorithm}
```

::: {#prp-trial-factorisation .proposition name="Factorisation by trial division"}

The algorithm outputs the prime factorisation of $n$ after at most $\sqrt n+\log_2n$ tests "$p\mid m$".

:::

::: {.proof}

1. The product of $m$ and all numbers output so far is always $n$.

2. *Invariant:* at the start of a round, $m$ has no prime factor smaller than $p$. This holds for $p=2$. A round removes every factor $p$ from $m$, so it holds for $p+1$ as well.

3. Every $p$ that is output is prime. A prime factor $q$ of $p$ also divides $m$, so $q\ge p$ by the invariant, and $q=p$.

4. At the end $m<p^2$. If $m>1$ were composite, it would have a prime factor at most $\sqrt m<p$ (@prp-sqrtbound), against the invariant. So $m$ is $1$ or a prime.

5. *Tests.* Each $p$ has at most one test that fails, and only $p\le\sqrt n$ are tried. Each test that succeeds at least halves $m$, so there are at most $\log_2n$ of them.

:::

For $n=84$: $p=2$ is output twice and leaves $m=21$; $p=3$ is output once and leaves $m=7$. Now $4^2>7$, so the rest $7$ is a prime: $84=2^2\cdot3\cdot7$. Forgetting the rest is the usual mistake.

The number $n$ is prime exactly when the first number output is $n$ itself. To factorise many numbers up to about $10^7$, build a table of smallest prime factors once (@sec-math-discrete-number-theory-sieve-of-eratosthenes).

## Computing with exponents

Every positive integer is a product of primes in exactly one way (@thm-fta, proved later). So a number can be stored as its list of exponents, and questions about products become questions about sums.

- $d\mid n$ exactly when no prime has a larger exponent in $d$ than in $n$.
- A product adds the exponents. The gcd takes the minimum for each prime, and the lcm the maximum.
- If $n$ has the exponents $e_1,\dots,e_k$, it has $(e_1+1)\cdots(e_k+1)$ divisors, because each exponent of a divisor can be chosen freely from $0$ to $e_i$.
- $n$ is a $k$-th power exactly when $k$ divides every exponent.

This helps when a product is too large to store. Is $4\cdot6\cdot9\cdot6$ a fourth power? The exponent of $2$ is $2+1+0+1=4$, and that of $3$ is $0+1+2+1=4$. So it is, namely $6^4$.

*Factorials.* Among $1,\dots,n$ there are $\lfloor n/p\rfloor$ multiples of $p$. Each contributes one factor $p$, each multiple of $p^2$ one more, and so on. So the exponent of $p$ in $n!$ is
$$\Bigl\lfloor\frac np\Bigr\rfloor+\Bigl\lfloor\frac n{p^2}\Bigr\rfloor+\Bigl\lfloor\frac n{p^3}\Bigr\rfloor+\cdots$$
The number of zeros at the end of $n!$ is the exponent of $5$, since the exponent of $2$ is at least as large. For $30!$ it is $6+1=7$.

*Least common multiples.* In C++, `std::gcd` and `std::lcm` are in the header `<numeric>`. When you write the lcm yourself, divide first: `a / gcd(a, b) * b` avoids the product $ab$, which may overflow.

The lcm of many numbers is often asked only modulo some $M$. Do not reduce in between: a reduced number has other divisors. For example $\operatorname{lcm}(4,6,5)=60\equiv4\pmod7$. Reducing $\operatorname{lcm}(4,6)=12$ to $5$ first gives $\operatorname{lcm}(5,5)=5$. Instead keep the largest exponent of each prime, and multiply the prime powers modulo $M$ at the end.
