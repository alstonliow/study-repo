---
title: "Complex Line Integrals"
sources: [mit1804-3]
requires: [math/complex-analysis/analytic-functions/complex-derivative, math/calculus/multivariable/line-integrals/vector-fields-and-line-integrals]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 3 (sections 3.1 and 3.2), in our own wording; the estimate and the examples are written out in steps. Real line integrals are in @sec-math-calculus-multivariable-line-integrals-vector-fields-and-line-integrals. -->

The heart of complex analysis is integration along curves in the plane. A real integral has an interval to integrate over; a complex integral has a path, and the value will turn out to depend on the path only through the singularities it encloses. This note sets up the integral and computes the single most important example.

::: {#def-complex-line-integral .definition name="Complex line integral"}
Let $\gamma:[a,b]\to\mathbb C$ be a piecewise continuously differentiable curve, $z=\gamma(t)$, and $f$ continuous on the curve. Then
$$
\int_\gamma f(z)\,dz=\int_a^bf(\gamma(t))\,\gamma'(t)\,dt .
$$
A curve is *closed* if $\gamma(a)=\gamma(b)$; for a closed curve we write $\oint_\gamma$. The circle $|z-z_0|=r$ traversed once counterclockwise is $\gamma(t)=z_0+re^{it}$, $0\le t\le2\pi$.
:::

The formula is the substitution rule: $dz=\gamma'(t)\,dt$. Writing $f=u+iv$ and $dz=dx+i\,dy$ expands it into two real line integrals.

::: {#prp-line-integral-real-form .proposition name="Real and imaginary parts"}
With $f=u+iv$,
$$
\int_\gamma f\,dz=\int_\gamma(u\,dx-v\,dy)+i\int_\gamma(v\,dx+u\,dy).
$$
:::

::: {.proof}
Multiply out $f\,dz=(u+iv)(dx+i\,dy)=(u\,dx-v\,dy)+i(v\,dx+u\,dy)$, then use $dx=x'(t)dt$, $dy=y'(t)dt$ for $\gamma(t)=x(t)+iy(t)$ to see that each part is a real line integral in the sense of @def-line-integral-work.
:::

::: {#prp-line-integral-properties .proposition name="Properties"}
1. The integral is linear in $f$.
2. Reversing the curve changes the sign: $\int_{-\gamma}f\,dz=-\int_\gamma f\,dz$.
3. Splitting the curve at an intermediate point splits the integral: $\int_{\gamma_1+\gamma_2}=\int_{\gamma_1}+\int_{\gamma_2}$.
4. The value does not change under a reparametrization with the same orientation.
:::

::: {.proof}
Parts 1 and 3 follow from the linearity and additivity of the integral over $[a,b]$. For 4, if $t=\phi(s)$ with $\phi$ increasing and differentiable, then $\int f(\gamma(\phi(s)))\gamma'(\phi(s))\phi'(s)\,ds=\int f(\gamma(t))\gamma'(t)\,dt$ by the substitution rule. Reversal corresponds to $\phi$ decreasing, which flips the limits of integration, giving part 2.
:::

::: {#prp-ml-inequality .proposition name="The $ML$ estimate"}
If $|f(z)|\le M$ on $\gamma$ and $\gamma$ has length $L$, then $\left|\int_\gamma f\,dz\right|\le ML$.
:::

::: {.proof}
1. For a complex-valued $g$ on $[a,b]$ we have $\left|\int_a^bg\,dt\right|\le\int_a^b|g|\,dt$. (Write the integral as $Re^{i\alpha}$ with $R\ge0$, multiply by $e^{-i\alpha}$, and take real parts: $R=\operatorname{Re}\int e^{-i\alpha}g\,dt\le\int|g|\,dt$.)

2. Apply this to $g=f(\gamma(t))\gamma'(t)$: $\left|\int_\gamma f\,dz\right|\le\int_a^b|f(\gamma(t))||\gamma'(t)|\,dt\le M\int_a^b|\gamma'(t)|\,dt=ML$.
:::

::: {#thm-integral-of-power .theorem name="Integral of $z^n$ around a circle"}
Let $C$ be the circle $|z-z_0|=r$ traversed once counterclockwise. For every integer $n$,
$$
\oint_C(z-z_0)^n\,dz=\begin{cases}2\pi i,&n=-1,\\0,&n\ne-1.\end{cases}
$$
:::

This is the computation that everything later reduces to; it shows that the integral of $1/z$ around the origin is *not* zero, in contrast to the other powers.

::: {.proof}
1. Parametrize $z=z_0+re^{it}$, so $z-z_0=re^{it}$ and $dz=ire^{it}\,dt$.

2. Then $\oint_C(z-z_0)^n\,dz=\int_0^{2\pi}r^ne^{int}\cdot ire^{it}\,dt=ir^{n+1}\int_0^{2\pi}e^{i(n+1)t}\,dt$.

3. If $n=-1$ the integrand is $1$ and the integral is $i\cdot2\pi$.

4. If $n\ne-1$, put $m=n+1\ne0$; then $\int_0^{2\pi}e^{imt}\,dt=\left[\frac{e^{imt}}{im}\right]_0^{2\pi}=\frac{1-1}{im}=0$.
:::

::: {#exm-conjugate-integral .example name="An integral that depends on the shape of the path"}
Compute $\int_\gamma\bar z\,dz$ for the two paths from $0$ to $1+i$: $\gamma_1$ the straight segment, and $\gamma_2$ the path along the real axis to $1$ and then straight up to $1+i$.

1. On $\gamma_1$: $z=(1+i)t$, $\bar z=(1-i)t$, $dz=(1+i)dt$, so the integral is $\int_0^1(1-i)(1+i)t\,dt=2\cdot\frac12=1$.
2. On $\gamma_2$: along $[0,1]$, $z=t$, $\int_0^1t\,dt=\frac12$; then $z=1+it$, $\bar z=1-it$, $dz=i\,dt$, giving $\int_0^1(1-it)\,i\,dt=i+\frac12$. The total is $1+i$.

The values $1$ and $1+i$ differ, so the integral of $\bar z$ depends on the path. The next two notes explain what makes the integral of analytic functions different.
:::
