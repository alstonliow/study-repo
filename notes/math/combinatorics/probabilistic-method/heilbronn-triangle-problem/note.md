---
title: "The Heilbronn Triangle Problem"
sources: [mit18226-3]
requires: [math/combinatorics/probabilistic-method/first-moment-method]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 3, Section 3.2, in our own wording; proofs written out in steps. -->

How can $n$ points be placed in the unit square $[0,1]^2$ so that no three form a triangle of small area? Let $\Delta(n)$ be the supremum, over $n$-point sets $S\subseteq[0,1]^2$, of the minimum area of a triangle with vertices in $S$. Points on a circle give a triangle of area $\Theta(n^{-3})$ and a grid has degenerate triangles, so neither is good. Heilbronn conjectured $\Delta(n)=O(n^{-2})$; Komlós–Pintz–Szemerédi (1982) disproved this, showing $\Delta(n)\gtrsim n^{-2}\log n$ by a delicate random construction. A simple alteration argument gives $\Omega(n^{-2})$.

::: {#thm-heilbronn-lower .theorem name="Points with no small triangle"}

There is $c>0$ such that for every $n$ there are $n$ points in $[0,1]^2$ with every three spanning a triangle of area at least $c\,n^{-2}$.

:::

::: {.proof}

1. Choose $2n$ points independently and uniformly in $[0,1]^2$. Fix three of them, $p,q,r$.

2. Given $p,q$, the point $r$ spans a triangle of area at most $\varepsilon$ with $pq$ iff $r$ lies within distance $2\varepsilon/|pq|$ of the line $pq$. That strip meets the square in area at most $O(\varepsilon/|pq|)$.

3. For random $p,q$, the distance $|pq|$ falls in $[x,x+dx]$ with probability at most $2\pi x\,dx$ (the area of an annulus around $p$). Hence
$$
\Pr(\operatorname{area}(pqr)\le\varepsilon)\le\int_0^{\sqrt2}O\Bigl(\frac\varepsilon x\Bigr)2\pi x\,dx=O(\varepsilon).
$$

4. Let $X$ be the number of triples among the $2n$ points of area at most $\varepsilon$. Then $E[X]=O(\varepsilon n^3)$. Choose $\varepsilon=c/n^2$ with $c>0$ small enough that $E[X]\le n$.

5. *Alteration:* delete one point from each small triangle. The number of remaining points is at least $2n-X$, whose expectation is at least $n$. So for some outcome at least $n$ points remain and every remaining triple has area greater than $c/n^2$. $\blacksquare$

:::

::: {#rmk-heilbronn-triangle-problem-1 .remark name="An algebraic construction and upper bounds"}

Erdős gave an explicit construction with the same bound. For a prime $p$ the points $(x,x^2\bmod p)$, $x\in\mathbb F_p$, no three collinear, lie in $[p]^2$ and, by Pick's theorem, any triangle with lattice vertices has area at least $1/2$. Scaling by $1/p$ gives $p$ points with all triangles of area $\ge1/(2p^2)$; for general $n$ use a prime between $n$ and $2n$. The best upper bound for a long time was $n^{-8/7+o(1)}$ (Komlós–Pintz–Szemerédi), recently improved by Cohen–Pohoata–Zakharov to $n^{-8/7-c}$.

:::

::: {#fig-heilbronn-triangle-problem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[box] (0,0) rectangle (3,3);
\foreach \x/\y in {0.3/0.4, 1.1/2.6, 2.5/1.2, 1.9/0.3, 0.6/1.5} { \node[small vertex] at (\x,\y) {}; }
\draw[hl] (0.3,0.4)--(2.5,1.2)--(1.9,0.3)--cycle;
\end{tikzpicture}
\end{center}
```

Five random points in the unit square; the highlighted triangle is the kind of small-area triple that the alteration step removes.

:::
