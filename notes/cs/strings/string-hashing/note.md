---
title: "String Hashing"
sources: []
requires: [cs/strings/rabin-karp, math/discrete/polynomials/finite-fields, cs/algorithm-patterns/binary-search-on-the-answer]
aliases: [cs/algorithm-patterns/string-hashing]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-24 in our own words; the examples are our own (checked by computation). TODO: add a source if one is integrated later. -->

Are two parts of a string equal? Comparing them letter by letter takes time proportional to their length. After one pass over the string, *hash values* of all its beginnings answer the question in $O(1)$ time, with a tiny probability of error.

## The hash of a substring

Give every letter a number from $1$ up, choose a prime $p$ above all these numbers and a base $r\in\{0,\dots,p-1\}$, and read a string as a number in base $r$ modulo $p$:
$$h(s_1\cdots s_m)=s_1r^{m-1}+s_2r^{m-2}+\dots+s_m\bmod p.$$

::: {#prp-prefix-hash .proposition name="Hash values from beginnings"}

Let $H(0)=0$ and $H(i)=\bigl(H(i-1)\,r+s_i\bigr)\bmod p$. Then $H(i)=h(s_1\cdots s_i)$, and for $1\le i\le j\le n$
$$h(s_i\cdots s_j)\equiv H(j)-H(i-1)\,r^{\,j-i+1}\pmod p.$$

:::

::: {.proof}

1. Multiplying by $r$ raises every power of $r$ by one, and $s_i$ is added with $r^0$. So $H(i)=h(s_1\cdots s_i)$ by induction.

2. In $H(j)$ the letters $s_1,\dots,s_{i-1}$ have the powers that they have in $H(i-1)$, each raised by $j-i+1$. Subtracting $H(i-1)\,r^{j-i+1}$ leaves $s_ir^{j-i}+\dots+s_j$.

:::

Compute the powers $r^0,\dots,r^n$ and the values $H(0),\dots,H(n)$ once, in $O(n)$ time. For `abcab` with $a,b,c=1,2,3$, $r=10$ and $p=101$ they are $H=0,1,12,22,19,91$. The last two letters have the hash $91-22\cdot100\equiv91-79=12$, the same as the first two. The rolling hash of Rabin–Karp (@prp-rolling-hash) moves one window along the string. The table $H$ gives the hash of any part at any time.

## How often it is wrong

Equal strings have equal hash values. Different strings may *collide*: modulo $7$ and with $r=10$, the strings $1,1$ and $2,5$ both have hash $4$. For a fixed base anyone can construct such strings, so choose $r$ at random when the program starts.

::: {#prp-hash-collision .proposition name="Probability of a collision"}

Let $u\ne v$ be two strings of the same length $m$, with letters below $p$. For $r$ uniform on $\{0,\dots,p-1\}$ their hash values agree with probability at most $\frac{m-1}p$.

:::

::: {.proof}

$h(u)-h(v)$ is a polynomial in $r$ of degree at most $m-1$ with the coefficients $u_i-v_i$. They are not all $0$ modulo $p$. Such a polynomial has at most $m-1$ roots modulo $p$ (@thm-at-most-d-roots, @prp-polynomials-mod-p), and the hash values agree only if $r$ is one of them.

:::

If a program compares $q$ pairs, it errs with probability at most $q\frac{m-1}p$. For $q=m=10^6$ a prime near $10^9$ is far too small. The prime $p=2^{61}-1$ gives less than $10^{-6}$. If the values of $k$ strings are put into a set, all $\binom k2$ pairs are compared.

The products then have up to $122$ bits. In C++ a wider type holds them:

```cpp
using u64 = unsigned long long;
const u64 M = (1ULL << 61) - 1;
u64 mul(u64 a, u64 b) {
    return (unsigned __int128)a * b % M;
}
```

With the powers in `P` and the table in `H`, the hash of $s_i\cdots s_j$ is one line. The added `M` keeps the difference from becoming negative:

```cpp
// H[0] = 0; for i = 1..n:
H[i] = (mul(H[i-1], r) + (unsigned char)s[i-1]) % M;

u64 get(int i, int j) {
    return (H[j] + M - mul(H[i-1], P[j-i+1])) % M;
}
```

Take the base `r` from `mt19937_64`, seeded with the clock (`chrono::steady_clock`), as `rng() % M`.

## What it is used for

*Common beginnings.* Let $\operatorname{lcp}(i,j)$ be the length of the longest common beginning of the parts of the string that start at $i$ and at $j$. If the first $\ell$ letters agree, so do the first $\ell-1$. So find the largest $\ell$ with equal hash values by binary search, in $O(\log n)$. In `abab`, $\operatorname{lcp}(1,3)=2$. The letters after the common beginning decide which part comes first in alphabetical order.

*Repeated parts.* For one length $\ell$, put the hash values of all $n-\ell+1$ parts of length $\ell$ into a set, or sort them: equal values mean that a part occurs twice. If some part of length $\ell$ occurs twice, so does one of length $\ell-1$. So the longest repeated part is found by binary search on $\ell$ (@sec-cs-algorithm-patterns-binary-search-on-the-answer). In `banana` it is `ana`, of length $3$.

*Ends that match.* The first $\ell$ letters equal the last $\ell$ letters exactly if $H(\ell)=h(s_{n-\ell+1}\cdots s_n)$. Here a match for $\ell$ says nothing about $\ell-1$: test every $\ell$, and do not use binary search.

*Palindromes.* Compute the same tables $H'$ for the reversed string $s'$, where $s'_k=s_{n+1-k}$. The part $s_i\cdots s_j$ read backwards is $s'_{n+1-j}\cdots s'_{n+1-i}$. So it is a palindrome exactly if the two hash values agree. A palindrome stays one when both ends are removed, so the longest one around a given centre is found by binary search.

*Changing letters.* If letters are replaced between the questions, keep the terms $s_kr^{n-k}$ in a Fenwick tree (@sec-cs-range-queries-fenwick-trees) instead of the table $H$. The sum over $i\le k\le j$ is $h(s_i\cdots s_j)$ times $r^{n-j}$. To compare two parts of the same length that end at $j$ and at $j'$, multiply the first sum by $r^{n-j'}$ and the second one by $r^{n-j}$. No division is needed.
