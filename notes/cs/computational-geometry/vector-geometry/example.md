<!-- 2026-12-30: pentagon and two-lines runs moved here from note.md; the point-in-polygon and Pick run is our own. -->

::: {#exm-vector-geometry-triangle .example name="A left turn"}

For $a=(0,0)$, $b=(4,1)$, $c=(1,3)$: $\operatorname{ccw}(a,b,c)=4\cdot3-1\cdot1=11>0$, so $a\to b\to c$ turns left and the triangle has area $11/2$.

:::

::: {#exm-vector-geometry-shoelace .example name="A pentagon"}

For $(0,0),(4,0),(4,3),(2,5),(0,3)$ the terms $p_i\times p_{i+1}$ are $0,12,14,6,0$, so the area is $32/2=16$: a $4\times3$ rectangle plus a triangle of base $4$ and height $2$.

:::

::: {#fig-vector-geometry-2}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.6]
\draw[gridline] (-0.5,-0.5) grid (4.5,5.5);
\fill[tintB] (0,0) -- (4,0) -- (4,3) -- cycle; \fill[tintB] (0,0) -- (4,3) -- (2,5) -- cycle; \fill[tintB] (0,0) -- (2,5) -- (0,3) -- cycle;
\draw[emph] (0,0) -- (4,0) -- (4,3) -- (2,5) -- (0,3) -- cycle;
\draw[faint] (0,0) -- (4,3); \draw[faint] (0,0) -- (2,5);
\foreach \x/\y in {0/0,4/0,4/3,2/5,0/3} \node[dot] at (\x,\y) {};
\node[lab,below left] at (0,0) {$p_0$}; \node[lab,below right] at (4,0) {$p_1$};
\node[lab,right] at (4,3) {$p_2$}; \node[lab,above] at (2,5) {$p_3$}; \node[lab,left] at (0,3) {$p_4$};
\node[lab,note,anchor=west] at (5,2.5) {$\tfrac12(0+12+14+6+0)=16$};
\end{tikzpicture}
\end{center}
```

The shoelace sum with the origin at $p_0$: the polygon splits into the triangles $p_0p_1p_2$, $p_0p_2p_3$ and $p_0p_3p_4$ of areas $6$, $7$ and $3$.

:::

::: {#exm-vector-geometry-polygon .example name="Inside, outside and integer points" level="easy"}

*Problem:* The polygon has corners $(0,0),(6,0),(6,4),(3,2),(0,4)$ in this order. Where are $p=(1,2)$, $q=(3,3)$ and $(3,2)$? How many integer points are strictly inside?

*Solution:*

1. $(3,2)$ is a corner: the boundary test returns BOUNDARY.

2. For $p$ and $q$ no boundary test succeeds. An edge is *straddling* if exactly one end is above the point; it *counts* if moreover the sign test of @prp-point-in-polygon holds.

| edge | ccw at $p$ | counts | ccw at $q$ | counts |
|---|---|---|---|---|
| $(0,0)(6,0)$ | 12 | no | 18 | no |
| $(6,0)(6,4)$ | 20 | yes | 12 | yes |
| $(6,4)(3,2)$ | $-4$ | yes | $-3$ | yes |
| $(3,2)(0,4)$ | 4 | yes | $-3$ | no |
| $(0,4)(0,0)$ | 4 | no | 12 | no |

3. $p$ has 3 counted edges, so it is inside. Its ray passes through the corner $(3,2)$; both edges at that corner count, which changes the parity twice, as it should for a ray that only touches.

4. $q$ has 2 counted edges, so it is outside, in the notch.

5. The shoelace terms are $0,24,0,12,0$, so $2A=36$ and $A=18$.

6. The gcds of the edges are $6,4,1,1,4$, so $B=16$.

7. By @thm-pick, $I=(36-16+2)/2=11$.

:::

::: {#exm-vector-geometry-lines .example name="Two lines"}

The line through $(0,0)$ with direction $(4,2)$ and the line through $(1,3)$ with direction $(2,-2)$: $r\times w=-8-4=-12$ and $(q-p)\times w=-2-6=-8$, so $t=2/3$ and the lines meet at $(8/3,4/3)$.

:::
