---
title: "Segment Intersection"
sources: [cs97si-9]
requires: [cs/computational-geometry/vector-geometry]
status: draft
---

<!-- Added 2026-11-26 from Stanford CS 97SI (Winter 2011-12), Lecture 9, in our own wording; proofs written out in steps. The special cases and examples are our own. 2026-12-30: signs instead of orientations in the test (overflow); the section on any two of n segments follows the sweep of CLRS 3e section 33.2 in our own words, the tie handling is ours (chapter 33 is not listed in res-clrs, so no source key). -->

Do two segments have a common point, and do any two of $n$ segments meet? Four orientation tests (@def-cross-product-2d) answer the first with no division. A sweep answers the second in $O(n\log n)$.

::: {#def-segment-intersection .definition name="Proper intersection, segment intersection test"}

Segments $AB$ and $CD$ *intersect properly* if they meet in a single point that is interior to both. The *segment intersection test*: let

$$
\begin{aligned}
d_1&=\operatorname{sgn}\operatorname{ccw}(A,B,C),\\
d_2&=\operatorname{sgn}\operatorname{ccw}(A,B,D),\\
d_3&=\operatorname{sgn}\operatorname{ccw}(C,D,A),\\
d_4&=\operatorname{sgn}\operatorname{ccw}(C,D,B),
\end{aligned}
$$

where the sign $\operatorname{sgn}$ is $-1$, $0$ or $1$.

Report a proper intersection when $d_1d_2<0$ and $d_3d_4<0$. Otherwise, if some $d_i=0$, check whether the corresponding point lies on the other segment (for $d_1=0$: whether $C$ lies on $AB$); report an intersection if one does.

:::

```{=latex}
\begin{algorithm}
\caption{Segment intersection test}
\begin{algorithmic}
\INPUT Points $A,B,C,D$ with integer coordinates
\OUTPUT Whether the closed segments $AB$ and $CD$ share a point
\STATE $d_1\gets\operatorname{sgn}\operatorname{ccw}(A,B,C)$
\STATE $d_2\gets\operatorname{sgn}\operatorname{ccw}(A,B,D)$
\STATE $d_3\gets\operatorname{sgn}\operatorname{ccw}(C,D,A)$
\STATE $d_4\gets\operatorname{sgn}\operatorname{ccw}(C,D,B)$
\IF{$d_1d_2<0$ \AND $d_3d_4<0$}
    \RETURN true \COMMENT{proper crossing}
\ENDIF
\IF{($d_1=0$ \AND $C\in AB$) \OR ($d_2=0$ \AND $D\in AB$)}
    \RETURN true \COMMENT{touching or overlapping}
\ENDIF
\IF{($d_3=0$ \AND $A\in CD$) \OR ($d_4=0$ \AND $B\in CD$)}
    \RETURN true
\ENDIF
\RETURN false
\end{algorithmic}
\end{algorithm}
```

Keep only the signs: with coordinates up to $10^9$ in absolute value an orientation reaches $8\cdot10^{18}$, and the product of two of them overflows 64 bits.

A point $P$ collinear with $AB$ lies on $AB$ exactly when $\min(A_x,B_x)\le P_x\le\max(A_x,B_x)$ and the same holds for $y$.

::: {#thm-segment-intersection .theorem name="Correctness of the test"}

The segment intersection test reports an intersection if and only if the closed segments $AB$ and $CD$ have a common point, and it reports a proper intersection exactly in the case $d_1d_2<0$, $d_3d_4<0$. It uses $O(1)$ integer operations.

:::

::: {.proof}

1. *Proper case.* $d_1d_2<0$ means $C$ and $D$ lie strictly on opposite sides of the line $AB$, so the segment $CD$ crosses that line in a single point $X$ interior to $CD$. Likewise $d_3d_4<0$ means $AB$ crosses the line $CD$ in a single point $Y$ interior to $AB$. Both $X$ and $Y$ are the unique common point of the two lines (they are not parallel, since $C,D$ are on opposite sides of $AB$), so $X=Y$ is interior to both segments.

2. *Conversely*, suppose the segments meet in a single point $X$ interior to both. Then the two lines differ, so $X$ is their only common point. An endpoint of one segment is not $X$, so it is not on the other line. Since $X$ lies between the endpoints of each segment, these lie strictly on opposite sides of the other line, so $d_1d_2<0$ and $d_3d_4<0$.

3. *No zero, not both products negative.* If all $d_i\ne0$ and, say, $d_1d_2>0$, then $C$ and $D$ lie strictly on the same side of the line $AB$, so $CD$ does not even meet that line, and the segments are disjoint. The case $d_3d_4>0$ is symmetric.

4. *Some $d_i=0$.* If the segments share a point and are not in the proper case, that point is an endpoint of one segment lying on the other (or the segments overlap along a line, when again some endpoint lies on the other segment). That endpoint is collinear with the other segment, so its $d_i$ is $0$ and the bounding-box check finds it. Conversely, a check that succeeds exhibits a common point.

5. Each $d_i$ is two products and a subtraction, and the box checks are comparisons.

:::

::: {#exm-segment-intersection-1 .example name="Three cases"}

1. $A=(0,0)$, $B=(4,2)$, $C=(1,3)$, $D=(3,-1)$: the four orientations are $10,-10,-10,10$, a proper crossing (at $(2,1)$).
2. $A=(0,0)$, $B=(2,2)$, $C=(3,3)$, $D=(5,5)$: all four $d_i$ are $0$; no endpoint lies in the other segment's box, so the collinear segments are disjoint.
3. $A=(0,0)$, $B=(4,0)$, $C=(2,0)$, $D=(2,3)$: $d_1=0$ and $C$ lies on $AB$, so the segments touch at $C$ without crossing properly.

:::

::: {#fig-segment-intersection-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.62]
\begin{scope}
\draw[emph] (0,0) node[dot]{} node[lab,below left]{$A$} -- (4,2) node[dot]{} node[lab,right]{$B$};
\draw[emph] (1,3) node[dot]{} node[lab,above]{$C$} -- (3,-1) node[dot]{} node[lab,below]{$D$};
\node[hl dot] at (2,1) {};
\node[lab,note] at (2,-2.2) {proper};
\end{scope}
\begin{scope}[xshift=6.5cm]
\draw[emph] (0,0) node[dot]{} node[lab,below left]{$A$} -- (2,2) node[dot]{} node[lab,left]{$B$};
\draw[emph] (3,3) node[dot]{} node[lab,right]{$C$} -- (5,5) node[dot]{} node[lab,right]{$D$};
\draw[faint,dashed] (2,2) -- (3,3);
\node[lab,note] at (2.5,-2.2) {collinear, disjoint};
\end{scope}
\begin{scope}[xshift=14cm]
\draw[emph] (0,0) node[dot]{} node[lab,below left]{$A$} -- (4,0) node[dot]{} node[lab,below right]{$B$};
\draw[emph] (2,3) node[dot]{} node[lab,above]{$D$} -- (2,0);
\node[hl dot] at (2,0) {}; \node[lab,below] at (2,0) {$C$};
\node[lab,note] at (2,-2.2) {touching};
\end{scope}
\end{tikzpicture}
\end{center}
```

The three cases of @exm-segment-intersection-1. Only the first passes the sign test; the other two are settled by the collinear checks.

:::

Most wrong answers come from degenerate cases: overlapping collinear segments, a segment of length zero, touching endpoints. Check first whether touching counts in the problem at hand.

## Do any two of n segments meet?

Testing all pairs costs $O(n^2)$. Instead, move a vertical line from left to right (a sweep, @sec-cs-computational-geometry-sweep-line). Keep the segments it cuts in an ordered set, from bottom to top. Two segments that meet become neighbours in this order no later than at their meeting point, so only neighbours need the test.

Order all points by $(x,y)$, and call the smaller end of a segment its left end. This is the order of $x+\varepsilon y$ for a tiny $\varepsilon>0$. That shear changes no orientation and leaves no segment vertical.

To compare two segments that the line cuts, look at the left end that comes later. Say $a$ starts no later than $b$. Then $b$ is above $a$ if $\operatorname{ccw}$ of the left end of $a$, the right end of $a$ and the left end of $b$, in this order, is positive, and below if it is negative. If it is $0$, the left end of $b$ lies on $a$, and the set treats the two as equal.

```{=latex}
\begin{algorithm}
\caption{Do any two segments meet?}
\begin{algorithmic}
\INPUT $n$ segments with integer endpoints
\OUTPUT Whether two of them share a point
\STATE sort the $2n$ ends by $(x,y)$, left ends first at a point
\STATE $T\gets$ empty ordered set of segments, bottom to top
\FOR{each end $p$, of segment $s$, in this order}
    \IF{$p$ is the left end of $s$}
        \IF{$T$ has a segment equal to $s$}
            \RETURN true
        \ENDIF
        \STATE insert $s$ into $T$
        \IF{$s$ meets its predecessor or successor}
            \RETURN true
        \ENDIF
    \ELSE
        \STATE $a,b\gets$ predecessor and successor of $s$ in $T$
        \IF{$a$ and $b$ exist and they meet}
            \RETURN true
        \ENDIF
        \STATE erase $s$ from $T$
    \ENDIF
\ENDFOR
\RETURN false
\end{algorithmic}
\end{algorithm}
```

"Meet" is the segment intersection test. In C++, $T$ is a `std::set` whose comparator is the rule above: `insert` fails exactly on an equal segment. Store the returned iterator of each segment, so that erasing compares nothing. @exm-segment-intersection-sweep traces a run.

::: {#thm-any-segments-intersect .theorem name="Correctness of the sweep"}

The sweep returns true if and only if two of the $n$ closed segments share a point. It takes $O(n\log n)$ time.

:::

::: {.proof}

The idea: the first meeting point cannot be passed without its segments being tested.

1. *True is right.* Either the test succeeded, or the comparison gave $0$: then the later left end lies on the older segment, which has not ended yet.

2. Suppose some two segments meet, and let $q$ be the first such point in $(x,y)$ order. Before $q$ no two segments meet, so two segments in $T$ never swap their vertical order and all comparisons are consistent.

3. *Two segments through $q$ start before $q$.* Just before the ends at $q$ are processed, the segments of $T$ through $q$ are consecutive, since every other one passes strictly above or below $q$. So some two of them, $a$ and $b$, are neighbours. They became neighbours earlier, by inserting one of them or by erasing a segment between them, and both events test the pair. So the sweep has already returned true.

4. *Otherwise* at most one segment through $q$ starts before $q$, and some segment starts at $q$. Consider the first moment when a segment $u$ starting at $q$ is inserted while $T$ holds another segment $v$ through $q$. Every other segment of $T$ passes above or below $q$, so it compares with $u$ as with $v$. Hence the search for the place of $u$ reaches $v$ and finds the two equal.

5. *Time.* Sorting is $O(n\log n)$. Each of the $2n$ ends costs $O(\log n)$ for the set and at most two tests of $O(1)$.

:::
