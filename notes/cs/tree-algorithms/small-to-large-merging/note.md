---
title: "Small-to-Large Merging"
sources: []
requires: [cs/graph-algorithms/depth-first-search]
aliases: [cs/graph-algorithms/small-to-large-merging]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-01 for the CSES tree problems (also known as DSU on tree), in our own wording. TODO: add a source. -->

Questions such as "how many distinct colours does each subtree contain?" ask for a set per subtree. Building each set from scratch costs $O(n^2)$ on a path; reusing the largest child's set avoids this.

::: {#def-small-to-large .definition name="Small-to-large merge"}

To merge two containers $A,B$ with $|A|\ge|B|$, insert the elements of $B$ into $A$ one by one and discard $B$. The cost is $|B|$ insertions, the size of the *smaller* container. If $B$ is the larger one, first exchange the two containers in $O(1)$.

:::

::: {#thm-small-to-large .theorem name="Total merging cost"}

If $n$ elements start in singletons and containers are merged only by small-to-large merging, the total number of insertions is at most $n\log_2 n$. With $O(\log n)$-time insertions (an ordered set) the total time is $O(n\log^2 n)$; with hash tables it is $O(n\log n)$ expected.

:::

::: {.proof}

Idea: charge each insertion to an original element whose group at least doubles.

1. For a container $X$ let $N(X)$ be the number of original elements (singletons) merged into it. Duplicates are dropped, so $|X|\le N(X)$.

2. A merge with $|A|\ge|B|$ costs $|B|$ insertions, and $|B|\le N(B)$ and $|B|\le|A|\le N(A)$. So the cost is at most $\min(N(A),N(B))$.

3. Charge the insertions to different original elements of the side with the smaller $N$. The group of a charged element now has $N(A)+N(B)$ elements, at least twice as many as before.

4. A group never exceeds $n$ elements, so an element is charged at most $\log_2n$ times, and the total is at most $n\log_2n$. $\square$

:::

::: {#exm-small-to-large-1 .example name="Distinct colours in every subtree"}

Process the vertices in post-order. The set of $v$ starts as $\{\mathrm{colour}(v)\}$, and each child's set is merged in, always moving the smaller into the larger. After the merges the answer for $v$ is the size of its set. Only one set is kept per vertex and children's sets are consumed, so memory stays $O(n)$.

:::

Written out with two procedures, the recipe of @exm-small-to-large-1 is:

```{=latex}
\begin{algorithm}
\caption{Distinct colours per subtree}
\begin{algorithmic}
\INPUT Rooted tree, a colour $\mathrm{col}(v)$ for every vertex
\PROCEDURE{Merge}{$A,B$}
    \IF{$|A|<|B|$}
        \STATE swap $A$ and $B$ \COMMENT{$O(1)$}
    \ENDIF
    \FORALL{$x\in B$}
        \STATE insert $x$ into $A$
    \ENDFOR
    \RETURN $A$
\ENDPROCEDURE
\PROCEDURE{Solve}{$v$}
    \FORALL{children $c$ of $v$}
        \STATE Solve$(c)$
    \ENDFOR
    \STATE $S(v)\gets\{\mathrm{col}(v)\}$
    \FORALL{children $c$ of $v$}
        \STATE $S(v)\gets\mathrm{Merge}(S(v),S(c))$ \COMMENT{move, no copy}
    \ENDFOR
    \STATE $\mathrm{ans}(v)\gets|S(v)|$
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

In C++ the merge takes both sets by reference, calls `std::swap(a, b)` (it exchanges two sets or hash sets in $O(1)$) and leaves the result in `a`. Passing or returning a set by value, as in `S[v] = merge(S[v], S[c])`, copies it, and on a path of $n$ vertices with different colours this costs $\Theta(n^2)$.

::: {#fig-small-to-large-merging-1 .animation}
The sets of @exm-small-to-large-2: each vertex gets its set, and a merge moves the chips of the smaller container into the larger one; a colour that is already there dissolves.
:::

The same bound holds with one global array of counters instead of sets. Call a child of $v$ with the most vertices in its subtree *heavy* and the other children *light*. Process the light children first and clear their effects, process the heavy child last and *keep* its effects, then add the light subtrees' vertices once more (using the Euler tour of @sec-cs-tree-algorithms-euler-tour-technique to list them). Each vertex is re-added once per light edge above it. Going up a light edge at least doubles the subtree size (the heavy sibling is at least as large), so there are at most $\log_2n$ such edges. The structure also works for maps from key to count, to merge multisets, or for merging sorted sequences when answering offline queries.
