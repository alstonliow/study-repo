---
title: "Boyer–Moore Majority Vote"
sources: []
requires: [cs/data-structures/interfaces]
status: draft
---

<!-- Added 2026-11-26 in our own words (owner decision 2026-11-26: new notes for the LeetCode Hot 100 problems without a fitting note); moved out of array-techniques 2026-12-21. No single source; TODO: add a source if one is integrated later. The examples and figures are our own. -->

A value that fills more than half of an array can be found in one pass with a single counter, without a table of counts. The array is a static array (@def-static-array) and the extra space is $O(1)$.

::: {#thm-boyer-moore-majority .theorem name="Boyer–Moore majority vote"}

Scan $A[1..n]$ with a candidate $x$ and a counter $c=0$: at each element $a$, if $c=0$ set $x\gets a$; then increase $c$ if $a=x$ and decrease it otherwise. If some value occurs more than $n/2$ times, it is the final $x$.

:::

::: {.proof}

1. *Pairing.* Each decrement pairs the current element with one earlier copy of $x$ counted in $c$, and the two are different values. Paired elements are never used again.

2. At the end, the unpaired elements are the $c$ copies of the final $x$, and every other element is in a pair of two different values.

3. Let $m$ occur more than $n/2$ times. Each pair contains at most one copy of $m$, so at most $n/2$ copies of $m$ are paired. Hence some copy of $m$ is unpaired, and the unpaired elements are copies of $x$, so $x=m$.

:::

```{=latex}
\begin{algorithm}
\caption{Boyer–Moore majority vote}
\begin{algorithmic}
\INPUT Array $A[1..n]$
\OUTPUT The candidate $x$; it is the majority value if one exists
\STATE $c\gets0$
\FOR{$i=1$ to $n$}
    \IF{$c=0$}
        \STATE $x\gets A[i]$
    \ENDIF
    \IF{$A[i]=x$}
        \STATE $c\gets c+1$
    \ELSE
        \STATE $c\gets c-1$
    \ENDIF
\ENDFOR
\RETURN $x$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-boyer-moore-majority-1 .animation}
The vote on the array of @exm-boyer-moore-majority-seven: the candidate changes once, from $4$ to $1$.
:::

If a majority is not guaranteed, a second pass counts $x$ to check.
