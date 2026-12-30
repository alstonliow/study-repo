---
title: "Interval Trees"
sources: [clrs3e-14.3]
requires: [cs/search-trees/augmented-search-trees, cs/search-trees/red-black-trees]
aliases: [cs/data-structures/interval-trees]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-09 after CLRS 3e, Section 14.3, in our own words; proofs written out in steps. Builds on @def-subtree-augmentation. 2026-12-30: the update of max in a red-black tree written out, after Section 14.2, in our own words. -->

Events that occupy a stretch of time are naturally stored as intervals, and a typical query asks which stored events overlap a given period. A red-black tree augmented with one number per node answers this in $O(\lg n)$ time.

A *closed interval* $[t_1,t_2]$, $t_1\le t_2$, is the set $\{t\in\mathbb R:t_1\le t\le t_2\}$; write $i.\mathrm{low}=t_1$ and $i.\mathrm{high}=t_2$ for its endpoints. Two intervals $i,i'$ *overlap* if $i\cap i'\ne\emptyset$, that is, if $i.\mathrm{low}\le i'.\mathrm{high}$ and $i'.\mathrm{low}\le i.\mathrm{high}$.

::: {#lem-interval-trichotomy .lemma name="Interval trichotomy"}

For any two closed intervals $i,i'$ exactly one of the following holds: $i$ and $i'$ overlap; $i.\mathrm{high}<i'.\mathrm{low}$ ($i$ lies to the left of $i'$); $i'.\mathrm{high}<i.\mathrm{low}$ ($i$ lies to the right).

:::

::: {.proof}

1. By definition $i,i'$ overlap exactly when both $i.\mathrm{low}\le i'.\mathrm{high}$ and $i'.\mathrm{low}\le i.\mathrm{high}$ hold.

2. If they do not overlap, one of the two fails: either $i'.\mathrm{high}<i.\mathrm{low}$ or $i.\mathrm{high}<i'.\mathrm{low}$. Both cannot fail together, since that would give $i.\mathrm{low}>i'.\mathrm{high}\ge i'.\mathrm{low}>i.\mathrm{high}\ge i.\mathrm{low}$.

:::

::: {#def-interval-tree .definition name="Interval tree"}

An *interval tree* is a red-black tree (@def-red-black-tree) in which every node $x$ stores an interval $x.\mathrm{int}$, ordered by the key $x.\mathrm{int}.\mathrm{low}$ (ties are broken by an item number), and an extra value
$$x.\max=\max\bigl(x.\mathrm{int}.\mathrm{high},\ x.\mathrm{left}.\max,\ x.\mathrm{right}.\max\bigr),$$
the largest endpoint of any interval in the subtree rooted at $x$ (a missing child contributes $-\infty$). It supports insertion, deletion and the query $\mathrm{search}(i)$: return a node whose interval overlaps $i$, or report that there is none.

:::

Since $x.\max$ is computed from $x$ and its two children in $O(1)$ time, this is a subtree augmentation (@def-subtree-augmentation). An update must keep every $\max$ correct, and only nodes whose subtree changes are affected.

- *Insertion.* Recompute $\max$ on the path from the new node up to the root. Then run the fix-up of red-black insertion. A rotation gives new children to two nodes, so recompute the lower one first and then the upper one. Recolouring changes no $\max$.
- *Deletion.* After a node is removed, recompute $\max$ on the path from its parent up to the root. The fix-up then makes at most three rotations, each repaired in the same way.

The path has $O(\lg n)$ nodes and each repair costs $O(1)$, so insertion and deletion stay $O(\lg n)$ (@thm-red-black-operations). An in-order walk lists the intervals by increasing low endpoint.

```{=latex}
\begin{algorithm}
\caption{Interval search}
\begin{algorithmic}
\INPUT interval tree $T$, interval $i$
\OUTPUT a node whose interval overlaps $i$, or nil
\STATE $x\gets T.\mathrm{root}$
\WHILE{$x\ne\mathrm{nil}$ \textbf{and} $x.\mathrm{int}$ does not overlap $i$}
    \IF{$x.\mathrm{left}\ne\mathrm{nil}$ \textbf{and} $x.\mathrm{left}.\max\ge i.\mathrm{low}$}
        \STATE $x\gets x.\mathrm{left}$
    \ELSE
        \STATE $x\gets x.\mathrm{right}$
    \ENDIF
\ENDWHILE
\RETURN $x$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-interval-trees-1 .animation}
Search the interval tree of @exm-interval-tree-search for an interval overlapping $[22,25]$ and then one overlapping $[11,14]$.
:::

The loop follows one root-to-leaf path with $O(1)$ work per node, so it takes $O(\lg n)$ time. Two searches in a tree of ten intervals, one successful and one not, are traced in @exm-interval-tree-search. The point is that looking at one path suffices:

::: {#thm-interval-search-correct .theorem name="Interval search is correct"}

The search of @def-interval-tree returns either a node whose interval overlaps $i$, or nil; in the second case $T$ contains no interval overlapping $i$.

:::

::: {.proof}

1. If the loop ends because $x.\mathrm{int}$ overlaps $i$, returning $x$ is correct. It remains to treat the case $x=\mathrm{nil}$. Use the loop invariant: *if $T$ contains an interval overlapping $i$, then the subtree rooted at $x$ does.*

2. *Initialisation.* At the start $x$ is the root, so its subtree is all of $T$.

3. *Maintenance, moving right.* This happens if $x.\mathrm{left}=\mathrm{nil}$ or $x.\mathrm{left}.\max<i.\mathrm{low}$. If the left child is nil, its subtree holds nothing. Otherwise every interval $i'$ in the left subtree has $i'.\mathrm{high}\le x.\mathrm{left}.\max<i.\mathrm{low}$, so by @lem-interval-trichotomy it does not overlap $i$. Either way any overlapping interval of the subtree of $x$ is in the right subtree, and the invariant holds for $x.\mathrm{right}$.

4. *Maintenance, moving left.* Here $x.\mathrm{left}.\max\ge i.\mathrm{low}$. We show: if the left subtree contains no interval overlapping $i$, then neither does the right subtree, so the invariant holds for $x.\mathrm{left}$. By definition of $\max$, the left subtree has an interval $i'$ with $i'.\mathrm{high}=x.\mathrm{left}.\max\ge i.\mathrm{low}$.

5. Suppose $i'$ does not overlap $i$. Since $i'.\mathrm{high}\ge i.\mathrm{low}$ rules out "$i'$ left of $i$", @lem-interval-trichotomy leaves $i.\mathrm{high}<i'.\mathrm{low}$.

6. Every interval $i''$ in the right subtree has $i''.\mathrm{low}\ge i'.\mathrm{low}$ by the search-tree order, hence
$$i.\mathrm{high}<i'.\mathrm{low}\le i''.\mathrm{low},$$
so $i$ lies to the left of $i''$ and they do not overlap. Thus the right subtree contains no overlapping interval, as claimed.

7. *Termination.* If the loop stops with $x=\mathrm{nil}$, the invariant says that the empty subtree contains an overlapping interval whenever $T$ does, which is impossible; so $T$ contains none and returning nil is correct.

:::
