---
title: "Counting Techniques"
sources: []
requires: [math/combinatorics/foundations/inclusion-exclusion, math/combinatorics/foundations/stars-and-bars]
aliases: [cs/algorithm-patterns/counting-techniques]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-24 in our own words; the examples are our own (checked by computation). TODO: add a source if one is integrated later. -->

Counting problems seldom ask for a formula that is already known. Usually the objects have to be described in another way first, so that a known formula or a short sum counts them. These are the ways that come up again and again.

## Describe an object by its choices

If an object is built by a sequence of choices and different choices give different objects, multiply the numbers of possibilities. The work is to find choices from which the object can be read off again.

A sorted sequence is determined by *which* values occur in it:

- strictly increasing sequences of length $m$ with values in $\{1,\dots,n\}$ correspond to the $m$-element subsets: $\binom nm$;
- non-decreasing sequences correspond to the multisets of size $m$: $\binom{n+m-1}m$ (@thm-stars-and-bars).

::: {#exm-counting-mountains .example name="Mountains"}

Let $n\ge2$. How many sequences of $n$ *different* values from $\{1,\dots,m\}$ first increase and then decrease, with at least one value before and one after the largest?

1. Choose the $n$ values: $\binom mn$ ways. The largest becomes the peak.
2. Each of the other $n-1$ values stands before or after the peak: $2^{n-1}$ ways. Both sides are then sorted, so nothing is left to choose.
3. Take away the two cases with an empty side: $\binom mn(2^{n-1}-2)$.

For $n=3$ and $m=4$ this is $4\cdot2=8$: two mountains, such as $1,3,2$ and $2,3,1$, for every three values.

:::

A word with given letters is described by *where* each letter stands. For $c_1$ letters of the first kind, $c_2$ of the second and so on, $n$ in all, choose the places kind by kind. The product of the binomial coefficients is
$$\binom n{c_1}\binom{n-c_1}{c_2}\cdots=\frac{n!}{c_1!\,c_2!\cdots c_k!}.$$
The letters of `aabc` form $\frac{4!}{2!}=12$ words.

Two sorted sequences can often be joined into one. If $a_1\le\dots\le a_m\le b_1\le\dots\le b_m$, then $(a,b)$ is a single non-decreasing sequence of length $2m$. Look for such a joining before counting the parts separately.

## Count what each element contributes

To add up a quantity over many objects, exchange the two sums. Ask for each element in how many objects it occurs and how much it adds there.

For example, the sums of all blocks of consecutive items of $a_1,\dots,a_n$ add up to
$$\sum_{i=1}^n a_i\cdot i\,(n-i+1),$$
because $a_i$ lies in the blocks that start at one of $i$ places and end at one of $n-i+1$ places. For $1,2,3$ this is $1\cdot3+2\cdot4+3\cdot3=20$. If the quantity is a maximum, sort first: in a set $a_1<\dots<a_n$ the element $a_i$ is the largest element of $2^{i-1}$ subsets.

## Inclusion–exclusion in a program

With $n$ conditions, @thm-inclusion-exclusion has one term for every nonempty set $S$ of conditions. A program runs through the bitmasks $1,\dots,2^n-1$ (@sec-cs-search-and-bits-bit-techniques), finds the number $N(S)$ of objects that satisfy *all* conditions in $S$, adds it if $|S|$ is odd and subtracts it if $|S|$ is even. This works for about $n\le20$.

For the numbers up to $10$ divisible by $2$ or $3$ the terms are $5+3-1=7$. For the numbers up to $x$ and different primes, $N(S)=\lfloor x/P\rfloor$, where $P$ is the product of the primes in $S$. The product can overflow: before multiplying $P$ by $p$, test whether $P>\lfloor x/p\rfloor$. In that case $N(S)=0$.

If $N(S)$ depends only on $k=|S|$, the sum has only $n$ different terms, each multiplied by $\binom nk$, as in @thm-derangement-count.

## The first bad place

Counting paths that avoid *all* of many forbidden cells by inclusion–exclusion over sets of cells takes too long. It is enough to split the bad paths by the *first* forbidden cell on them.

::: {#prp-first-bad-cell .proposition name="Paths that avoid forbidden cells"}

Paths in a grid go only right and down. Let $c_1,\dots,c_k$ be the forbidden cells, sorted by row and then by column, let $c_{k+1}$ be the target, and let $W(x,y)$ be the number of all paths from $x$ to $y$ ($0$ if $y$ lies above or to the left of $x$). Then the number $D_i$ of paths from the start $s$ to $c_i$ that meet no forbidden cell before $c_i$ satisfies
$$D_i=W(s,c_i)-\sum_{j<i}D_j\,W(c_j,c_i).$$
The answer is $D_{k+1}$.

:::

::: {.proof}

1. A path from $s$ to $c_i$ that meets a forbidden cell before $c_i$ has a first one, $c_j$. The path visits $c_j$ before $c_i$, so $c_j$ comes earlier in the sorted order: $j<i$.

2. The part up to $c_j$ is one of $D_j$ paths, and the rest is any of $W(c_j,c_i)$ paths. So there are $D_jW(c_j,c_i)$ such paths, and different $j$ give different paths.

:::

If $y$ lies $a$ rows below and $b$ columns to the right of $x$, then $W(x,y)=\binom{a+b}a$. With tables of factorials up to the number of rows plus columns (@prp-binomial-mod-prime) the sums take $O(k^2)$ time. The cells of the grid are never visited. In a $3\times3$ grid with the middle cell forbidden, $D_1=2$ and $D_2=6-2\cdot2=2$.

The same idea counts objects by the first place where a condition fails, whenever what comes after that place is free.
