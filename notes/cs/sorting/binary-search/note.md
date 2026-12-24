---
title: "Sorted Arrays and Binary Search"
sources: [mit6006-3, mit6006r-3]
requires: [cs/sorting/merge-sort]
status: draft
---

<!-- Added 2026-11-17 from MIT 6.006 (Spring 2020), Lecture 3 and Recitation 3, in our own wording; proofs written out in steps. Algorithms are described in words, not copied code. Split from cs/sorting/comparison-sorting on 2026-11-25 (one algorithm per note, SPEC §8.6). -->

How do we find a key among $n$ sorted items without looking at all of them? Look at the middle item: one look rules out half of the array.

Storing the items of a set (@def-set-interface) in an array *sorted by key* makes `find_min` and `find_max` take $O(1)$ time (first and last slot) and `find` take $O(\log n)$ time by binary search. Inserting into or deleting from a sorted array, however, shifts items and takes $\Theta(n)$ time, and building one requires sorting.

::: {#prp-binary-search .proposition name="Binary search"}

Let $A[0],\dots,A[n-1]$ be sorted increasingly. To find key $k$, compare $k$ with the middle item $A[m]$, $m=\lfloor n/2\rfloor$: stop if equal, otherwise search $A[0..m-1]$ if $k$ is smaller and $A[m+1..n-1]$ if $k$ is larger, and report "absent" on an empty range. This finds $k$ (or correctly reports it absent) using at most $\lfloor\log_2n\rfloor+1$ *probes*, where one probe compares $k$ with one item and learns whether it is smaller, equal or larger.

:::

::: {.proof}

1. *Correctness*, by strong induction on $n$. For $n=0$ the answer "absent" is right. For $n\ge1$, if $k<A[m]$ then $k$ is not at any position $\ge m$ because the array is sorted, so it suffices to search the left part, which is done correctly by induction; the case $k>A[m]$ is symmetric.

2. *Count.* Each probe leaves a range of at most $\lfloor n/2\rfloor$ items. After $j$ probes at most $\lfloor n/2^j\rfloor$ items remain, which is $0$ once $2^j>n$, that is, after $\lfloor\log_2n\rfloor+1$ probes.

:::

```{=latex}
\begin{algorithm}
\caption{Binary search}
\begin{algorithmic}
\INPUT Sorted array $A[0..n-1]$, key $k$
\OUTPUT An index $m$ with $A[m]=k$, or "absent"
\STATE $lo\gets0$; $hi\gets n$ \COMMENT{search $A[lo..hi-1]$}
\WHILE{$lo<hi$}
    \STATE $m\gets lo+\lfloor(hi-lo)/2\rfloor$
    \IF{$k=A[m]$}
        \RETURN $m$
    \ELSIF{$k<A[m]$}
        \STATE $hi\gets m$
    \ELSE
        \STATE $lo\gets m+1$
    \ENDIF
\ENDWHILE
\RETURN "absent"
\end{algorithmic}
\end{algorithm}
```

::: {#fig-binary-search-1 .animation}
Binary search for $11$ in the sorted array of @fig-comparison-sorting-1: the range halves with each probe.
:::

::: {#fig-comparison-sorting-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.000,0.000) rectangle (0.550,0.550);
\node[lab] at (0.275,0.275) {$1$};
\node[lab,tick] at (0.275,-0.180) {0};
\draw[cell frame] (0.550,0.000) rectangle (1.100,0.550);
\node[lab] at (0.825,0.275) {$3$};
\node[lab,tick] at (0.825,-0.180) {1};
\draw[cell frame] (1.100,0.000) rectangle (1.650,0.550);
\node[lab] at (1.375,0.275) {$4$};
\node[lab,tick] at (1.375,-0.180) {2};
\draw[cell frame] (1.650,0.000) rectangle (2.200,0.550);
\node[lab] at (1.925,0.275) {$6$};
\node[lab,tick] at (1.925,-0.180) {3};
\draw[hl cell] (2.200,0.000) rectangle (2.750,0.550);
\node[lab] at (2.475,0.275) {$8$};
\node[lab,tick] at (2.475,-0.180) {4};
\draw[cell frame] (2.750,0.000) rectangle (3.300,0.550);
\node[lab] at (3.025,0.275) {$9$};
\node[lab,tick] at (3.025,-0.180) {5};
\draw[cell frame] (3.300,0.000) rectangle (3.850,0.550);
\node[lab] at (3.575,0.275) {$11$};
\node[lab,tick] at (3.575,-0.180) {6};
\draw[cell frame] (3.850,0.000) rectangle (4.400,0.550);
\node[lab] at (4.125,0.275) {$14$};
\node[lab,tick] at (4.125,-0.180) {7};
\draw[cell frame] (4.400,0.000) rectangle (4.950,0.550);
\node[lab] at (4.675,0.275) {$17$};
\node[lab,tick] at (4.675,-0.180) {8};
\node[lab, anchor=east] at (-0.100,0.275) {step 1};
\draw[cell frame] (0.000,-0.800) rectangle (0.550,-0.250);
\draw[cell frame] (0.550,-0.800) rectangle (1.100,-0.250);
\draw[cell frame] (1.100,-0.800) rectangle (1.650,-0.250);
\draw[cell frame] (1.650,-0.800) rectangle (2.200,-0.250);
\draw[cell frame] (2.200,-0.800) rectangle (2.750,-0.250);
\draw[cell frame] (2.750,-0.800) rectangle (3.300,-0.250);
\node[lab] at (3.025,-0.525) {$9$};
\draw[cell frame] (3.300,-0.800) rectangle (3.850,-0.250);
\node[lab] at (3.575,-0.525) {$11$};
\draw[hl cell] (3.850,-0.800) rectangle (4.400,-0.250);
\node[lab] at (4.125,-0.525) {$14$};
\draw[cell frame] (4.400,-0.800) rectangle (4.950,-0.250);
\node[lab] at (4.675,-0.525) {$17$};
\node[lab, anchor=east] at (-0.100,-0.525) {step 2};
\draw[cell frame] (0.000,-1.600) rectangle (0.550,-1.050);
\draw[cell frame] (0.550,-1.600) rectangle (1.100,-1.050);
\draw[cell frame] (1.100,-1.600) rectangle (1.650,-1.050);
\draw[cell frame] (1.650,-1.600) rectangle (2.200,-1.050);
\draw[cell frame] (2.200,-1.600) rectangle (2.750,-1.050);
\draw[cell frame] (2.750,-1.600) rectangle (3.300,-1.050);
\node[lab] at (3.025,-1.325) {$9$};
\draw[hl cell] (3.300,-1.600) rectangle (3.850,-1.050);
\node[lab] at (3.575,-1.325) {$11$};
\draw[cell frame] (3.850,-1.600) rectangle (4.400,-1.050);
\draw[cell frame] (4.400,-1.600) rectangle (4.950,-1.050);
\node[lab, anchor=east] at (-0.100,-1.325) {step 3};
\end{tikzpicture}
\end{center}
```

Binary search for $11$ in a sorted array. Each step compares $11$ with the middle item of the remaining range (highlighted) and keeps one half, so after $j$ steps at most $n/2^j$ items remain.

:::

## The first position that is large enough

With repeated keys, "an index with $A[m]=k$" may be any of several, and for an absent key we often want to know where it would stand. Both are answered by one question: at which index does the part with $A[i]\ge k$ begin?

::: {#prp-binary-search-first-index .proposition name="First index with $A[i]\\ge k$"}

Let $A[0..n-1]$ be sorted in nondecreasing order. The algorithm below returns the smallest index $i$ with $A[i]\ge k$, or $n$ if there is none, after at most $\lfloor\log_2n\rfloor+1$ probes (none if $n=0$).

:::

```{=latex}
\begin{algorithm}
\caption{First index with $A[i]\ge k$}
\begin{algorithmic}
\INPUT Array $A[0..n-1]$ in nondecreasing order, key $k$
\OUTPUT The smallest $i$ with $A[i]\ge k$, or $n$ if there is none
\STATE $lo\gets0$; $hi\gets n$
\WHILE{$lo<hi$}
    \STATE $m\gets lo+\lfloor(hi-lo)/2\rfloor$
    \IF{$A[m]\ge k$}
        \STATE $hi\gets m$ \COMMENT{$m$ itself may be the answer}
    \ELSE
        \STATE $lo\gets m+1$ \COMMENT{$m$ is too small}
    \ENDIF
\ENDWHILE
\RETURN $lo$
\end{algorithmic}
\end{algorithm}
```

::: {.proof}

1. *Invariant:* every item before position $lo$ is less than $k$, and every item from position $hi$ on is at least $k$. At the start both parts are empty.

2. *Each round keeps it.* If $A[m]\ge k$, all items from $m$ on are at least $k$, because $A$ is sorted. If $A[m]<k$, all items up to $m$ are less than $k$.

3. *End.* Since $lo\le m<hi$, each round shortens the range $hi-lo$, to at most half its length. As in @prp-binary-search it is $0$ after at most $\lfloor\log_2n\rfloor+1$ rounds. Then $lo=hi$, and by the invariant this is the first position with an item at least $k$.

:::

Three questions follow from this one search. Let $f(k)$ be the index it returns.

- $k$ is in the array exactly when $f(k)<n$ and $A[f(k)]=k$.
- For integers, the number of items equal to $k$ is $f(k+1)-f(k)$. If it is positive, they stand at positions $f(k),\dots,f(k+1)-1$.
- $f(k)$ is the number of items less than $k$.

In $A=[1,3,3,3,7]$ we get $f(3)=1$ and $f(4)=4$, so $3$ occurs $4-1=3$ times, at positions $1$ to $3$.

In C++, `std::lower_bound` returns the position $f(k)$ and `std::upper_bound` the first position with $A[i]>k$. Both need a sorted range and return an iterator: subtract `a.begin()` to get the index, and compare with `a.end()` before reading the item.

Two mistakes are common. Mixing the two conventions, such as $hi\gets m-1$ in a loop that searches $A[lo..hi-1]$, skips an item. And $\lfloor(lo+hi)/2\rfloor$ overflows an `int` when $lo+hi\ge2^{31}$, which $lo+\lfloor(hi-lo)/2\rfloor$ avoids.
