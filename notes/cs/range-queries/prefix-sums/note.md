---
title: "Prefix Sums"
sources: []
requires: [cs/data-structures/hashing]
aliases: [cs/algorithm-patterns/prefix-sums]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 in our own words (owner decision 2026-11-26: new notes for the LeetCode Hot 100 problems without a fitting note). No single source; TODO: add a source if one is integrated later. The examples and figures are our own. -->

How can we answer many questions about sums of ranges without adding up each range again? Precompute the running totals once; every range sum is then a difference of two of them.

::: {#def-prefix-sums .definition name="Prefix sums"}

The *prefix sums* of $A[1..n]$ are
$$
S_0=0,\qquad S_i=S_{i-1}+A[i]=\sum_{k=1}^{i}A[k]\quad(1\le i\le n).
$$

:::

::: {#prp-prefix-sums-range .proposition name="Range sums"}

For $1\le i\le j\le n$,
$$
\sum_{k=i}^{j}A[k]=S_j-S_{i-1}.
$$
So after $O(n)$ preprocessing every range sum takes $O(1)$ time.

:::

::: {.proof}

1. $S_j=\sum_{k=1}^{i-1}A[k]+\sum_{k=i}^{j}A[k]$ by splitting the sum at $i$.

2. The first part is $S_{i-1}$; subtract it.

:::

```{=latex}
\begin{algorithm}
\caption{Prefix sums and a range sum}
\begin{algorithmic}
\INPUT Array $A[1..n]$, a range $1\le i\le j\le n$
\OUTPUT The sum $A[i]+\dots+A[j]$
\STATE $S_0\gets0$
\FOR{$k=1$ to $n$}
    \STATE $S_k\gets S_{k-1}+A[k]$
\ENDFOR
\RETURN $S_j-S_{i-1}$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-prefix-sums-2 .animation}
The prefix sums of the array of @fig-prefix-sums-1, built left to right, and the range sum $A[2..4]$ read from two of them.
:::

::: {#fig-prefix-sums-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.75cm,y=0.7cm]
\node[lab,anchor=east] at (-0.5,0.5) {$A$}; \node[lab,anchor=east] at (-0.5,-0.7) {$S$};
\foreach \v [count=\i] in {3,-1,4,1,5,-2} { \draw[cell frame] (\i-1,0) rectangle (\i,1); \node[lab] at (\i-0.5,0.5) {$\v$}; }
\draw[hl cell] (1,0) rectangle (4,1); \node[lab] at (1.5,0.5) {$-1$}; \node[lab] at (2.5,0.5) {$4$}; \node[lab] at (3.5,0.5) {$1$};
\foreach \s [count=\i from 0] in {0,3,2,6,7,12,10} { \node[lab] at (\i,-0.7) {$\s$}; }
\draw[->] (1,-1.1) to[bend right=25] node[lab,tick,below] {$S_4-S_1=7-3=4$} (4,-1.1);
\end{tikzpicture}
\end{center}
```

The prefix sums sit at the boundaries between cells. The highlighted range $A[2..4]$ sums to $S_4-S_1=4$.

:::

::: {#prp-prefix-sums-count .proposition name="Counting subarrays with a given sum"}

The number of pairs $i\le j$ with $\sum_{k=i}^{j}A[k]=t$ can be computed in $O(n)$ expected time, for arbitrary integer entries.

:::

::: {.proof}

1. By @prp-prefix-sums-range, the pair $(i,j)$ qualifies exactly when $S_{i-1}=S_j-t$.

2. Scan $j=1,\dots,n$, keeping a hash table (@def-hash-table) that maps each value $v$ to the number of indices $0\le p<j$ with $S_p=v$, starting with $\{0\mapsto1\}$.

3. At step $j$, add the count of $S_j-t$ to the answer, then increment the count of $S_j$. Each step is $O(1)$ expected time.

:::

```{=latex}
\begin{algorithm}
\caption{Subarrays with sum $t$}
\begin{algorithmic}
\INPUT Array $A[1..n]$, target $t$
\OUTPUT The number of pairs $i\le j$ with $A[i]+\dots+A[j]=t$
\STATE $cnt\gets$ an empty table; $cnt[0]\gets1$; $s\gets0$; $ans\gets0$
\FOR{$j=1$ to $n$}
    \STATE $s\gets s+A[j]$ \COMMENT{$s=S_j$}
    \STATE $ans\gets ans+cnt[s-t]$ \COMMENT{an absent key counts $0$}
    \STATE $cnt[s]\gets cnt[s]+1$
\ENDFOR
\RETURN $ans$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-prefix-sums-3 .animation}
Counting the subarrays of @exm-prefix-sums-count-five with sum $5$: the second row holds the prefix sums seen so far.
:::

The same table counts the subarrays whose sum is divisible by $m$. The sum of $A[i..j]$ is divisible by $m$ exactly when $S_{i-1}$ and $S_j$ leave the same remainder, so store remainders instead of sums, and at step $j$ add the count of $S_j\bmod m$. In C++, `%` gives a negative result for a negative sum; `((s % m) + m) % m` is the remainder in $\{0,\dots,m-1\}$.

Watch the size of the numbers: with $n=2\cdot10^5$ entries up to $10^9$ the sums reach $2\cdot10^{14}$, and the count itself can reach $n(n+1)/2\approx2\cdot10^{10}$. Both need `long long`.

Negative entries rule out a sliding window here, because a window sum is then not monotone in its width; the prefix-sum method does not need monotonicity.

The same counting works for downward paths in a rooted tree with weighted nodes. During a depth-first search, the prefix sum of a node is the total weight on the path from the root to it, and the hash table holds the prefix sums of the current node's ancestors only: add a node's prefix sum on entering it, and remove it on leaving. Start the table with $\{0\mapsto1\}$, for the paths that begin at the root. On entering $v$, before adding $S_v$, look up $S_v-t$: its count is the number of downward paths that end at $v$ and have sum $t$.

## Adding to whole ranges

Now the opposite task: many updates "add $v$ to every entry of $A[l..r]$", and the array is read only after all of them. It is enough to mark where each update starts and where it stops.

::: {#prp-prefix-sums-difference .proposition name="Difference array"}

Start with $D[1..n+1]=0$. For each update $(l,r,v)$ add $v$ to $D[l]$ and subtract $v$ from $D[r+1]$. At the end, the total added to $A[k]$ is $\sum_{i=1}^kD[i]$. So $q$ updates on an array of length $n$ take $O(n+q)$ time.

:::

::: {.proof}

One update changes $\sum_{i=1}^kD[i]$ by $v$ if $l\le k$, and by a further $-v$ if $r+1\le k$. So it contributes $v$ for $l\le k\le r$ and $0$ for every other $k$. The contributions of all updates add up.

:::

Adding $5$ to $A[2..4]$ for $n=5$ gives $D[1..5]=0,5,0,0,-5$, with prefix sums $0,5,5,5,0$. With $v=1$ for every update, the prefix sums count how many of the ranges $[l,r]$ contain each point $k$.

## Prefix and suffix products

::: {#exm-prefix-sums-product .example name="Products of all other entries"}

To compute $B[i]=\prod_{k\ne i}A[k]$ for every $i$ without division (which fails when an entry is $0$), let $P_i=\prod_{k<i}A[k]$ and $Q_i=\prod_{k>i}A[k]$, with empty products equal to $1$. Then $B[i]=P_iQ_i$. One pass from the left computes every $P_i$ and one pass from the right multiplies in $Q_i$, so the time is $O(n)$ and the only extra space is the output and one running product.

:::


## Two dimensions

<!-- Added 2026-12-24 in our own words (owner decision 2026-12-24: the algorithms path needs two-dimensional prefix sums). No registered source; TODO: add a source if one is integrated later. -->

The same idea answers rectangle queries on a grid, such as how many cells of a rectangle are marked: store the sum of every rectangle that starts in the top left corner.

::: {#def-prefix-sums-grid .definition name="Prefix sums of a grid"}

For a grid $A[1..n][1..m]$ of numbers (row $x$, column $y$), let
$$
P[i][j]=\sum_{x=1}^{i}\sum_{y=1}^{j}A[x][y]\qquad(0\le i\le n,\ 0\le j\le m),
$$
an empty sum being $0$; so $P[0][j]=P[i][0]=0$.

:::

::: {#prp-prefix-sums-rectangle .proposition name="Rectangle sums"}

For $1\le a\le c\le n$ and $1\le b\le d\le m$,
$$
\sum_{x=a}^{c}\sum_{y=b}^{d}A[x][y]=P[c][d]-P[a-1][d]-P[c][b-1]+P[a-1][b-1].
$$
Consequently, for $i,j\ge1$,
$$
P[i][j]=A[i][j]+P[i-1][j]+P[i][j-1]-P[i-1][j-1],
$$
so the table is filled row by row in $O(nm)$ time, and each rectangle sum then takes $O(1)$ time.

:::

::: {.proof}

1. Let $R$ be the set of cells $(x,y)$ with $x\le c$ and $y\le d$, let $T\subseteq R$ be those with $x<a$ and $L\subseteq R$ those with $y<b$, and write $\sigma(S)$ for the sum of $A$ over a set of cells $S$.

2. A cell of $R$ lies in the wanted rectangle exactly when it is in neither $T$ nor $L$, so the wanted sum is $\sigma(R)-\sigma(T\cup L)$.

3. The sum $\sigma(T)+\sigma(L)$ counts the cells of $T\cap L$ twice and the other cells of $T\cup L$ once, so $\sigma(T\cup L)=\sigma(T)+\sigma(L)-\sigma(T\cap L)$, as for sizes of sets (@prp-ie-two-sets).

4. Hence the wanted sum is $\sigma(R)-\sigma(T)-\sigma(L)+\sigma(T\cap L)$.

5. $R$, $T$, $L$ and $T\cap L$ are the rectangles with first cell $(1,1)$ and last cells $(c,d)$, $(a-1,d)$, $(c,b-1)$ and $(a-1,b-1)$, so their sums are the four entries of $P$. If $a=1$ or $b=1$, the set concerned is empty and the entry is $0$.

6. For $a=c=i$ and $b=d=j$ the left side is $A[i][j]$, and solving for $P[i][j]$ gives the recurrence. Its right side uses only the row above and earlier entries of the same row. The $nm$ entries cost $O(1)$ each, and a query reads four.

:::

```{=latex}
\begin{algorithm}
\caption{Prefix sums of a grid and a rectangle sum}
\begin{algorithmic}
\INPUT Grid $A[1..n][1..m]$, a rectangle with rows $a..c$ and columns $b..d$
\OUTPUT The sum of $A$ over the rectangle
\STATE $P[i][0]\gets0$ and $P[0][j]\gets0$ for all $i,j$
\FOR{$i=1$ to $n$}
    \FOR{$j=1$ to $m$}
        \STATE $P[i][j]\gets A[i][j]+P[i-1][j]+P[i][j-1]-P[i-1][j-1]$
    \ENDFOR
\ENDFOR
\RETURN $P[c][d]-P[a-1][d]-P[c][b-1]+P[a-1][b-1]$
\end{algorithmic}
\end{algorithm}
```

@fig-prefix-sums-4 shows both tables for a $3\times4$ grid and one query.
