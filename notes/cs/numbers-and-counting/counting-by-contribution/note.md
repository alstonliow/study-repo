---
title: "Counting by Contribution"
sources: []
requires: [cs/numbers-and-counting/counting-techniques, cs/data-structures/stacks-and-queues]
status: draft
---

<!-- Added 2026-12-29 in our own words (a technique note, owner decision 2026-12-24). No registered source; TODO: add a source if one is integrated later. The examples are our own, checked by a script. -->

Add up the minimum of every block of an array. There are $n(n+1)/2$ blocks, too many to look at, but only $n$ items, and every minimum is one of them. So ask the opposite question: of how many blocks is this item the minimum?

This works for any sum over many objects (blocks, subsets, pairs, paths):

1. Write the quantity of one object as a sum of parts.
2. Exchange the two sums: go over the parts, and count for each the objects that contain it.
3. Make sure that every part of an object is counted exactly once.

The short examples in @sec-cs-numbers-and-counting-counting-techniques need only steps 1 and 2. This note is about step 3 and about parts that are pairs.

## One representative

If the same value can occur twice in an object, choose which occurrence stands for it, for example the first.

::: {#prp-contribution-distinct .proposition name="Different values in all blocks"}

For $a_1,\dots,a_n$ let $q_i$ be the last position before $i$ with the same value as $a_i$, and $q_i=0$ if there is none. The numbers of different values of all blocks add up to
$$\sum_{i=1}^n(i-q_i)(n-i+1).$$

:::

::: {.proof}

1. Let each value of a block be represented by its first occurrence in the block. Then the number of different values is the number of representatives.

2. Position $i$ is a representative in the block $a_l,\dots,a_r$ exactly when $q_i<l\le i\le r$. There are $i-q_i$ choices for $l$ and $n-i+1$ for $r$.

:::

For $1,2,1$ the sum is $1\cdot3+2\cdot2+2\cdot1=9$. One pass with a table of last positions computes it.

## Minima of all blocks

If a block has several smallest items, let the leftmost one stand for the minimum. Then everything to its left in the block is larger, and nothing to its right is smaller.

::: {#prp-contribution-minima .proposition name="Sum of the minima of all blocks"}

Let $L_i$ be the last position before $i$ with $a_{L_i}\le a_i$ ($0$ if there is none), and $R_i$ the first position after $i$ with $a_{R_i}<a_i$ ($n+1$ if there is none). The minima of all blocks add up to
$$\sum_{i=1}^na_i\,(i-L_i)(R_i-i).$$

:::

::: {.proof}

1. Position $i$ is the leftmost smallest item of $a_l,\dots,a_r$ exactly when all items from $l$ to $i-1$ are larger than $a_i$ and none from $i+1$ to $r$ is smaller.

2. This means $L_i<l\le i$ and $i\le r<R_i$, so there are $(i-L_i)(R_i-i)$ such blocks. Every block has exactly one leftmost smallest item, so it is counted once.

:::

For $2,1,2$ the three terms are $2\cdot1\cdot1$, $1\cdot2\cdot2$ and $2\cdot1\cdot1$, in total $8$. All $L_i$ and $R_i$ come from two passes with a monotonic stack (@prp-monotonic-stack-previous, with the comparisons adapted), so the sum takes $O(n)$ time.

*The trap is the tie.* The comparison must be strict on one side and not on the other. With $\le$ on both sides the block $1,1$ would have no representative, and with $<$ on both sides it would have two.

The sum of the maxima works the same way, and the sum of "largest minus smallest" is the difference of the two.

## Pairs

Often the part is a pair of positions $i<j$. Fix the right end $j$ and ask what $j$ needs to know about all possible $i$. Usually this is one number per value, kept in a table while $j$ moves on.

*Separate the two ends.* To count the pairs with $a_j-a_i=j-i$, write the condition as $a_j-j=a_i-i$. Now each side belongs to one end. At step $j$ look up how many earlier $i$ have the key $a_j-j$, then enter the key of $j$. For $3,4,1,6$ the keys are $2,2,-2,2$, so there are $3$ pairs.

*A pair in many blocks.* The pair $i<j$ lies in $i\,(n-j+1)$ blocks, since there are $i$ choices for the left end and $n-j+1$ for the right end.

::: {#exm-contribution-equal-pairs .example name="Equal pairs in all blocks"}

For every block count the pairs of equal items, and add up these counts. A pair $i<j$ of equal items adds $i\,(n-j+1)$. For a fixed $j$ the factor $n-j+1$ is the same for all $i$, so only the sum of the positions $i<j$ with $a_i=a_j$ is needed. Keep this sum in a table $T$ with one entry per value.

For $1,2,1,1$:

| $j$ | $a_j$ | $T[a_j]$ before | adds | $T[a_j]$ after |
|---|---|---|---|---|
| 1 | 1 | 0 | $0\cdot4$ | 1 |
| 2 | 2 | 0 | $0\cdot3$ | 2 |
| 3 | 1 | 1 | $1\cdot2$ | 4 |
| 4 | 1 | 4 | $4\cdot1$ | 8 |

The total is $2+4=6$.

:::

## A number is a sum of yes and no

If the quantity itself has no parts, cut it by thresholds. An integer $X\ge0$ is the number of $t\ge1$ with $X\ge t$. So a sum of $X$ over all objects is
$$\sum_{t\ge1}(\text{number of objects with }X\ge t),$$
and in the same way $E[X]=\sum_{t\ge1}\Pr(X\ge t)$ for a random $X$. For the larger of two dice, $X\ge t$ fails exactly when both dice show less than $t$:
$$E[X]=\sum_{t=1}^6\Bigl(1-\bigl(\tfrac{t-1}6\bigr)^2\Bigr)=6-\tfrac{55}{36}=\tfrac{161}{36}\approx4.47.$$
Every term is a question of the kind "does it reach $t$?" (@sec-cs-algorithm-patterns-thresholds), which is often easier than the value.
