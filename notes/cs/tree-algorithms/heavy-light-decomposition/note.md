---
title: "Heavy-Light Decomposition"
sources: []
requires: [cs/range-queries/segment-trees, cs/graph-algorithms/depth-first-search]
aliases: [cs/range-queries/heavy-light-decomposition]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-01 for the CSES tree-query problems, in our own wording. TODO: add a source. -->

A segment tree (@sec-cs-range-queries-segment-trees) answers queries on a *range of an array*. A path in a tree is not a range, but it can be cut into $O(\log n)$ pieces that are ranges, if the tree is laid out well.

::: {#def-hld-heavy-edge .definition name="Heavy edge, heavy path"}

Let $T$ be a rooted tree and $s(v)$ the number of vertices in the subtree of $v$. The *heavy child* of an inner vertex $v$ is a child $c$ with the largest $s(c)$ (ties broken arbitrarily); the edge $vc$ is *heavy* and every other edge is *light*. Maximal chains of heavy edges are the *heavy paths*; they partition the vertices, and a leaf alone forms a path if it is reached by a light edge.

:::

::: {#thm-hld-light-edges .theorem name="Few light edges"}

Every path from a vertex to the root uses at most $\lfloor\log_2 n\rfloor$ light edges.

:::

::: {.proof}

1. If $vc$ is a light edge with $c$ the child, then the heavy child $h$ of $v$ satisfies $s(h)\ge s(c)$, so $s(v)\ge 1+s(c)+s(h)>2s(c)$.

2. Hence going up across a light edge at least doubles the subtree size. Sizes are at most $n$, so at most $\log_2 n$ light edges can occur. $\square$

:::

::: {#def-hld-layout .definition name="Heavy-first numbering"}

Run a depth-first search that visits the heavy child of each vertex *first*, and give each vertex its preorder number $\mathrm{pos}(v)$. Let $\mathrm{head}(v)$ be the top vertex of the heavy path of $v$. Then every heavy path occupies a contiguous block of positions, with $\mathrm{head}$ first, and the subtree of $v$ occupies $[\mathrm{pos}(v),\mathrm{pos}(v)+s(v)-1]$.

:::

The numbering takes two passes of the DFS: one computes sizes and heavy children, the other numbers the vertices heavy-first and records the head of each path. Call $\mathrm{Sizes}(\mathrm{root})$, then $\mathrm{Decompose}(\mathrm{root},\mathrm{root})$.

The path query also needs the parent and the depth $d$ of each vertex. Set $d(\mathrm{root})=0$. In Sizes, before the recursive call on a child $u$ of $v$, set $\mathrm{parent}(u)\gets v$ and $d(u)\gets d(v)+1$.

```{=latex}
\begin{algorithm}
\caption{Heavy-light decomposition}
\begin{algorithmic}
\INPUT Rooted tree, counter $c\gets 0$
\PROCEDURE{Sizes}{$v$}
    \STATE $s(v)\gets 1$
    \FORALL{child $u$ of $v$}
        \STATE Sizes$(u)$; $s(v)\gets s(v)+s(u)$
    \ENDFOR
    \STATE $\mathrm{heavy}(v)\gets$ the child with the largest $s$
\ENDPROCEDURE
\PROCEDURE{Decompose}{$v,h$}
    \STATE $\mathrm{head}(v)\gets h$; $\mathrm{pos}(v)\gets c$; $c\gets c+1$
    \IF{$v$ has a heavy child}
        \STATE Decompose$(\mathrm{heavy}(v),h)$
    \ENDIF
    \FORALL{light child $u$ of $v$}
        \STATE Decompose$(u,u)$
    \ENDFOR
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

::: {#fig-heavy-light-decomposition-1 .animation}
The tree of @exm-hld-2: subtree sizes and heavy edges level by level, then the heavy-first numbering path by path.
:::

::: {#thm-hld-path-query .theorem name="Path query"}

Store the value of vertex $v$ at position $\mathrm{pos}(v)$ of a segment tree for an associative operation. A path query between $u$ and $w$ can be answered with $O(\log n)$ range queries, so in $O(\log^2 n)$ time, and a point update takes $O(\log n)$.

:::

::: {.proof}

1. While $\mathrm{head}(u)\ne\mathrm{head}(w)$, take the one whose head is deeper, say $u$. The positions $[\mathrm{pos}(\mathrm{head}(u)),\mathrm{pos}(u)]$ form one range, which is queried and combined into the answer; then set $u\leftarrow\mathrm{parent}(\mathrm{head}(u))$.

2. Each step crosses one light edge upward, so by Theorem @thm-hld-light-edges there are $O(\log n)$ steps.

3. When the heads agree, $u,w$ are on one heavy path and the range between their positions finishes the query. The last vertex of the walk is the lowest common ancestor.

4. Each range query costs $O(\log n)$. For non-commutative operations, the pieces from the $w$ side must be combined in reverse order. $\square$

:::

The path query walks up from both ends, one heavy path at a time, with $\operatorname{Query}(l,r)$ the range query of the segment tree. @exm-hld-2 runs one query in numbers.

```{=latex}
\begin{algorithm}
\caption{Path maximum}
\begin{algorithmic}
\INPUT Vertices $u,w$; the layout $\mathrm{head},\mathrm{pos}$ and a segment tree over $\mathrm{pos}$
\OUTPUT The maximum of the values on the path from $u$ to $w$
\STATE $r\gets-\infty$
\WHILE{$\mathrm{head}(u)\ne\mathrm{head}(w)$}
    \IF{$d(\mathrm{head}(u))<d(\mathrm{head}(w))$}
        \STATE swap $u$ and $w$
    \ENDIF
    \STATE $r\gets\max\bigl(r,\operatorname{Query}(\mathrm{pos}(\mathrm{head}(u)),\mathrm{pos}(u))\bigr)$
    \STATE $u\gets\mathrm{parent}(\mathrm{head}(u))$
\ENDWHILE
\IF{$\mathrm{pos}(u)>\mathrm{pos}(w)$}
    \STATE swap $u$ and $w$
\ENDIF
\STATE $r\gets\max\bigl(r,\operatorname{Query}(\mathrm{pos}(u),\mathrm{pos}(w))\bigr)$
\RETURN $r$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-heavy-light-decomposition-2 .animation}
The path maximum from $7$ to $10$ in @exm-hld-2: two jumps over light edges and three ranges of the array.
:::

::: {#exm-hld-1 .example name="Path maximum"}

For a path graph rooted at one end there is a single heavy path, so a path query is one range query. For a "caterpillar" with spine $1\!-\!2\!-\!3$ and a leaf $4$ attached to $2$, the children $3$ and $4$ of $2$ tie. If $3$ is chosen as the heavy child, the heavy path is $1,2,3$ and $4$ is alone. The query from $4$ to $3$ then takes one range for $\{4\}$ and one for $\{2,3\}$.

:::

Subtree queries use the range $[\mathrm{pos}(v),\mathrm{pos}(v)+s(v)-1]$ of the same layout. Edge values are stored at the deeper endpoint. The final range of a path query is then $[\mathrm{pos}(u)+1,\mathrm{pos}(w)]$, which leaves out the lowest common ancestor $u$ and is empty if $u=w$. Lazy propagation (@sec-cs-range-queries-lazy-propagation) gives range updates along a path. Compared with link-cut trees (@sec-cs-advanced-data-structures-link-cut-trees), heavy-light decomposition needs a static tree but is shorter to write.
