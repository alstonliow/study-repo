---
title: "The Residue at Infinity"
sources: [mit1804-8]
requires: [math/complex-analysis/residues/residue-theorem, math/complex-analysis/analytic-functions/point-at-infinity]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 8 (section 8.6), in our own wording; the sign convention is checked on $f=1/z$. -->

Sometimes the singularities *outside* a curve are easier to handle than those inside, or the integrand decays at infinity so that a large circle encloses everything. Treating $\infty$ as a point of the extended plane, with its own residue, makes the sum of all residues equal to zero and lets us choose the easier side.

::: {#def-residue-infinity .definition name="Residue at infinity"}
Let $f$ be analytic on $|z|>R$ for some $R$. Its *residue at infinity* is
$$
\operatorname{Res}(f,\infty)=-\operatorname{Res}\!\left(\frac1{w^2}f\!\left(\frac1w\right),\,0\right).
$$
:::

The factor $1/w^2$ and the minus sign come from the substitution $z=1/w$ in the integral: $dz=-dw/w^2$, and the circle $|z|=R$ counterclockwise corresponds to a clockwise circle $|w|=1/R$.

::: {#prp-integral-large-circle .proposition name="Integral over a large circle"}
If $f$ is analytic on $|z|>R$ and $C_\rho$ is the circle $|z|=\rho>R$ counterclockwise, then
$$
\oint_{C_\rho}f(z)\,dz=-2\pi i\operatorname{Res}(f,\infty).
$$
If $f(z)=\sum_{n\in\mathbb Z}c_nz^n$ is the Laurent series on $|z|>R$, then $\operatorname{Res}(f,\infty)=-c_{-1}$.
:::

::: {.proof}
1. Substitute $z=1/w$: $\oint_{C_\rho}f(z)\,dz=\oint_{|w|=1/\rho,\ \text{clockwise}}f(1/w)\,\left(-\frac1{w^2}\right)dw$.

2. Reversing the direction of the circle changes the sign, so this equals $\oint_{|w|=1/\rho,\ \text{ccw}}\frac1{w^2}f(1/w)\,dw=2\pi i\operatorname{Res}\bigl(\tfrac1{w^2}f(\tfrac1w),0\bigr)=-2\pi i\operatorname{Res}(f,\infty)$.

3. For the Laurent series, $\oint_{C_\rho}z^n\,dz=2\pi i$ for $n=-1$ and $0$ otherwise, so $\oint_{C_\rho}f\,dz=2\pi ic_{-1}$; compare with step 2.
:::

::: {#cor-sum-of-residues .corollary name="Sum of all residues"}
If $f$ is analytic on $\mathbb C$ except for finitely many isolated singularities $z_1,\dots,z_m$, then
$$
\sum_{k=1}^m\operatorname{Res}(f,z_k)+\operatorname{Res}(f,\infty)=0.
$$
:::

::: {.proof}
Take $\rho$ larger than all $|z_k|$. By the residue theorem $\oint_{C_\rho}f\,dz=2\pi i\sum\operatorname{Res}(f,z_k)$, and by @prp-integral-large-circle the same integral is $-2\pi i\operatorname{Res}(f,\infty)$.
:::

::: {#exm-residue-infinity .example name="Choosing the easier side"}
1. $f=1/z$: $\frac1{w^2}f(\frac1w)=\frac1w$ has residue $1$ at $0$, so $\operatorname{Res}(1/z,\infty)=-1$. This agrees with $\oint_{|z|=\rho}\frac{dz}z=2\pi i=-2\pi i\cdot(-1)$ and with the sum rule: $\operatorname{Res}(1/z,0)+\operatorname{Res}(1/z,\infty)=1-1=0$.
2. $f=\dfrac1{z^{100}(z-5)}$ on the circle $|z|=3$: the singularities are $0$ (order $100$), $5$, and $\infty$. At infinity $f\sim z^{-101}$, so $c_{-1}=0$ and $\operatorname{Res}(f,\infty)=0$; the residue at $5$ is $5^{-100}$. By the sum rule $\operatorname{Res}(f,0)=-5^{-100}$, so $\oint_{|z|=3}f\,dz=-2\pi i\,5^{-100}$, avoiding a $99$-fold derivative at $0$.
3. A function $f$ with $|f(z)|\le C/|z|^2$ for large $|z|$ has $c_{-1}=0$ (by the $ML$ estimate, $\bigl|\oint_{C_\rho}f\bigr|\le\frac{C}{\rho^2}2\pi\rho\to0$), so $\operatorname{Res}(f,\infty)=0$ and the finite residues sum to $0$.
:::
