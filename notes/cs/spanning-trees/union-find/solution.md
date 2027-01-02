<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-clrs3e-21-q1" status="draft"}
**a.** $\mathit{extracted}=[4,3,2,6,8,1]$.

**b.** *Invariant:* at the start of iteration $i$, every extraction that returns a key below $i$ is filled in correctly, and each set $K_j$ with $j\le m$ holds the keys $\ge i$ for which $E_j$ is the first still unfilled extraction after their insertion.

1. *Initially* $K_j$ holds the keys of $I_j$, whose first extraction is $E_j$.

2. Let $i\in K_j$ with $j\le m$. The extractions between the insertion of $i$ and $E_j$ are filled, so they return smaller keys, and $i$ is still in $T$ when $E_j$ happens. Hence $E_j$ returns a key at most $i$. It is unfilled, so that key is not below $i$: it is $i$.

3. If $i\in K_{m+1}$, all extractions after its insertion are taken by smaller keys, so $i$ is never extracted.

4. $E_j$ is now filled. The keys that were waiting for it now wait for the next unfilled extraction $E_l$, which is what merging $K_j$ into $K_l$ does.

**c.**

1. Make each key a set and unite the keys of each $I_j$. Keep for $j$ the root of $K_j$ (or "empty"), and at each root the label $j$.

2. Keep the existing indices $j$ in a doubly linked list, so that the next one, $l$, is found and $j$ removed in $O(1)$.

3. Line 2 is a find followed by reading the root's label. Line 6 is a union of the two roots (if both sets are non-empty), whose new root gets the label $l$.

There are $n$ makes, $n$ finds and fewer than $2n$ unions, so with union by rank and path compression the disjoint-set work is $O(n\,\alpha(n))$ (@thm-union-find-ackermann), and the whole algorithm takes $O(m+n\,\alpha(n))$.
:::
