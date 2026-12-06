---
title: "Deformation of Contours"
sources: [mit1804-3]
requires: [math/complex-analysis/contour-integration/cauchys-theorem]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 3 (section 3.7), in our own wording; the partial-fraction example is ours. -->

Cauchy's theorem needs the whole interior to be free of singularities. In practice a function has isolated singularities, and we integrate around curves enclosing some of them. The next theorem says that nothing depends on the shape of the curve, only on which singularities it encloses. This is how every later integral is computed.

::: {#thm-deformation .theorem name="Deformation theorem"}
Let $C_1$ be a counterclockwise simple closed curve and $C_2$ a counterclockwise simple closed curve inside it. Suppose $f$ is analytic on a region containing $C_1$, $C_2$ and the region between them. Then
$$
\oint_{C_1}f\,dz=\oint_{C_2}f\,dz .
$$
More generally, if $C_2,\dots,C_n$ are disjoint counterclockwise curves inside $C_1$ and $f$ is analytic on the region between them, then $\oint_{C_1}f\,dz=\sum_{k\ge2}\oint_{C_k}f\,dz$.
:::

::: {.proof}
1. Let $R$ be the region between the curves. Orient its boundary so that $R$ lies to the left: $C_1$ counterclockwise, and each inner curve clockwise.

2. Apply the extended Green's theorem (@thm-extended-green) to the real and imaginary parts, exactly as in the proof of @thm-cauchy: the Cauchy–Riemann equations make both area integrands vanish (we again assume $f'$ is continuous). So $\oint_{C_1}f\,dz+\sum_{k\ge2}\oint_{-C_k}f\,dz=0$.

3. Since reversing a curve changes the sign of the integral (@prp-line-integral-properties), this is $\oint_{C_1}f\,dz=\sum_{k\ge2}\oint_{C_k}f\,dz$.
:::

::: {#cor-circle-integral .corollary name="Winding around a point"}
If $C$ is any counterclockwise simple closed curve and $z_0$ lies inside it, then $\oint_C\dfrac{dz}{z-z_0}=2\pi i$; if $z_0$ lies outside, the integral is $0$.
:::

::: {.proof}
For $z_0$ inside, choose a small circle $C'$ around $z_0$ inside $C$. The function $1/(z-z_0)$ is analytic between the curves, so by @thm-deformation the integral over $C$ equals the integral over $C'$, which is $2\pi i$ by @thm-integral-of-power. For $z_0$ outside, the function is analytic on the whole interior and Cauchy's theorem gives $0$.
:::

::: {#exm-two-poles .example name="Two singularities"}
Compute $\oint_{|z|=2}\dfrac{dz}{z^2+1}$. The singularities are $z=\pm i$, both inside the circle.

1. Partial fractions: $\dfrac1{z^2+1}=\dfrac1{(z-i)(z+i)}=\dfrac1{2i}\left(\dfrac1{z-i}-\dfrac1{z+i}\right)$ (check: the bracket is $\frac{(z+i)-(z-i)}{z^2+1}=\frac{2i}{z^2+1}$).

2. Each term has its singularity inside the curve, so by @cor-circle-integral $\oint\frac{dz}{z\mp i}=2\pi i$.

3. Therefore $\oint_{|z|=2}\dfrac{dz}{z^2+1}=\dfrac1{2i}(2\pi i-2\pi i)=0$.

For the circle $|z-i|=1$, which encloses only $i$, the same decomposition gives $\frac1{2i}(2\pi i-0)=\pi$.
:::

::: {#fig-deformation-of-contours-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.2]
\fill[regionA] (0,0) circle (1.7); \fill[white] (0,0) circle (0.5);
\draw[emph, primary, ->] (1.7,0) arc (0:100:1.7); \draw[emph, primary] (100:1.7) arc (100:360:1.7);
\draw[emph, accent, ->] (0.5,0) arc (0:100:0.5); \draw[emph, accent] (100:0.5) arc (100:360:0.5);
\node[dot] at (0,0) {}; \node[lab, below] at (0,-0.05) {$z_0$};
\node[lab, primary] at (1.25,1.5) {$C_1$}; \node[lab, accent] at (0.5,0.55) {$C_2$};
\end{tikzpicture}
\end{center}
```

Both curves are counterclockwise. If $f$ is analytic on the shaded region between them, the two integrals agree; the singular point $z_0$ is inside the hole.

:::
