---
title: "Minimum and Maximum"
sources: [clrs3e-9.1]
requires: [cs/sorting/comparison-lower-bounds]
aliases: [cs/sorting/minimum-and-maximum]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-09 after CLRS 3e, Section 9.1, in our own words; proofs written out in steps. -->

How many comparisons does it take to find the smallest of $n$ elements? Scanning once gives an upper bound; a tournament argument shows that nothing can do better. Finding the smallest and the largest together shows that two independent scans are not optimal.

::: {#def-linear-scan-minimum .definition name="Scan for the minimum"}

Keep the smallest element seen so far: start with the first element, compare each later element with it, and replace it whenever the later element is smaller. The maximum is found the same way with the opposite comparison.

:::

The scan uses $n-1$ comparisons, one for each element after the first.

::: {#thm-minimum-lower-bound .theorem name="The minimum needs $n-1$ comparisons"}

Every algorithm that finds the minimum of $n$ distinct elements by comparing pairs makes at least $n-1$ comparisons, so the scan of @def-linear-scan-minimum is optimal.

:::

::: {.proof}

1. View the algorithm as a tournament: a comparison is a match, and the smaller element wins.

2. The element the algorithm outputs must be known to be smaller than every other element. An element that never lost a match could still be smaller than the output, so the algorithm cannot rule it out. Hence every element except the output loses at least one match.

3. A match has exactly one loser, so the number of matches is at least the number of losers, which is at least $n-1$.

:::

## Minimum and maximum together

Running two scans costs $(n-1)+(n-1)=2n-2$ comparisons. Processing the elements in pairs saves a quarter of them.

::: {#prp-simultaneous-min-max .proposition name="Minimum and maximum in $3\lfloor n/2\rfloor$ comparisons"}

Both the minimum and the maximum of $n$ elements can be found with at most $3\lfloor n/2\rfloor$ comparisons: keep the current minimum $m$ and maximum $M$, and for each pair of new elements

1. compare the two elements with each other;
2. compare the smaller with $m$ and the larger with $M$, updating $m$ and $M$ if needed.

Initialise $m=M$ to the first element if $n$ is odd; if $n$ is even, compare the first two elements and let $m$ be the smaller, $M$ the larger.

:::

::: {.proof}

1. A pair costs $3$ comparisons and handles $2$ elements. Only the smaller of the pair can be a new minimum and only the larger a new maximum, so the two later comparisons suffice.

2. If $n$ is odd, the first element costs nothing and the remaining $n-1$ elements form $\tfrac{n-1}2=\lfloor n/2\rfloor$ pairs, costing $3\lfloor n/2\rfloor$ in all.

3. If $n$ is even, the initialisation costs $1$ comparison and the remaining $n-2$ elements form $\tfrac{n-2}2$ pairs:
$$1+3\cdot\frac{n-2}2=\frac{3n}2-2\le3\Bigl\lfloor\frac n2\Bigr\rfloor.$$

:::

```{=latex}
\begin{algorithm}
\caption{Minimum and maximum in pairs}
\begin{algorithmic}
\INPUT Array $A[1..n]$
\OUTPUT The minimum $m$ and the maximum $M$
\IF{$n$ is odd}
    \STATE $m\gets A[1]$; $M\gets A[1]$; $i\gets2$
\ELSE
    \STATE $m\gets\min(A[1],A[2])$; $M\gets\max(A[1],A[2])$; $i\gets3$ \COMMENT{one comparison}
\ENDIF
\WHILE{$i<n$}
    \STATE $x\gets\min(A[i],A[i+1])$; $y\gets\max(A[i],A[i+1])$ \COMMENT{one comparison}
    \IF{$x<m$}
        \STATE $m\gets x$
    \ENDIF
    \IF{$y>M$}
        \STATE $M\gets y$
    \ENDIF
    \STATE $i\gets i+2$
\ENDWHILE
\RETURN $(m,M)$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-minimum-and-maximum-1 .animation}
The pair method on the seven numbers of @exm-min-max-seven, counting every comparison.
:::

A count for seven elements is worked in @exm-min-max-seven. The pair method is optimal: the matching lower bound $\lceil3n/2\rceil-2$ comes from an adversary argument that counts how many elements can still be the minimum or the maximum, and the pair method uses exactly that many comparisons (for odd $n$, $3\lfloor n/2\rfloor=\lceil3n/2\rceil-2$).
