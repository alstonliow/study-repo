---
title: "The Riemann Mapping Theorem and a Library of Conformal Maps"
sources: [mit1804-10]
requires: [math/complex-analysis/conformal-maps/fractional-linear-transformations, math/complex-analysis/analytic-functions/elementary-functions]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 10 (sections 10.6 and 10.11), in our own wording; the maps are verified by following the boundary and one interior point. The theorem is stated without proof, as in the course. -->

Can any two regions be mapped conformally onto each other? Surprisingly, almost any two simply connected regions can. The proof is hard and we omit it; what matters in practice is to build explicit maps by composing simple ones, and a small library of standard maps is enough for most regions that occur.

::: {#thm-riemann-mapping .theorem name="Riemann mapping theorem"}
If $\Omega$ is a simply connected region of $\mathbb C$ other than $\mathbb C$ itself, there is a bijective conformal map from $\Omega$ onto the unit disk.
:::

::: {#cor-conformally-equivalent .corollary name="Conformal equivalence"}
Any two simply connected regions other than $\mathbb C$ are conformally equivalent: a bijective conformal map exists from one to the other (go to the disk and back).
:::

The theorem says nothing about the map being simple, and for a general region one cannot write it down. The plane itself is excluded because a bounded entire function is constant (@thm-liouville), so there is no conformal map of $\mathbb C$ onto the disk.

::: {#prp-conformal-library .proposition name="Standard conformal maps"}
Each of the following maps is conformal and bijective between the regions shown.

1. $z\mapsto\dfrac{z-i}{z+i}$: upper half-plane $\to$ unit disk (@exm-cayley).
2. $z\mapsto z^{\pi/\alpha}$ (principal branch): the wedge $0<\arg z<\alpha$ $\to$ upper half-plane, for $0<\alpha\le2\pi$. In particular $z\mapsto z^2$ maps the first quadrant onto the upper half-plane.
3. $z\mapsto e^{z}$: the horizontal strip $0<\operatorname{Im}z<\pi$ $\to$ upper half-plane.
4. $z\mapsto\dfrac{1+z}{1-z}$: the upper half of the unit disk $\{|z|<1,\operatorname{Im}z>0\}$ $\to$ the first quadrant.
:::

::: {.proof}
2. Write $z=re^{i\theta}$, $0<\theta<\alpha$. Then $z^{\pi/\alpha}=r^{\pi/\alpha}e^{i\pi\theta/\alpha}$ has argument $\pi\theta/\alpha\in(0,\pi)$ and any modulus: it covers the upper half-plane exactly once. The derivative $\frac\pi\alpha z^{\pi/\alpha-1}$ does not vanish on the wedge.

3. $e^{x+iy}=e^xe^{iy}$ with $0<y<\pi$ has argument in $(0,\pi)$ and modulus $e^x\in(0,\infty)$: the upper half-plane, once.

4. For $z=x\in(-1,1)$ real, $\frac{1+x}{1-x}\in(0,\infty)$: the diameter goes to the positive real axis. For $z=e^{i\theta}$, $0<\theta<\pi$: $\frac{1+e^{i\theta}}{1-e^{i\theta}}=\frac{2\cos(\theta/2)e^{i\theta/2}}{-2i\sin(\theta/2)e^{i\theta/2}}=i\cot(\theta/2)$, which runs over the positive imaginary axis. The interior point $z=i/2$ goes to $\frac{1+i/2}{1-i/2}=\frac{(1+i/2)^2}{5/4}=\frac{3/4+i}{5/4}$, in the first quadrant. An FLT is conformal and bijective, so the region bounded by these curves, the half-disk, goes onto the quadrant.
:::

::: {#exm-compose-maps .example name="Composing maps"}
1. *Half-disk to the half-plane.* First map the half-disk to the first quadrant by $\frac{1+z}{1-z}$, then square: $z\mapsto\left(\dfrac{1+z}{1-z}\right)^2$ maps the half-disk $\{|z|<1,\operatorname{Im}z>0\}$ onto the upper half-plane.
2. *Strip to disk.* $z\mapsto e^z$ maps the strip $0<\operatorname{Im}z<\pi$ onto the upper half-plane; composing with the Cayley map gives $z\mapsto\dfrac{e^z-i}{e^z+i}$, a conformal bijection of the strip onto the unit disk.
3. *Quadrant to disk.* $z\mapsto\dfrac{z^2-i}{z^2+i}$.
:::

::: {#fig-riemann-mapping-theorem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.8]
\begin{scope}
\fill[regionA] (0,0) -- (3,0) -- (3,2.5) -- cycle; \draw[emph, primary] (3,0) -- (0,0) -- (3,2.5);
\node[lab] at (1.9,0.8) {$0<\arg z<\alpha$};
\draw[accent] (0.8,0) arc (0:40:0.8);
\end{scope}
\draw[->, emph] (3.6,1.2) -- (4.9,1.2) node[midway, above, lab] {$z^{\pi/\alpha}$};
\begin{scope}[xshift=5.6cm]
\fill[regionA] (-0.5,0) rectangle (3.2,2.5); \draw[emph, primary] (-0.5,0) -- (3.2,0);
\node[lab] at (1.4,1.2) {upper half-plane};
\end{scope}
\end{tikzpicture}
\end{center}
```

A wedge of angle $\alpha$ becomes the upper half-plane under $z\mapsto z^{\pi/\alpha}$: all angles at the vertex are multiplied by $\pi/\alpha$.

:::
