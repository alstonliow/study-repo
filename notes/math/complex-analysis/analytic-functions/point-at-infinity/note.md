---
title: "The Point at Infinity and the Riemann Sphere"
sources: [mit1804-2]
requires: [math/complex-analysis/analytic-functions/limits-and-continuity]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 2 (section 2.5), in our own wording. -->

In the plane, a sequence can run off to infinity in many directions. For complex functions it is convenient to treat all these ways as one: a single point $\infty$ at the "end" of every ray. Then limits at infinity reduce to limits at $0$, and rational functions behave like functions on a closed surface.

::: {#def-extended-plane .definition name="Extended plane and limits involving $\infty$"}
The *extended complex plane* is $\mathbb C\cup\{\infty\}$. A sequence $z_n\to\infty$ if $|z_n|\to\infty$. A *neighbourhood of $\infty$* is a set $\{|z|>R\}\cup\{\infty\}$. With the convention $1/\infty=0$ and $1/0=\infty$, limits are defined by:

1. $\lim_{z\to z_0}f(z)=\infty$ iff $\lim_{z\to z_0}1/f(z)=0$;
2. $\lim_{z\to\infty}f(z)=w_0$ iff $\lim_{w\to0}f(1/w)=w_0$;
3. $\lim_{z\to\infty}f(z)=\infty$ iff $\lim_{w\to0}1/f(1/w)=0$.
:::

The substitution $w=1/z$ moves the question about $\infty$ to a question about the point $0$, where we already know what to do.

::: {#exm-limits-infinity .example name="Limits at infinity"}
1. $\lim_{z\to\infty}z^n=\infty$ for $n\ge1$, since $|z^n|=|z|^n\to\infty$.
2. $\lim_{z\to\infty}\dfrac{2z+1}{z^2+3}=0$: with $z=1/w$ the function becomes $\dfrac{2/w+1}{1/w^2+3}=\dfrac{2w+w^2}{1+3w^2}\to0$ as $w\to0$.
3. $\lim_{z\to\infty}e^z$ does not exist: along the negative real axis $e^z\to0$, along the positive real axis $e^z\to\infty$, and along $z=iy$ it keeps circling the unit circle. So the limit depends on the direction.
:::

::: {#def-stereographic .definition name="Stereographic projection"}
Let $S$ be the unit sphere $x^2+y^2+t^2=1$ in $\mathbb R^3$ and $N=(0,0,1)$ its north pole; identify the plane $t=0$ with $\mathbb C$. The point $(x,y,t)\in S\setminus\{N\}$ corresponds to the point of $\mathbb C$ where the line from $N$ through it meets the plane:
$$
(x,y,t)\longmapsto \frac{x}{1-t}+i\frac{y}{1-t}.
$$
This is a bijection from $S\setminus\{N\}$ onto $\mathbb C$; declaring $N$ to correspond to $\infty$ makes the *Riemann sphere* a model of the extended plane.
:::

::: {#prp-sphere-neighbourhood .proposition name="Neighbourhoods of infinity"}
A neighbourhood $\{|z|>R\}\cup\{\infty\}$ of $\infty$ corresponds to a small cap around $N$, and under this correspondence $z_n\to\infty$ exactly when the points on $S$ tend to $N$.
:::

::: {.proof}
For a point of $S$ with image $z=\xi+i\eta$ we have $|z|^2=\dfrac{x^2+y^2}{(1-t)^2}=\dfrac{1-t^2}{(1-t)^2}=\dfrac{1+t}{1-t}$. Thus $|z|>R$ iff $\dfrac{1+t}{1-t}>R^2$ iff $t>\dfrac{R^2-1}{R^2+1}$, which is a cap around $N$ (the height $t$ near $1$). As $R\to\infty$ the cap shrinks to $N$.
:::

::: {#fig-point-at-infinity-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.3]
\draw[faint] (0,0) circle (1);
\draw[faint] (-1,0) arc (180:360:1 and 0.3); \draw[faint, dashed] (1,0) arc (0:180:1 and 0.3);
\draw[->] (-1.5,0) -- (3.5,0); 
\node[dot] at (0,1) {}; \node[lab, above] at (0,1.02) {$N$};
\node[dot] at ({0.6},{0.8}) {}; \node[lab, right] at (0.62,0.8) {$P$};
\draw[primary, emph] (0,1) -- (3.0,0);
\node[hollow dot] at (3.0,0) {}; \node[lab, below] at (3.0,-0.05) {$z$};
\end{tikzpicture}
\end{center}
```

Stereographic projection: the line from the north pole $N$ through the point $P$ of the sphere meets the plane at $z$. Points far from the origin correspond to $P$ near $N$.

:::
