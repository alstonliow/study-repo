---
title: "Closest Pair of Points"
sources: []
requires: [cs/computational-geometry/vector-geometry, cs/sorting/merge-sort]
status: draft
---

<!-- TODO: source. Written 2026-12-30: the standard divide-and-conquer method (the bound of seven neighbours is the one of CLRS 3e section 33.4, which res-clrs does not list), our own words and pseudocode, checked by program. -->

Among $n$ points in the plane, which two are closest? Trying all pairs takes $O(n^2)$ time, about $2\cdot10^{10}$ pairs for $n=2\cdot10^5$. Divide and conquer (@sec-cs-algorithms-divide-and-conquer) takes $O(n\log n)$.

::: {#def-closest-pair .definition name="Closest pair problem"}

Given $n\ge2$ points $p_1,\dots,p_n$ with integer coordinates, find the smallest squared distance $\lvert p_i-p_j\rvert^2$ over $i\ne j$. Two equal points give $0$.

:::

Cut the points by a vertical line into a left and a right half, and solve each half. Let $d$ be the smaller of the two answers, a squared distance. Only a pair with one point on each side can still beat $d$.

Both points of such a pair are less than $\sqrt d$ from the line. Sort these points of the strip by $y$. Points of one half are at least $\sqrt d$ apart, so they cannot crowd together. Hence each point needs a comparison with only the $7$ strip points before it.

```{=latex}
\begin{algorithm}
\caption{Closest pair}
\begin{algorithmic}
\INPUT Array $P[0..n)$ sorted by $x$
\OUTPUT Smallest squared distance
\PROCEDURE{Closest}{$l,r$}
    \IF{$r-l\le3$}
        \STATE $d\gets$ minimum over all pairs of $P[l..r)$
        \STATE sort $P[l..r)$ by $y$
        \RETURN $d$
    \ENDIF
    \STATE $h\gets\lfloor(l+r)/2\rfloor$; $m\gets P[h].x$
    \STATE $d\gets\min($\CALL{Closest}{$l,h$}, \CALL{Closest}{$h,r$}$)$
    \STATE merge $P[l..h)$ and $P[h..r)$ by $y$
    \STATE $T\gets$ empty list
    \FOR{each $p$ in $P[l..r)$, in this order}
        \IF{$(p.x-m)^2<d$}
            \FOR{each $q$ among the last $7$ of $T$}
                \STATE $d\gets\min(d,\ \lvert p-q\rvert^2)$
            \ENDFOR
            \STATE append $p$ to $T$
        \ENDIF
    \ENDFOR
    \RETURN $d$
\ENDPROCEDURE
\RETURN \CALL{Closest}{$0,n$}
\end{algorithmic}
\end{algorithm}
```

Read $m$ before the recursive calls, because they reorder the points. All numbers are integers. With coordinates up to $10^9$ in absolute value a squared distance is at most $8\cdot10^{18}$, so it fits in a signed 64-bit integer. @exm-closest-pair-eight-points runs all calls.

::: {#thm-closest-pair .theorem name="Correctness and cost of Closest"}

Closest$(l,r)$, for $r-l\ge2$, returns the smallest squared distance among the points of $P[l..r)$ and leaves them sorted by $y$. The whole algorithm, the first sort included, takes $O(n\log n)$ time.

:::

::: {.proof}

The idea: a $\sqrt D\times\sqrt D$ square holds at most four points that are pairwise $\sqrt D$ apart.

1. Induction on $r-l$. With at most three points all pairs are tried. Otherwise both halves have at least two points, and by induction $d$ starts as $D$, the best squared distance inside one half.

2. Suppose a pair $p,q$ on different sides has squared distance $\delta<D$, the smallest such. As $m$ lies between $p.x$ and $q.x$, both $(p.x-m)^2$ and $(q.x-m)^2$ are at most $\delta$. So both enter $T$, unless $d$ has already dropped to $\delta$.

3. Say $p$ comes first in $y$ order. The strip points from $p$ to $q$ lie in a rectangle of width $2\sqrt D$ and height $\sqrt D$, with $p$ on its lower edge.

4. In the rectangle, points of the left half of $P$ lie in the left square and points of the right half in the right square. Cut a square into four of side $\sqrt D/2$. Each has diameter less than $\sqrt D$, so it holds at most one point of that half.

5. So the rectangle holds at most $8$ points, $p$ included. Hence $p$ is among the last $7$ of $T$ when $q$ arrives.

6. *Time.* Apart from the recursive calls, one call merges and compares each point with at most $7$ others: $O(r-l)$. So $T(n)=2T(n/2)+O(n)=O(n\log n)$, and the first sort by $x$ costs the same.

:::

::: {#fig-closest-pair-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.1]
\fill[tintA] (-2,0) rectangle (0,2); \fill[tintB] (0,0) rectangle (2,2);
\draw[emph] (-2,0) rectangle (2,2); \draw[hl] (0,-0.4) -- (0,2.4);
\draw[faint,dashed] (-1,0) -- (-1,2); \draw[faint,dashed] (1,0) -- (1,2);
\draw[faint,dashed] (-2,1) -- (2,1);
\node[dot] at (-0.4,0) {}; \node[lab,above left] at (-0.4,0) {$p$};
\node[lab] at (-1,-0.3) {$\sqrt D$}; \node[lab] at (1,-0.3) {$\sqrt D$};
\node[lab,left] at (-2,1) {$\sqrt D$}; \node[lab,above] at (0,2.4) {$x=m$};
\end{tikzpicture}
\end{center}
```

The rectangle above $p$: each of the two squares holds at most four points of its own half, one per small square.

:::
