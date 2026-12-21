---
title: "Smallest Missing Positive"
sources: []
requires: [cs/data-structures/interfaces]
status: draft
---

<!-- Added 2026-11-26 in our own words (owner decision 2026-11-26: new notes for the LeetCode Hot 100 problems without a fitting note); moved out of array-techniques 2026-12-21. No single source; TODO: add a source if one is integrated later. The examples and figures are our own. -->

The smallest positive integer absent from an array of $n$ entries is at most $n+1$, so the array itself can serve as the table of which values are present.

::: {#prp-array-techniques-missing .proposition name="Smallest missing positive"}

The smallest positive integer not in $A[1..n]$ can be found in $O(n)$ time and $O(1)$ extra space.

:::

::: {.proof}

1. The answer lies in $\{1,\dots,n+1\}$, since $n$ entries cannot cover all of $1,\dots,n+1$.

2. *Cyclic placement.* For $i=1,\dots,n$: while $1\le A[i]\le n$ and $A[A[i]]\ne A[i]$, swap $A[i]$ with $A[A[i]]$. Each swap puts one value $v$ at position $v$ for good, so there are at most $n$ swaps in total.

3. Afterwards, every $v\in\{1,\dots,n\}$ present in $A$ is at position $v$. So the answer is the first $i$ with $A[i]\ne i$, or $n+1$ if there is none.

:::

```{=latex}
\begin{algorithm}
\caption{Smallest missing positive}
\begin{algorithmic}
\INPUT Array $A[1..n]$ of integers
\OUTPUT The smallest positive integer not in $A$
\FOR{$i=1$ to $n$}
    \WHILE{$1\le A[i]\le n$ and $A[A[i]]\ne A[i]$}
        \STATE swap $A[i]$ and $A[A[i]]$
    \ENDWHILE
\ENDFOR
\FOR{$i=1$ to $n$}
    \IF{$A[i]\ne i$}
        \RETURN $i$
    \ENDIF
\ENDFOR
\RETURN $n+1$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-smallest-missing-positive-1 .animation}
Cyclic placement on the array of @exm-smallest-missing-positive-six, then the scan for the first misplaced position.
:::
