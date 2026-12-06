---
title: "Fourier Integrals by Residues"
sources: [mit1804-9]
requires: [math/complex-analysis/real-integrals/principal-value-and-indented-contours, math/analysis/measure-theory/fourier-transform]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 9 (sections 9.3, 9.8 and 9.9), in our own wording; the Fourier transform itself is in @sec-math-analysis-measure-theory-fourier-transform. Values checked numerically. -->

The Fourier transform $\int f(x)e^{-ikx}\,dx$ of a rational function decays too slowly on a large semicircle for the $ML$ estimate to work with $|f|\sim1/R$ alone. But the exponential helps: $|e^{ikz}|=e^{-k\operatorname{Im}z}$ is small in the upper half-plane for $k>0$. Jordan's lemma makes this precise, and it lets us compute Fourier transforms and integrals such as $\int\frac{\sin x}xdx$ by residues.

::: {#lem-jordan .lemma name="Jordan's lemma"}
Let $k>0$, let $C_R$ be the upper semicircle $|z|=R$, and let $f$ be continuous on $C_R$ with $M_R=\max_{C_R}|f|\to0$ as $R\to\infty$. Then
$$
\left|\int_{C_R}f(z)e^{ikz}\,dz\right|\le\frac{\pi M_R}k\xrightarrow[R\to\infty]{}0 .
$$
:::

::: {.proof}
1. Parametrize $z=Re^{i\theta}$, $0\le\theta\le\pi$. Then $|e^{ikz}|=e^{-kR\sin\theta}$ and $|dz|=R\,d\theta$, so the integral is at most $M_R\,R\int_0^\pi e^{-kR\sin\theta}d\theta=2M_RR\int_0^{\pi/2}e^{-kR\sin\theta}d\theta$ (by the symmetry $\theta\mapsto\pi-\theta$).

2. On $[0,\pi/2]$ we have $\sin\theta\ge2\theta/\pi$ (concavity of $\sin$), so $e^{-kR\sin\theta}\le e^{-2kR\theta/\pi}$.

3. Hence the bound is at most $2M_RR\int_0^{\infty}e^{-2kR\theta/\pi}d\theta=2M_RR\cdot\dfrac{\pi}{2kR}=\dfrac{\pi M_R}k$.
:::

::: {#thm-fourier-rational .theorem name="Fourier integrals of rational functions"}
Let $f=P/Q$ be rational with $\deg Q\ge\deg P+1$ and no real poles, and $k>0$. Then
$$
\int_{-\infty}^\infty f(x)e^{ikx}\,dx=2\pi i\sum_{\operatorname{Im}z_j>0}\operatorname{Res}\bigl(f(z)e^{ikz},z_j\bigr).
$$
For $k<0$ close the contour in the lower half-plane instead: the integral is $-2\pi i\sum_{\operatorname{Im}z_j<0}\operatorname{Res}\bigl(f(z)e^{ikz},z_j\bigr)$.
:::

::: {.proof}
For $k>0$ close the segment $[-R,R]$ with $C_R$ in the upper half-plane. By the residue theorem the integral over the closed curve is $2\pi i\sum\operatorname{Res}$. Since $|f(z)|\le C/R$ on $C_R$ for large $R$, $M_R\to0$ and Jordan's lemma gives $\int_{C_R}f e^{ikz}dz\to0$; so $\int_{-R}^Rf(x)e^{ikx}dx\to2\pi i\sum\operatorname{Res}$. For $k<0$ the same argument in the lower half-plane (where $|e^{ikz}|=e^{-|k|\,|\operatorname{Im}z|}$) applies, with a clockwise orientation producing the minus sign.
:::

::: {#exm-fourier-examples .example name="Fourier integrals"}
1. $\displaystyle\int_{-\infty}^\infty\frac{e^{ikx}}{x^2+1}\,dx=\pi e^{-|k|}$. For $k>0$: the only upper pole is $i$ with $\operatorname{Res}\dfrac{e^{ikz}}{z^2+1}=\dfrac{e^{-k}}{2i}$, so the integral is $2\pi i\cdot\dfrac{e^{-k}}{2i}=\pi e^{-k}$. For $k<0$ the lower pole $-i$ has residue $\dfrac{e^{k}}{-2i}$ and the integral is $-2\pi i\cdot\dfrac{e^{k}}{-2i}=\pi e^{k}$.
2. Taking real parts, $\displaystyle\int_{-\infty}^\infty\frac{\cos2x}{x^2+1}\,dx=\pi e^{-2}\approx0.4252$.
3. More generally $\displaystyle\int_{-\infty}^\infty\frac{e^{ikx}}{x^2+a^2}\,dx=\frac\pi ae^{-a|k|}$ for $a>0$: the Fourier transform of $1/(x^2+a^2)$ decays exponentially, as expected for a function analytic in the strip $|\operatorname{Im}z|<a$. Up to the sign convention in the exponent, this is the Fourier transform of $\frac1{x^2+a^2}$; since the result is even in $k$, both conventions agree.
:::

::: {#exm-sinc .example name="The integral of sin x over x"}
$\displaystyle\int_{-\infty}^\infty\frac{\sin x}x\,dx=\pi$.

1. Consider $f(z)=\dfrac{e^{iz}}z$, which has a simple pole at $0$ with residue $1$. Close the real axis with the large upper semicircle $C_R$ and indent above $0$ with the small clockwise semicircle $C_\varepsilon$. The closed contour encloses no singularity, so the total integral is $0$.

2. The real segments give $\int_{-R}^{-\varepsilon}+\int_\varepsilon^R\frac{e^{ix}}x\,dx$. The big arc tends to $0$ by Jordan's lemma ($f=1/z$ has $M_R=1/R\to0$). The small arc tends to $-\pi i\cdot1=-\pi i$ by @lem-small-semicircle.

3. Hence $\operatorname{PV}\!\int_{-\infty}^\infty\frac{e^{ix}}xdx=\pi i$. The real part is $\operatorname{PV}\int\frac{\cos x}xdx=0$ (odd integrand), and the imaginary part is $\int_{-\infty}^\infty\frac{\sin x}xdx=\pi$ (the integrand $\frac{\sin x}x$ is bounded, so no principal value is needed).

So $\int_0^\infty\frac{\sin x}x\,dx=\frac\pi2$, an integral with no elementary antiderivative.
:::

::: {#rmk-fourier-transform-by-residues-1 .remark name="Solving differential equations"}
The Fourier transform turns a linear differential equation with constant coefficients into an algebraic one in $k$, for instance $y''-y=-f$ becomes $(1+k^2)\hat y=\hat f$. The solution is the inverse transform of a rational function in $k$, which is computed with the residue method above: the factor $\frac1{1+k^2}$ corresponds to $\frac12e^{-|x|}$, by the pair in @exm-fourier-examples.
:::
