---
title: "Threshold Techniques"
sources: []
requires: [cs/algorithm-patterns/binary-search-on-the-answer, cs/algorithm-patterns/prefix-sums]
status: draft
---

<!-- Added 2026-12-29 in our own words (a technique note, owner decision 2026-12-24). No registered source; TODO: add a source if one is integrated later. The examples are our own, checked by a script. -->

How large can a median, an average or a weakest link be? Such quantities are awkward: the median of two joined lists does not follow from the two medians. But whether the quantity *reaches a given number* $t$ is a question about marks or signs, and those can be added up. So fix $t$ and replace every value by what matters for $t$.

| "at least $t$" for | after replacing each value | means |
|---|---|---|
| the largest value | by "is it $\ge t$?" | some yes |
| the smallest value | by "is it $\ge t$?" | all yes |
| the median | by $+1$ if $\ge t$, else $-1$ | sum $>0$ |
| the average | by $a_i-t$ | sum $\ge0$ |
| a ratio $\sum v_i/\sum w_i$ | by $v_i-t\,w_i$ | sum $\ge0$ |

What reaches $t$ also reaches every smaller number. So the test is monotone in $t$, and binary search finds the largest $t$ that can be reached (@prp-binary-search-predicate).

## The weakest link

Walk through a grid from the upper left to the lower right corner so that the smallest number on the way is as large as possible. For a fixed $t$ this is a plain search: mark the cells with a number $\ge t$ and ask whether a path of marked cells joins the corners.

In the grid with the rows $(9,4,7)$, $(8,2,6)$ and $(7,7,9)$ the threshold $7$ leaves a path down the first column and along the last row. The threshold $8$ leaves only the two corners and the cell below the start. So the answer is $7$.

The answer is always a number of the input. Sort these and search among them: that takes $O(\log n)$ tests, however large the numbers are.

## The median

The median of $k$ numbers is here the one at place $\lceil k/2\rceil$ in increasing order.

::: {#prp-median-threshold .proposition name="The median by marks"}

Mark each of $k\ge1$ numbers with $+1$ if it is at least $t$ and with $-1$ otherwise. The median is at least $t$ if and only if the sum of the marks is positive.

:::

::: {.proof}

1. Let $b$ numbers be below $t$. The number at place $m=\lceil k/2\rceil$ is at least $t$ exactly when fewer than $m$ numbers are below $t$, that is, when $b\le m-1$.

2. For $k=2m-1$ this says $2b\le k-1$, and for $k=2m$ it says $2b\le k-2$. Since $k-2b$ is odd in the first case and even in the second, both say $k-2b>0$.

3. The sum of the marks is $(k-b)-b=k-2b$.

:::

For the *upper* median, at place $\lfloor k/2\rfloor+1$, the condition is that the sum is at least $0$. The two cases differ only for even $k$, and this is where most mistakes are made: test the rule on two numbers before using it.

## Averages and ratios

::: {#exm-thresholds-average .example name="The best average on the way down a tree"}

Every vertex $v$ of a rooted tree has a value $a_v$. Find the largest average of the values on a path from the root to a leaf.

1. *Test.* A path has average at least $t$ exactly when the sum of its numbers $a_v-t$ is at least $0$. The sum of the path that ends in $v$ is the sum of its parent plus $a_v-t$. So one pass from the root down finds the sums of all leaves, in $O(n)$ time.

2. *Numbers.* The root has value $4$ and the children $1$ and $6$; the child $1$ has a child $13$. For $t=5.5$ the path $4,1,13$ has the sum $-1.5-4.5+7.5=1.5$: yes. For $t=6.5$ it has $-1.5$, and the path $4,6$ has $-3$: no. The answer is $6$, from the path $4,1,13$.

3. Going to the child with the larger value each time would give the path $4,6$ with average $5$.

:::

The answer is a real number, so run a fixed number of rounds, for example $60$, on an interval that surely holds it. If the objects are blocks of an array, the sum of the marks, or of the numbers $a_i-t$, is a difference of two prefix sums (@prp-prefix-sums-range).

::: {#exm-thresholds-ratio .example name="The best ratio of two sums"}

Choose exactly $k$ of $n$ items with values $v_i$ and weights $w_i>0$ so that $\sum v_i/\sum w_i$ is as large as possible.

1. *Test.* A choice has ratio at least $t$ exactly when the sum of its numbers $v_i-t\,w_i$ is at least $0$. The best chance is given by the $k$ largest of these numbers. So sort them and look at the sum of the first $k$.

2. *Numbers.* Take the items $(8,1)$, $(30,10)$, $(5,2)$ and $k=2$. For $t=4$ the numbers are $4,-10,-3$, and $4-3\ge0$: yes. For $t=4.5$ they are $3.5,-15,-4$, and $3.5-4<0$: no. The best choice is the first and the last item, with ratio $\frac{13}3$.

3. Taking the items with the best ratios of their own, $8$ and $3$, would give only $\frac{38}{11}\approx3.45$: a heavy item pulls the ratio towards its own.

:::

## Go through all thresholds

If only a few thresholds are possible, try each of them and drop the binary search. This also works when the test is not monotone.

If many are possible, let $t$ fall from the largest number to the smallest and change as little as possible at each step. As $t$ falls, marks are only added, never removed. For example, a union–find structure (@sec-cs-spanning-trees-union-find) joins neighbouring marked items and always knows the longest marked block. One pass through the sorted items then answers the question for every $t$.
