---
title: "Convex Hull by Divide and Conquer"
sources: [mit6046-2, mit6046r-1]
requires: [cs/algorithms/divide-and-conquer, cs/computational-geometry/vector-geometry]
aliases: [cs/algorithm-topics/convex-hull]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.046 (Spring 2015), Lecture 2 and Recitation 1, in our own wording; proofs written out in steps. 2026-12-25: merge order repaired, the tangent proof rewritten with our own invariant, cross-product test, base case and input assumptions added. Split from cs/algorithms/divide-and-conquer on 2026-11-25 (one algorithm per note, SPEC §8.6). -->

Which of $n$ points in the plane are the corners of the smallest convex region containing them all? Divide and conquer (@sec-cs-algorithms-divide-and-conquer) answers in $O(n\log n)$: solve the left half and the right half, then join the two answers by two segments.

::: {#def-convex-hull .definition name="Convex hull"}

The *convex hull* $\mathrm{CH}(S)$ of a finite set $S$ of points in the plane is the smallest convex polygon containing $S$. We represent it by the cyclic list of its corner points in clockwise order, so the next entry of the list is the clockwise neighbour.

:::

We assume that no two points share an $x$-coordinate and that no three are collinear. Real input can break both. Equal $x$-coordinates are repaired by ordering points by $(x,y)$ wherever "left" or "right" is meant: this is the order of $x+\varepsilon y$ for a tiny $\varepsilon>0$, and that shear changes no cross product. Collinear points need further tie rules in the merge; for such input use Andrew's monotone chain (@sec-cs-computational-geometry-graham-scan).

Brute force tests every segment between two points: it is a hull edge exactly when all other points lie on one side of it, $O(n^3)$ time.

::: {#def-hull-divide-conquer .definition name="Divide-and-conquer hull"}

Sort the points by $x$-coordinate once. To find the hull of a set, split it at the median $x$-coordinate into a left half $A$ and a right half $B$, compute $\mathrm{CH}(A)$ and $\mathrm{CH}(B)$ recursively, and merge: find the *upper tangent* $(a_i,b_j)$ and the *lower tangent* $(a_k,b_m)$, the two segments joining the hulls that have all points below, respectively above, them. Clockwise, the merged hull goes along the upper tangent from $a_i$ to $b_j$, along $\mathrm{CH}(B)$ to $b_m$, back along the lower tangent to $a_k$, and along $\mathrm{CH}(A)$ to $a_i$.

:::

```{=latex}
\begin{algorithm}
\caption{Divide-and-conquer convex hull}
\begin{algorithmic}
\INPUT Points $S$ sorted by $x$-coordinate
\OUTPUT $\mathrm{CH}(S)$, corners in clockwise order
\IF{$|S|\le2$}
    \RETURN $S$
\ENDIF
\IF{$S=(p,q,r)$ has three points}
    \IF{$(q-p)\times(r-p)<0$}
        \RETURN $(p,q,r)$ \COMMENT{already clockwise}
    \ENDIF
    \RETURN $(p,r,q)$
\ENDIF
\STATE split $S$ at the median $x$-coordinate into $A$ (left) and $B$ (right)
\STATE $\mathrm{CH}(A)\gets$ hull of $A$; $\mathrm{CH}(B)\gets$ hull of $B$ \COMMENT{recursively}
\STATE $(a_i,b_j)\gets$ upper tangent; $(a_k,b_m)\gets$ lower tangent
\RETURN $\mathrm{CH}(A)$ clockwise from $a_k$ to $a_i$, then $\mathrm{CH}(B)$ clockwise from $b_j$ to $b_m$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-divide-and-conquer-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[faint] (0,0) -- (1.6,0.6) -- (2.2,2.4) -- (0.5,3) -- cycle;
\draw[faint] (3.2,1.2) -- (3.4,0.2) -- (5.4,1.0) -- (4.6,3.2) -- (3.8,2.6) -- cycle;
\draw[emph] (0,0) -- (3.4,0.2) -- (5.4,1.0) -- (4.6,3.2) -- (0.5,3) -- cycle;
\draw[hl] (0,0) -- (3.4,0.2);
\draw[hl] (4.6,3.2) -- (0.5,3);
\fill (0,0) circle[pt];
\fill (1,2) circle[pt];
\fill (0.5,3) circle[pt];
\fill (1.6,0.6) circle[pt];
\fill (2.2,2.4) circle[pt];
\fill (1.4,1.4) circle[pt];
\fill (3.4,0.2) circle[pt];
\fill (4.6,3.2) circle[pt];
\fill (5.4,1.0) circle[pt];
\fill (3.8,2.6) circle[pt];
\fill (4.4,1.6) circle[pt];
\fill (3.2,1.2) circle[pt];
\draw[faint, dashed] (2.7,-0.4) -- (2.7,3.6);
\node[lab] at (1,-0.6) {$A$}; \node[lab] at (4.4,-0.6) {$B$};
\end{tikzpicture}
\end{center}
```

Merging two convex hulls (thin) across the dividing line. The upper and lower tangents (highlighted) join them; clockwise, the merged hull (bold) runs along the left hull from the lower tangent to the upper one, crosses, and runs along the right hull from the upper tangent to the lower one.

:::

::: {#prp-two-finger-tangent .proposition name="Finding the upper tangent in linear time"}

Start with $a$ the rightmost point of $A$ and $b$ the leftmost point of $B$. While the clockwise neighbour of $b$, or the counter-clockwise neighbour of $a$, lies above the line $ab$, move that finger to it. The final $(a,b)$ is the upper tangent, found in $O(|A|+|B|)$ time.

:::

Since $a$ is left of $b$, a point $c$ lies above the line $ab$ exactly when $(b-a)\times(c-a)>0$ (@def-cross-product-2d). With integer coordinates the test is exact; computing where $ab$ crosses the dividing line would need division.

::: {.proof}

The idea: each finger only climbs the top side of its hull, and the corner it has just left stays below the line.

1. Call the boundary of a hull, walked clockwise from its leftmost to its rightmost point, its *upper chain*. A convex polygon lies on or below the line of every upper-chain edge.

2. *Invariant.* $b$ is on the upper chain of $B$, and the chain vertex $b^-$ before it, if there is one, is below the line $ab$. Likewise $a$ is on the upper chain of $A$, and the vertex $a^-$ to its right, if there is one, is below $ab$. At the start neither $b^-$ nor $a^-$ exists.

3. *$b$ stays on the chain.* A move leaves the chain only if $b$ is the rightmost (and not the leftmost) point of $B$; its clockwise neighbour $c$ is then left of $b$ and, by step 1, on or below the line $b^-b$. Left of $b$ that line runs below $ab$, because $b^-$ is below $ab$. So $c$ is not above $ab$, and $b$ does not move. The same holds for $a$, mirrored.

4. *A move keeps the invariant.* Let $b$ move to $c$, the next chain vertex. As $c$ is above $ab$, the line $ac$ is above the line $ab$ everywhere right of $a$. So the old $b$, which is the new $b^-$, and $a^-$ are below $ac$. A move of $a$ is the mirror image.

5. *The stop.* The clockwise neighbour of $b$ is not above $ab$. Nor is the other neighbour: it is $b^-$, or, if $b$ is still leftmost, it lies right of $b$, on or below the line of the upper edge at $b$ (step 1), and right of $b$ that line is not above $ab$. A convex polygon with both neighbours of the corner $b$ on or below a line through $b$ lies entirely on or below that line. The same holds for $a$. Hence every point of $A\cup B$ is on or below $ab$: it is the upper tangent.

6. *Time.* Each finger moves only one way along its chain, so there are at most $|A|+|B|$ moves of $O(1)$ each.

:::

```{=latex}
\begin{algorithm}
\caption{Upper tangent by two fingers}
\begin{algorithmic}
\INPUT Hulls $\mathrm{CH}(A)$ and $\mathrm{CH}(B)$ on either side of a vertical line $L$
\OUTPUT The upper tangent $(a,b)$
\STATE $a\gets$ rightmost point of $A$; $b\gets$ leftmost point of $B$
\STATE $\mathit{moved}\gets$ true
\WHILE{$\mathit{moved}$}
    \STATE $\mathit{moved}\gets$ false
    \WHILE{$c\gets$ clockwise neighbour of $b$ is above $ab$}
        \STATE $b\gets c$; $\mathit{moved}\gets$ true
    \ENDWHILE
    \WHILE{$c\gets$ counter-clockwise neighbour of $a$ is above $ab$}
        \STATE $a\gets c$; $\mathit{moved}\gets$ true
    \ENDWHILE
\ENDWHILE
\RETURN $(a,b)$
\end{algorithmic}
\end{algorithm}
```

The lower tangent is the mirror image (reflect $y\to-y$): from the same start, move $b$ counter-clockwise and $a$ clockwise while the neighbour $c$ lies below the line, $(b-a)\times(c-a)<0$.

So $T(n)=2T(n/2)+O(n)=O(n\log n)$, which is optimal: sorting reduces to the convex hull (put the numbers on a parabola).
