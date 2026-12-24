---
title: "Bit Techniques"
sources: []
requires: [cs/data-representation/bits-and-bit-operations]
aliases: [cs/algorithm-patterns/bit-techniques]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-24 in our own words (owner decision 2026-12-24: techniques get their own notes). No registered source states these; TODO: add a source if one is integrated later. The examples are our own. -->

An integer can be read as a row of switches, one for each bit position. The operators `&`, `|` and `^` treat every position separately, and in the value of the number a higher position outweighs all lower ones together. The techniques below use one of these two facts.

## Single bits in C++

Positions are counted from $0$ at the right.

task                                    expression
--------------------------------------  -------------------------
read bit $i$                            `x >> i & 1`
set bit $i$ to $1$                      `x | (1LL << i)`
set bit $i$ to $0$                      `x & ~(1LL << i)`
flip bit $i$                            `x ^ (1LL << i)`
remove the lowest $1$                   `x & (x - 1)`
keep only the lowest $1$                `x & -x`
number of $1$s                          `__builtin_popcountll(x)`
position of the highest $1$, for $x>0$  `63 - __builtin_clzll(x)`

Two traps:

- `1 << i` is an `int`. For $i\ge31$ write `1LL << i`.
- `==` binds more tightly than `&`: `x & 1 == 0` means `x & (1 == 0)`, which is always $0$. Write `(x & 1) == 0`.

::: {#prp-lowest-set-bit .proposition name="The lowest 1"}

Let $x>0$ and let $k$ be the position of its lowest $1$. Then `x & (x - 1)` is $x$ with bit $k$ set to $0$. In particular $x$ is a power of $2$ exactly when `x & (x - 1)` is $0$.

:::

::: {.proof}

Write $x=2^{k+1}y+2^k$. Then $x-1=2^{k+1}y+(2^k-1)$. The two numbers agree above position $k$. At position $k$ only $x$ has a $1$, and below it $x$ has only $0$s. So the result is $2^{k+1}y$, which is $0$ exactly when $x=2^k$.

:::

For $x=12=1100_2$ we have $x-1=1011_2$ and `x & (x - 1)` $=1000_2=8$.

## Each position on its own

::: {#prp-bit-contributions .proposition name="Sums over pairs, bit by bit"}

Let $a_1,\dots,a_n$ be nonnegative integers with $w$ bits, and let $c_i$ be the number of them with a $1$ at position $i$. Over all pairs $p<q$,

$$\begin{aligned}
\sum(a_p\oplus a_q)&=\sum_{i=0}^{w-1}2^i\,c_i(n-c_i),\\
\sum(a_p\mathbin{\&}a_q)&=\sum_{i=0}^{w-1}2^i\,\frac{c_i(c_i-1)}2.
\end{aligned}$$

The number of positions in which $a_p$ and $a_q$ differ, summed over all pairs, is $\sum_ic_i(n-c_i)$.

:::

::: {.proof}

Position $i$ of $a_p\oplus a_q$ is $1$ exactly when one of the two has a $1$ there and the other a $0$. There are $c_i(n-c_i)$ such pairs, and each adds $2^i$ to the sum. For `&` both need a $1$, which holds for $c_i(c_i-1)/2$ pairs. For the last claim every pair adds $1$ instead of $2^i$.

:::

This takes $O(nw)$ steps instead of $O(n^2w)$. For $1,3,4$, that is $001,011,100$, we have $c_0=2$ and $c_1=c_2=1$. The XOR sum is $1\cdot2\cdot1+2\cdot1\cdot2+4\cdot1\cdot2=14$, and directly $2+5+7=14$.

Whenever a question about `&`, `|` or `^` looks hard for whole numbers, ask it first for numbers with a single bit.

## The highest position first

::: {#prp-highest-bit .proposition name="A higher bit outweighs all lower ones"}

For $k\ge0$,
$$2^k>2^{k-1}+\dots+2+1=2^k-1.$$
So of two different nonnegative integers, the larger is the one with a $1$ at the highest position where they differ.

:::

::: {.proof}

The sum is geometric. Let $k$ be the highest position where $x$ and $y$ differ, with the $1$ in $x$. The higher positions contribute equally. Position $k$ gives $x$ the amount $2^k$, and the lower positions can give $y$ at most $2^k-1$.

:::

To make a result as large as possible, go through the positions from the highest to the lowest. Fix a $1$ whenever this is still possible together with the $1$s fixed before. A $1$ given up at position $k$ could never be made good by lower positions.

*Example.* Find the largest `a & b` over all pairs from $5,12,13,7$, that is $0101,1100,1101,0111$.

| position | numbers with all fixed $1$s and this one | decision |
|---|---|---|
| $3$ | $12,13$ | two are left: fix it |
| $2$ | $12,13$ | fix it |
| $1$ | none | skip |
| $0$ | $13$ | only one: skip |

The answer is $1100_2=12$, from $12$ and $13$. It takes one pass over the numbers for each position.

The binary representation also says that every number from $0$ to $2^T-1$ is a sum of different powers among $1,2,4,\dots,2^{T-1}$, in exactly one way. So $T$ rounds, in which round $i$ may add $2^{i-1}$ or nothing, reach every total up to $2^T-1$ and nothing above.
