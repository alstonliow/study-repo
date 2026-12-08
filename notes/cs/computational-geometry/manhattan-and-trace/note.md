---
title: "Manhattan Distance and Segment Traces"
sources: []
requires: [cs/computational-geometry/vector-geometry]
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

Two tricks turn $L^1$ problems on points into easy $L^\infty$ problems, and one traces segments with a sweep.

::: {#prp-manhattan-rotate .proposition name="Rotating the plane"}

For points $P=(x,y)$ and $Q=(x',y')$,
$$|x-x'|+|y-y'|=\max\bigl(|u-u'|,\;|v-v'|\bigr),\qquad u=x+y,\;v=x-y.$$

:::

::: {.proof}

1. For reals $a,b$ we have $|a|+|b|=\max(|a+b|,|a-b|)$: both $|a+b|,|a-b|$ are at most $|a|+|b|$, and one of them equals it, namely $|a+b|$ if $ab\ge0$ and $|a-b|$ otherwise.

2. Apply it with $a=x-x'$ and $b=y-y'$. Then $a+b=u-u'$ and $a-b=v-v'$. $\square$

:::

So the largest Manhattan distance among a point set is $\max(\max u-\min u,\;\max v-\min v)$, found in $O(n)$. For the largest distance from each prefix of points, maintain the running extremes of $u$ and $v$.

For tracing line segments that move or are added one at a time, order events by the sweep coordinate and keep the active segments in an ordered set keyed by height at the current sweep position (`cs/computational-geometry/sweep-line`); the position of a new point is found by searching that set in $O(\log n)$, and neighbours are the only candidates for the next intersection.
