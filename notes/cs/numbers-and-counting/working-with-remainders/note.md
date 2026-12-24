---
title: "Working with Remainders"
sources: []
requires: [math/discrete/number-theory/modular-arithmetic]
aliases: [cs/algorithm-patterns/working-with-remainders]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-24 in our own words (owner decision 2026-12-24: techniques get their own notes). No registered source states these; TODO: add a source if one is integrated later. The examples are our own. -->

Many questions about huge numbers depend only on a remainder: is a sum divisible by $m$, what is the last digit, what is the answer modulo $10^9+7$? Remainders are small, so they can be computed exactly and counted in a table.

## Remainders in C++

By @thm-congarith a sum, difference or product may be reduced after every step. Four points need care.

- *Negative numbers.* `%` takes the sign of the left operand: `-7 % 3` is `-1`, not $2$. The remainder in $\{0,\dots,m-1\}$ is `((x % m) + m) % m`. After subtracting two reduced numbers, `(a - b + m) % m` is enough.
- *Products.* Two reduced numbers below $10^9+7$ have a product of about $10^{18}$. It fits into `long long` but not into `int`, so write `(long long)a * b % m`. In `(long long)(a * b)` the overflow has already happened. Reduce again before the next factor.
- *Division.* `a / b % m` is wrong for reduced numbers. Multiply by the inverse of $b$ (@def-modular-inverse), if there is one.
- *Powers.* A loop with $e$ multiplications is too slow for $a^e$ with $e=10^{18}$. Square repeatedly instead: $a^{2k}=(a^k)^2$ and $a^{2k+1}=(a^k)^2a$. This takes at most $2\log_2e$ multiplications (@sec-math-discrete-number-theory-modular-exponentiation).

## Counting pairs by remainder

::: {#prp-pairs-by-remainder .proposition name="Pairs with a divisible sum or difference"}

Among integers $a_1,\dots,a_n$ let $c_r$ be the number of those with remainder $r$ modulo $m$.

1. The number of pairs $i<j$ with $m\mid a_i-a_j$ is $\displaystyle\sum_{r=0}^{m-1}\frac{c_r(c_r-1)}2$.
2. The number of pairs $i<j$ with $m\mid a_i+a_j$ is
$$\frac{c_0(c_0-1)}2+\sum_{1\le r<m/2}c_r\,c_{m-r},$$
plus $\frac{c_{m/2}(c_{m/2}-1)}2$ if $m$ is even.

:::

::: {.proof}

1. $m\mid a_i-a_j$ means that both have the same remainder $r$ (@prp-congremainder), and $c_r$ numbers form $c_r(c_r-1)/2$ pairs.

2. $m\mid a_i+a_j$ means that the two remainders $r,r'$ add up to a multiple of $m$. Since $0\le r+r'\le2m-2$, the sum is $0$ or $m$. So $r=r'=0$ or $r'=m-r$. For $r\ne m-r$ there are $c_rc_{m-r}$ such pairs. For $r=m-r$, that is $r=m/2$, both numbers come from the same class.

:::

One pass does the same without case distinctions. For each $a_j$, add the number of earlier items with remainder $(m-a_j\bmod m)\bmod m$, then count $a_j$ itself. The last $\bmod m$ is needed for remainder $0$.

For $3,5,8,10,1$ and $m=4$ the remainders are $3,1,0,2,1$. The partners looked up are $1,3,0,2,3$. They are found $0,1,0,0,1$ times, so there are two pairs: $3+5$ and $3+1$.

*Several conditions.* If a pair has to satisfy several such conditions, for different moduli, use the tuple of remainders as the key. If $m$ is too large for an array of $m$ counters, use a hash table (@sec-cs-algorithm-patterns-hashing-techniques).

## Remainders that repeat

If each number of a sequence is computed from the one before by the same rule modulo $m$, there are only $m$ possible values. So a value occurs again after at most $m$ steps, and from then on the sequence repeats. The repetition may begin only after a few entries: $2^K\bmod12$ is $1,2,4,8,4,8,\dots$. To find entry number $K$ for a huge $K$, find the number $\mu$ of the entry where the repeating part begins and its period $\lambda$. For $K\ge\mu$ the answer is entry number $\mu+((K-\mu)\bmod\lambda)$ (@prp-sim-cycle).

For $3^K\bmod10$ the values for $K=0,1,2,\dots$ are $1,3,9,7,1,\dots$, so $\mu=0$ and $\lambda=4$. Since $2026\bmod4=2$, the last digit of $3^{2026}$ is $9$.

If the rule uses the last two values, the pair of these is what repeats, so compare pairs.
