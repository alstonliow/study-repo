---
title: "Centroid Decomposition"
sources: []
requires: [cs/graph-algorithms/depth-first-search]
aliases: [cs/graph-algorithms/centroid-decomposition]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 for the CSES tree problems, in our own wording. TODO: add a source. -->

Many questions about paths in a tree ("how many paths have length $k$?") are hard to answer directly, but easy for the paths through one fixed vertex. A *centroid* splits the tree into small pieces, so that recursing on the pieces covers all paths in $O(n\log n)$ total work.

::: {#def-centroid .definition name="Centroid"}

A *centroid* of a tree with $n$ vertices is a vertex $c$ such that every connected component of the tree minus $c$ has at most $n/2$ vertices.

:::

::: {#thm-centroid .theorem name="Existence and decomposition"}

Every tree has a centroid, and it is found in $O(n)$ time. The *centroid decomposition* (choose a centroid $c$, remove it, and recurse on each component) has depth at most $\lfloor\log_2 n\rfloor+1$, and every path of the tree passes through the centroid of the smallest recursion piece that contains the whole path.

:::

::: {.proof}

1. *Existence.* Root the tree anywhere and, starting at the root, move to a child whose subtree has more than $n/2$ vertices as long as there is one. The walk ends, since subtrees shrink, at a vertex $c$ all of whose child subtrees have at most $n/2$ vertices. The component above $c$ has $n-\text{size}(c)<n/2$ vertices, because $\text{size}(c)>n/2$ (or $c$ is the root). So $c$ is a centroid.

2. *Time.* One DFS computes the subtree sizes, and the walk follows one root-to-leaf path.

3. *Depth.* Each component has at most half as many vertices as its parent piece, so after $\lfloor\log_2 n\rfloor+1$ levels components are empty.

4. *Paths.* Take a path $P$ and the smallest piece that contains $P$. The centroid of this piece is on $P$: otherwise $P$ would lie inside one component of the piece minus its centroid, contradicting minimality.

5. *Cost.* The pieces at one level are disjoint, so a computation linear in the size of each piece costs $O(n)$ per level and $O(n\log n)$ in total.

:::

::: {#exm-centroid-decomposition-1 .example name="Paths of length $k$"}

To count the paths with exactly $k$ edges, process each centroid $c$: do a DFS from $c$ in the piece and let $\operatorname{cnt}[d]$ be the number of vertices at depth $d$ among the subtrees already seen. For each vertex $v$ at depth $d$ in a new subtree add $\operatorname{cnt}[k-d]$ (with $c$ itself counted at depth $0$), then add the depths of that subtree to $\operatorname{cnt}$. Paths through $c$ are counted exactly once, since the two endpoints lie in different subtrees of $c$. Terms with $k-d<0$ are skipped. After the piece, reset only the entries that were used.

:::

::: {#fig-centroid-decomposition-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[graph, x=1.1cm, y=1cm]
\node (1) at (0,1) {1}; \node (2) at (1.2,1) {2}; \node (3) at (2.4,1) {3};
\node (4) at (3.6,1) {4}; \node (5) at (4.8,1) {5};
\node (6) at (2.4,-0.3) {6}; \node (7) at (2.4,-1.6) {7};
\draw (1)--(2)--(3)--(4)--(5) (3)--(6)--(7);
\node[hl ball] at (3) {3};
\draw[hl] (1)--(2)--(3)--(6);
\end{tikzpicture}
\end{center}
```

@exm-centroid-decomposition-1: vertex $3$ is the centroid of this tree on $7$ vertices (components of sizes $2$, $2$ and $2$). The highlighted path $1\!-\!2\!-\!3\!-\!6$ passes through it.

:::

A variant may need more than one entry of $\operatorname{cnt}$ for each $v$. Do not rebuild a helper table from $\operatorname{cnt}$ after every subtree: one rebuild costs up to the largest depth, which is quadratic for one long branch followed by many short ones. Use a data structure that is updated together with $\operatorname{cnt}$.

Some tasks ask, for every vertex $x$, how many paths with $k$ edges go through $x$. Then $\operatorname{cnt}$ starts with all depths of the piece. For each subtree of $c$, remove its entries, let each of its vertices $v$, at depth $d$, add $\operatorname{cnt}[k-d]$ to its own number, and put the entries back. Then add each vertex's number to its parent's, bottom up. A vertex $x\ne c$ now holds the paths through $c$ and $x$, since exactly one end of such a path is below or at $x$. For $c$ itself, add the numbers of its children and the number of vertices at depth $k$, then halve. Sum the results over all centroids.

The decomposition is two small procedures, the subtree sizes of one piece and the recursion that uses them:

```{=latex}
\begin{algorithm}
\caption{Centroid decomposition}
\begin{algorithmic}
\INPUT A tree; $v$ lies in the current piece, $q$ is its parent centroid
\PROCEDURE{Sizes}{$v,p$}
    \RETURN $\mathrm{size}(v)\gets 1+\sum\mathrm{Sizes}(c,v)$ over the unremoved children $c\ne p$
\ENDPROCEDURE
\PROCEDURE{Decompose}{$v,q$}
    \STATE $n\gets\mathrm{Sizes}(v,\text{none})$; $c\gets v$
    \WHILE{$c$ has a child $u$ with $\mathrm{size}(u)>n/2$}
        \STATE $c\gets u$
    \ENDWHILE
    \STATE remove $c$; make $q$ the parent of $c$ in the centroid tree
    \FORALL{components $K$ of the piece without $c$}
        \STATE Decompose(a vertex of $K$, $c$)
    \ENDFOR
\ENDPROCEDURE
\STATE Decompose$(r,\text{none})$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-centroid-decomposition-2 .animation}
The decomposition of the tree of @exm-centroid-decomposition-1: each piece gets its subtree sizes, the walk goes down to a centroid, the centroid is removed, and the centroid tree grows below.
:::

The centroids, with each one attached to the centroid of the piece it was chosen in, form the *centroid tree* of height $O(\log n)$. For any two vertices $u,v$, the path between them passes through their lowest common ancestor $c$ in the centroid tree. Indeed, the piece of $c$ is the smallest recursion piece that contains both. Pieces are connected, so it contains their whole path, and @thm-centroid puts $c$ on it.

This answers queries about the marked vertices while vertices get marked, for example the sum of their distances from $v$. Store $\operatorname{dist}(v,c)$ for every ancestor $c$ of $v$ in the centroid tree, $v$ included, found by a DFS of the piece of $c$. These are $O(n\log n)$ numbers. For each centroid $c$ keep three more, over the marked vertices in the piece of $c$: their number $m[c]$, the sum $S[c]$ of their distances to $c$, and the sum $T[c]$ of their distances to the parent of $c$ in the centroid tree. Marking a vertex updates these for its $O(\log n)$ ancestors.

For a query let $c_0=v,c_1,\dots,c_k$ be the ancestors of $v$, from $v$ up to the root. The answer is
$$
\begin{aligned}
S[c_0]+\sum_{i=1}^k\Bigl(&S[c_i]-T[c_{i-1}]\\
&{}+\bigl(m[c_i]-m[c_{i-1}]\bigr)\operatorname{dist}(v,c_i)\Bigr).
\end{aligned}
$$
Term $i$ counts the marked vertices $u$ that are in the piece of $c_i$ but not in that of $c_{i-1}$. Their lowest common ancestor with $v$ is $c_i$, so $\operatorname{dist}(u,v)=\operatorname{dist}(u,c_i)+\operatorname{dist}(c_i,v)$. Both operations cost $O(\log n)$.
