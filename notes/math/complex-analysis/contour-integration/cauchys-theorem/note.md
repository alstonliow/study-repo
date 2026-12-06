---
title: "Cauchy's Theorem"
sources: [mit1804-3]
requires: [math/complex-analysis/contour-integration/fundamental-theorem-for-line-integrals, math/complex-analysis/analytic-functions/cauchy-riemann-equations, math/calculus/multivariable/line-integrals/simply-connected-regions]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 3 (section 3.6), in our own wording. As in the course notes, the proof assumes that $f'$ is continuous; this assumption is removed in @sec-math-complex-analysis-cauchy-integral-formula-formula-for-derivatives, where $f'$ turns out to be analytic. -->

The previous note showed that $\oint z^n\,dz=0$ for $n\ne-1$ because these functions have antiderivatives, but that $\oint dz/z=2\pi i$. Is there a general reason for the vanishing? Yes: analytic functions integrate to zero around closed curves that do not enclose a "hole" where the function fails to be analytic. This is the theorem on which the rest of the course rests.

::: {#thm-cauchy .theorem name="Cauchy's theorem"}
Let $f$ be analytic on a simply connected region $\Omega$ (@def-simply-connected-plane) and let $\gamma$ be a closed curve in $\Omega$. Then
$$
\oint_\gamma f(z)\,dz=0 .
$$
:::

The idea is to turn the complex integral into two real line integrals (@prp-line-integral-real-form), convert each to an area integral with Green's theorem, and see that the Cauchy–Riemann equations make the integrands vanish.

::: {.proof}
We assume that $f'$ is continuous, so that $u,v$ have continuous partial derivatives (by @prp-cr-all-the-way), and that $\gamma$ is a simple closed curve with interior $R\subseteq\Omega$ (a general closed curve is handled by breaking it into simple ones).

1. By @prp-line-integral-real-form,
$$
\oint_\gamma f\,dz=\oint_\gamma(u\,dx-v\,dy)+i\oint_\gamma(v\,dx+u\,dy).
$$

2. Apply Green's theorem (@thm-greens-theorem) to each integral. For the first, $M=u$, $N=-v$, and $N_x-M_y=-v_x-u_y$; for the second, $M=v$, $N=u$, and $N_x-M_y=u_x-v_y$. So
$$
\oint_\gamma f\,dz=\iint_R(-v_x-u_y)\,dA+i\iint_R(u_x-v_y)\,dA.
$$

3. The Cauchy–Riemann equations (@thm-cauchy-riemann) say $u_x=v_y$ and $u_y=-v_x$, so both integrands are zero and the integral is $0$.
:::

::: {#rmk-cauchys-theorem-1 .remark name="Where simple connectivity was used"}
The only place the shape of $\Omega$ enters is that the interior $R$ of $\gamma$ lies in $\Omega$, so that $f$ is analytic on all of $R$ and Green's theorem applies. For $f=1/z$ and the unit circle, $f$ is not analytic at the point $0$ inside, and indeed the integral is $2\pi i\ne0$. Cauchy's theorem says only: no singularity inside, no integral.
:::

::: {#cor-analytic-antiderivative .corollary name="Analytic functions have antiderivatives"}
An analytic function on a simply connected region $\Omega$ has an antiderivative on $\Omega$.
:::

::: {.proof}
By Cauchy's theorem the integral of $f$ over every closed curve in $\Omega$ is zero. This is property 1 of @thm-path-independence, which gives the antiderivative $F(z)=\int_{z_0}^zf$.
:::

::: {#exm-cauchy-uses .example name="Using the theorem"}
1. $\oint_{|z|=1}\dfrac{dz}{z-3}=0$: the only singularity, $z=3$, lies outside the disk bounded by the curve, and $1/(z-3)$ is analytic on the disk.
2. $\oint_{|z|=2}e^{z^2}\cos z\,dz=0$, since the integrand is entire.
3. $\oint_{|z|=1}\dfrac{dz}{\cos z}=0$: $\cos z$ vanishes only at $\pm\pi/2+k\pi$, all of modulus $>1$, so $1/\cos z$ is analytic on a simply connected region (a disk of radius $<\pi/2$) containing the curve.
:::

::: {#fig-cauchys-theorem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.1]
\begin{scope}
\fill[regionA] (0,0) circle (1);
\draw[emph, primary, ->] (1,0) arc (0:180:1); \draw[emph, primary] (-1,0) arc (180:360:1);
\node[lab] at (0,0) {$\Omega$ analytic};
\node[lab] at (0,-1.6) {$\oint=0$};
\end{scope}
\begin{scope}[xshift=4.5cm]
\fill[regionA] (0,0) circle (1);
\node[hollow dot] at (0.3,0.1) {}; \node[lab, above right] at (0.3,0.1) {$z_0$};
\draw[emph, accent, ->] (1,0) arc (0:180:1); \draw[emph, accent] (-1,0) arc (180:360:1);
\node[lab] at (0,-1.6) {singular point inside: $\oint$ may be $\neq0$};
\end{scope}
\end{tikzpicture}
\end{center}
```

Left: $f$ is analytic on the whole interior, so the integral vanishes. Right: a singular point inside spoils the argument (e.g. $1/(z-z_0)$ gives $2\pi i$).

:::
