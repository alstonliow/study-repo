---
title: "GCD Techniques"
sources: []
requires: [math/discrete/number-theory/sieve-of-eratosthenes, cs/numbers-and-counting/divisors-and-factorisation]
status: draft
---

<!-- Added 2026-12-29 in our own words (a technique note, owner decision 2026-12-24). No registered source; TODO: add a source if one is integrated later. The examples are our own, checked by a script. -->

How many pairs in a list of $10^5$ numbers have the greatest common divisor $6$? Computing all gcds takes too long. But three facts make questions about gcds easy: numbers up to $N$ have only about $N\ln N$ pairs "divisor, multiple"; common divisors are easier to count than *greatest* ones; and a gcd that changes at least halves.

## Multiples first, then exactly

Let $c_d$ be the number of items of the list that are divisible by $d$. The loop over all multiples computes $c_d$ for every $d\le N$ in $O(N\log N)$ time (@sec-math-discrete-number-theory-sieve-of-eratosthenes). A pair has a gcd *divisible by* $d$ exactly when both items are divisible by $d$, so there are $\binom{c_d}2$ such pairs. From these counts the exact ones follow, beginning with the largest.

::: {#prp-exact-gcd-count .proposition name="Pairs with a given gcd"}

Let all items be at most $N$, and let $e_g$ be the number of pairs with gcd exactly $g$. Then
$$e_g=\binom{c_g}2-e_{2g}-e_{3g}-e_{4g}-\cdots,$$
where the sum ends at the last multiple of $g$ that is at most $N$. Computed for $g=N,N-1,\dots,1$, all $e_g$ take $O(N\log N)$ time.

:::

::: {.proof}

1. The gcd of a pair is at most $N$. If it is divisible by $g$, it is one of $g,2g,3g,\dots$, so $\binom{c_g}2=e_g+e_{2g}+e_{3g}+\cdots$.

2. When $g$ is reached, the values for its larger multiples are known. The numbers of multiples add up to at most $N(1+\ln N)$.

:::

For the list $2,4,4,8$ we have $c_8=1$, $c_4=3$, $c_2=4$ and $c_1=4$. So $e_8=0$, $e_4=3-0=3$, $e_2=6-3-0=3$ and $e_1=6-3-3=0$.

Nothing here is special to pairs. Replace $\binom{c_g}2$ by any quantity that is easy to compute from the multiples of $g$: $\binom{c_g}3$ for triples, $2^{c_g}-1$ for nonempty subsets, or a sum of weights. This is Möbius inversion (@sec-math-combinatorics-mobius-inversion-mobius-inversion-formula) carried out by a loop.

## Dynamic programming along divisors

If a solution is built so that each number divides the next, or each gcd divides the one before, let the divisor be the state. A state $x$ passes its value on to $2x,3x,\dots$, or takes the best value from them. Together these are again $O(N\log N)$ steps.

::: {#exm-gcd-techniques-chain .example name="The longest chain of divisors"}

From a list of different numbers up to $N$ choose as many as possible such that, in increasing order, each divides the next. Let $D[x]$ be the length of the longest chain that ends in $x$. Start with $D[x]=1$ for every number of the list. Go through $x$ in increasing order, and for every multiple $y=2x,3x,\dots$ in the list set $D[y]\gets\max(D[y],D[x]+1)$.

For $1,2,3,4,8$ this gives $D=1,2,2,3,4$, and the chain is $1,2,4,8$.

:::

## Few different gcds at one end

::: {#prp-few-segment-gcds .proposition name="The gcds of the blocks that end at one place"}

Let $a_1,\dots,a_n$ be positive integers and $1\le r\le n$. Among the gcds of the blocks $a_l,\dots,a_r$ with $l=1,\dots,r$ there are at most $1+\log_2a_r$ different values.

:::

::: {.proof}

Let $l$ go from $r$ down to $1$. The gcd starts with $a_r$, and each further item replaces it by one of its divisors. A divisor that is different is at most half as large. So the value can change at most $\log_2a_r$ times.

:::

Keep the different values for the current $r$ in a list, each with the smallest $l$ that gives it. For the next item replace every value $g$ by $\gcd(g,a_{r+1})$, add $a_{r+1}$ itself, and join equal neighbours. For $16,24,12,6$:

| $r$ | gcds, with their $l$ |
|---|---|
| 1 | $16$ for $l=1$ |
| 2 | $24$ for $l=2$; $8$ for $l=1$ |
| 3 | $12$ for $l=2,3$; $4$ for $l=1$ |
| 4 | $6$ for $l=2,3,4$; $2$ for $l=1$ |

So all blocks together are described by at most $n(1+\log_2\max a)$ triples of a right end, a value and a range of $l$. The bitwise `&` and `|` of blocks behave in a similar way. Every change removes (for `&`) or adds (for `|`) at least one bit, so numbers of $b$ bits give at most $b+1$ different values at one end.

## Blocks of multiples

Quotients also change rarely. For a fixed $k$, all numbers $x$ with $qk\le x<(q+1)k$ have the same $\lfloor x/k\rfloor=q$. There are about $N/k$ such ranges, and all $k\le N$ together have $O(N\log N)$ of them. If prefix sums tell how many items of the list lie in a range, then
$$\sum_i\Bigl\lfloor\frac{a_i}k\Bigr\rfloor=\sum_{q\ge1}q\cdot\#\{i:qk\le a_i<(q+1)k\}$$
costs $O(N/k)$, so all $k$ together cost $O(N\log N)$. For $3,5,6$ and $k=2$ the ranges $2..3$, $4..5$, $6..7$ hold one item each, and the sum is $1+2+3=6$.
