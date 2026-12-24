---
title: "Tree Hashing"
sources: []
requires: [cs/graph-algorithms/depth-first-search]
aliases: [cs/graph-algorithms/tree-hashing]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-01 for the CSES tree isomorphism problems, in our own wording. TODO: add a source. -->

Two rooted trees are *isomorphic* if a bijection of the vertices preserves the root and the parent relation. The children are unordered, so comparing the lists of children directly does not work; instead each subtree gets a canonical name.

::: {#def-tree-canonical .definition name="Canonical id"}

Give each rooted subtree an integer id by processing the vertices bottom-up: the id of a vertex is the id assigned in a dictionary to the *sorted list* of the ids of its children. A new list gets the next unused integer.

:::

::: {#thm-tree-canonical .theorem name="Isomorphism by canonical ids"}

Two rooted subtrees get the same id (with a dictionary shared by all trees compared) if and only if they are isomorphic. Computing all ids takes $O(n\log n)$ time for a tree with $n$ vertices.

:::

::: {.proof}

1. By induction on the height. A leaf has the empty list, so all leaves share one id.

2. Two vertices have equal ids iff their sorted lists of child ids are equal, which by induction means their children can be paired off with isomorphic subtrees; pairing the children gives the isomorphism, and conversely an isomorphism maps children to children, so the multisets of ids are equal.

3. The total length of the lists is $n-1$. Sorting them costs $O(n\log n)$, and the dictionary on lists costs time proportional to their total length, with hashing. $\square$

:::

::: {#def-tree-hash .definition name="Polynomial-style hash"}

As a faster variant, let
$$H(v)=1+\sum_{c\text{ child of }v}f\bigl(H(c)\bigr)$$
modulo a prime, where $f$ is a fixed mixing function (for example $f(x)=x^2+r$ for a random constant $r$). The sum does not depend on the order of the children.

:::

::: {#exm-tree-hash-1 .example name="Unrooted trees"}

Two unrooted trees are isomorphic iff, after rooting each at its *centre* (one or two vertices found by repeatedly deleting leaves), they are isomorphic as rooted trees. With two centres, try both roots for one tree. For the all-roots question ("which roots give isomorphic trees?") re-rooting is used to compute $H$ for every root in $O(n)$ or $O(n\log n)$.

:::

The two methods side by side, bottom-up over the vertices:

```{=latex}
\begin{algorithm}
\caption{Canonical ids}
\begin{algorithmic}
\INPUT Rooted trees to compare, a dictionary $D$ of id lists (empty)
\FORALL{vertices $v$, children before parents}
    \STATE $L\gets$ the ids of the children of $v$, sorted
    \IF{$L$ is not in $D$}
        \STATE $D[L]\gets|D|$
    \ENDIF
    \STATE $\mathrm{id}(v)\gets D[L]$
\ENDFOR
\RETURN whether the roots have the same id
\end{algorithmic}
\end{algorithm}
```

::: {#fig-tree-hashing-1 .animation}
The trees of @exm-tree-hash-2: the dictionary grows with every new list of child ids, and the roots of the two trees get the same id.
:::

```{=latex}
\begin{algorithm}
\caption{Order-free hash}
\begin{algorithmic}
\INPUT Rooted trees, a prime $p$, $f(x)=x^2+r$
\FORALL{vertices $v$, children before parents}
    \STATE $H(v)\gets 1+\sum_{c}f\bigl(H(c)\bigr)\bmod p$ over the children $c$ of $v$
\ENDFOR
\RETURN whether the roots have the same hash
\end{algorithmic}
\end{algorithm}
```

::: {#fig-tree-hashing-2 .animation}
The same trees with $p=101$ and $r=3$: a vertex adds up $f$ of its children's hashes, in any order, and the two roots get the same hash.
:::

Canonical ids are exact; the randomised hash $H$ has collision probability about $n/p$ per comparison and should use a 61-bit modulus or two moduli. Both counts of distinct subtrees and equality tests between subtrees of one large tree (symmetry detection) follow from the ids.
