---
title: "Binary Search Trees and Sequence Trees"
sources: [mit6006-6, mit6006r-6]
requires: [cs/search-trees/binary-trees]
aliases: [cs/data-structures/binary-search-trees]   # old ids (moved)
status: draft
---

<!-- Split from cs/data-structures/binary-trees on 2026-12-07 (owner-approved, block ids unchanged); originally added 2026-11-17 from MIT 6.006 (Spring 2020), Lecture 6 and Recitation 6, in our own wording; proofs written out in steps. -->

The traversal order of a binary tree (@def-traversal-order) can be given a meaning: the sorted order of keys, which makes the tree a set, or the order of a sequence, which makes it a sequence. Both are reached in $O(h)$ time by the operations of @sec-cs-search-trees-binary-trees.

::: {#def-binary-search-tree .definition name="Binary search tree"}

A *binary search tree* (set binary tree) is a binary tree whose traversal order is increasing order of key. Equivalently, for every node $X$, every key in $X$'s left subtree is smaller than $X$'s key and every key in its right subtree is larger.

:::

::: {#fig-binary-trees-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (k2) at (0.000,-1.800) {$2$};
\node[small vertex] (k4) at (0.750,-0.900) {$4$};
\node[small vertex] (k6) at (1.500,-1.800) {$6$};
\node[small vertex] (k7) at (2.250,-2.700) {$7$};
\node[small vertex, fill=accentLight, draw=accent] (k8) at (3.000,0.000) {$8$};
\node[small vertex, fill=accentLight, draw=accent] (k10) at (3.750,-1.800) {$10$};
\node[small vertex, fill=accentLight, draw=accent] (k11) at (4.500,-2.700) {$11$};
\node[small vertex, fill=accentLight, draw=accent] (k13) at (5.250,-0.900) {$13$};
\node[small vertex] (k15) at (6.000,-1.800) {$15$};
\draw (k8)--(k4);
\draw (k8)--(k13);
\draw (k4)--(k2);
\draw (k4)--(k6);
\draw (k13)--(k10);
\draw (k13)--(k15);
\draw (k6)--(k7);
\draw (k10)--(k11);
\draw[hl] (k8) -- (k13);
\draw[hl] (k13) -- (k10);
\draw[hl] (k10) -- (k11);
\node[lab, anchor=west] at (7.0,-0.3) {\texttt{find(11)}:};
\node[lab, anchor=west] at (7.0,-0.8) {$11>8$, $11<13$,};
\node[lab, anchor=west] at (7.0,-1.3) {$11>10$, found};
\end{tikzpicture}
\end{center}
```

Searching a binary search tree for $11$: at each node go left if the key is smaller and right if it is larger. The search follows one root-to-leaf path, so it takes $O(h)$ time.

:::

To `find(k)` in a binary search tree, start at the root: if $k$ is smaller than the current key go left, if larger go right, if equal return the item; falling off the tree means $k$ is absent. This is binary search on the tree and takes $O(h)$ time; `find_next`, `find_prev`, `insert` and `delete` follow the same pattern and also take $O(h)$.

```{=latex}
\begin{algorithm}
\caption{Find in a binary search tree}
\begin{algorithmic}
\INPUT Root $X$ of a binary search tree, key $k$
\OUTPUT The node with key $k$, or none
\WHILE{$X$ is not none}
    \IF{$k=X.\mathrm{key}$}
        \RETURN $X$
    \ELSIF{$k<X.\mathrm{key}$}
        \STATE $X\gets X.\mathrm{left}$
    \ELSE
        \STATE $X\gets X.\mathrm{right}$
    \ENDIF
\ENDWHILE
\RETURN none
\end{algorithmic}
\end{algorithm}
```

::: {#fig-binary-search-trees-1 .animation}
Find $11$ and then $12$ in a search tree on the keys $2,4,6,7,8,10,11,13,15$: the key walks down the path; the second search ends at a missing child.
:::

An insertion walks down in the same way, until it falls off the tree, and puts the new node there. A deletion first moves the item down to a leaf, by swapping it with its neighbour in traversal order, and then removes the leaf.

```{=latex}
\begin{algorithm}
\caption{Insert and delete in a binary search tree}
\begin{algorithmic}
\STATE \textbf{insert}$(k)$:
\STATE $P\gets$ none; $Y\gets$ the root
\WHILE{$Y$ is not none}
    \IF{$k=Y.\mathrm{key}$}
        \RETURN $Y$ \COMMENT{already present}
    \ENDIF
    \STATE $P\gets Y$; $Y\gets Y.\mathrm{left}$ if $k<Y.\mathrm{key}$, else $Y.\mathrm{right}$
\ENDWHILE
\STATE make a new leaf with key $k$ and parent $P$, on the side of $P$ where the walk ended \COMMENT{the root if $P$ is none}
\STATE \textbf{delete}$(X)$:
\WHILE{$X$ has a child}
    \STATE $Y\gets$ the last node of $X$'s left subtree, or, if that is empty, the first node of its right subtree
    \STATE swap the items of $X$ and $Y$; $X\gets Y$
\ENDWHILE
\STATE remove the leaf $X$ from its parent \COMMENT{the tree is empty now if $X$ was the root}
\end{algorithmic}
\end{algorithm}
```

The node $Y$ comes directly before or after $X$ in traversal order. So a swap changes only the position of the item to be deleted, and once it is removed the keys are in increasing order again. Each swap moves the item further down, so both operations take $O(h)$ time.

To use a tree as a *sequence*, let the traversal order be the sequence order. To reach the $i$-th node quickly, every node stores the size of its subtree.

::: {#prp-subtree-at .proposition name="The $i$-th node"}

Suppose every node $X$ stores $X.\mathrm{size}$, the number of nodes in its subtree. Then the $i$-th node (counting from $0$) in the traversal order of $X$'s subtree is found in $O(h)$ time: let $n_L$ be the size of the left subtree ($0$ if empty); if $i<n_L$, find the $i$-th node of the left subtree; if $i=n_L$, return $X$; if $i>n_L$, find the $(i-n_L-1)$-th node of the right subtree.

:::

::: {.proof}

The traversal order of $X$'s subtree is the $n_L$ nodes of the left subtree, then $X$ at position $n_L$, then the right subtree. So each case returns the right node, by induction on the height. Each step goes down one level and does $O(1)$ work, so the time is $O(h)$.

:::

```{=latex}
\begin{algorithm}
\caption{The $i$-th node of the subtree of $X$}
\begin{algorithmic}
\INPUT A node $X$ with subtree sizes, an index $0\le i<X.\mathrm{size}$
\OUTPUT The $i$-th node in traversal order of $X$'s subtree
\WHILE{true}
    \STATE $n_L\gets$ size of $X.\mathrm{left}$ ($0$ if none)
    \IF{$i<n_L$}
        \STATE $X\gets X.\mathrm{left}$
    \ELSIF{$i=n_L$}
        \RETURN $X$
    \ELSE
        \STATE $i\gets i-n_L-1$; $X\gets X.\mathrm{right}$
    \ENDIF
\ENDWHILE
\end{algorithmic}
\end{algorithm}
```

::: {#fig-binary-search-trees-2 .animation}
The node of index $5$ in the same search tree, found with the subtree sizes.
:::

Sizes are kept correct by adding $1$ (or $-1$) to the size of every ancestor when a leaf is added (or removed), in $O(h)$ time. So `get_at` and `set_at` take $O(h)$ time. So do `insert_at` and `delete_at`: find the node at the given position, then insert next to it or delete it as in @prp-binary-tree-insert-delete.

A sequence tree can be built from an array in $O(n)$ time: make the middle item the root and build its two subtrees recursively from the two halves, which gives height $\lceil\log_2(n+1)\rceil-1$. A binary search tree can be built by sorting first, in $O(n\log n)$. So far all dynamic operations cost $O(h)$, and repeated insertions can make $h=n-1$ (a path). AVL trees (@sec-cs-search-trees-avl-trees) keep $h=O(\log n)$. A rotation there can put another node at the top, so a program must update its pointer to the root.
