---
title: "Laurent Series"
sources: [mit1804-7]
requires: [math/complex-analysis/series-and-singularities/taylor-series-of-analytic-functions]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 7 (section 7.7) and recitation 7, in our own wording; the three expansions are checked numerically. -->

Near a point where $f$ is not analytic there is no Taylor series. Laurent's theorem provides the replacement: on an annulus around the point $f$ is a sum of a power series in $(z-z_0)$ and a power series in $1/(z-z_0)$. The negative powers describe the singularity, and the coefficient of $(z-z_0)^{-1}$ will give the residue.

::: {#thm-laurent .theorem name="Laurent's theorem"}
Let $f$ be analytic on the annulus $A:\ r_1<|z-z_0|<r_2$ ($0\le r_1<r_2\le\infty$). Then on $A$
$$
f(z)=\sum_{n=1}^\infty\frac{b_n}{(z-z_0)^n}+\sum_{n=0}^\infty a_n(z-z_0)^n,
$$
with coefficients, for any circle $C:|z-z_0|=r$ with $r_1<r<r_2$ traversed counterclockwise,
$$
a_n=\frac1{2\pi i}\oint_C\frac{f(w)}{(w-z_0)^{n+1}}\,dw,\qquad b_n=\frac1{2\pi i}\oint_Cf(w)\,(w-z_0)^{n-1}\,dw.
$$
The first sum converges for $|z-z_0|>r_1$, the second for $|z-z_0|<r_2$.
:::

The sum $\sum b_n(z-z_0)^{-n}$ is the *principal (singular) part* and $\sum a_n(z-z_0)^n$ the *regular (analytic) part*. It is convenient to write both as one sum $\sum_{n\in\mathbb Z}c_n(z-z_0)^n$ with $c_{-n}=b_n$.

The proof is the proof of Taylor's theorem, applied to the two boundary circles of the annulus.

::: {.proof}
1. Fix $z\in A$ and choose circles $C_{\text{out}}:|w-z_0|=\rho_2$ and $C_{\text{in}}:|w-z_0|=\rho_1$ with $r_1<\rho_1<|z-z_0|<\rho_2<r_2$. Join them by a cut; applying Cauchy's integral formula to the region between the circles, with the two sides of the cut cancelling, gives
$$
f(z)=\frac1{2\pi i}\oint_{C_{\text{out}}}\frac{f(w)}{w-z}\,dw-\frac1{2\pi i}\oint_{C_{\text{in}}}\frac{f(w)}{w-z}\,dw .
$$

2. *Outer circle.* Here $|z-z_0|<|w-z_0|$, and exactly as in the proof of Taylor's theorem $\frac1{w-z}=\sum_{n\ge0}\frac{(z-z_0)^n}{(w-z_0)^{n+1}}$. Integrating term by term gives $\sum_{n\ge0}a_n(z-z_0)^n$ with the stated $a_n$.

3. *Inner circle.* Here $|w-z_0|<|z-z_0|$, so we expand the other way:
$$
-\frac1{w-z}=\frac1{(z-z_0)-(w-z_0)}=\frac1{z-z_0}\cdot\frac1{1-\frac{w-z_0}{z-z_0}}=\sum_{n\ge1}\frac{(w-z_0)^{n-1}}{(z-z_0)^n}.
$$
Integrating $f(w)$ times this over $C_{\text{in}}$ gives $\sum_{n\ge1}b_n(z-z_0)^{-n}$ with $b_n=\frac1{2\pi i}\oint f(w)(w-z_0)^{n-1}dw$.

4. By the deformation theorem the integrals defining $a_n$ and $b_n$ may be taken over any circle in $A$ (the integrands are analytic on $A$).
:::

::: {#prp-laurent-uniqueness .proposition name="Uniqueness"}
If $\sum_{n\in\mathbb Z}c_n(z-z_0)^n$ converges to $f$ on an annulus about $z_0$, it is the Laurent series of $f$ there.
:::

::: {.proof}
Integrate the series term by term over a circle $|z-z_0|=r$ in the annulus after multiplying by $(z-z_0)^{-k-1}$. By @thm-integral-of-power only the term $n=k$ survives and gives $2\pi i\,c_k$, so $c_k=\frac1{2\pi i}\oint f(z)(z-z_0)^{-k-1}dz$.
:::

Hence any method that produces a Laurent expansion on the right annulus produces *the* expansion.

::: {#exm-laurent-rational .example name="The same function in three annuli"}
Let $f(z)=\dfrac1{(z-1)(z-2)}=\dfrac1{z-2}-\dfrac1{z-1}$ (partial fractions). It is analytic in $|z|<1$, $1<|z|<2$ and $|z|>2$, and has a different Laurent series in each.

1. $|z|<1$: $\dfrac1{z-2}=-\dfrac12\dfrac1{1-z/2}=-\sum\dfrac{z^n}{2^{n+1}}$ and $-\dfrac1{z-1}=\dfrac1{1-z}=\sum z^n$. So $f=\sum_{n\ge0}\bigl(1-2^{-n-1}\bigr)z^n$ (a Taylor series).
2. $1<|z|<2$: now $|1/z|<1$, so $-\dfrac1{z-1}=-\dfrac1z\dfrac1{1-1/z}=-\sum_{n\ge0}z^{-n-1}$, while the first term is as before. So $f=-\sum_{n\ge0}z^{-n-1}-\sum_{n\ge0}\dfrac{z^n}{2^{n+1}}$.
3. $|z|>2$: both $|1/z|$ and $|2/z|$ are $<1$: $\dfrac1{z-2}=\sum_{n\ge0}2^nz^{-n-1}$ and $-\dfrac1{z-1}=-\sum z^{-n-1}$. So $f=\sum_{n\ge0}(2^n-1)z^{-n-1}$.

All three agree numerically with $f$ at test points such as $z=0.4+0.3i$, $1.4+0.7i$ and $3+i$.
:::

::: {#exm-laurent-at-singularity .example name="Laurent series at an isolated singularity"}
1. $\dfrac{1+2z^2}{z^3+z^5}=\dfrac1{z^3}\cdot\dfrac{1+2z^2}{1+z^2}=\dfrac1{z^3}\left(2-\dfrac1{1+z^2}\right)$. Expanding $\dfrac1{1+z^2}=\sum(-z^2)^n=1-z^2+z^4-\cdots$ for $|z|<1$ gives $2-\dfrac1{1+z^2}=1+z^2-z^4+z^6-\cdots$, so on $0<|z|<1$
$$
f(z)=\frac1{z^3}+\frac1z-z+z^3-\cdots .
$$
The principal part is $z^{-3}+z^{-1}$.
2. $e^{1/z}=\sum_{n\ge0}\dfrac{z^{-n}}{n!}$ on $0<|z|<\infty$: infinitely many negative powers.
3. $\dfrac{\sin z}z=1-\dfrac{z^2}{3!}+\cdots$: no negative powers.
:::
