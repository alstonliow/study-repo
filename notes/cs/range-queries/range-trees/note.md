---
title: "Range Trees"
sources: [mit6046-9]
requires: [cs/data-structures/augmented-search-trees]
aliases: [cs/data-structures/range-trees]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.046 (Spring 2015), Lecture 9, in our own wording; proofs written out in steps. Split from cs/data-structures/augmented-search-trees on 2026-11-25 (one data structure per note, SPEC §8.6). -->

A *range query* asks for the stored keys in an interval $[a,b]$, or only for their number. For points in the plane it asks for those in a rectangle. How fast can a search tree answer?

::: {#prp-one-d-range .proposition name="One-dimensional range queries"}

In a balanced binary search tree augmented with subtree sizes, the number of keys in $[a,b]$ is found in $O(\log n)$ time, and the $k$ keys themselves are listed in $O(\log n+k)$ time.

:::

::: {.proof}

1. Search for $a$ and for $b$; the two paths agree down to a *split node* and then separate.

2. Consider the split node and everything below it. A subtree that hangs to the *right* of the path to $a$, below the split node, has only keys that are larger than $a$ and smaller than the split node, so it lies inside $[a,b]$. The same holds for a subtree to the *left* of the path to $b$. The other subtrees hang on the outer sides, or above the split node, and contain no key of $[a,b]$.

3. So the keys in $[a,b]$ are some of the $O(\log n)$ nodes on the two paths, which are tested one by one, and $O(\log n)$ whole subtrees. For counting, add the stored sizes of these subtrees. For listing, visit each of them in time proportional to its size.

:::

```{=latex}
\begin{algorithm}
\caption{Counting the keys in $[a,b]$}
\begin{algorithmic}
\INPUT Search tree with subtree sizes; numbers $a\le b$
\OUTPUT The number of stored keys in $[a,b]$
\RETURN below$(b,\le)-$below$(a,<)$
\STATE \textbf{below}$(x,\prec)$: \COMMENT{the number of keys $k$ with $k\prec x$}
\STATE $r\gets0$; $X\gets$ root
\WHILE{$X$ is not none}
    \IF{$X.\mathrm{key}\prec x$}
        \STATE $r\gets r+(\text{size of }X.\mathrm{left})+1$; $X\gets X.\mathrm{right}$
    \ELSE
        \STATE $X\gets X.\mathrm{left}$
    \ENDIF
\ENDWHILE
\RETURN $r$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-range-trees-1 .animation}
Count the keys in $[5,12]$ in the search tree of the figure: two paths and the subtrees between them.
:::

::: {#fig-augmented-search-trees-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (k1) at (0.000,-2.550) {$1$};
\node[small vertex] (k2) at (0.620,-1.700) {$2$};
\node[small vertex] (k3) at (1.240,-2.550) {$3$};
\node[small vertex] (k4) at (1.860,-0.850) {$4$};
\node[small vertex, fill=accentLight, draw=accent] (k5) at (2.480,-2.550) {$5$};
\node[small vertex, fill=accentLight, draw=accent] (k6) at (3.100,-1.700) {$6$};
\node[small vertex, fill=accentLight, draw=accent] (k7) at (3.720,-2.550) {$7$};
\node[small vertex, fill=accentLight, draw=accent] (k8) at (4.340,0.000) {$8$};
\node[small vertex, fill=accentLight, draw=accent] (k9) at (4.960,-2.550) {$9$};
\node[small vertex, fill=accentLight, draw=accent] (k10) at (5.580,-1.700) {$10$};
\node[small vertex, fill=accentLight, draw=accent] (k11) at (6.200,-2.550) {$11$};
\node[small vertex] (k13) at (6.820,-0.850) {$13$};
\node[small vertex] (k14) at (7.440,-2.550) {$14$};
\node[small vertex] (k15) at (8.060,-1.700) {$15$};
\draw (k8)--(k4);
\draw (k8)--(k13);
\draw (k4)--(k2);
\draw (k4)--(k6);
\draw (k13)--(k10);
\draw (k13)--(k15);
\draw (k2)--(k1);
\draw (k2)--(k3);
\draw (k6)--(k5);
\draw (k6)--(k7);
\draw (k10)--(k9);
\draw (k10)--(k11);
\draw (k15)--(k14);
\node[lab,tick] at (0.36,-2.33) {1};
\node[lab,tick] at (0.98,-1.48) {3};
\node[lab,tick] at (1.60,-2.33) {1};
\node[lab,tick] at (2.22,-0.63) {7};
\node[lab,tick] at (2.84,-2.33) {1};
\node[lab,tick] at (3.46,-1.48) {3};
\node[lab,tick] at (4.08,-2.33) {1};
\node[lab,tick] at (4.70,0.22) {14};
\node[lab,tick] at (5.32,-2.33) {1};
\node[lab,tick] at (5.94,-1.48) {3};
\node[lab,tick] at (6.56,-2.33) {1};
\node[lab,tick] at (7.18,-0.63) {6};
\node[lab,tick] at (7.80,-2.33) {1};
\node[lab,tick] at (8.42,-1.48) {2};
\end{tikzpicture}
\end{center}
```

A search tree augmented with subtree sizes (small numbers). The keys in $[5,12]$ (highlighted) are the nodes on the two search paths, for $5$ and $12$, plus whole subtrees hanging off them on the inner side; counting adds $O(\log n)$ stored sizes.

:::

To list the keys, walk through the tree in order, but go to the left child of $X$ only if $X.\mathrm{key}>a$ and to the right child only if $X.\mathrm{key}<b$.

::: {#def-range-tree .definition name="Two-dimensional range tree"}

For points in the plane, a *range tree* is a balanced search tree on the $x$-coordinates in which every node also stores a one-dimensional tree of the $y$-coordinates of the points in its subtree.

:::

If the points never change, a sorted array of the $y$-coordinates can take the place of the second tree. This version is the one to write first. Order the points by $x$, and points with equal $x$ by $y$.

```{=latex}
\begin{algorithm}
\caption{Range tree for a fixed set of points}
\begin{algorithmic}
\PROCEDURE{Build}{$P$}
    \STATE if $P$ is empty, \textbf{return} none
    \STATE $X\gets$ a new node with the middle point of $P$
    \STATE $X.\mathrm{left}\gets$ Build$(\text{points before it})$; $X.\mathrm{right}\gets$ Build$(\text{points after it})$
    \STATE $X.\mathrm{lo},X.\mathrm{hi}\gets$ the least and the largest $x$ in $P$
    \STATE $X.Y\gets$ merge the arrays $Y$ of both children and the $y$ of $X$
    \RETURN $X$
\ENDPROCEDURE
\PROCEDURE{Count}{$X$} \COMMENT{for the rectangle $[a,b]\times[c,d]$}
    \STATE if $X$ is none or $X.\mathrm{hi}<a$ or $X.\mathrm{lo}>b$, \textbf{return} $0$
    \STATE if $a\le X.\mathrm{lo}$ and $X.\mathrm{hi}\le b$, \textbf{return} the number of entries of $X.Y$ in $[c,d]$
    \STATE $t\gets1$ if the point of $X$ is in $[a,b]\times[c,d]$, else $0$
    \RETURN $t+$ Count$(X.\mathrm{left})\,+$ Count$(X.\mathrm{right})$
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

::: {#prp-range-tree-query .proposition name="Rectangles in a range tree"}

For $n$ points sorted by $x$, `Build` takes $O(n\log n)$ time and space. `Count` with the root finds the number of points in $[a,b]\times[c,d]$ in $O(\log^2n)$ time. The $k$ points themselves are listed in $O(\log^2n+k)$ time.

:::

::: {.proof}

1. *Building.* The middle point halves the set, so the height is $O(\log n)$. Every point is in the array $Y$ of each of its ancestors, one per level. So the arrays of one level have at most $n$ entries together, and merging them takes $O(n)$ time.

2. *Correctness.* If the $x$-range of a subtree lies outside $[a,b]$, it has no point in the rectangle. If it lies inside, only $y$ matters. Otherwise the point of $X$ and the two subtrees are counted separately.

3. *Number of calls.* Only a call whose range $[X.\mathrm{lo},X.\mathrm{hi}]$ is partly inside $[a,b]$ makes further calls. Then $X.\mathrm{lo}<a\le X.\mathrm{hi}$ or $X.\mathrm{lo}\le b<X.\mathrm{hi}$. The subtrees of one level have ranges that follow each other, so each of the two cases occurs for at most one node per level. So there are at most two such nodes per level, and $O(\log n)$ calls in all.

4. *Time.* Two binary searches in $X.Y$ count the entries in $[c,d]$ in $O(\log n)$ time. To list the points, store them along with their $y$ and read on from the first one, which costs $O(1)$ per point.

:::

In $d$ dimensions each node stores a range tree for the other $d-1$ coordinates, and every dimension multiplies the time of a query by $O(\log n)$: $O(\log^dn)$ in all.
