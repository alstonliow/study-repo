---
title: "Reflection and Symmetry in Lines and Circles"
sources: [mit1804-10]
requires: [math/complex-analysis/conformal-maps/fractional-linear-transformations]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 10 (section 10.8), in our own wording. -->

Reflecting a point in a line is elementary. Reflecting in a circle is less obvious, but it can be defined so that fractional linear transformations respect it: a circle is just a line seen through a suitable FLT. The reflection in the unit circle, $z\mapsto1/\bar z$, will be the tool for the circle theorem of the last note.

::: {#def-symmetric-points .definition name="Symmetric points"}
Let $S$ be a line or circle. Two points $z_1,z_2$ are *symmetric with respect to $S$* if every line or circle through $z_1$ and $z_2$ meets $S$ at right angles.
:::

For a line $S$ this agrees with the usual reflection: if $z_2$ is the mirror image of $z_1$, $S$ is the perpendicular bisector of the chord $z_1z_2$, so the centre of any circle through them lies on $S$ and $S$ cuts the circle along a diameter, at right angles; the line through $z_1,z_2$ is itself perpendicular to $S$.

::: {#prp-flt-symmetry .proposition name="FLTs preserve symmetry"}
If $z_1,z_2$ are symmetric with respect to $S$ and $T$ is an FLT, then $T(z_1),T(z_2)$ are symmetric with respect to $T(S)$.
:::

::: {.proof}
The definition of symmetry only involves lines, circles and angles. $T$ maps lines and circles to lines and circles (@thm-flt-circles) and preserves angles (it is conformal), so a line or circle through $T(z_1),T(z_2)$ is the image of one through $z_1,z_2$ and meets $T(S)$ at a right angle.
:::

::: {#thm-reflection .theorem name="Reflection in a circle"}
Let $S$ be a line or a circle and $z_1\notin S$. There is exactly one point $z_2$ symmetric to $z_1$ with respect to $S$, the *reflection* of $z_1$ in $S$. For the circle $|z-c|=r$,
$$
z_2=c+\frac{r^2}{\overline{z_1-c}} .
$$
In particular, the reflection of $z$ in the unit circle is $1/\bar z$, a point on the same ray from $0$ at the reciprocal distance; the centre $c$ is symmetric to $\infty$.
:::

::: {.proof}
1. *Unit circle, using the Cayley map.* The Cayley map $T(z)=\frac{z-i}{z+i}$ sends the real axis to the unit circle. For $z$ in the upper half-plane, $z$ and $\bar z$ are symmetric in the real axis. By @prp-flt-symmetry, $T(z)$ and $T(\bar z)$ are symmetric in the unit circle.

2. Compute $T(\bar z)=\dfrac{\bar z-i}{\bar z+i}$ and $\dfrac1{\overline{T(z)}}=\dfrac{\overline{z+i}}{\overline{z-i}}=\dfrac{\bar z-i}{\bar z+i}$. They are equal, so the partner of $w=T(z)$ is $1/\bar w$. As $T$ maps the upper half-plane onto the disk, this covers all $w$ inside the circle; the same argument with lower half-plane points covers the outside.

3. *Uniqueness.* For the line it is clear (the perpendicular bisector determines the mirror point); for a circle, map it to a line by an FLT, use uniqueness there, and map back by @prp-flt-symmetry.

4. *General circle.* The map $z\mapsto(z-c)/r$ takes $|z-c|=r$ to the unit circle. The reflection of $z_1$ corresponds to the reflection of $w_1=(z_1-c)/r$ in the unit circle, which is $1/\bar w_1=r/\overline{(z_1-c)}$; mapping back with $w\mapsto rw+c$ gives $c+r^2/\overline{z_1-c}$.

5. For $z_1=c$ the formula gives $\infty$, consistent with $c$ and $\infty$ being symmetric.
:::

::: {#exm-reflection .example name="Reflections"}
1. In the unit circle: $2\mapsto\frac12$; $1+i\mapsto\dfrac1{1-i}=\dfrac{1+i}2$; $-2+i\mapsto\dfrac1{-2-i}=\dfrac{-2+i}{5}$.
2. In the circle $|z|=2$: $z\mapsto4/\bar z$, so $4\mapsto1$ and $2+2i\mapsto\dfrac4{2-2i}=1+i$.
3. A point on the circle is its own reflection ($|z|=1\Rightarrow1/\bar z=z$).
:::

::: {#fig-reflection-and-symmetry-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.2]
\draw[emph, primary] (0,0) circle (1);
\draw[->] (-2.7,0) -- (2.7,0); \draw[->] (0,-1.5) -- (0,1.6);
\node[dot] at (2,0) {}; \node[lab, below] at (2,-0.05) {$z_1=2$};
\node[hl dot] at (0.5,0) {}; \node[lab, below, accent] at (0.5,-0.05) {$z_2=\frac12$};
\node[dot] at (1.2,1.2) {}; \node[lab, right] at (1.2,1.2) {$1+i$};
\node[hl dot] at (0.6,0.6) {}; \node[lab, left, accent] at (0.6,0.65) {$\frac{1+i}{2}$};
\draw[faint] (0,0) -- (1.2,1.2);
\end{tikzpicture}
\end{center}
```

Points symmetric in the unit circle lie on the same ray from $0$, at reciprocal distances.

:::
