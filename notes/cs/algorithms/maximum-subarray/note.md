---
title: "Maximum Subarray by Divide and Conquer"
sources: [clrs3e-4.1]
requires: [cs/algorithms/divide-and-conquer]
status: draft
---

<!-- Added 2026-12-09 after CLRS 3e, Section 4.1, in our own words; proofs written out in steps. -->

Given the price of a stock on each of $n$ days, find a day to buy and a later day to sell that maximise the profit. The best pair is not always (lowest price, highest price): with prices $10,11,7,10,6$ the best profit is $3$, from buying at $7$ and selling at $10$, while the lowest price $6$ comes last and the highest price $11$ comes before the low one.

## From prices to a subarray

Let $A_i$ be the change in price from day $i-1$ to day $i$. Buying after day $s-1$ and selling after day $t$ earns the sum $A_s+\dots+A_t$, because the intermediate prices cancel. Maximising the profit is therefore the following problem.

::: {#def-maximum-subarray .definition name="Maximum subarray"}

For an array $A[1..n]$ of numbers, a *maximum subarray* is a nonempty contiguous block $A[i..j]$ with $1\le i\le j\le n$ for which
$$\sum_{k=i}^{j}A_k$$
is as large as possible.

:::

A maximum subarray need not be unique, so we speak of "a" maximum subarray. The problem has content only when some entries are negative: if all are nonnegative, the whole array is a maximum subarray. Trying every pair $(i,j)$ takes $\Theta(n^2)$ time, since the $\binom n2+n$ sums can each be obtained from an earlier one in constant time.

## Divide and conquer

Split $A[lo..hi]$ at $mid=\lfloor(lo+hi)/2\rfloor$. Every subarray $A[i..j]$ lies in exactly one of three places: entirely in $A[lo..mid]$, entirely in $A[mid+1..hi]$, or across the middle, $lo\le i\le mid<j\le hi$. The first two cases are smaller instances of the same problem. The third is not, because of the restriction that the block crosses $mid$, but it can be solved directly.

::: {#prp-crossing-subarray .proposition name="Best subarray across the midpoint"}

A maximum subarray among those with $lo\le i\le mid<j\le hi$ is obtained by choosing $i$ to maximise $\sum_{k=i}^{mid}A_k$ and, independently, $j$ to maximise $\sum_{k=mid+1}^{j}A_k$. It can be found in $\Theta(n)$ time, $n=hi-lo+1$.

:::

::: {.proof}

1. A crossing subarray is a left part $A[i..mid]$ joined with a right part $A[mid+1..j]$, and its sum is
$$\sum_{k=i}^{mid}A_k+\sum_{k=mid+1}^{j}A_k.$$

2. The two parts involve different indices, so the choice of $i$ does not constrain the choice of $j$. The total is largest when each part is largest.

3. Scan $i=mid,mid-1,\dots,lo$ keeping the running sum $\sum_{k=i}^{mid}A_k$ and the index where it is largest; then scan $j=mid+1,\dots,hi$ likewise. The scans make $(mid-lo+1)+(hi-mid)=n$ steps of constant cost, so $\Theta(n)$ time in all.

:::

```{=latex}
\begin{algorithm}
\caption{Maximum subarray by divide and conquer}
\begin{algorithmic}
\INPUT Array $A$, indices $lo\le hi$
\OUTPUT Indices $(i,j)$ of a maximum subarray of $A[lo..hi]$ and its sum
\IF{$lo=hi$}
    \RETURN $(lo,lo,A[lo])$
\ENDIF
\STATE $mid\gets\lfloor(lo+hi)/2\rfloor$
\STATE $L\gets$ result for $A[lo..mid]$; $R\gets$ result for $A[mid+1..hi]$
\STATE $X\gets$ best crossing subarray, by the two scans of the proposition
\RETURN whichever of $L,R,X$ has the largest sum
\end{algorithmic}
\end{algorithm}
```

::: {#fig-maximum-subarray-1 .animation}
Maximum subarray by divide and conquer on the first 8 price changes of @exm-maximum-subarray-prices, with its call stack.
:::

::: {#thm-maximum-subarray .theorem name="Maximum subarray in $\Theta(n\log n)$"}

The algorithm returns a maximum subarray of $A[1..n]$ and runs in time $\Theta(n\lg n)$.

:::

::: {.proof}

1. *Correctness* by induction on the length. A single element is its own only subarray. For length at least $2$, both halves are nonempty and shorter, so the recursive calls are correct by induction.

2. Every subarray lies in the left half, in the right half or across the midpoint, and the three candidates returned are best in their classes (@prp-crossing-subarray). A subarray with the largest sum overall is best in its own class, so the largest of the three candidate sums is the maximum.

3. *Time.* For $n=1$ the cost is constant. For $n>1$ we make two calls on halves of size $n/2$ (take $n$ a power of $2$ for simplicity), one crossing computation of cost $\Theta(n)$ (@prp-crossing-subarray) and $\Theta(1)$ other work:
$$T(1)=\Theta(1),\qquad T(n)=2T(n/2)+\Theta(n).$$

4. By case 2 of the master theorem (@thm-master-theorem), $T(n)=\Theta(n\lg n)$.

:::

This matches merge sort and beats the $\Theta(n^2)$ brute force. A linear-time algorithm also exists, by scanning once and keeping the best sum of a block ending at the current position, but that belongs to dynamic programming.

A full run on the 16 daily price changes of a stock is in @exm-maximum-subarray-prices.
