---
title: "Longest Increasing Subsequence"
sources: [mit6006-16, mit6006r-16, mit6046r-5]
requires: [cs/algorithm-design/subproblem-design]
status: draft
---

<!-- Added 2026-11-17 from MIT 6.006 (Spring 2020), Lecture 16 and Recitation 16, and (stacking blocks) MIT 6.046 (Spring 2015), Recitation 5, in our own wording; examples our own (checked by computation). Split from cs/algorithm-design/subproblem-design on 2026-11-25, with stacking blocks from cs/algorithm-design/interval-subproblems as a variant (one problem per note, SPEC §8.6; owner decision 2026-11-25). -->

How long is the longest increasing subsequence of a sequence? The natural suffix subproblem does not combine, so we *constrain* it: we ask for the best solution that starts at a given item.

::: {#exm-lis .example name="Longest increasing subsequence"}

Given a sequence $A$, find a longest strictly increasing subsequence. For $5,2,8,6,3,6,9,7$ one answer is $2,3,6,9$, of length $4$.

The natural subproblem "a longest increasing subsequence of $A[i:]$" does not combine well: knowing such a subsequence of $A[i+1:]$ does not tell us whether $A[i]$ can be put in front. So we *constrain* the subproblem to start at $A[i]$.

1. *Subproblems:* $x(i)$, the length of a longest increasing subsequence of $A[i:]$ that *starts with* $A[i]$, for $0\le i<|A|$.
2. *Relation:* guess the second element:
   $$x(i)=\max\bigl(\{1+x(j):i<j<|A|,\ A[j]>A[i]\}\cup\{1\}\bigr),$$
   where $1$ is the case that $A[i]$ is the last element.
3. *Order:* decreasing $i$. 4. *Base:* none needed (the option $1$ covers the end).
5. *Original:* $\max_ix(i)$ (guess the first element), with parent pointers to recover a subsequence.
6. *Time:* $|A|$ subproblems with $O(|A|)$ work each: $O(|A|^2)$.

:::

The relation is right by @prp-dp-relation: an increasing subsequence that starts with $A[i]$ is $A[i]$ alone, or $A[i]$ followed by an increasing subsequence that starts with a larger item further right.

```{=latex}
\begin{algorithm}
\caption{Longest increasing subsequence}
\begin{algorithmic}
\INPUT A sequence $A$ of length $n\ge1$
\OUTPUT The length of a longest increasing subsequence
\FOR{$i=n-1$ down to $0$}
    \STATE $x(i)\gets1$
    \FOR{$j=i+1$ to $n-1$}
        \IF{$A[j]>A[i]$ and $1+x(j)>x(i)$}
            \STATE $x(i)\gets1+x(j)$; $\mathrm{next}(i)\gets j$ \COMMENT{parent pointer}
        \ENDIF
    \ENDFOR
\ENDFOR
\RETURN $\max_ix(i)$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-lis-1 .animation}
The longest increasing subsequence of $5,2,8,6,3,6,9,7$: each entry looks at the later entries that are larger, and the chosen successors are followed from the best start.
:::

::: {#fig-subproblem-design-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.000,0.000) rectangle (0.700,0.700);
\node[lab] at (0.350,0.350) {$5$};
\draw[hl cell] (0.700,0.000) rectangle (1.400,0.700);
\node[lab] at (1.050,0.350) {$2$};
\draw[cell frame] (1.400,0.000) rectangle (2.100,0.700);
\node[lab] at (1.750,0.350) {$8$};
\draw[cell frame] (2.100,0.000) rectangle (2.800,0.700);
\node[lab] at (2.450,0.350) {$6$};
\draw[hl cell] (2.800,0.000) rectangle (3.500,0.700);
\node[lab] at (3.150,0.350) {$3$};
\draw[hl cell] (3.500,0.000) rectangle (4.200,0.700);
\node[lab] at (3.850,0.350) {$6$};
\draw[hl cell] (4.200,0.000) rectangle (4.900,0.700);
\node[lab] at (4.550,0.350) {$9$};
\draw[cell frame] (4.900,0.000) rectangle (5.600,0.700);
\node[lab] at (5.250,0.350) {$7$};
\node[lab, anchor=east] at (-0.100,0.350) {$A$};
\node[lab,tick] at (0.35,-0.3) {3};
\node[lab,tick] at (1.05,-0.3) {4};
\node[lab,tick] at (1.75,-0.3) {2};
\node[lab,tick] at (2.45,-0.3) {2};
\node[lab,tick] at (3.15,-0.3) {3};
\node[lab,tick] at (3.85,-0.3) {2};
\node[lab,tick] at (4.55,-0.3) {1};
\node[lab,tick] at (5.25,-0.3) {1};
\draw[->] (1.05,0.75) to[bend left=35] (3.15,0.75);
\draw[->] (3.15,0.75) to[bend left=35] (3.85,0.75);
\draw[->] (3.85,0.75) to[bend left=35] (4.55,0.75);
\node[lab,tick, anchor=east] at (-0.1,-0.3) {$x(i)$};
\end{tikzpicture}
\end{center}
```

Longest increasing subsequence of $5,2,8,6,3,6,9,7$. Under each item is $x(i)$, the length of a longest increasing subsequence starting there, computed from right to left. The maximum, $4$, is at $2$, and following the choices (arrows) gives $2,3,6,9$.

:::

## Only the last items matter

<!-- Added 2026-12-24 in our own words; not in the 6.006 notes. TODO: add a source if one is integrated later. -->

For $10^5$ items $O(n^2)$ is too slow. Go through the sequence from the left instead. Of two increasing subsequences of the same length, the one with the smaller last item is at least as easy to extend. So for each length only the smallest last item is kept.

::: {#thm-lis-tails .theorem name="Smallest last items"}

For the items read so far let $T(\ell)$ be the smallest last item of an increasing subsequence of length $\ell$, for every length $\ell$ that occurs. Then $T(1)<T(2)<\cdots$. When a new item $a$ is read, let $\ell^*$ be the least $\ell$ with $T(\ell)\ge a$, or a new length after the last one if there is none. Setting $T(\ell^*)\gets a$ is the only change needed. So the length of a longest increasing subsequence is found in $O(n\log n)$ time.

:::

::: {.proof}

1. *$T$ increases.* Take an increasing subsequence of length $\ell+1$ that ends in $T(\ell+1)$. Without its last item it has length $\ell$ and ends in a smaller item. So $T(\ell)<T(\ell+1)$.

2. *Which lengths can end in $a$.* An increasing subsequence of length $\ell\ge2$ can end in $a$ exactly when one of length $\ell-1$ ends in an item below $a$, that is, when $T(\ell-1)<a$. By step 1 these are the lengths $\ell\le\ell^*$ (length $1$ is always possible).

3. *What changes.* For $\ell<\ell^*$ the value $T(\ell)$ is already below $a$ and stays. For $\ell=\ell^*$ the old value was at least $a$ or did not exist, so $T(\ell^*)$ becomes $a$. Longer subsequences cannot end in $a$.

4. *Time.* $T$ is sorted, so $\ell^*$ is found by binary search (@sec-cs-sorting-binary-search) in $O(\log n)$.

:::

```{=latex}
\begin{algorithm}
\caption{Length of a longest increasing subsequence}
\begin{algorithmic}
\INPUT A sequence $A$ of length $n$
\OUTPUT The length of a longest increasing subsequence
\STATE $T\gets$ an empty array
\FOR{$i=0$ to $n-1$}
    \STATE $\ell^*\gets$ the least $\ell$ with $T(\ell)\ge A[i]$, or $|T|+1$ if there is none
    \STATE $T(\ell^*)\gets A[i]$ \COMMENT{appends if $\ell^*=|T|+1$}
\ENDFOR
\RETURN $|T|$
\end{algorithmic}
\end{algorithm}
```

For $5,2,8,6,3,6,9,7$ the array $T$ is, item by item,
$$(5),\ (2),\ (2,8),\ (2,6),\ (2,3),\ (2,3,6),\ (2,3,6,9),\ (2,3,6,7),$$
so the length is $4$. In general $T$ is not itself a subsequence: after $2,5,1$ it is $(1,5)$. To recover a subsequence, keep for every entry of $T$ the position of its item. When an item is written to $T(\ell^*)$, store with it the position kept for $T(\ell^*-1)$. At the end walk back along these positions from the item in the last entry of $T$, which need not be the last item read.

In C++ $\ell^*$ is found by `std::lower_bound`. For the longest *non-decreasing* subsequence equal items may follow each other, so look for the least $\ell$ with $T(\ell)>a$: `std::upper_bound`.

The same steps solve a second problem: divide the sequence into as few *non-increasing* subsequences as possible. Think of $T(\ell)$ as the top of pile $\ell$ and put each item on the pile whose top it replaces. No item is larger than the one it covers, so every pile is non-increasing. Fewer piles are impossible, because the items of an increasing subsequence all lie on different piles. With `std::upper_bound` the piles are strictly decreasing.

## Stacking blocks

::: {#exm-stacking-blocks .example name="Stacking blocks"}

Given boxes with dimensions $(\ell_i,w_i,h_i)$, each usable in any rotation and any number of times, build the tallest tower in which every box sits on one whose base is strictly larger in both directions. List each box in its three rotations (taking $\ell\ge w$), sort the $3n$ oriented boxes by base area, and let $x(i)$ be the tallest tower with oriented box $i$ on top: $x(i)=h_i+\max\{x(j):\ell_j>\ell_i,\ w_j>w_i\}$ (or $h_i$ alone). This is a longest path in a DAG, $O(n^2)$ time, like the longest increasing subsequence (@exm-lis).

:::

```{=latex}
\begin{algorithm}
\caption{Stacking blocks}
\begin{algorithmic}
\INPUT Boxes $(\ell_i,w_i,h_i)$, $i=1,\dots,n$
\OUTPUT The height of a tallest tower
\STATE list the $3n$ oriented boxes (each dimension once as the height, base $\ell\ge w$)
\STATE sort them by decreasing base area $\ell w$, as $b_1,\dots,b_{3n}$
\FOR{$i=1$ to $3n$}
    \STATE $x(i)\gets h_i$
    \FOR{$j=1$ to $i-1$}
        \IF{$\ell_j>\ell_i$ and $w_j>w_i$}
            \STATE $x(i)\gets\max\{x(i),\ h_i+x(j)\}$
        \ENDIF
    \ENDFOR
\ENDFOR
\RETURN $\max_ix(i)$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-lis-2 .animation}
Stacking blocks on two boxes in all their rotations, sorted by base area: each oriented box takes the tallest tower it can sit on.
:::

