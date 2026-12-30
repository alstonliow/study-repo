---
title: "Fibonacci Heaps"
sources: [res-clrs-fibonacci-heaps, clrs3e-19]
requires: [cs/heaps/binary-heaps, cs/data-structures/amortized-analysis, math/discrete/sequences/fibonacci]
aliases: [cs/advanced-data-structures/fibonacci-heaps, cs/data-structures/fibonacci-heaps]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-23 from CLRS (3rd edition), Chapter 19, in our own wording; proofs written out in steps. The example heaps are our own. 2026-12-30: pseudocode of Extract-min, Decrease-key, Cut, Cascading-cut (CLRS 19.2-19.3 procedures, our own arrangement) and a degree proof by induction on height; checked by script. -->

A binary heap (@sec-cs-heaps-binary-heaps) does every priority queue operation in $O(\log n)$ time. Dijkstra's and Prim's algorithms call `decrease_key` once per edge but `delete_min` only once per vertex, so they would profit from a cheap `decrease_key`. A binary heap needs $O(\log n)$ for it, and $O(n)$ to merge two heaps. Fibonacci heaps make `insert`, `union` and `decrease_key` take $O(1)$ amortised time and `delete_min` $O(\log n)$. The trick is laziness: do as little as possible until `delete_min` forces a clean-up.

::: {#def-mergeable-heap .definition name="Mergeable heap"}

A *mergeable heap* is a min priority queue (@def-priority-queue) that also supports `union(H1, H2)`, which returns one heap holding the items of both and destroys $H_1$ and $H_2$. We also want `decrease_key(x, k)`, which lowers the key of the item $x$ (given by a pointer) to $k$, and `delete(x)`.

:::

## Structure and potential

::: {#def-fibonacci-heap .definition name="Fibonacci heap"}

A *Fibonacci heap* is a collection of rooted trees, each *min-heap ordered* (every node's key is at least its parent's key). The roots are kept in a circular doubly linked list, the *root list*, with a pointer to a root of minimum key. The children of each node are kept in the same kind of list, and every node stores its *degree* (number of children), its parent, and a *mark* bit. A node is *marked* if it has lost a child since it last became the child of another node; roots are unmarked.

:::

Doubly linked circular lists let us remove a node, or splice two lists together, in $O(1)$ time. For a heap $H$ write $t(H)$ for the number of trees and $m(H)$ for the number of marked nodes, and let $D(n)$ be an upper bound on the degree of any node in an $n$-item heap (we show $D(n)=O(\log n)$ at the end). The analysis uses the potential method (@def-potential-method) with $\Phi(H)=t(H)+2\,m(H)$. An empty heap has $\Phi=0$ and $\Phi\ge0$ always, so the total amortised cost bounds the total actual cost. We scale one unit of potential to pay for the constant amount of work in $O(1)$ steps.

## Lazy operations

::: {#prp-fibonacci-heap-lazy .proposition name="Insert, find-min and union"}

1. `insert(x)` adds a one-node tree (degree $0$, unmarked) to the root list, adds $1$ to the item count $n$ and updates the min pointer.
2. `find_min()` returns the item at the min pointer.
3. `union(H1, H2)` splices the two root lists, adds the two item counts and keeps the smaller of the two minima.

Each takes $O(1)$ actual and amortised time.

:::

::: {.proof}

Each operation changes $O(1)$ pointers. `insert` adds one tree and no mark, so $\Delta\Phi=1$. `find_min` changes nothing. For `union`, $t$ and $m$ of the result are the sums of those of $H_1,H_2$, so $\Phi$ is unchanged. Nothing is ever tidied up: after $n$ inserts the heap is a list of $n$ single nodes.

:::

## Delete-min and consolidation

`delete_min` removes the minimum root $z$ and moves its children to the root list. Then it *consolidates*: while two roots have the same degree, it *links* them, the root with the larger key becoming a child of the other. An array $A$ finds equal degrees fast: $A[d]$ holds the root of degree $d$ seen so far.

```{=latex}
\begin{algorithm}
\caption{Extract-min$(H)$, the code of delete-min}
\begin{algorithmic}
\INPUT a Fibonacci heap $H$ with at least one item
\STATE $z\gets$ the root at the min pointer
\STATE move each child of $z$ to the root list
\STATE clear the parent and the mark of each of them
\STATE remove $z$ from the root list; $n\gets n-1$
\STATE if the root list is empty: min $\gets$ nil
\STATE else: \CALL{Consolidate}{$H$}
\RETURN $z$
\end{algorithmic}
\end{algorithm}
```

```{=latex}
\begin{algorithm}
\caption{Consolidate$(H)$}
\begin{algorithmic}
\INPUT a Fibonacci heap $H$ whose root list may contain roots of equal degree
\STATE $A[0..D(n)]\gets$ all empty
\FOR{each root $w$ of $H$}
    \STATE $x\gets w$; $d\gets$ degree$(x)$
    \WHILE{$A[d]$ is not empty}
        \STATE $y\gets A[d]$; if $y.\mathrm{key}<x.\mathrm{key}$, swap $x$ and $y$
        \STATE link: remove $y$ from the root list, make it a child of $x$, unmark $y$
        \STATE $A[d]\gets$ empty; $d\gets d+1$
    \ENDWHILE
    \STATE $A[d]\gets x$
\ENDFOR
\STATE rebuild the root list from the nonempty entries of $A$ and find the minimum
\end{algorithmic}
\end{algorithm}
```

::: {#fig-fibonacci-heaps-3 .animation}
Consolidate a root list of seven trees: roots of equal degree are linked until all degrees differ.
:::

A program sets $D(n)=\lfloor\log_\varphi n\rfloor$ (@thm-fibonacci-heap-degree). Both loops over a list change that list, so walk a copy of it. @fig-fibonacci-heaps-2 shows one consolidation of five trees.

::: {#prp-fibonacci-heap-delete-min .proposition name="Cost of delete-min"}

`delete_min` takes $O(D(n))$ amortised time.

:::

::: {.proof}

1. *Actual cost.* Let $H$ be the heap before the operation. Moving the at most $D(n)$ children of $z$ takes $O(D(n))$ time. Consolidation starts with at most $t(H)-1+D(n)$ roots. Each link removes one root for good, so there are fewer links than roots, and the work, including the final scan of $A$, is $O(t(H)+D(n))$.
2. *Potential.* Afterwards the roots have distinct degrees in $0..D(n)$, so there are at most $D(n)+1$ of them. No node becomes marked. So $\Phi$ after is at most $D(n)+1+2m(H)$, while before it was $t(H)+2m(H)$.
3. *Amortised cost.* Scaling the potential so that one unit pays for one link or one root step, the amortised cost is at most
$$\begin{aligned}
&O\bigl(t(H)+D(n)\bigr)+\bigl(D(n)+1+2m(H)\bigr)\\
&\qquad-\bigl(t(H)+2m(H)\bigr)=O(D(n)).
\end{aligned}$$
The $t(H)$ term cancels: each tree pays for its own linking with the unit of potential it brought.

:::

## Decrease-key and cascading cuts

If lowering the key of $x$ keeps it at least its parent's key, the heap order still holds. Otherwise we *cut* $x$: it leaves its parent's child list and becomes a root. The parent $y$ has now lost a child. A first loss only marks $y$. A second loss cuts $y$ too, and the same test moves up (the *cascading cut*). Roots are never marked.

```{=latex}
\begin{algorithm}
\caption{Decrease-key and cascading cuts}
\begin{algorithmic}
\PROCEDURE{Decrease-key}{$H,x,k$}
    \STATE key of $x\gets k$; $y\gets$ parent of $x$ \COMMENT{$k$ not larger}
    \IF{$y\ne$ nil and $k<$ key of $y$}
        \STATE \CALL{Cut}{$H,x$}; \CALL{Cascading-cut}{$H,y$}
    \ENDIF
    \STATE if $x$ is a root and $k<$ key of min: min $\gets x$
\ENDPROCEDURE
\PROCEDURE{Cut}{$H,x$}
    \STATE remove $x$ from the children of its parent (degree $-1$)
    \STATE add $x$ to the root list; clear its parent and mark
\ENDPROCEDURE
\PROCEDURE{Cascading-cut}{$H,y$}
    \STATE $z\gets$ parent of $y$
    \IF{$z\ne$ nil and $y$ is unmarked}
        \STATE mark $y$
    \ELSIF{$z\ne$ nil}
        \STATE \CALL{Cut}{$H,y$}; \CALL{Cascading-cut}{$H,z$}
    \ENDIF
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

To `delete(x)`, decrease its key to $-\infty$ and call `delete_min`. Two calls, the second with a cascade of three cuts, are traced in @exm-fibonacci-heap-cascading-cuts.

::: {#prp-fibonacci-heap-decrease-key .proposition name="Cost of decrease-key and delete"}

`decrease_key` takes $O(1)$ amortised time, and `delete` takes $O(D(n))$.

:::

::: {.proof}

1. *Actual cost.* Suppose the call makes $c$ cuts in all (the cut of $x$ and $c-1$ cascading cuts). Each takes $O(1)$ time, so the actual cost is $O(c)$.
2. *Trees.* Each cut adds one tree: $t$ grows by $c$.
3. *Marks.* Each cascading cut removes the mark of a marked node, and the cut of $x$ may remove one more. At most one node becomes marked, the place where the cascade stops. So $m$ changes by at most $-(c-1)+1=2-c$.
4. *Amortised cost.* $\Delta\Phi\le c+2(2-c)=4-c$, so the amortised cost is $O(c)+4-c=O(1)$ after scaling. Each marked node pays with its $2$ units for its own cascading cut (one unit for the work, one for the new tree).
5. `delete` is one `decrease_key` and one `delete_min`: $O(1)+O(D(n))$.

:::

## Why the degrees stay logarithmic

The cascading cuts let a node lose at most one child before it is cut itself. This keeps the trees bushy.

::: {#lem-fibonacci-heap-children .lemma name="Degrees of children"}

Let $x$ be a node of degree $k$, and let $y_1,\dots,y_k$ be its children in the order in which they were linked to $x$. Then $\operatorname{degree}(y_1)\ge0$ and $\operatorname{degree}(y_i)\ge i-2$ for $i\ge2$.

:::

::: {.proof}

1. When $y_i$ was linked to $x$, the nodes $y_1,\dots,y_{i-1}$ were already children of $x$, so $x$ had degree at least $i-1$.
2. Only equal degrees are linked, so $y_i$ had degree at least $i-1$ then.
3. Since then $y_i$ has lost at most one child, since a second loss would have cut it from $x$. So its degree is now at least $i-2$.

:::

::: {#thm-fibonacci-heap-degree .theorem name="Degree bound"}

A node of degree $k$ in a Fibonacci heap has at least $f_{k+2}\ge\varphi^k$ descendants, counting itself, where $f$ is the Fibonacci sequence and $\varphi=(1+\sqrt5)/2$. Hence in an $n$-item heap every degree is at most $D(n)=\lfloor\log_\varphi n\rfloor=O(\log n)$.

:::

::: {.proof}

1. *Claim:* a node of degree $k$ has at least $f_{k+2}$ nodes in its subtree. We use induction on the height of the subtree, so the claim holds for every child. For $k=0$ this says $1\ge f_2=1$.
2. Let $k\ge1$ and take the children $y_1,\dots,y_k$ of @lem-fibonacci-heap-children. Count the node itself, at least $1$ node for $y_1$, and by induction at least $f_{\deg(y_i)+2}$ for each $i\ge2$.
3. The lemma gives $\deg(y_i)+2\ge i$, and $f$ never decreases. So the count is at least
$$2+\sum_{i=2}^{k}f_i=1+\sum_{i=1}^{k}f_i.$$
4. By induction on $k$, $1+\sum_{i=1}^{k}f_i=f_{k+2}$: for $k=0$ both sides are $1$, and each step adds $f_{k+1}$ to turn $f_{k+2}$ into $f_{k+3}$.
5. So the subtree has at least $f_{k+2}\ge\varphi^k$ nodes (@prp-fibonacci-2). In an $n$-item heap this gives $n\ge\varphi^k$, so $k\le\log_\varphi n$.

:::

So all the $O(D(n))$ bounds above are $O(\log n)$. With a Fibonacci heap, Dijkstra's and Prim's algorithms run in $O(|E|+|V|\log|V|)$ time. Its constant factors are large, so binary or pairing heaps usually win in practice. The name comes from @thm-fibonacci-heap-degree.
