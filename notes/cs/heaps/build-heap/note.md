---
title: "Building a Heap in Linear Time"
sources: [mit6006-8, mit6006r-8]
requires: [cs/heaps/binary-heaps]
aliases: [cs/data-structures/build-heap]   # old ids (moved)
status: draft
---

<!-- Split from cs/data-structures/binary-heaps on 2026-12-07 (owner-approved, block ids unchanged); originally added 2026-11-17 from MIT 6.006 (Spring 2020), Lecture 8 and Recitation 8, in our own wording; proofs written out in steps. -->

Inserting the items one by one costs $\sum_i\Theta(\log i)=\Theta(\log n!)=\Theta(n\log n)$ in the worst case: most nodes are deep, and heapify up pays for depth. Heapifying down pays for height instead, which is small for most nodes, and that builds the heap in linear time.

::: {#lem-heapify-down-subtree .lemma name="Heapify down inside a tree"}

If both subtrees of node $i$ are max-heaps, then heapifying down from $i$ makes the subtree of $i$ a max-heap. This takes $O(1+k)$ time, where $k$ is the height of $i$.

:::

::: {.proof}

Only the pairs of $i$ and its children can be wrong. This is the situation at the start of step 2 in the proof of @prp-heap-insert-delete, with $i$ as the root, so the same argument applies. The item goes down at most $k$ levels.

:::

::: {#lem-heap-height-count .lemma name="Nodes of a given height"}

A heap of $n$ nodes has at most $\lceil n/2^{k+1}\rceil$ nodes of height $k$.

:::

::: {.proof}

By induction on $k$.

1. *Leaves, $k=0$.* Node $i$ has a child exactly when $2i+1\le n-1$, that is, for $i=0,\dots,\lfloor n/2\rfloor-1$. The other $\lceil n/2\rceil$ nodes are leaves.

2. *Step to $k\ge1$.* Remove all leaves. The nodes $0,\dots,\lfloor n/2\rfloor-1$ remain and again form a heap shape, and the height of each has dropped by exactly $1$. So the nodes of height $k$ are the nodes of height $k-1$ in a heap of $\lfloor n/2\rfloor$ nodes. By induction there are at most $\lceil\lfloor n/2\rfloor/2^k\rceil\le\lceil n/2^{k+1}\rceil$.

:::

::: {#thm-build-heap .theorem name="Building a heap in $O(n)$ time"}

Heapifying down at every index $i=n-1,n-2,\dots,0$ (from the leaves up) turns any array into a max-heap in $O(n)$ time.

:::

::: {.proof}

1. *Correctness*, by induction on the number of indices processed: after processing $i$, the subtree of every processed index is a max-heap. When $i$ is processed, its children's subtrees are already heaps, and @lem-heapify-down-subtree applies.

2. *Time.* Heapifying down from a node of height $k$ costs $O(1+k)$, and at most $\lceil n/2^{k+1}\rceil$ nodes have height $k$ (@lem-heap-height-count). Every height satisfies $2^k\le n$, so $n/2^{k+1}\ge\frac12$ and $\lceil n/2^{k+1}\rceil\le n/2^k$. The total is
   $$O\Bigl(\sum_{k\ge0}\frac n{2^k}(1+k)\Bigr)=O\Bigl(n\sum_{k\ge0}\frac{k+1}{2^k}\Bigr)=O(4n)=O(n),$$
   using $\sum_{k\ge0}k/2^k=2$ and $\sum_{k\ge0}1/2^k=2$.

:::

```{=latex}
\begin{algorithm}
\caption{Build a max-heap in $O(n)$}
\begin{algorithmic}
\INPUT Array $Q[0..n-1]$
\OUTPUT $Q$ rearranged into a max-heap
\FOR{$i=n-1$ down to $0$}
    \STATE heapify down from $i$ \COMMENT{leaves need no work}
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

::: {#fig-build-heap-1 .animation}
Build a max-heap from the array $2,9,4,7,1,8,6,3$, repairing from the last parent back to the root.
:::

::: {#fig-binary-heaps-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.000,0.000) rectangle (0.550,0.550);
\node[lab] at (0.275,0.275) {$2$};
\draw[cell frame] (0.550,0.000) rectangle (1.100,0.550);
\node[lab] at (0.825,0.275) {$9$};
\draw[cell frame] (1.100,0.000) rectangle (1.650,0.550);
\node[lab] at (1.375,0.275) {$4$};
\draw[cell frame] (1.650,0.000) rectangle (2.200,0.550);
\node[lab] at (1.925,0.275) {$7$};
\draw[cell frame] (2.200,0.000) rectangle (2.750,0.550);
\node[lab] at (2.475,0.275) {$1$};
\draw[cell frame] (2.750,0.000) rectangle (3.300,0.550);
\node[lab] at (3.025,0.275) {$8$};
\draw[cell frame] (3.300,0.000) rectangle (3.850,0.550);
\node[lab] at (3.575,0.275) {$6$};
\draw[cell frame] (3.850,0.000) rectangle (4.400,0.550);
\node[lab] at (4.125,0.275) {$3$};
\node[lab, anchor=east] at (-0.100,0.275) {start};
\draw[cell frame] (0.000,-0.800) rectangle (0.550,-0.250);
\node[lab] at (0.275,-0.525) {$2$};
\draw[cell frame] (0.550,-0.800) rectangle (1.100,-0.250);
\node[lab] at (0.825,-0.525) {$9$};
\draw[hl cell] (1.100,-0.800) rectangle (1.650,-0.250);
\node[lab] at (1.375,-0.525) {$8$};
\draw[cell frame] (1.650,-0.800) rectangle (2.200,-0.250);
\node[lab] at (1.925,-0.525) {$7$};
\draw[cell frame] (2.200,-0.800) rectangle (2.750,-0.250);
\node[lab] at (2.475,-0.525) {$1$};
\draw[hl cell] (2.750,-0.800) rectangle (3.300,-0.250);
\node[lab] at (3.025,-0.525) {$4$};
\draw[cell frame] (3.300,-0.800) rectangle (3.850,-0.250);
\node[lab] at (3.575,-0.525) {$6$};
\draw[cell frame] (3.850,-0.800) rectangle (4.400,-0.250);
\node[lab] at (4.125,-0.525) {$3$};
\node[lab, anchor=east] at (-0.100,-0.525) {down from 2};
\draw[hl cell] (0.000,-1.600) rectangle (0.550,-1.050);
\node[lab] at (0.275,-1.325) {$9$};
\draw[hl cell] (0.550,-1.600) rectangle (1.100,-1.050);
\node[lab] at (0.825,-1.325) {$2$};
\draw[cell frame] (1.100,-1.600) rectangle (1.650,-1.050);
\node[lab] at (1.375,-1.325) {$8$};
\draw[cell frame] (1.650,-1.600) rectangle (2.200,-1.050);
\node[lab] at (1.925,-1.325) {$7$};
\draw[cell frame] (2.200,-1.600) rectangle (2.750,-1.050);
\node[lab] at (2.475,-1.325) {$1$};
\draw[cell frame] (2.750,-1.600) rectangle (3.300,-1.050);
\node[lab] at (3.025,-1.325) {$4$};
\draw[cell frame] (3.300,-1.600) rectangle (3.850,-1.050);
\node[lab] at (3.575,-1.325) {$6$};
\draw[cell frame] (3.850,-1.600) rectangle (4.400,-1.050);
\node[lab] at (4.125,-1.325) {$3$};
\node[lab, anchor=east] at (-0.100,-1.325) {down from 0};
\draw[cell frame] (0.000,-2.400) rectangle (0.550,-1.850);
\node[lab] at (0.275,-2.125) {$9$};
\draw[hl cell] (0.550,-2.400) rectangle (1.100,-1.850);
\node[lab] at (0.825,-2.125) {$7$};
\draw[cell frame] (1.100,-2.400) rectangle (1.650,-1.850);
\node[lab] at (1.375,-2.125) {$8$};
\draw[hl cell] (1.650,-2.400) rectangle (2.200,-1.850);
\node[lab] at (1.925,-2.125) {$2$};
\draw[cell frame] (2.200,-2.400) rectangle (2.750,-1.850);
\node[lab] at (2.475,-2.125) {$1$};
\draw[cell frame] (2.750,-2.400) rectangle (3.300,-1.850);
\node[lab] at (3.025,-2.125) {$4$};
\draw[cell frame] (3.300,-2.400) rectangle (3.850,-1.850);
\node[lab] at (3.575,-2.125) {$6$};
\draw[cell frame] (3.850,-2.400) rectangle (4.400,-1.850);
\node[lab] at (4.125,-2.125) {$3$};
\node[lab, anchor=east] at (-0.100,-2.125) {down from 0};
\draw[cell frame] (0.000,-3.200) rectangle (0.550,-2.650);
\node[lab] at (0.275,-2.925) {$9$};
\draw[cell frame] (0.550,-3.200) rectangle (1.100,-2.650);
\node[lab] at (0.825,-2.925) {$7$};
\draw[cell frame] (1.100,-3.200) rectangle (1.650,-2.650);
\node[lab] at (1.375,-2.925) {$8$};
\draw[hl cell] (1.650,-3.200) rectangle (2.200,-2.650);
\node[lab] at (1.925,-2.925) {$3$};
\draw[cell frame] (2.200,-3.200) rectangle (2.750,-2.650);
\node[lab] at (2.475,-2.925) {$1$};
\draw[cell frame] (2.750,-3.200) rectangle (3.300,-2.650);
\node[lab] at (3.025,-2.925) {$4$};
\draw[cell frame] (3.300,-3.200) rectangle (3.850,-2.650);
\node[lab] at (3.575,-2.925) {$6$};
\draw[hl cell] (3.850,-3.200) rectangle (4.400,-2.650);
\node[lab] at (4.125,-2.925) {$2$};
\node[lab, anchor=east] at (-0.100,-2.925) {down from 0};
\end{tikzpicture}
\end{center}
```

Building a max-heap from $2,9,4,7,1,8,6,3$ by heapifying down at indices $3,2,1,0$. Each row shows one swap (highlighted); nodes near the bottom move little, which is why the total is $O(n)$. The last row is a max-heap.

:::
