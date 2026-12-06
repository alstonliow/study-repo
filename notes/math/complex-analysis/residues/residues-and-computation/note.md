---
title: "Residues and How to Compute Them"
sources: [mit1804-8]
requires: [math/complex-analysis/series-and-singularities/poles-and-zeros]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 8 (section 8.4) and recitation 8, in our own wording; the values are checked by numerical integration. -->

Integrating a Laurent series term by term around a circle kills every term except $c_{-1}(z-z_0)^{-1}$, whose integral is $2\pi i\,c_{-1}$ (@thm-integral-of-power). This single coefficient carries all the information about the integral, so it gets a name and we need quick ways of finding it without computing the whole series.

::: {#def-residue .definition name="Residue"}
Let $z_0$ be an isolated singularity of $f$ with Laurent series $\sum c_n(z-z_0)^n$ on a deleted disk. The *residue* of $f$ at $z_0$ is
$$
\operatorname{Res}(f,z_0)=c_{-1}=\frac1{2\pi i}\oint_{|z-z_0|=r}f(z)\,dz,
$$
for $r$ small (the second form is the Laurent coefficient formula of @thm-laurent).
:::

For a removable singularity the residue is $0$. For an essential singularity there is no shortcut except the Laurent series.

::: {#thm-residue-formulas .theorem name="Residues at poles"}
Let $f$ have a pole at $z_0$.

1. *Simple pole.* $\operatorname{Res}(f,z_0)=\lim_{z\to z_0}(z-z_0)f(z)$.
2. *Quotient with a simple zero.* If $f=g/h$ with $g,h$ analytic at $z_0$, $g(z_0)\neq0$, $h(z_0)=0$, $h'(z_0)\ne0$, then $\operatorname{Res}(f,z_0)=\dfrac{g(z_0)}{h'(z_0)}$.
3. *Pole of order $k$.* $\operatorname{Res}(f,z_0)=\dfrac1{(k-1)!}\displaystyle\lim_{z\to z_0}\frac{d^{k-1}}{dz^{k-1}}\Bigl[(z-z_0)^kf(z)\Bigr]$.
:::

The idea of the proofs is that multiplying by $(z-z_0)^k$ turns the principal part into a polynomial in $1/(z-z_0)$ of degree below $k$ shifted to a power series.

::: {.proof}
1. Let $k$ be the order of the pole, so $f(z)=\sum_{n\ge-k}c_n(z-z_0)^n$. Then $(z-z_0)^kf(z)=c_{-k}+c_{-k+1}(z-z_0)+\dots+c_{-1}(z-z_0)^{k-1}+c_0(z-z_0)^k+\cdots=:G(z)$, a power series, analytic at $z_0$.

2. Its Taylor coefficient of $(z-z_0)^{k-1}$ is $c_{-1}$, and by Taylor's theorem that coefficient is $G^{(k-1)}(z_0)/(k-1)!$. Since $G$ is continuous, $G^{(k-1)}(z_0)=\lim_{z\to z_0}G^{(k-1)}(z)$. This is part 3.

3. Part 1 is part 3 with $k=1$ (also $c_{-1}=G(z_0)=\lim(z-z_0)f(z)$).

4. For part 2, $(z-z_0)f(z)=g(z)\dfrac{z-z_0}{h(z)}\to g(z_0)\cdot\dfrac1{h'(z_0)}$, because $\dfrac{h(z)}{z-z_0}=\dfrac{h(z)-h(z_0)}{z-z_0}\to h'(z_0)$.
:::

::: {#exm-residue-computations .example name="Computing residues"}
1. $\dfrac1{z^2+1}$ at $z=i$: simple pole, $\operatorname{Res}=\lim(z-i)\dfrac1{(z-i)(z+i)}=\dfrac1{2i}$ (also $g/h'=1/(2z)|_i$). At $-i$ it is $-\dfrac1{2i}$.
2. $\cot z=\dfrac{\cos z}{\sin z}$ at $0$: $g/h'=\cos0/\cos0=1$. In fact every pole $k\pi$ has residue $1$.
3. $\dfrac{e^z}{z^3}$ at $0$: order $3$; $G=e^z$, so $\operatorname{Res}=\frac{1}{2!}G''(0)=\frac12$. (Check: the coefficient of $z^2$ in $e^z$ is $\frac1{2!}$.)
4. $\dfrac1{z^2(z-1)}$: at $0$ (order $2$) $G=\frac1{z-1}$, $G'=-\frac1{(z-1)^2}$, so $\operatorname{Res}=G'(0)=-1$; at $1$ (simple), $\operatorname{Res}=\frac1{1^2}=1$. The residues sum to $0$.
5. $\dfrac{z}{(z-1)^2}$ at $1$: $G=z$, $G'=1$, so $\operatorname{Res}=1$.
6. Essential singularity: $e^{1/z}=\sum z^{-n}/n!$ has $c_{-1}=1$, so $\operatorname{Res}(e^{1/z},0)=1$; $\sin(1/z)=\frac1z-\frac1{6z^3}+\cdots$ has residue $1$.
:::

::: {#rmk-residues-and-computation-1 .remark name="When to use which formula"}
For a simple pole of $g/h$ use $g(z_0)/h'(z_0)$: it needs no limits. For a higher-order pole, differentiating $(z-z_0)^kf$ can be long; if $f$ has a known Taylor-type factor (like $e^z/z^3$), reading the coefficient from the series is faster. A pole of order $k$ can be treated as a pole of order $k'\ge k$ in formula 3; the extra derivatives only produce zeros, which sometimes simplifies the algebra.
:::
