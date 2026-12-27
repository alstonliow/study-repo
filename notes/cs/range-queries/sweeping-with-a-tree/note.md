---
title: "Sweeping with a Tree"
sources: []
requires: [cs/algorithm-patterns/prefix-sums, cs/range-queries/fenwick-trees, cs/range-queries/segment-trees]
status: draft
---

<!-- Added 2026-12-25 in our own words. No single source; TODO: add a source if one is integrated later. -->

Which horizontal segments does each vertical segment cross? How many pairs of items satisfy a condition on their order *and* on their values? Each of these questions has two conditions. A sweep takes care of one: handle the objects in order of one coordinate, so that "earlier" is automatic. A tree over the other coordinate answers the second (@sec-cs-computational-geometry-sweep-line has the sweep idea). The same tools answer range queries that are known in advance, and measure a union of intervals.

Coordinates can be huge, but only their order matters. *Compress* them: sort the different values that occur into a list $Y$ and let the tree work with places in $Y$. The number of entries of $Y$ below $y$ and the number of entries at most $y$ are found by binary search.

## Crossings of horizontal and vertical segments

Given horizontal segments $[x_1,x_2]\times\{y\}$ and vertical segments $\{x\}\times[y_1,y_2]$, count the pairs that share a point; touching counts. A vertical line moves to the right. A Fenwick tree (@sec-cs-range-queries-fenwick-trees) over $Y$ counts, for each height, the horizontal segments that the line currently meets.

Events at the same $x$ are ordered by type: first *add* (left ends, type $0$), then *ask* (vertical segments, type $1$), then *remove* (right ends, type $2$). With this order a segment that only touches is counted.

```{=latex}
\begin{algorithm}
\caption{Counting crossings by a sweep}
\begin{algorithmic}
\INPUT Horizontal $(x_1,x_2,y)$, vertical $(x,y_1,y_2)$ segments
\OUTPUT The number of pairs that share a point
\STATE $Y\gets$ sorted distinct $y$ of the horizontal segments
\STATE $E\gets$ events $(x_1,0,y)$, $(x_2,2,y)$, $(x,1,y_1,y_2)$
\STATE sort $E$ by $x$, then by type
\STATE $T\gets$ Fenwick tree of zeros on $1..|Y|$; $\mathit{ans}\gets0$
\FOR{each event in $E$}
    \IF{its type is $0$ or $2$}
        \STATE $k\gets1+\#\{Y<y\}$
        \STATE add$(k,+1)$ for type $0$, add$(k,-1)$ for type $2$
    \ELSE
        \STATE $a\gets\#\{Y<y_1\}$; $b\gets\#\{Y\le y_2\}$
        \STATE $\mathit{ans}\gets\mathit{ans}+$ prefix$(b)-$ prefix$(a)$
    \ENDIF
\ENDFOR
\RETURN $\mathit{ans}$
\end{algorithmic}
\end{algorithm}
```

::: {#prp-sweep-crossings .proposition name="Crossings by a sweep"}

For $n$ segments in total the algorithm returns the number of crossing pairs in $O(n\log n)$ time.

:::

::: {.proof}

1. The pair shares a point exactly when $x_1\le x\le x_2$ and $y_1\le y\le y_2$.

2. When the vertical segment at $x$ asks, the tree holds the horizontal segments added and not yet removed. By the order of events these are exactly those with $x_1\le x\le x_2$.

3. The difference of the two prefix counts keeps those with $y_1\le y\le y_2$. So each crossing pair is counted once, at the event of its vertical segment.

4. Sorting costs $O(n\log n)$, and each event does two binary searches or tree operations at most.

:::

The answer can be about $n^2/4$, so it needs 64 bits. @exm-sweeping-with-a-tree-crossings lists every event of a small case.

## Pairs with a condition on values

How many blocks of consecutive entries have sum below $t$? With the prefix sums $P_0=0,P_1,\dots,P_n$ (@sec-cs-algorithm-patterns-prefix-sums) this counts the pairs $i<j$ with $P_j-P_i<t$, that is, $P_i>P_j-t$. Here the sweep is over the index: go through $j=0,\dots,n$, and let a Fenwick tree over the compressed values of all $P$ hold the earlier ones.

For each $j$, first add to the answer the number of stored values above $P_j-t$, which is $j-\operatorname{prefix}(\#\{Y\le P_j-t\})$, and only then insert $P_j$. Asking before inserting gives $i<j$. The time is $O(n\log n)$. A two-sided condition $L\le P_j-P_i\le R$ asks in the same way for the stored values in $[P_j-R,\;P_j-L]$.

If a question needs the *total* of the matching values as well as their number, keep two Fenwick trees over $Y$, one adding $1$ and one adding the value itself. For example, for the sum of $\lvert a_i-a_j\rvert$ over all pairs: when $a_j$ arrives, let $c$ and $s$ be the number and total of the earlier values $\le a_j$, out of $C$ and $S$ in all, and add $(a_jc-s)+\bigl((S-s)-a_j(C-c)\bigr)$.

## Range queries in the order of their right end

How many different values are there in $a_l,\dots,a_r$, for many queries $(l,r)$ on a fixed array? When all queries are known in advance, answer them sorted by $r$. A Fenwick tree over the *positions* $1..n$ holds a $1$ only at the last occurrence, so far, of each value.

```{=latex}
\begin{algorithm}
\caption{Distinct values in many ranges}
\begin{algorithmic}
\INPUT Array $a[1..n]$, queries $(l,r)$
\OUTPUT The number of different values in $a[l..r]$
\STATE $T\gets$ Fenwick tree of zeros on $1..n$; $\mathit{last}\gets$ empty map
\FOR{$r=1$ \TO $n$}
    \IF{$a_r$ is in $\mathit{last}$}
        \STATE add$(\mathit{last}[a_r],-1)$
    \ENDIF
    \STATE add$(r,+1)$; $\mathit{last}[a_r]\gets r$
    \FOR{each query $(l,r)$ with this $r$}
        \STATE answer it with prefix$(r)-$ prefix$(l-1)$
    \ENDFOR
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

This is right because a value occurs in $a_l,\dots,a_r$ exactly when its last occurrence up to $r$ is at a position $\ge l$, so each value present is counted exactly once. The time is $O((n+q)\log n)$ for $q$ queries. To get the sum of the different values, add $a_r$ instead of $1$ (and remove it with $-a_r$); for their XOR, let the tree combine with XOR and apply $a_r$ to add and again to remove.

## Length of a union of intervals

Intervals $[c,d]$ with $c<d$ are inserted and removed, and after each change we want the total length that they cover. Let $y_1<\dots<y_K$ be all endpoints. Build a segment tree (@sec-cs-range-queries-segment-trees) whose leaf $k$ stands for the piece $[y_k,y_{k+1}]$, $k=1,\dots,K-1$, stored in arrays of size $4K$; a node with leaves $l..r$ has width $y_{r+1}-y_l$, and $[c,d]$ covers the leaves from the place of $c$ to the place of $d$ minus $1$.

A node $v$ keeps $\mathrm{cnt}(v)$, the number of present intervals that stopped at $v$ on their way down, and $\mathrm{len}(v)$, the covered length inside its segment as far as $v$ and the nodes below it know.

```{=latex}
\begin{algorithm}
\caption{Cover-count tree}
\begin{algorithmic}
\PROCEDURE{Change}{$v,l,r,i,j,\delta$}
    \IF{$j<l$ or $r<i$}
        \RETURN
    \ENDIF
    \IF{$i\le l$ and $r\le j$}
        \STATE $\mathrm{cnt}(v)\gets\mathrm{cnt}(v)+\delta$
    \ELSE
        \STATE Change$(2v,l,m,i,j,\delta)$
        \STATE Change$(2v+1,m+1,r,i,j,\delta)$
    \ENDIF
    \IF{$\mathrm{cnt}(v)>0$}
        \STATE $\mathrm{len}(v)\gets y_{r+1}-y_l$
    \ELSIF{$l=r$}
        \STATE $\mathrm{len}(v)\gets0$
    \ELSE
        \STATE $\mathrm{len}(v)\gets\mathrm{len}(2v)+\mathrm{len}(2v+1)$
    \ENDIF
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

To insert or remove $[c,d]$, whose leaves are $i..j$, call Change$(1,1,K-1,i,j,\delta)$ with $\delta=+1$ or $-1$; inside, $m=\lfloor(l+r)/2\rfloor$.

::: {#prp-cover-count-length .proposition name="Cover-count tree"}

If only intervals that are present are removed, then $\mathrm{len}(1)$ is the length of the union of the present intervals, and each change costs $O(\log K)$.

:::

::: {.proof}

1. Each interval is the union of the segments of the nodes where it stops. Its removal has the same range, so it stops at the same nodes and undoes exactly its own counts. Hence $\mathrm{cnt}(v)\ge0$, and the union of the present intervals is the union of the segments of the nodes with $\mathrm{cnt}>0$.

2. By induction from the leaves, $\mathrm{len}(v)$ is the length covered by such nodes in the subtree of $v$: all of $v$ if $\mathrm{cnt}(v)>0$, and otherwise what the two children cover, which do not overlap.

3. Only nodes visited by the change get new values, $O(\log K)$ of them as in @thm-segment-tree.

:::

No tag is ever pushed down: a count stays at its node until the same interval is removed, and only the root is read. With this tree in place of the list in @def-rectangle-union-sweep, add $\mathrm{len}(1)\cdot(x-x')$ before each event and then apply the event; the area of $n$ rectangles takes $O(n\log n)$.
