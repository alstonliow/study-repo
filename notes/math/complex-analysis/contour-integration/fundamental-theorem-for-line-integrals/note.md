---
title: "The Fundamental Theorem for Complex Line Integrals"
sources: [mit1804-3]
requires: [math/complex-analysis/contour-integration/complex-line-integrals]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 3 (sections 3.3 to 3.5), in our own wording. The real version is @thm-ftc-line-integrals. -->

If a function has an antiderivative, its integral along a curve depends only on the endpoints, exactly as in one-variable calculus. This is the cheapest way to evaluate integrals when it applies, and its failure for $1/z$ on a circle is the key to the whole theory.

::: {#thm-ftc-complex .theorem name="Fundamental theorem for complex line integrals"}
Let $f$ be continuous on an open set $\Omega$ and suppose $f=F'$ for an analytic $F$ on $\Omega$ (an *antiderivative*). For every curve $\gamma$ in $\Omega$ from $z_0$ to $z_1$,
$$
\int_\gamma f(z)\,dz=F(z_1)-F(z_0).
$$
:::

::: {.proof}
1. Let $\gamma(t)$, $a\le t\le b$, parametrize the curve. By the chain rule, $\dfrac{d}{dt}F(\gamma(t))=F'(\gamma(t))\gamma'(t)=f(\gamma(t))\gamma'(t)$.

2. Hence $\int_\gamma f\,dz=\int_a^b\dfrac d{dt}F(\gamma(t))\,dt=F(\gamma(b))-F(\gamma(a))=F(z_1)-F(z_0)$, by the fundamental theorem of calculus applied to the real and imaginary parts separately.
:::

::: {#cor-closed-curve-antiderivative .corollary name="Closed curves"}
If $f$ has an antiderivative on $\Omega$, then $\oint_\gamma f\,dz=0$ for every closed curve $\gamma$ in $\Omega$, and the integral between two points does not depend on the path.
:::

For a closed curve $z_1=z_0$, so the right side of the theorem is $0$. The converse also holds and is the complex version of the criterion for conservative fields.

::: {#thm-path-independence .theorem name="Path independence and antiderivatives"}
For a continuous $f$ on a region $\Omega$ the following are equivalent:

1. $\oint_\gamma f\,dz=0$ for every closed curve $\gamma$ in $\Omega$;
2. $\int_\gamma f\,dz$ depends only on the endpoints of $\gamma$;
3. $f$ has an antiderivative on $\Omega$.
:::

::: {.proof}
$1\Leftrightarrow2$: two paths $\gamma_1,\gamma_2$ with the same endpoints give the closed curve $\gamma_1-\gamma_2$, and $\int_{\gamma_1}-\int_{\gamma_2}=\oint_{\gamma_1-\gamma_2}$ (@prp-line-integral-properties).

$3\Rightarrow2$ is @thm-ftc-complex.

$2\Rightarrow3$. Fix $z_0\in\Omega$ and define $F(z)=\int_{z_0}^zf\,d\zeta$ along any path in $\Omega$; this is well defined by 2. To differentiate, take $h$ small so that the segment $[z,z+h]$ lies in $\Omega$. Then
$$
\frac{F(z+h)-F(z)}h-f(z)=\frac1h\int_{[z,z+h]}\bigl(f(\zeta)-f(z)\bigr)\,d\zeta,
$$
using $\frac1h\int_{[z,z+h]}f(z)\,d\zeta=f(z)$. By the $ML$ estimate (@prp-ml-inequality) the right side has modulus at most $\max_{\zeta\in[z,z+h]}|f(\zeta)-f(z)|$, which tends to $0$ as $h\to0$ by continuity of $f$. So $F'=f$.
:::

::: {#exm-ftc-examples .example name="Using the theorem"}
1. $\int_\gamma z^2\,dz=\frac{z_1^3-z_0^3}{3}$ for any curve from $z_0$ to $z_1$; for example $\int_0^{1+i}z^2\,dz=\frac{(1+i)^3}3=\frac{-2+2i}3$, because $(1+i)^3=(1+i)(2i)=-2+2i$.
2. $\int_\gamma e^{z}\,dz=e^{z_1}-e^{z_0}$, so a closed curve gives $0$.
3. $\int_{|z|=1}z^n\,dz=0$ for every integer $n\ne-1$, since $z^{n+1}/(n+1)$ is an antiderivative on $\mathbb C\setminus\{0\}$. This recovers part of @thm-integral-of-power.
:::

::: {#rmk-fundamental-theorem-for-line-integrals-1 .remark name="Why $1/z$ has no antiderivative"}
On $\mathbb C\setminus\{0\}$ the function $1/z$ would have an antiderivative only if its integral around the unit circle vanished, but that integral is $2\pi i$ (@thm-integral-of-power). On the slit plane $\mathbb C\setminus(-\infty,0]$, by contrast, the principal $\log z$ is an antiderivative, so $\int_\gamma dz/z=\log z_1-\log z_0$ for any curve not crossing the cut. A curve going once around the origin must cross every cut, and the value $2\pi i$ is exactly the jump of $\log$ across the cut.
:::
