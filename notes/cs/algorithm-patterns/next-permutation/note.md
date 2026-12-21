---
title: "Next Permutation"
sources: []
requires: [cs/data-structures/interfaces]
status: draft
---

<!-- Added 2026-11-26 in our own words (owner decision 2026-11-26: new notes for the LeetCode Hot 100 problems without a fitting note); moved out of array-techniques 2026-12-21. No single source; TODO: add a source if one is integrated later. The examples and figures are our own. -->

Listing the arrangements of an array in lexicographic order, how do we step from one to the next without generating the rest? The step is a suffix reversal around one swap, and it is the way to enumerate permutations in place.

::: {#prp-next-permutation .proposition name="Next permutation"}

To turn $A[1..n]$ into the next arrangement in lexicographic order: find the largest $i$ with $A[i]<A[i+1]$; if there is none, $A$ is the last arrangement, so reverse it to get the first. Otherwise find the largest $j>i$ with $A[j]>A[i]$, swap $A[i]$ and $A[j]$, and reverse $A[i+1..n]$. This takes $O(n)$ time.

:::

::: {.proof}

1. *The suffix is maximal.* By the choice of $i$, $A[i+1..n]$ is nonincreasing, so it is already the largest arrangement of its elements. The next arrangement must therefore change position $i$, and keep $A[1..i-1]$.

2. *Smallest increase at $i$.* Position $i$ must get the smallest value in the suffix that exceeds $A[i]$. Since the suffix is nonincreasing, that is $A[j]$ for the largest $j$ with $A[j]>A[i]$.

3. *Smallest suffix.* After the swap the suffix is still nonincreasing ($A[j-1]\ge A[j]>A[i]\ge A[j+1]$), so reversing it gives its smallest arrangement.

:::

```{=latex}
\begin{algorithm}
\caption{Next permutation}
\begin{algorithmic}
\INPUT Array $A[1..n]$
\OUTPUT $A$ rearranged into the next arrangement in lexicographic order (the first one if $A$ was the last)
\STATE $i\gets n-1$
\WHILE{$i\ge1$ and $A[i]\ge A[i+1]$}
    \STATE $i\gets i-1$
\ENDWHILE
\IF{$i\ge1$}
    \STATE $j\gets n$
    \WHILE{$A[j]\le A[i]$}
        \STATE $j\gets j-1$
    \ENDWHILE
    \STATE swap $A[i]$ and $A[j]$
\ENDIF
\STATE reverse $A[i+1..n]$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-next-permutation-1 .animation}
The step on the array of @fig-array-techniques-1: find $i$ and $j$, swap, reverse the suffix.
:::

::: {#fig-array-techniques-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.6cm,y=0.6cm]
\foreach \v [count=\i] in {1,3,5,4,2} { \draw[cell frame] (\i-1,0) rectangle (\i,1); \node[lab] at (\i-0.5,0.5) {$\v$}; }
\draw[hl cell] (1,0) rectangle (2,1); \node[lab] at (1.5,0.5) {$3$};
\draw[hl cell] (3,0) rectangle (4,1); \node[lab] at (3.5,0.5) {$4$};
\node[lab,tick] at (1.5,-0.4) {$i$}; \node[lab,tick] at (3.5,-0.4) {$j$};
\draw[->] (5.4,0.5) -- (6.6,0.5);
\begin{scope}[xshift=4.2cm]
\foreach \v [count=\i] in {1,4,5,3,2} { \draw[cell frame] (\i-1,0) rectangle (\i,1); \node[lab] at (\i-0.5,0.5) {$\v$}; }
\end{scope}
\draw[->] (12.4,0.5) -- (13.6,0.5);
\begin{scope}[xshift=8.4cm]
\foreach \v [count=\i] in {1,4,2,3,5} { \draw[cell frame] (\i-1,0) rectangle (\i,1); \node[lab] at (\i-0.5,0.5) {$\v$}; }
\draw[hl] (2,-0.1) rectangle (5,1.1);
\end{scope}
\end{tikzpicture}
\end{center}
```

Next permutation of $13542$: the suffix $542$ is nonincreasing, so $i=2$; the smallest larger value in it is $4$; swap to get $14532$, then reverse the suffix to get $14235$.

:::
