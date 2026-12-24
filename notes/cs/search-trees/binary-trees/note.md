---
title: "Binary Trees"
sources: [mit6006-6, mit6006r-6, clrs3e-12]
requires: [cs/data-structures/linked-lists-and-dynamic-arrays, math/discrete/graph/trees]
aliases: [cs/data-structures/binary-trees]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.006 (Spring 2020), Lecture 6 and Recitation 6, in our own wording; proofs written out in steps. Reviewed 2026-12-07: binary search trees and the sequence tree split out into cs/data-structures/binary-search-trees; figures cut to the traversal order. -->

Arrays make reading fast and linked lists make local changes fast; binary trees aim for $O(\log n)$ time for *every* operation of the sequence and set interfaces. This note gives the operations that run in time proportional to the height $h$; binary search trees (@sec-cs-search-trees-binary-search-trees) put them to use, and AVL trees (@sec-cs-search-trees-avl-trees) keep $h$ logarithmic.

## Terminology

::: {#def-binary-tree .definition name="Binary tree"}

A *binary tree* is a pointer structure whose nodes each store an `item` and pointers `parent`, `left` and `right` (each possibly empty), forming a rooted tree (@def-rooted-tree) in which each node has at most one *left child* and at most one *right child*. The *root* has no parent and a *leaf* has no children. The *subtree* of a node $X$ consists of $X$ and all its descendants. The *depth* of $X$ is the number of edges from $X$ up to the root, and the *height* of $X$ is the largest number of edges on a downward path from $X$ to a leaf of its subtree. The height $h$ of the tree is the height of its root.

:::

::: {#def-traversal-order .definition name="Traversal order"}

The *traversal order* (in-order) of a subtree rooted at $X$ lists the traversal order of the left subtree of $X$, then $X$, then the traversal order of the right subtree. So every node in $X$'s left subtree comes before $X$, and every node in its right subtree comes after $X$.

:::

```{=latex}
\begin{algorithm}
\caption{Traversal order of the subtree of $X$}
\begin{algorithmic}
\INPUT A node $X$ (or none)
\OUTPUT The nodes of $X$'s subtree in traversal order
\IF{$X$ is not none}
    \STATE list the traversal order of $X.\mathrm{left}$
    \STATE output $X$
    \STATE list the traversal order of $X.\mathrm{right}$
\ENDIF
\end{algorithmic}
\end{algorithm}
```

::: {#fig-binary-trees-3 .animation}
Traversal order of the binary search tree of @exm-bst-eleven-keys: the keys fall onto a line in order.
:::

::: {#fig-binary-trees-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (D) at (0.000,-1.800) {$D$};
\node[small vertex] (B) at (0.800,-0.900) {$B$};
\node[small vertex] (E) at (1.600,-1.800) {$E$};
\node[small vertex] (A) at (2.400,0.000) {$A$};
\node[small vertex] (C) at (3.200,-0.900) {$C$};
\node[small vertex] (F) at (4.000,-1.800) {$F$};
\draw (A)--(B);
\draw (A)--(C);
\draw (B)--(D);
\draw (B)--(E);
\draw (C)--(F);
\node[lab,tick] at (0.00,-2.30) {1};
\draw[faint] (0.00,-2.10) -- (0.00,-2.10);
\node[lab,tick] at (0.80,-2.30) {2};
\draw[faint] (0.80,-1.20) -- (0.80,-2.10);
\node[lab,tick] at (1.60,-2.30) {3};
\draw[faint] (1.60,-2.10) -- (1.60,-2.10);
\node[lab,tick] at (2.40,-2.30) {4};
\draw[faint] (2.40,-0.30) -- (2.40,-2.10);
\node[lab,tick] at (3.20,-2.30) {5};
\draw[faint] (3.20,-1.20) -- (3.20,-2.10);
\node[lab,tick] at (4.00,-2.30) {6};
\draw[faint] (4.00,-2.10) -- (4.00,-2.10);
\node[lab, anchor=west] at (5.0,-2.3) {traversal order};
\end{tikzpicture}
\end{center}
```

The traversal order of a binary tree lists each node after its left subtree and before its right subtree. Dropping every node straight down onto a line gives the order $D,B,E,A,C,F$.

:::

Listing all $n$ nodes in traversal order by this recursion takes $O(n)$ time, as each node is visited once with $O(1)$ work. The traversal order is the "meaning" of the tree: below, it will be the sequence order or the sorted order of keys.

A traversal, two successors and a deletion on one tree are worked in @exm-bst-eleven-keys.

## Navigation and changes in $O(h)$ time

::: {#prp-binary-tree-navigation .proposition name="First node and successor"}

1. The first node in the traversal order of $X$'s subtree is found by following left pointers from $X$ until a node with no left child.
2. The *successor* of $X$ (the next node in the traversal order of the whole tree) is: the first node of $X$'s right subtree if $X$ has a right child; otherwise the lowest ancestor $Y$ of $X$ such that $X$ is in $Y$'s left subtree (none if there is no such ancestor).

Both take $O(h)$ time. The last node and the predecessor are symmetric.

:::

::: {.proof}

1. If $X$ has a left child, all of its left subtree precedes $X$ and its right subtree, so the first node is the first node of the left subtree; otherwise $X$ itself is first. Induction on the height of $X$ gives the claim. Each step goes down one level, so it takes $O(h)$ time.

2. If $X$ has a right subtree, the nodes right after $X$ in the order are those of that subtree, starting with its first node.

3. Otherwise $X$ is the last node of the subtree of each ancestor whose right subtree contains it. Walk up from $X$: as long as we arrive from a right child, the current subtree ends with $X$. The first time we arrive at an ancestor $Y$ from its left child, $X$ is the last node of $Y$'s left subtree, and $Y$ comes right after it. If this never happens, $X$ is the last node of the tree. Walking up takes $O(h)$ time.

:::

```{=latex}
\begin{algorithm}
\caption{First node and successor}
\begin{algorithmic}
\STATE \textbf{first}$(X)$:
\WHILE{$X.\mathrm{left}$ is not none}
    \STATE $X\gets X.\mathrm{left}$
\ENDWHILE
\RETURN $X$
\STATE \textbf{successor}$(X)$:
\IF{$X.\mathrm{right}$ is not none}
    \RETURN first$(X.\mathrm{right})$
\ENDIF
\WHILE{$X.\mathrm{parent}$ is not none and $X=X.\mathrm{parent}.\mathrm{right}$}
    \STATE $X\gets X.\mathrm{parent}$
\ENDWHILE
\RETURN $X.\mathrm{parent}$ \COMMENT{none if $X$ was last}
\end{algorithmic}
\end{algorithm}
```

::: {#fig-binary-trees-4 .animation}
The first node of a subtree, then the successor of $15$ and of $13$ in the tree of @exm-bst-eleven-keys.
:::

The tree changes only at leaves, which keeps the operations simple.

::: {#prp-binary-tree-insert-delete .proposition name="Inserting and deleting"}

1. *Insert node $Y$ right after node $X$ in traversal order:* if $X$ has no right child, make $Y$ the right child of $X$; otherwise make $Y$ the left child of the successor of $X$, which has no left child.
2. *Delete the item of node $X$:* if $X$ is a leaf, detach it from its parent. Otherwise, if $X$ has a left child, swap the items of $X$ and its predecessor and delete the predecessor's node recursively; if it has only a right child, do the same with its successor.

Both keep the traversal order of the other items and take $O(h)$ time.

:::

::: {.proof}

1. *Insert.* If $X$ has no right child, a new right child of $X$ comes right after $X$ and before everything that followed $X$. Otherwise the successor $S$ is the first node of $X$'s right subtree, so it has no left child, and a new left child of $S$ comes right before $S$, hence right after $X$. Finding $S$ takes $O(h)$.

2. *Delete.* If $X$ has a left child, its predecessor $P$ lies in that subtree, below $X$. Swapping the items of $X$ and $P$ puts the item to be deleted in $P$; removing it from there leaves the other items in the same order, because $X$ and $P$ were adjacent in the order. Each recursive call moves to a strictly deeper node, so after at most $h$ steps we reach a leaf. The case of a right child is symmetric.

:::

```{=latex}
\begin{algorithm}
\caption{Insert after and delete}
\begin{algorithmic}
\STATE \textbf{insert\_after}$(X,Y)$:
\IF{$X.\mathrm{right}$ is none}
    \STATE make $Y$ the right child of $X$
\ELSE
    \STATE make $Y$ the left child of successor$(X)$ \COMMENT{it has no left child}
\ENDIF
\STATE \textbf{delete}$(X)$:
\IF{$X$ is a leaf}
    \STATE detach $X$ from its parent
\ELSE
    \IF{$X.\mathrm{left}$ is not none}
        \STATE $Y\gets$ predecessor$(X)$
    \ELSE
        \STATE $Y\gets$ successor$(X)$
    \ENDIF
    \STATE swap the items of $X$ and $Y$; delete$(Y)$
\ENDIF
\end{algorithmic}
\end{algorithm}
```

::: {#fig-binary-trees-5 .animation}
Delete $6$ from the tree of @exm-bst-eleven-keys: its item swaps with its predecessor, whose leaf is then cut off.
:::
