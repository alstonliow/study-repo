---
title: "Priority Queues and Binary Heaps"
sources: [mit6006-8, mit6006r-8, clrs3e-6]
requires: [cs/search-trees/avl-trees]
aliases: [cs/data-structures/binary-heaps]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.006 (Spring 2020), Lecture 8 and Recitation 8, in our own wording; proofs written out in steps. Reviewed 2026-12-07: the linear-time build split out into cs/data-structures/build-heap; remarks rewritten as prose; figures cut to insertion. -->

## Priority queues

::: {#def-priority-queue .definition name="Priority queue"}

A *priority queue* stores items with keys (priorities) and supports `build(X)`, `insert(x)`, `find_max()` and `delete_max()` (remove and return an item of largest key). A *min* priority queue has `find_min()` and `delete_min()` instead.

:::

Priority queues schedule processes in an operating system, decide which packet a router sends next, find the next event in a simulation, and drive graph algorithms such as Dijkstra's (@sec-cs-shortest-paths-dijkstra).

Any priority queue sorts: insert all $n$ items, then call `delete_max` $n$ times to get the items in decreasing order. The time is at most $n\cdot T_{\text{insert}}+n\cdot T_{\text{delete\_max}}$. With an unsorted dynamic array as the queue this is selection sort; with a sorted dynamic array it is insertion sort; with a set AVL tree it is AVL sort, $O(n\log n)$ but not in place. A binary heap gives an $O(n\log n)$ sort that *is* in place, heap sort (@sec-cs-sorting-heap-sort).

## Complete binary trees stored in arrays

::: {#def-complete-binary-tree .definition name="Complete binary tree, array representation"}

A binary tree is *complete* if every depth $d$ has the full $2^d$ nodes except possibly the largest depth, whose nodes are as far left as possible. An array $Q[0..n-1]$ represents the complete binary tree with $n$ nodes in which the nodes are numbered in reading order (by depth, and left to right within a depth). Then
$$\mathrm{left}(i)=2i+1,\qquad\mathrm{right}(i)=2i+2,\qquad\mathrm{parent}(i)=\Bigl\lfloor\frac{i-1}2\Bigr\rfloor,$$
so no pointers are stored. The height is $\lfloor\log_2n\rfloor$.

:::

The formulas hold because depth $d$ occupies indices $2^d-1,\dots,2^{d+1}-2$, and the children of the $j$-th node at depth $d$ are the $(2j)$-th and $(2j+1)$-th nodes at depth $d+1$.

## Binary heaps

::: {#def-max-heap .definition name="Max-heap"}

An array $Q$ is a *max-heap* if every node is at least as large as its children: $Q[i]\ge Q[j]$ for $j\in\{\mathrm{left}(i),\mathrm{right}(i)\}$ with $j<n$ (comparing keys).

:::

::: {#prp-heap-root-max .proposition name="The root is a maximum"}

In a max-heap, every node is at least as large as every node of its subtree. In particular $Q[0]$ is a largest item.

:::

::: {.proof}

Let $j$ be in the subtree of $i$, and induct on $d=\operatorname{depth}(j)-\operatorname{depth}(i)$. If $d=0$ then $j=i$. If $d>0$, the parent of $j$ is in the subtree of $i$ at distance $d-1$, so $Q[i]\ge Q[\mathrm{parent}(j)]$ by induction, and $Q[\mathrm{parent}(j)]\ge Q[j]$ by the heap property.

:::

::: {#prp-heap-insert-delete .proposition name="Insert and delete_max"}

1. *Insert:* append $x$ at index $n$ and *heapify up*: while $x$ is not the root and is larger than its parent, swap it with its parent.
2. *Delete_max:* swap $Q[0]$ with $Q[n-1]$, remove and return the last item, and *heapify down* from the root: while the current item is smaller than one of its children, swap it with its larger child.

Both keep the max-heap property and take $O(\log n)$ time (amortized, because of the dynamic array).

:::

::: {.proof}

1. *Heapify up.* Invariant: (a) the heap property holds everywhere except possibly between $x$ and its parent; (b) the parent of $x$ is at least each child of $x$. At the start $x$ is a leaf, so (b) says nothing and only the pair in (a) can be wrong.

   Suppose $x$ is larger than its parent $p$, and swap them.
   - Below $x$ now stand $p$ and the other child of $p$, which is at most $p$. Both are smaller than $x$.
   - Below $p$ now stand the former children of $x$. They are at most $p$ by (b).
   - Let $g$ be the new parent of $x$, if there is one. It was the parent of $p$, so $g\ge p$, and $p$ is at least its other child. So $g$ is at least both children of $x$, and (b) holds again.

   Only the pair $(x,g)$ can be wrong now, which is (a). When the loop stops, no pair is wrong.

2. *Heapify down.* Invariant: (a) the heap property holds everywhere except possibly between $y$ and its children; (b) the parent of $y$ is at least each child of $y$. At the start $y$ is the root, so (b) says nothing.

   Suppose $y$ is smaller than a child, and swap it with its *larger* child $c$.
   - Below $c$ now stand $y$ and the other child, both at most $c$.
   - The parent of $c$ is the former parent of $y$, which is at least $c$ by (b).
   - The new children of $y$ are the former children of $c$, and $c$ is the new parent of $y$. So (b) holds again.

   Only the pairs of $y$ and its new children can be wrong now, which is (a).

3. Each swap moves one level, and the height is $\lfloor\log_2n\rfloor$, so $O(\log n)$ swaps.

:::

```{=latex}
\begin{algorithm}
\caption{Max-heap insert and delete\_max}
\begin{algorithmic}
\INPUT Max-heap $Q[0..n-1]$
\STATE \textbf{insert}$(x)$:
\STATE $Q[n]\gets x$; $i\gets n$; $n\gets n+1$ \COMMENT{heapify up}
\WHILE{$i>0$ and $Q[i]>Q[\mathrm{parent}(i)]$}
    \STATE swap $Q[i]$ and $Q[\mathrm{parent}(i)]$; $i\gets\mathrm{parent}(i)$
\ENDWHILE
\STATE \textbf{delete\_max}$()$:
\STATE swap $Q[0]$ and $Q[n-1]$; $x\gets Q[n-1]$; $n\gets n-1$
\STATE heapify down from $0$
\RETURN $x$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-binary-heaps-6 .animation}
Insert $15$ into a max-heap, then delete the maximum; the array and its tree change together.
:::

```{=latex}
\begin{algorithm}
\caption{Heapify down from $i$}
\begin{algorithmic}
\INPUT Array $Q[0..n-1]$, a max-heap except possibly between $Q[i]$ and its children
\WHILE{true}
    \STATE $c\gets$ the index of a larger child of $i$ (none if $\mathrm{left}(i)\ge n$)
    \IF{$c$ is none or $Q[i]\ge Q[c]$}
        \RETURN
    \ENDIF
    \STATE swap $Q[i]$ and $Q[c]$; $i\gets c$
\ENDWHILE
\end{algorithmic}
\end{algorithm}
```

::: {#fig-binary-heaps-7 .animation}
Heapify down from index $1$ in the array of the worked example.
:::

::: {#fig-binary-heaps-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.000,0.000) rectangle (0.550,0.550);
\node[lab] at (0.275,0.275) {$9$};
\draw[cell frame] (0.550,0.000) rectangle (1.100,0.550);
\node[lab] at (0.825,0.275) {$7$};
\draw[cell frame] (1.100,0.000) rectangle (1.650,0.550);
\node[lab] at (1.375,0.275) {$8$};
\draw[cell frame] (1.650,0.000) rectangle (2.200,0.550);
\node[lab] at (1.925,0.275) {$3$};
\draw[cell frame] (2.200,0.000) rectangle (2.750,0.550);
\node[lab] at (2.475,0.275) {$5$};
\draw[cell frame] (2.750,0.000) rectangle (3.300,0.550);
\node[lab] at (3.025,0.275) {$6$};
\draw[cell frame] (3.300,0.000) rectangle (3.850,0.550);
\node[lab] at (3.575,0.275) {$2$};
\draw[cell frame] (3.850,0.000) rectangle (4.400,0.550);
\node[lab] at (4.125,0.275) {$1$};
\draw[cell frame] (4.400,0.000) rectangle (4.950,0.550);
\node[lab] at (4.675,0.275) {$0$};
\draw[hl cell] (4.950,0.000) rectangle (5.500,0.550);
\node[lab] at (5.225,0.275) {$10$};
\node[lab, anchor=east] at (-0.100,0.275) {append};
\draw[cell frame] (0.000,-0.800) rectangle (0.550,-0.250);
\node[lab] at (0.275,-0.525) {$9$};
\draw[cell frame] (0.550,-0.800) rectangle (1.100,-0.250);
\node[lab] at (0.825,-0.525) {$7$};
\draw[cell frame] (1.100,-0.800) rectangle (1.650,-0.250);
\node[lab] at (1.375,-0.525) {$8$};
\draw[cell frame] (1.650,-0.800) rectangle (2.200,-0.250);
\node[lab] at (1.925,-0.525) {$3$};
\draw[hl cell] (2.200,-0.800) rectangle (2.750,-0.250);
\node[lab] at (2.475,-0.525) {$10$};
\draw[cell frame] (2.750,-0.800) rectangle (3.300,-0.250);
\node[lab] at (3.025,-0.525) {$6$};
\draw[cell frame] (3.300,-0.800) rectangle (3.850,-0.250);
\node[lab] at (3.575,-0.525) {$2$};
\draw[cell frame] (3.850,-0.800) rectangle (4.400,-0.250);
\node[lab] at (4.125,-0.525) {$1$};
\draw[cell frame] (4.400,-0.800) rectangle (4.950,-0.250);
\node[lab] at (4.675,-0.525) {$0$};
\draw[hl cell] (4.950,-0.800) rectangle (5.500,-0.250);
\node[lab] at (5.225,-0.525) {$5$};
\node[lab, anchor=east] at (-0.100,-0.525) {swap};
\draw[cell frame] (0.000,-1.600) rectangle (0.550,-1.050);
\node[lab] at (0.275,-1.325) {$9$};
\draw[hl cell] (0.550,-1.600) rectangle (1.100,-1.050);
\node[lab] at (0.825,-1.325) {$10$};
\draw[cell frame] (1.100,-1.600) rectangle (1.650,-1.050);
\node[lab] at (1.375,-1.325) {$8$};
\draw[cell frame] (1.650,-1.600) rectangle (2.200,-1.050);
\node[lab] at (1.925,-1.325) {$3$};
\draw[hl cell] (2.200,-1.600) rectangle (2.750,-1.050);
\node[lab] at (2.475,-1.325) {$7$};
\draw[cell frame] (2.750,-1.600) rectangle (3.300,-1.050);
\node[lab] at (3.025,-1.325) {$6$};
\draw[cell frame] (3.300,-1.600) rectangle (3.850,-1.050);
\node[lab] at (3.575,-1.325) {$2$};
\draw[cell frame] (3.850,-1.600) rectangle (4.400,-1.050);
\node[lab] at (4.125,-1.325) {$1$};
\draw[cell frame] (4.400,-1.600) rectangle (4.950,-1.050);
\node[lab] at (4.675,-1.325) {$0$};
\draw[cell frame] (4.950,-1.600) rectangle (5.500,-1.050);
\node[lab] at (5.225,-1.325) {$5$};
\node[lab, anchor=east] at (-0.100,-1.325) {swap};
\draw[hl cell] (0.000,-2.400) rectangle (0.550,-1.850);
\node[lab] at (0.275,-2.125) {$10$};
\node[lab,tick] at (0.275,-2.580) {0};
\draw[hl cell] (0.550,-2.400) rectangle (1.100,-1.850);
\node[lab] at (0.825,-2.125) {$9$};
\node[lab,tick] at (0.825,-2.580) {1};
\draw[cell frame] (1.100,-2.400) rectangle (1.650,-1.850);
\node[lab] at (1.375,-2.125) {$8$};
\node[lab,tick] at (1.375,-2.580) {2};
\draw[cell frame] (1.650,-2.400) rectangle (2.200,-1.850);
\node[lab] at (1.925,-2.125) {$3$};
\node[lab,tick] at (1.925,-2.580) {3};
\draw[cell frame] (2.200,-2.400) rectangle (2.750,-1.850);
\node[lab] at (2.475,-2.125) {$7$};
\node[lab,tick] at (2.475,-2.580) {4};
\draw[cell frame] (2.750,-2.400) rectangle (3.300,-1.850);
\node[lab] at (3.025,-2.125) {$6$};
\node[lab,tick] at (3.025,-2.580) {5};
\draw[cell frame] (3.300,-2.400) rectangle (3.850,-1.850);
\node[lab] at (3.575,-2.125) {$2$};
\node[lab,tick] at (3.575,-2.580) {6};
\draw[cell frame] (3.850,-2.400) rectangle (4.400,-1.850);
\node[lab] at (4.125,-2.125) {$1$};
\node[lab,tick] at (4.125,-2.580) {7};
\draw[cell frame] (4.400,-2.400) rectangle (4.950,-1.850);
\node[lab] at (4.675,-2.125) {$0$};
\node[lab,tick] at (4.675,-2.580) {8};
\draw[cell frame] (4.950,-2.400) rectangle (5.500,-1.850);
\node[lab] at (5.225,-2.125) {$5$};
\node[lab,tick] at (5.225,-2.580) {9};
\node[lab, anchor=east] at (-0.100,-2.125) {swap};
\end{tikzpicture}
\end{center}
```

Inserting $10$ into the max-heap $9,7,8,3,5,6,2,1,0$: append it at index $9$, then swap it with its parent (indices $4$, $1$, $0$) while it is larger. Highlighted cells are the pair just swapped. Each swap moves one level up the tree, so there are $O(\log n)$ of them.

:::

The binary heap builds in $O(n)$ time (@sec-cs-heaps-build-heap), and the table below compares the priority queues; its entries are orders of growth, and (a) means amortized.

Heapifying down from a bad node and raising a key are traced in @exm-heapify-down-trace and @exm-heap-increase-key.

A sequence AVL tree storing the items in any order and augmented with the location of the maximum of each subtree is also a priority queue: `build` in $O(n)$, `find_max` in $O(1)$, `insert` and `delete_max` in $O(\log n)$. The binary heap is simpler and in place. Both structures also work for *multisets* (repeated keys) if the comparisons are taken with $\le$.

| priority queue | `build` | `insert` | `delete_max` | sort time | in place | sort |
|---|---|---|---|---|---|---|
| dynamic array | $n$ | $1$ (a) | $n$ | $n^2$ | yes | selection sort |
| sorted dynamic array | $n\log n$ | $n$ | $1$ (a) | $n^2$ | yes | insertion sort |
| set AVL tree | $n\log n$ | $\log n$ | $\log n$ | $n\log n$ | no | AVL sort |
| binary heap | $n$ | $\log n$ (a) | $\log n$ (a) | $n\log n$ | yes | heap sort |
