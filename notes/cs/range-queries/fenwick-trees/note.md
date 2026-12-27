---
title: "Fenwick Trees"
sources: [cs97si-3]
requires: [cs/data-structures/interfaces]
aliases: [cs/data-structures/fenwick-trees]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 from Stanford CS 97SI (Winter 2011-12), Lecture 3, in our own wording; proofs written out in steps. The example and figures are our own. -->

A prefix-sum array (@sec-cs-algorithm-patterns-prefix-sums) answers range sums in $O(1)$ but needs $O(n)$ work after every change of an entry. A *Fenwick tree* (binary indexed tree) supports both operations in $O(\log n)$ with one array of $n$ numbers.

::: {#def-fenwick-tree .definition name="Fenwick tree"}

For $i\ge1$ let $\operatorname{low}(i)=i\mathbin{\&}(-i)$ be the largest power of $2$ dividing $i$ (the lowest set bit). The Fenwick tree of $a_1,\dots,a_n$ is the array

$$
T[i]=\sum_{j=i-\operatorname{low}(i)+1}^{i}a_j\qquad(1\le i\le n),
$$

so $T[i]$ is the sum of the block of length $\operatorname{low}(i)$ that ends at $i$. Its operations:

- $\operatorname{prefix}(i)=a_1+\dots+a_i$: add $T[i]$ and replace $i$ by $i-\operatorname{low}(i)$, until $i=0$;
- $\operatorname{add}(i,\delta)$ ($a_i\gets a_i+\delta$): add $\delta$ to $T[i]$ and replace $i$ by $i+\operatorname{low}(i)$, while $i\le n$.

A range sum is $a_l+\dots+a_r=\operatorname{prefix}(r)-\operatorname{prefix}(l-1)$.

:::

```{=latex}
\begin{algorithm}
\caption{Fenwick tree operations}
\begin{algorithmic}
\INPUT Array $T[1..n]$, indices $1\le i\le n$
\PROCEDURE{prefix}{$i$}
    \STATE $s\gets0$
    \WHILE{$i>0$}
        \STATE $s\gets s+T[i]$; $i\gets i-(i\mathbin{\&}-i)$
    \ENDWHILE
    \RETURN $s$
\ENDPROCEDURE
\PROCEDURE{add}{$i,\delta$}
    \WHILE{$i\le n$}
        \STATE $T[i]\gets T[i]+\delta$; $i\gets i+(i\mathbin{\&}-i)$
    \ENDWHILE
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

::: {#fig-fenwick-trees-2 .animation}
The Fenwick tree of @exm-fenwick-tree-1: prefix$(7)$, then add$(3,\delta)$.
:::

::: {#thm-fenwick-tree .theorem name="Fenwick tree"}

$\operatorname{prefix}(i)$ returns $a_1+\dots+a_i$, and $\operatorname{add}(i,\delta)$ updates exactly the entries $T[k]$ whose block contains $i$. Both take $O(\log n)$ time. Starting from $T=0$ and calling $\operatorname{add}(i,a_i)$ for every $i$ builds the tree in $O(n\log n)$.

:::

::: {.proof}

1. *Prefix.* The loop visits $i_0=i$, $i_1=i_0-\operatorname{low}(i_0)$, and so on. The block of $T[i_t]$ is $(i_{t+1},i_t]$, so the blocks visited are consecutive, disjoint, and together cover $(0,i]$. Hence the sum is $a_1+\dots+a_i$.

2. *Number of steps.* Subtracting $\operatorname{low}(i)$ clears the lowest set bit of $i$, so the loop runs at most once per bit, $O(\log n)$ times.

3. *Which blocks contain $i$?* Those of the indices $k$ with $k-\operatorname{low}(k)<i\le k$. The smallest such $k$ is $i$ itself.

4. *Add visits exactly these.* Let the block of $k$ contain $i$, let $\operatorname{low}(k)=2^j$ and $k'=k+2^j$.
   - The block of $k'$ contains $i$: $k'$ is a multiple of $2^{j+1}$, so $\operatorname{low}(k')\ge2^{j+1}$ and $k'-\operatorname{low}(k')\le k'-2^{j+1}=k-2^j<i$.
   - No block in between does: let $q=k+r$ with $0<r<2^j$. Since $k$ is a multiple of $2^j$, $\operatorname{low}(q)=\operatorname{low}(r)\le r$. So the block of $q$ starts after $q-\operatorname{low}(q)\ge k\ge i$.

   So $k'$ is the next index whose block contains $i$, and the loop visits them all in increasing order.

5. *Steps of add.* Each step at least doubles $\operatorname{low}(i)$, so at most $\lfloor\log_2 n\rfloor+1$ steps happen before $i>n$.

6. *Build.* $n$ calls of $\operatorname{add}$ at $O(\log n)$ each.

:::

::: {#exm-fenwick-tree-1 .example name="Eight entries"}

For $a=(5,2,9,-3,5,20,10,-8)$ the tree is $T=(5,7,9,13,5,25,10,40)$: for instance $T[6]=a_5+a_6=25$ and $T[8]$ is the total $40$. Then $\operatorname{prefix}(7)=T[7]+T[6]+T[4]=10+25+13=48$, and $\operatorname{add}(3,\delta)$ changes $T[3]$, $T[4]$ and $T[8]$.

:::

::: {#fig-fenwick-tree-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.35cm,y=0.6cm]
\foreach \i/\v in {1/5,2/2,3/9,4/-3,5/5,6/20,7/10,8/-8} {
  \draw[cell frame] (\i-0.47,-0.4) rectangle (\i+0.47,0.4); \node[lab,tick] at (\i,0) {$\v$};
  \node[lab,tick] at (\i,-0.9) {$\i$};
}
\node[lab,tick,anchor=east] at (0.4,0) {$a$};
\foreach \i/\l/\v in {1/1/5,3/1/9,5/1/5,7/1/10,2/2/7,6/2/25,4/4/13,8/8/40} {
  \pgfmathsetmacro{\y}{1.2+1.1*log2(\l)}
  \draw[cell frame] (\i-\l+0.55,\y-0.4) rectangle (\i+0.45,\y+0.4);
  \node[lab,tick] at (\i-\l/2+0.5,\y) {$T[\i]=\v$};
}
\foreach \i/\l in {7/1,6/2,4/4} {
  \pgfmathsetmacro{\y}{1.2+1.1*log2(\l)}
  \draw[hl] (\i-\l+0.55,\y-0.4) rectangle (\i+0.45,\y+0.4);
}
\end{tikzpicture}
\end{center}
```

@exm-fenwick-tree-1: each $T[i]$ covers the block of length $\operatorname{low}(i)$ ending at $i$. The highlighted blocks $T[7]$, $T[6]$, $T[4]$ tile $[1,7]$, so $\operatorname{prefix}(7)=48$.

:::

Indices start at $1$: $\operatorname{add}(0,\delta)$ would never end. Sums usually need `long long`. The same index walks work in two dimensions, where $T[i][j]$ stores the sum over a rectangle of blocks and both operations become two nested loops, $O(\log^2n)$. A range sum is a *difference* of two prefixes. So a Fenwick tree answers arbitrary ranges for sums and XOR, but not for minima.

## Adding to a whole range

Keep the tree of the differences $d_i=a_i-a_{i-1}$ with $a_0=0$. Adding $x$ to $a_l,\dots,a_r$ changes only two of them: $\operatorname{add}(l,x)$, and $\operatorname{add}(r+1,-x)$ if $r<n$. The single entry is $a_i=\operatorname{prefix}(i)$.

## The $k$-th element

Let $a_v\ge0$ be the number of times that the value $v$ occurs in a collection. Which value stands at place $k$ in sorted order? It is the smallest $i$ with $\operatorname{prefix}(i)\ge k$. Binary search over `prefix` takes $O(\log^2n)$ time, and walking down the powers of two is faster.

::: {#prp-fenwick-kth .proposition name="Walking down the powers of two"}

Let all $a_i\ge0$ and $1\le k\le\operatorname{prefix}(n)$. Start with $i=0$. For $q=2^j$ from the largest power of two $\le n$ down to $1$: if $i+q\le n$ and $T[i+q]<k$, set $k\gets k-T[i+q]$ and $i\gets i+q$. At the end $i+1$ is the smallest index whose prefix sum is at least the original $k$. This takes $O(\log n)$ time.

:::

::: {.proof}

1. When $q$ is tried, $i$ is a multiple of $2q$. So $\operatorname{low}(i+q)=q$, and $T[i+q]=a_{i+1}+\dots+a_{i+q}$.

2. Let $m$ be the smallest index with $\operatorname{prefix}(m)\ge k_0$, where $k_0$ is the original $k$. Throughout, $k=k_0-\operatorname{prefix}(i)$ and $i<m\le i+2q$ before $q$ is tried. At the start this holds because $m\le n<2q$.

3. If $i+q\le n$ and $T[i+q]<k$, then $\operatorname{prefix}(i+q)<k_0$, so $i+q<m$ and the step is right. Otherwise $m\le i+q$. In both cases $m$ now lies in a range of length $q$.

4. After $q=1$, $i<m\le i+1$.

:::

For the counts $1,0,1,1$ and $k=2$: $T[4]=3$ is too large, $T[2]=1<2$ gives $i=2$ and $k=1$, and $T[3]=1$ is too large. So the answer is $3$.

## Counting pairs

How many pairs $i<j$ have $a_i>a_j$? Go through the sequence from left to right and keep in a Fenwick tree how often each value has occurred. When $a_j$ comes, $\operatorname{prefix}(a_j)$ of the $j-1$ earlier items are at most $a_j$, so $j-1-\operatorname{prefix}(a_j)$ are larger. Then call $\operatorname{add}(a_j,1)$. For $3,1,2$ the items add $0$, $1$ and $1$. The time is $O(n\log n)$.

The pattern is always the same: two conditions on a pair are handled by *going through* the items in the order of one and *asking the tree* about the other.

- *Large values.* If the values reach $10^9$, replace each one by its place in the sorted list of all different values. All values that can ever occur must be in the list, also those of later updates and queries.
- *Ties.* How many of the other intervals contain $[l,r]$, if no two are equal? Sort by $l$, and for equal $l$ by $r$ from large to small. Then every interval that contains $[l,r]$ comes before it: count the right ends seen so far that are at least $r$. With the other order for equal $l$, pairs would be missed.
- *Triples.* For $i<j<k$ with $a_i>a_j>a_k$, add up over the *middle* item: the number of larger items before it times the number of smaller items after it.
- *Sums in place of counts.* The number $f_j$ of increasing subsequences that end with item $j$ is $1$ plus the sum of $f_i$ over $i<j$ with $a_i<a_j$. So set $f_j=1+\operatorname{prefix}(a_j-1)$ and call $\operatorname{add}(a_j,f_j)$. For $1,2,2$ the values $f_j$ are $1,2,2$, so there are $5$ increasing subsequences in all.
