---
title: "Array and Matrix Techniques"
sources: []
requires: [cs/data-structures/interfaces]
status: draft
---

<!-- Added 2026-11-26 in our own words (owner decision 2026-11-26: new notes for the LeetCode Hot 100 problems without a fitting note). No single source; TODO: add a source if one is integrated later. The examples and figures are our own. -->

Short algorithms that work on a static array (@def-static-array) or a matrix in place, with $O(1)$ extra space. Each rests on one invariant.

## Rotation in place

Rotating $A[1..n]$ right by $k$ (with $k$ taken mod $n$) sends $A=XY$, with $|Y|=k$, to $YX$. Since $(X^RY^R)^R=YX$, where $^R$ is reversal, it suffices to reverse the whole array, then its first $k$ entries, then the remaining $n-k$: $O(n)$ time, $O(1)$ space.

```{=latex}
\begin{algorithm}
\caption{Rotate right by $k$ with three reversals}
\begin{algorithmic}
\INPUT Array $A[1..n]$, shift $k$
\OUTPUT $A$ rotated right by $k\bmod n$ places
\STATE $k\gets k\bmod n$
\STATE reverse $A[1..n]$
\STATE reverse $A[1..k]$
\STATE reverse $A[k+1..n]$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-array-techniques-2 .animation}
Rotating the array of @exm-array-techniques-rotate right by three places with three reversals.
:::

## Matrices

- *Rotate a square matrix $90^\circ$ clockwise* in place: transpose it, then reverse each row. Entry $(r,c)$ goes to $(c,r)$ and then to $(c,n+1-r)$, which is where a clockwise turn sends it.
- *Spiral order*: keep the bounds top, bottom, left, right; read the top row, the right column, the bottom row reversed and the left column upwards, shrinking each bound after its side is read, until the bounds cross.
- *Zero the rows and columns of every $0$* in $O(1)$ extra space: record in two flags whether row $1$ and column $1$ contain a $0$, then use row $1$ and column $1$ as the marks for the other columns and rows, and zero row $1$ and column $1$ last.

::: {#prp-staircase-search .proposition name="Search in a sorted matrix"}

If every row and every column of an $m\times n$ matrix $M$ is sorted increasingly, then a value $t$ can be found in $O(m+n)$ time: start at the top-right entry; if it equals $t$, stop; if it is greater, move left; if it is smaller, move down.

:::

::: {.proof}

1. *Invariant.* If $t$ occurs, it occurs in the submatrix of rows $r..m$ and columns $1..c$, where $(r,c)$ is the current position. This holds at the start.

2. If $M[r,c]>t$, every entry of column $c$ below it is larger still, so column $c$ can be dropped. If $M[r,c]<t$, every entry of row $r$ to its left is smaller, so row $r$ can be dropped.

3. Each move drops a row or a column, so there are at most $m+n$ moves.

:::

