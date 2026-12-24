---
title: "Tuple Sort and Radix Sort"
sources: [mit6006-5, mit6006r-5, clrs3e-8]
requires: [cs/sorting/counting-sort]
status: draft
---

<!-- Added 2026-11-17 from MIT 6.006 (Spring 2020), Lecture 5 and Recitation 5, in our own wording; proofs written out in steps. Split from cs/sorting/linear-sorting on 2026-11-25 (one algorithm per note, SPEC §8.6). -->

Counting sort (@prp-counting-sort) is fast only when the key range $u$ is $O(n)$. Splitting large keys into digits and sorting digit by digit, stably, removes this limit.

::: {#lem-tuple-sort .lemma name="Tuple sort"}

Let each key be a tuple $(k_1,\dots,k_c)$, ordered lexicographically ($k_1$ most significant). Sorting the items by $k_c$, then by $k_{c-1}$, …, then by $k_1$, each time with a *stable* sort, sorts them lexicographically.

:::

::: {.proof}

1. Claim: after the passes on $k_c,k_{c-1},\dots,k_j$, the items are sorted lexicographically by $(k_j,\dots,k_c)$. We prove it by induction on the number of passes.

2. After the first pass the items are sorted by $k_c$.

3. Suppose after the pass on $k_{j+1}$ they are sorted by $(k_{j+1},\dots,k_c)$, and consider the stable pass on $k_j$. Take two items $x$ and $y$ with $(x_j,\dots,x_c)<(y_j,\dots,y_c)$ lexicographically. If $x_j<y_j$, the pass puts $x$ first. If $x_j=y_j$, then $(x_{j+1},\dots,x_c)<(y_{j+1},\dots,y_c)$, so $x$ was before $y$ before the pass, and stability keeps it there.

4. After the pass on $k_1$ the items are sorted by the whole tuple.

:::

```{=latex}
\begin{algorithm}
\caption{Tuple sort}
\begin{algorithmic}
\INPUT Items with keys $(k_1,\dots,k_c)$; a stable sort
\OUTPUT The items in lexicographic order of key
\FOR{$j=c$ down to $1$}
    \STATE sort the items stably by $k_j$
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

::: {#fig-radix-sort-1 .animation}
Tuple sort of the keys of @fig-linear-sorting-2: a stable sort by the last digit, then by the first.
:::

The order matters: sorting from the most significant entry first would let the later passes destroy the earlier order.

::: {#def-radix-sort .definition name="Radix sort"}

*Radix sort* of items with integer keys in $\{0,\dots,u-1\}$: let $b=\max\{n,2\}$, write each key in base $b$ as a $c$-digit number with $c=\lceil\log_bu\rceil$ (at least $1$), and tuple-sort the digit tuples using counting sort for each digit.

:::

```{=latex}
\begin{algorithm}
\caption{Radix sort}
\begin{algorithmic}
\INPUT Items $A[0..n-1]$ with integer keys in $\{0,\dots,u-1\}$
\OUTPUT The items sorted by key, stably
\STATE $b\gets\max\{n,2\}$; $c\gets\max\{1,\lceil\log_bu\rceil\}$
\FOR{each item $x$}
    \STATE write $x.\mathrm{key}$ in base $b$ as digits $(k_1,\dots,k_c)$, $k_1$ most significant
\ENDFOR
\FOR{$j=c$ down to $1$}
    \STATE counting sort the items by digit $k_j$ \COMMENT{keys in $\{0,\dots,b-1\}$}
\ENDFOR
\RETURN the items
\end{algorithmic}
\end{algorithm}
```

::: {#fig-radix-sort-2 .animation}
Radix sort of @exm-radix-three-digit: a stable bucket sort on each decimal digit, last to first.
:::

Radix sort on seven three-digit numbers and the choice of the digit size are worked in @exm-radix-three-digit and @exm-radix-digit-size.

::: {#thm-radix-sort .theorem name="Radix sort"}

Radix sort sorts $n$ items with keys in $\{0,\dots,u-1\}$, stably, in $O\bigl(n\,(1+\log_nu)\bigr)$ time for $n\ge2$. In particular, if $u\le n^c$ for a constant $c$, it runs in $O(n)$ time.

:::

::: {.proof}

1. *Order.* This follows from @lem-tuple-sort, since counting sort is stable (@prp-counting-sort) and the lexicographic order of the base-$b$ digit tuples is the order of the keys.

2. *Stability.* Two items with equal keys have equal digits, so they tie in every pass. Each pass is stable and keeps them in the order in which it receives them, so they end in their input order.

3. *Time.* Computing the digits takes $O(c)$ arithmetic operations per key. For $n\ge2$ the base is $n$, so each of the $c$ passes is a counting sort with $n$ items and digit range $n$, costing $\Theta(n+n)=\Theta(n)$.

4. The total is $O(cn)$ with $c=O(1+\log_nu)$.

:::

::: {#fig-linear-sorting-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.000,0.000) rectangle (0.550,0.550);
\node[lab] at (0.275,0.275) {$32$};
\draw[cell frame] (0.550,0.000) rectangle (1.100,0.550);
\node[lab] at (0.825,0.275) {$03$};
\draw[cell frame] (1.100,0.000) rectangle (1.650,0.550);
\node[lab] at (1.375,0.275) {$44$};
\draw[cell frame] (1.650,0.000) rectangle (2.200,0.550);
\node[lab] at (1.925,0.275) {$42$};
\draw[cell frame] (2.200,0.000) rectangle (2.750,0.550);
\node[lab] at (2.475,0.275) {$22$};
\node[lab, anchor=east] at (-0.100,0.275) {base $5$};
\draw[cell frame] (0.000,-0.800) rectangle (0.550,-0.250);
\node[lab] at (0.275,-0.525) {$32$};
\draw[cell frame] (0.550,-0.800) rectangle (1.100,-0.250);
\node[lab] at (0.825,-0.525) {$42$};
\draw[cell frame] (1.100,-0.800) rectangle (1.650,-0.250);
\node[lab] at (1.375,-0.525) {$22$};
\draw[cell frame] (1.650,-0.800) rectangle (2.200,-0.250);
\node[lab] at (1.925,-0.525) {$03$};
\draw[cell frame] (2.200,-0.800) rectangle (2.750,-0.250);
\node[lab] at (2.475,-0.525) {$44$};
\node[lab, anchor=east] at (-0.100,-0.525) {by last digit};
\draw[cell frame] (0.000,-1.600) rectangle (0.550,-1.050);
\node[lab] at (0.275,-1.325) {$03$};
\draw[cell frame] (0.550,-1.600) rectangle (1.100,-1.050);
\node[lab] at (0.825,-1.325) {$22$};
\draw[cell frame] (1.100,-1.600) rectangle (1.650,-1.050);
\node[lab] at (1.375,-1.325) {$32$};
\draw[cell frame] (1.650,-1.600) rectangle (2.200,-1.050);
\node[lab] at (1.925,-1.325) {$42$};
\draw[cell frame] (2.200,-1.600) rectangle (2.750,-1.050);
\node[lab] at (2.475,-1.325) {$44$};
\node[lab, anchor=east] at (-0.100,-1.325) {by first digit};
\draw[cell frame] (0.000,-2.400) rectangle (0.550,-1.850);
\node[lab] at (0.275,-2.125) {$3$};
\draw[cell frame] (0.550,-2.400) rectangle (1.100,-1.850);
\node[lab] at (0.825,-2.125) {$12$};
\draw[cell frame] (1.100,-2.400) rectangle (1.650,-1.850);
\node[lab] at (1.375,-2.125) {$17$};
\draw[cell frame] (1.650,-2.400) rectangle (2.200,-1.850);
\node[lab] at (1.925,-2.125) {$22$};
\draw[cell frame] (2.200,-2.400) rectangle (2.750,-1.850);
\node[lab] at (2.475,-2.125) {$24$};
\node[lab, anchor=east] at (-0.100,-2.125) {keys};
\end{tikzpicture}
\end{center}
```

Radix sort of $17,3,24,22,12$ with base $n=5$: write the keys as two base-$5$ digits, sort stably by the last digit, then by the first. The digit pairs $42$ and $44$ tie on the first digit; the second pass is stable, so it keeps $42$ before $44$, as the first pass left them.

:::

For example, with $n=5$ the keys $17,3,24,22,12$ become the base-$5$ pairs $32,03,44,42,22$; sorting by the last digit gives $32,42,22,03,44$, and then by the first digit $03,22,32,42,44$, that is $3,12,17,22,24$.

| algorithm | time | in place | stable | note |
|---|---|---|---|---|
| insertion sort | $n^2$ | yes | yes | $O(nk)$ if items are at most $k$ places off |
| selection sort | $n^2$ | yes | no | $O(n)$ swaps |
| merge sort | $n\log n$ | no | yes | optimal comparison sort |
| counting sort | $n+u$ | no | yes | $O(n)$ when $u=O(n)$ |
| radix sort | $n+n\log_nu$ | no | yes | $O(n)$ when $u=O(n^c)$ |
