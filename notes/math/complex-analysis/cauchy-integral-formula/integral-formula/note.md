---
title: "Cauchy's Integral Formula"
sources: [mit1804-4]
requires: [math/complex-analysis/contour-integration/deformation-of-contours]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 4 (sections 4.1, 4.2 and 4.4), in our own wording; numerical values checked in Python. -->

Cauchy's theorem says an analytic function integrates to zero around a closed curve. The integral formula goes one step further and says something striking: the values of an analytic function *inside* a curve are completely determined by its values *on* the curve. The proof uses nothing but the deformation theorem and the continuity of $f$.

::: {#thm-cauchy-integral-formula .theorem name="Cauchy's integral formula"}
Let $f$ be analytic on a simply connected region $\Omega$, let $C$ be a counterclockwise simple closed curve in $\Omega$, and let $z_0$ be a point inside $C$. Then
$$
f(z_0)=\frac1{2\pi i}\oint_C\frac{f(z)}{z-z_0}\,dz.
$$
:::

For $f=1$ this is the statement $\oint_C\frac{dz}{z-z_0}=2\pi i$ of @cor-circle-integral. The proof reduces the general case to this one: near $z_0$, $f$ is almost constant.

::: {.proof}
1. The function $f(z)/(z-z_0)$ is analytic on $\Omega\setminus\{z_0\}$. Let $C_r$ be the circle $|z-z_0|=r$ with $r$ so small that it lies inside $C$. By the deformation theorem (@thm-deformation), $\oint_C\frac{f(z)}{z-z_0}dz=\oint_{C_r}\frac{f(z)}{z-z_0}dz$ for every such $r$.

2. Split $f(z)=f(z_0)+\bigl(f(z)-f(z_0)\bigr)$ in the integral over $C_r$:
$$
\oint_{C_r}\frac{f(z)}{z-z_0}\,dz=f(z_0)\oint_{C_r}\frac{dz}{z-z_0}+\oint_{C_r}\frac{f(z)-f(z_0)}{z-z_0}\,dz=2\pi i\,f(z_0)+\oint_{C_r}\frac{f(z)-f(z_0)}{z-z_0}\,dz .
$$

3. Estimate the last integral with the $ML$ inequality (@prp-ml-inequality). On $C_r$ we have $|z-z_0|=r$, so the integrand has modulus at most $\max_{C_r}|f(z)-f(z_0)|/r$, and $C_r$ has length $2\pi r$. Hence
$$
\left|\oint_{C_r}\frac{f(z)-f(z_0)}{z-z_0}\,dz\right|\le 2\pi\max_{|z-z_0|=r}|f(z)-f(z_0)|.
$$

4. The left side of the identity in step 1 does not depend on $r$, and the right side tends to $2\pi i\,f(z_0)+0$ as $r\to0$, because $f$ is continuous at $z_0$. So $\oint_C\frac{f(z)}{z-z_0}dz=2\pi i f(z_0)$.
:::

::: {#fig-integral-formula-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.2]
\fill[regionA] (0,0.1) ellipse (1.7 and 1.3);
\draw[emph, primary] (0,0.1) ellipse (1.7 and 1.3);
\draw[emph, accent] (0.1,0.1) circle (0.4);
\node[dot] at (0.1,0.1) {}; \node[lab, below] at (0.1,0.0) {$z_0$};
\node[lab, primary] at (1.35,1.1) {$C$}; \node[lab, accent] at (0.7,0.55) {$C_r$};
\end{tikzpicture}
\end{center}
```

The proof shrinks $C$ to a small circle $C_r$ around $z_0$; on $C_r$ the value $f(z)$ is almost $f(z_0)$.

:::

::: {#exm-integral-formula .example name="Evaluating integrals"}
1. $\oint_{|z|=2}\dfrac{e^z}{z-1}\,dz=2\pi i\,e^{1}\approx17.08\,i$, taking $f=e^z$, $z_0=1$ (inside the circle).
2. $\oint_{|z|=1}\dfrac{\cos z}{z}\,dz=2\pi i\cos0=2\pi i$.
3. $\oint_{|z|=3}\dfrac{e^z}{z^2-1}\,dz$: write $\dfrac1{z^2-1}=\dfrac12\left(\dfrac1{z-1}-\dfrac1{z+1}\right)$ and apply the formula to each term with $f=e^z$. The result is $\dfrac12\bigl(2\pi ie-2\pi ie^{-1}\bigr)=2\pi i\sinh1\approx7.38\,i$.
4. $\oint_{|z|=1}\dfrac{e^z}{z-3}\,dz=0$, since $3$ is outside the curve and Cauchy's theorem applies. The formula applies only to points inside.
:::
