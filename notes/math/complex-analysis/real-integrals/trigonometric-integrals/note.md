---
title: "Integrals of Trigonometric Functions over a Period"
sources: [mit1804-9]
requires: [math/complex-analysis/residues/residue-theorem]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 9 (section 9.4), in our own wording; the three values are checked by numerical integration. -->

An integral over $[0,2\pi]$ of a rational expression in $\cos\theta$ and $\sin\theta$ is already an integral over a closed curve: $\theta\mapsto e^{i\theta}$ runs once around the unit circle. Substituting $z=e^{i\theta}$ turns it into a contour integral of a rational function, to which the residue theorem applies.

::: {#prp-trig-substitution .proposition name="The substitution $z=e^{i\theta}$"}
Let $R(u,v)$ be a rational function with no poles on the unit circle $u^2+v^2=1$. Then
$$
\int_0^{2\pi}R(\cos\theta,\sin\theta)\,d\theta=\oint_{|z|=1}R\!\left(\frac{z+z^{-1}}2,\frac{z-z^{-1}}{2i}\right)\frac{dz}{iz}=2\pi i\sum_{|z_k|<1}\operatorname{Res}\!\left(\frac1{iz}R\!\left(\frac{z+z^{-1}}2,\frac{z-z^{-1}}{2i}\right),z_k\right).
$$
:::

::: {.proof}
1. On the unit circle $z=e^{i\theta}$, so $z^{-1}=\bar z=e^{-i\theta}$ and
$$
\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}2=\frac{z+z^{-1}}2,\qquad\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}=\frac{z-z^{-1}}{2i}.
$$

2. From $z=e^{i\theta}$ we get $dz=ie^{i\theta}d\theta=iz\,d\theta$, so $d\theta=\dfrac{dz}{iz}$.

3. Substituting, the integral over $\theta\in[0,2\pi]$ becomes the integral over the unit circle traversed once counterclockwise of a rational function of $z$ with finitely many poles. The residue theorem gives $2\pi i$ times the sum of the residues of that function inside the circle.
:::

::: {#exm-trig-integrals .example name="Three computations"}
1. $\displaystyle\int_0^{2\pi}\frac{d\theta}{5+4\cos\theta}$. Here $5+4\cos\theta=5+2(z+z^{-1})=\dfrac{2z^2+5z+2}{z}=\dfrac{(2z+1)(z+2)}z$, so the integral is
$$
\oint_{|z|=1}\frac{z}{(2z+1)(z+2)}\cdot\frac{dz}{iz}=\oint_{|z|=1}\frac{dz}{i(2z+1)(z+2)}.
$$
Only $z=-\frac12$ is inside. Its residue is $\dfrac1{i\cdot2\cdot(-\frac12+2)}=\dfrac1{3i}$. The integral is $2\pi i\cdot\dfrac1{3i}=\dfrac{2\pi}3\approx2.094$.
2. For $a>1$, $\displaystyle\int_0^{2\pi}\frac{d\theta}{a+\cos\theta}=\frac{2\pi}{\sqrt{a^2-1}}$. Indeed $a+\cos\theta=\dfrac{z^2+2az+1}{2z}$, so the integral is $\oint\frac{2\,dz}{i(z^2+2az+1)}$; the roots of $z^2+2az+1$ are $z_\pm=-a\pm\sqrt{a^2-1}$ with $z_+z_-=1$, so exactly one, $z_+$, lies inside the circle (the other has modulus $>1$). The residue at $z_+$ is $\dfrac{2}{i(z_+-z_-)}=\dfrac{2}{2i\sqrt{a^2-1}}$, and multiplying by $2\pi i$ gives the formula. The first example is the case $a=5/4$ after dividing numerator and denominator by $4$: $\frac{1}{5+4\cos\theta}=\frac14\cdot\frac1{5/4+\cos\theta}$, giving $\frac14\cdot\frac{2\pi}{3/4}=\frac{2\pi}3$.
3. $\displaystyle\int_0^{2\pi}\frac{d\theta}{(2+\cos\theta)^2}=\frac{4\pi}{3\sqrt3}\approx2.418$. With $2+\cos\theta=\dfrac{z^2+4z+1}{2z}$ the integrand becomes $\dfrac{4z}{i(z^2+4z+1)^2}$, with a double pole at $\alpha=-2+\sqrt3$ inside the circle (the other root is $\beta=-2-\sqrt3$). Writing $\dfrac{4z}{i(z-\beta)^2}$ for the function multiplied by $(z-\alpha)^2$, the residue is its derivative at $\alpha$:
$$
\frac4i\cdot\frac{(z-\beta)-2z}{(z-\beta)^3}\Big|_{z=\alpha}=\frac4i\cdot\frac{-\alpha-\beta}{(\alpha-\beta)^3}=\frac4i\cdot\frac4{(2\sqrt3)^3}=\frac{2}{3\sqrt3\,i}.
$$
Multiplying by $2\pi i$ gives $\dfrac{4\pi}{3\sqrt3}$.
:::
