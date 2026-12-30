---
title: "Mex and Mode Queries"
sources: []
requires: [cs/range-queries/segment-trees]
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

Two sliding or range statistics have no inverse operation, so prefix sums fail: the *mex* (smallest non-negative integer missing) and the *mode* (most frequent value).

::: {#prp-mex-queries .proposition name="Mex by a segment tree"}

Keep $\mathrm{cnt}[v]$, the number of occurrences of value $v$ in the current window. A segment tree over the values $0..n$ stores, per node, the number of values in its range with $\mathrm{cnt}>0$. The mex is the leftmost leaf with $\mathrm{cnt}=0$: at each node go left if the left child's stored count is smaller than its range length, otherwise go right. Adding or removing one element is a point update, so a window slide and its mex cost $O(\log n)$.

:::

```{=latex}
\begin{algorithm}
\caption{Mex by descending the tree}
\begin{algorithmic}
\INPUT Segment tree over the values $0..m$; node $v$ covers $[l,r]$ and stores $s(v)$, the number of values in $[l,r]$ with positive count
\FUNCTION{Mex}{}
    \STATE $v\gets1$; $l\gets0$; $r\gets m$
    \WHILE{$l<r$}
        \IF{$s(2v)<\lfloor(l+r)/2\rfloor-l+1$}
            \STATE go to the left child: $v\gets2v$; $r\gets\lfloor(l+r)/2\rfloor$
        \ELSE
            \STATE go to the right child: $v\gets2v+1$; $l\gets\lfloor(l+r)/2\rfloor+1$
        \ENDIF
    \ENDWHILE
    \RETURN $l$
\ENDFUNCTION
\FUNCTION{Change}{$x,\delta$}
    \STATE $\mathrm{cnt}[x]\gets\mathrm{cnt}[x]+\delta$
    \STATE update the leaf of $x$ to $[\mathrm{cnt}[x]>0]$ and recompute its ancestors
\ENDFUNCTION
\end{algorithmic}
\end{algorithm}
```

::: {#fig-mex-and-mode-queries-1 .animation}
The mex of the sliding window of @exm-mex-and-mode-queries-1: a descent, the slide as two point updates, a second descent.
:::

::: {#prp-mode-queries .proposition name="Mode by counting frequencies of frequencies"}

Keep $\mathrm{cnt}[v]$ and $\mathrm{freq}[k]$, the number of values occurring exactly $k$ times. Adding $x$ moves one unit from $\mathrm{freq}[\mathrm{cnt}[x]]$ to $\mathrm{freq}[\mathrm{cnt}[x]+1]$; the maximum count rises by one when the new count exceeds it. Removing $x$ lowers the maximum count by one exactly when $\mathrm{freq}[\text{max}]$ becomes $0$. So the maximum frequency is maintained in $O(1)$ per step.

:::

```{=latex}
\begin{algorithm}
\caption{Maximum frequency}
\begin{algorithmic}
\INPUT Arrays $\mathrm{cnt}[v]$ and $\mathrm{freq}[k]$ ($k\ge1$), all $0$; the maximum count $m\gets0$
\PROCEDURE{Add}{$x$}
    \STATE $\mathrm{freq}[\mathrm{cnt}[x]]\gets\mathrm{freq}[\mathrm{cnt}[x]]-1$; $\mathrm{cnt}[x]\gets\mathrm{cnt}[x]+1$
    \STATE $\mathrm{freq}[\mathrm{cnt}[x]]\gets\mathrm{freq}[\mathrm{cnt}[x]]+1$
    \IF{$\mathrm{cnt}[x]>m$}
        \STATE $m\gets\mathrm{cnt}[x]$
    \ENDIF
\ENDPROCEDURE
\PROCEDURE{Remove}{$x$}
    \STATE $\mathrm{freq}[\mathrm{cnt}[x]]\gets\mathrm{freq}[\mathrm{cnt}[x]]-1$
    \IF{$\mathrm{cnt}[x]=m$ and $\mathrm{freq}[m]=0$}
        \STATE $m\gets m-1$
    \ENDIF
    \STATE $\mathrm{cnt}[x]\gets\mathrm{cnt}[x]-1$; $\mathrm{freq}[\mathrm{cnt}[x]]\gets\mathrm{freq}[\mathrm{cnt}[x]]+1$
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

::: {#fig-mex-and-mode-queries-2 .animation}
The counts and the frequencies of frequencies in @exm-mex-and-mode-queries-2: four additions and two removals, and the maximum count after each.
:::

If the mode value itself is wanted, keep the values with each count in an ordered set (one set per count), or pair the counts $(\mathrm{cnt}[v],v)$ in a balanced tree; each step then costs $O(\log n)$. For arbitrary ranges instead of sliding windows, answer the queries offline in Mo's order (@thm-mo-order), which reuses the same add and remove steps.
