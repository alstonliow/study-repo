---
title: "Vectors, Orientation and Areas"
sources: [cs97si-2, cs97si-9]
requires: []
aliases: [cs/computational-geometry/manhattan-and-trace]   # old ids (merged)
status: draft
---

<!-- Added 2026-11-26 from Stanford CS 97SI (Winter 2011-12), Lecture 2 (geometry part) and Lecture 9 (cross product), in our own wording; proofs written out in steps. The examples and figures are our own. 2026-12-30: point in a polygon and Pick's theorem added (standard results, proofs and numbers our own; TODO: source); the runs moved to example.md. The section on the Manhattan distance was the note Manhattan Distance and Segment Traces until 2026-12-27 (our own words, no source yet; TODO: add one). -->

On which side of a line does a point lie, how large is a polygon, is a point inside it? Treat points of $\mathbb{R}^2$ as vectors: one number, the two-dimensional cross product, answers all three. With integer coordinates it is an exact integer, so there are no rounding errors.

::: {#def-cross-product-2d .definition name="Dot and cross product in the plane"}
For $u=(u_x,u_y)$ and $v=(v_x,v_y)$ in $\mathbb{R}^2$,

$$
u\cdot v=u_xv_x+u_yv_y,\qquad u\times v=u_xv_y-u_yv_x .
$$

For points $a,b,c$, the *orientation* is $\operatorname{ccw}(a,b,c)=(b-a)\times(c-a)$.
:::

::: {#prp-cross-product-2d .proposition name="Meaning of the cross product"}
If $\theta$ is the angle that turns $u$ to $v$ counter-clockwise, then

$$
u\times v=|u|\,|v|\sin\theta .
$$

So $\operatorname{ccw}(a,b,c)>0$ when $a\to b\to c$ turns left, $<0$ when it turns right, and $=0$ exactly when $a,b,c$ are collinear. The triangle $abc$ has area $\tfrac12\lvert\operatorname{ccw}(a,b,c)\rvert$.
:::

::: {.proof}
1. Write $u=|u|(\cos\alpha,\sin\alpha)$ and $v=|v|(\cos\beta,\sin\beta)$, so $\theta=\beta-\alpha$. Then $u\times v=|u||v|(\cos\alpha\sin\beta-\sin\alpha\cos\beta)=|u||v|\sin(\beta-\alpha)$.

2. With $u=b-a$ and $v=c-a$, the sign of $\sin\theta$ tells whether $c$ lies to the left ($0<\theta<\pi$) or to the right of the directed line $ab$, and $\sin\theta=0$ means $c$ is on that line.

3. The triangle has base $|u|$ and height $|v|\,\lvert\sin\theta\rvert$, so its area is $\tfrac12|u||v|\lvert\sin\theta\rvert=\tfrac12\lvert u\times v\rvert$.
:::

::: {#fig-vector-geometry-1}
```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.8]
\draw[gridline] (-0.5,-0.5) grid (4.5,3.5); \fill[tintA] (0,0) -- (4,1) -- (1,3) -- cycle;
\draw[emph,->] (0,0) -- (4,1) node[lab,right] {$b$};
\draw[emph,->] (0,0) -- (1,3) node[lab,above] {$c$};
\draw[faint] (4,1) -- (1,3); \node[lab,below left] at (0,0) {$a$};
\draw[->,hl] (1.2,0.3) arc[start angle=14, end angle=71, radius=1.24];
\node[lab,note] at (2.2,1.5) {area $\tfrac{11}{2}$};
\end{tikzpicture}
\end{center}
```

$\operatorname{ccw}(a,b,c)=11>0$: turning $b-a$ towards $c-a$ is counter-clockwise, and the shaded triangle has half that area (@exm-vector-geometry-triangle).
:::

## Polygons and circles

::: {#thm-shoelace .theorem name="Area of a simple polygon"}
If $p_0,p_1,\dots,p_{n-1}$ are the vertices of a simple polygon in counter-clockwise order and $p_n=p_0$, its area is

$$
A=\frac12\sum_{i=0}^{n-1}p_i\times p_{i+1}.
$$

In clockwise order the sum is $-2A$, so the area is always half its absolute value (@exm-vector-geometry-shoelace).
:::

::: {.proof}
1. Fix the origin $o$. The term $\tfrac12\,p_i\times p_{i+1}$ is the signed area of the triangle $o\,p_i\,p_{i+1}$ (@prp-cross-product-2d): positive when the edge $p_ip_{i+1}$ goes counter-clockwise around $o$, negative otherwise.

2. Take a point $x$ not on any edge and not on any line through $o$ and a vertex. It lies in the triangle $o\,p_i\,p_{i+1}$ exactly when the ray from $o$ through $x$ meets the edge $p_ip_{i+1}$ beyond $x$. Walk along the ray from $x$ to infinity. The walk ends outside, and each crossing switches between inside and outside. The interior is on the left of every edge, so an edge that goes counter-clockwise around $o$ is crossed from inside to outside, and a clockwise one from outside to inside.

3. So the total weight of the signed triangles that contain $x$ is the number of exits minus the number of entries on this walk: $1$ if $x$ is inside the polygon and $0$ if outside. Integrating over the plane, the sum of the signed areas equals the area of the polygon. Reversing the order negates every term.
:::

Is a point $p$ inside the polygon? Send a ray from $p$ to the right and count the edges it crosses.

::: {#prp-point-in-polygon .proposition name="Point in a polygon"}
Let $p$ be a point that is not on the boundary of a simple polygon. Count the edges $AB$ such that exactly one of $A_y,B_y$ exceeds $p_y$, and $p$ is left of $AB$ if the edge goes up ($B_y>A_y$), right of it if the edge goes down. Then $p$ is inside exactly when the count is odd.
:::

```{=latex}
\begin{algorithm}
\caption{Point in a polygon}
\begin{algorithmic}
\INPUT Corners of a simple polygon in order, a point $p$
\OUTPUT INSIDE, OUTSIDE or BOUNDARY, in $O(n)$
\STATE $\mathit{inside}\gets$ false
\FOR{each edge $AB$}
    \IF{$\operatorname{ccw}(A,B,p)=0$ \AND $p$ in the box of $AB$}
        \RETURN BOUNDARY
    \ENDIF
    \IF{$(A_y>p_y)\ne(B_y>p_y)$}
        \IF{$(\operatorname{ccw}(A,B,p)>0)=(B_y>A_y)$}
            \STATE flip $\mathit{inside}$
        \ENDIF
    \ENDIF
\ENDFOR
\RETURN INSIDE if $\mathit{inside}$, else OUTSIDE
\end{algorithmic}
\end{algorithm}
```

"In the box of $AB$" means that each coordinate of $p$ lies between those of $A$ and $B$.

::: {.proof}
The idea: move the ray up a little, so that it passes through no corner.

1. Since $p$ is not on the boundary, the point $p'=p+(0,\delta)$ with a tiny $\delta>0$ is inside exactly when $p$ is, and no corner has height $p_y+\delta$.

2. Walk right from $p'$. Every edge met is crossed and switches between inside and outside, and far away is outside. So $p'$ is inside exactly when the number of edges met is odd.

3. An edge reaches height $p_y+\delta$ exactly when one end has $y>p_y$ and the other does not. It does so to the right of $p'$ exactly when $p$ is left of an upward edge or right of a downward one.
:::

Integer points give a second formula for the area.

::: {#thm-pick .theorem name="Pick's theorem"}
Let a simple polygon have corners with integer coordinates, area $A$, $I$ integer points strictly inside and $B$ integer points on its boundary. Then

$$
A=I+\frac B2-1 .
$$
:::

::: {.proof}
1. Put $F=I+B/2-1$. Cut a polygon into two, $P_1$ and $P_2$, along a path with $k$ integer points. The $k-2$ inner ones become interior, and the two ends were counted twice:

$$
\begin{aligned}
I&=I_1+I_2+k-2,\\
B&=B_1+B_2-2(k-2)-2.
\end{aligned}
$$

    So $F=F(P_1)+F(P_2)$, and areas add in the same way.

2. An $a\times b$ rectangle with sides parallel to the axes has $F=(a-1)(b-1)+(a+b)-1=ab$.

3. A diagonal cuts it into two right triangles that are half-turns of each other. So each has $F=ab/2$, its area.

4. The bounding box of any triangle consists of the triangle, such right triangles and at most one rectangle. All pieces but the triangle have $F$ equal to the area, so by step 1 the triangle has too.

5. A simple polygon can be cut along diagonals into triangles (a standard fact, not proved here). Apply step 1 again.
:::

To count $B$: an edge with difference $(d_x,d_y)$ holds $\gcd(\lvert d_x\rvert,\lvert d_y\rvert)$ integer points, counting one of its two ends. Indeed, with $g$ the gcd and $v$ one end, $v+t\,(d_x,d_y)$ is an integer point exactly when $tg$ is an integer. So $B$ is the sum of these gcds over the edges, and $I=(2A-B+2)/2$, where $2A$ is the absolute value of the shoelace sum. @exm-vector-geometry-polygon runs both tests on one polygon.

::: {#prp-line-intersection .proposition name="Intersection of two lines"}
The lines $p+t\,r$ and $q+s\,w$ ($t,s\in\mathbb{R}$) meet in exactly one point if and only if $r\times w\ne0$, and then the point is $p+t\,r$ with

$$
t=\frac{(q-p)\times w}{r\times w}.
$$
:::

::: {.proof}
1. A common point satisfies $p+t\,r=q+s\,w$, that is $t\,r-s\,w=q-p$.

2. Take the cross product of both sides with $w$. Since $w\times w=0$, this gives $t\,(r\times w)=(q-p)\times w$.

3. If $r\times w\ne0$ this fixes $t$, and crossing with $r$ fixes $s$ the same way, so the point is unique (@exm-vector-geometry-lines). If $r\times w=0$ the directions are parallel and the lines are either disjoint or equal.
:::

::: {#prp-circumcircle .proposition name="Circumcircle of a triangle"}
The circle through three non-collinear points $a,b,c$ has its centre where the perpendicular bisectors of $ab$ and $ac$ meet: the line through $\tfrac12(a+b)$ with direction $(b-a)$ turned by $90^\circ$, and likewise for $ac$. Its radius is the distance from the centre to $a$.
:::

::: {.proof}
1. A point is equidistant from $a$ and $b$ if and only if it lies on the perpendicular bisector of $ab$; the same holds for $a$ and $c$.

2. Turning $u=(u_x,u_y)$ by $90^\circ$ gives $(-u_y,u_x)$. The two bisector directions are $b-a$ and $c-a$ turned by $90^\circ$, and their cross product equals $(b-a)\times(c-a)=\operatorname{ccw}(a,b,c)\ne0$, so the bisectors meet in one point by @prp-line-intersection.

3. That point is equidistant from $a$, $b$ and $c$, so it is the centre, and the radius is its distance to any of them.
:::

For $a=(0,0)$, $b=(4,0)$, $c=(0,3)$ the centre is $(2,3/2)$, the midpoint of the hypotenuse, and the radius is $5/2$.

Keep coordinates integral as long as possible. With coordinates up to $10^9$ in absolute value, a cross product of two differences is at most $8\cdot10^{18}$ and fits in a signed 64-bit integer; never multiply two of them. A shoelace sum adds many such terms, so hold it in `__int128`. Divide only at the end, and compare floating-point results with a tolerance $\varepsilon$, not with $=$.

## Manhattan distance

The coordinates $x+y$ and $x-y$ turn $L^1$ problems on points into easier $L^\infty$ problems. The map is a rotation by $45^\circ$ with a reflection and a stretch by $\sqrt2$.

::: {#prp-manhattan-rotate .proposition name="From Manhattan to maximum distance"}
For points $P=(x,y)$ and $Q=(x',y')$,
$$|x-x'|+|y-y'|=\max\bigl(|u-u'|,\;|v-v'|\bigr),\qquad u=x+y,\;v=x-y.$$
:::

::: {.proof}
1. For reals $a,b$ we have $|a|+|b|=\max(|a+b|,|a-b|)$: both $|a+b|,|a-b|$ are at most $|a|+|b|$, and one of them equals it, namely $|a+b|$ if $ab\ge0$ and $|a-b|$ otherwise.

2. Apply it with $a=x-x'$ and $b=y-y'$. Then $a+b=u-u'$ and $a-b=v-v'$. $\square$
:::

So the largest Manhattan distance among a point set is $\max(\max u-\min u,\;\max v-\min v)$, found in $O(n)$. For the largest distance from each prefix of points, maintain the running extremes of $u$ and $v$.
