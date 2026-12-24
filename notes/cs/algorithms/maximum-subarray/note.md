---
title: "Maximum Subarray"
sources: [clrs3e-4.1, mit6006r-16]
requires: [cs/algorithms/divide-and-conquer]
status: draft
---

<!-- Added 2026-12-09 after CLRS 3e, Section 4.1, in our own words; proofs written out in steps. Order changed on 2026-12-24: the linear scan first. -->

Given the price of a stock on each of $n$ days, find a day to buy and a later day to sell that maximise the profit. The best pair is not always (lowest price, highest price): with prices $10,11,7,10,6$ the best profit is $3$, from buying at $7$ and selling at $10$, while the lowest price $6$ comes last and the highest price $11$ comes before the low one.

## From prices to a subarray

Let $A_i$ be the change in price from day $i-1$ to day $i$. Buying after day $s-1$ and selling after day $t$ earns the sum $A_s+\dots+A_t$, because the intermediate prices cancel. Maximising the profit is therefore the following problem.

::: {#def-maximum-subarray .definition name="Maximum subarray"}

For an array $A[1..n]$ of numbers, a *maximum subarray* is a nonempty contiguous block $A[i..j]$ with $1\le i\le j\le n$ for which
$$\sum_{k=i}^{j}A_k$$
is as large as possible.

:::

A maximum subarray need not be unique, so we speak of "a" maximum subarray. The problem has content only when some entries are negative: if all are nonnegative, the whole array is a maximum subarray. Trying every pair $(i,j)$ takes $\Theta(n^2)$ time, since the $\binom n2+n$ sums can each be obtained from an earlier one in constant time.

## The linear scan

<!-- Added 2026-12-24 after MIT 6.006 (Spring 2020), Recitation 16, in our own words; the proof written out in steps, the witness block and the all-negative case are ours. -->

A maximum subarray must end somewhere, so it is enough to know, for each position $j$, the best sum of a block ending at $j$. Each of these follows from the one before in constant time.

::: {#thm-maximum-subarray-scan .theorem name="Maximum subarray in linear time"}

For $1\le j\le n$ let $E_j=\max_{1\le i\le j}\sum_{k=i}^{j}A_k$, the largest sum of a block ending at $j$. Then
$$E_1=A_1,\qquad E_j=A_j+\max(E_{j-1},0)\quad(2\le j\le n),$$
and the largest sum of a block of $A[1..n]$ is $\max_{1\le j\le n}E_j$. A maximum subarray is found in $\Theta(n)$ time with $O(1)$ extra space.

:::

::: {.proof}

1. Only $A[1..1]$ ends at position $1$, so $E_1=A_1$.

2. Let $j\ge2$. The blocks ending at $j$ are $A[j..j]$, with sum $A_j$, and the blocks $A[i..j]$ with $i<j$, with sum
$$\sum_{k=i}^{j}A_k=\Bigl(\sum_{k=i}^{j-1}A_k\Bigr)+A_j.$$

3. The term $A_j$ is the same for every $i<j$, and $A[i..j-1]$ with $i<j$ runs over exactly the blocks ending at $j-1$. So the largest sum with $i<j$ is $E_{j-1}+A_j$.

4. Hence $E_j=\max(A_j,\,E_{j-1}+A_j)=A_j+\max(0,E_{j-1})$.

5. Every block ends at exactly one position, so the largest block sum is $\max_jE_j$.

6. In the algorithm below, after position $j$ the variable $e$ equals $E_j$, the block $A[s..j]$ has sum $e$, and $best=\max_{k\le j}E_k$ is the sum of $A[i^*..j^*]$. By induction on $j$: this holds for $j=1$ by step 1. From $j-1$ to $j$: if $e>0$, then $A[s..j]$ extends a best block ending at $j-1$, otherwise $s=j$; in both cases $e$ becomes $E_j$ by step 4, and $best$ and its block are replaced exactly when $E_j$ is larger.

7. Each of the $n$ positions costs $O(1)$, and only a constant number of variables is kept.

:::

```{=latex}
\begin{algorithm}
\caption{Maximum subarray by one scan}
\begin{algorithmic}
\INPUT Array $A[1..n]$, $n\ge1$
\OUTPUT Indices $(i^*,j^*)$ of a maximum subarray and its sum
\STATE $e\gets A_1$; $s\gets1$; $best\gets A_1$; $(i^*,j^*)\gets(1,1)$
\FOR{$j=2$ to $n$}
    \IF{$e>0$}
        \STATE $e\gets e+A_j$
    \ELSE
        \STATE $e\gets A_j$; $s\gets j$
    \ENDIF
    \IF{$e>best$}
        \STATE $best\gets e$; $(i^*,j^*)\gets(s,j)$
    \ENDIF
\ENDFOR
\RETURN $(i^*,j^*,best)$
\end{algorithmic}
\end{algorithm}
```

If every entry is negative, then $E_{j-1}<0$ for all $j\ge2$, so $E_j=A_j$ and the answer is the largest entry (@exm-maximum-subarray-negative). This is why $best$ starts at $A_1$: a scan that starts it at $0$ returns $0$ here, the sum of the empty block, which @def-maximum-subarray does not allow. In a program, sums of $2\cdot10^5$ entries of size up to $10^9$ need `long long`.

::: {#fig-maximum-subarray-2}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.68cm,y=0.68cm]
\node[lab] at (-0.6,0.5) {$A_j$}; \node[lab] at (-0.6,-0.5) {$E_j$};
\foreach \v/\e [count=\i] in {13/13, -3/10, -25/-15, 20/20, -3/17, -16/1, -23/-22, 18/18, 20/38, -7/31, 12/43, -5/38, -22/16, 15/31, -4/27, 7/34} {
  \draw[cell frame] (\i-1,0) rectangle (\i,1); \draw[cell frame] (\i-1,-1) rectangle (\i,0);
  \node[lab,tick] at (\i-0.5,0.5) {$\v$}; \node[lab,tick] at (\i-0.5,-0.5) {$\e$};
  \node[lab,tick] at (\i-0.5,1.35) {$\i$};
}
\fill[overlapB] (7,0) rectangle (11,1); \draw[hl] (7,0) rectangle (11,1);
\fill[overlapB] (10,-1) rectangle (11,0); \draw[hl] (10,-1) rectangle (11,0);
\end{tikzpicture}
\end{center}
```

One scan of the changes of @exm-maximum-subarray-prices. The largest entry of the second row is $E_{11}=43$, attained by the highlighted block $A[8..11]$; after a negative $E_{j-1}$ the next entry restarts at $E_j=A_j$.

:::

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

This beats the $\Theta(n^2)$ brute force, but not the linear scan (@thm-maximum-subarray-scan). It is worth knowing as a pattern: solve both halves, then handle what crosses the middle.

A full run on the 16 daily price changes of a stock is in @exm-maximum-subarray-prices.
