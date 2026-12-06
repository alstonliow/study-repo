---
title: "Cauchy's Integral Formula for Derivatives"
sources: [mit1804-4]
requires: [math/complex-analysis/cauchy-integral-formula/integral-formula]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 4 (sections 4.3 and 4.5), in our own wording; numerical values checked in Python. -->

If the values of $f$ inside a curve are given by an integral over the curve, then we can differentiate the integral to get the derivatives of $f$. The surprising conclusion is that an analytic function has *all* derivatives, and each is given by a similar formula. This is a major difference from real analysis.

::: {#thm-cauchy-derivative-formula .theorem name="Integral formula for derivatives"}
Under the hypotheses of @thm-cauchy-integral-formula, $f$ has derivatives of all orders at $z_0$, and
$$
f^{(n)}(z_0)=\frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z-z_0)^{n+1}}\,dz,\qquad n=0,1,2,\dots
$$
:::

The formula is what one obtains by differentiating $\frac1{2\pi i}\oint\frac{f(z)}{z-z_0}dz$ with respect to $z_0$ under the integral sign, since $\frac{d}{dz_0}(z-z_0)^{-1}=(z-z_0)^{-2}$, then $2(z-z_0)^{-3}$, and so on. We check that this is legitimate for the first derivative; the induction step is the same.

::: {.proof}
1. By @thm-cauchy-integral-formula, for $h$ small enough that $z_0$ and $z_0+h$ lie inside $C$,
$$
\frac{f(z_0+h)-f(z_0)}h=\frac1{2\pi i}\oint_C f(z)\,\frac1h\left(\frac1{z-z_0-h}-\frac1{z-z_0}\right)dz=\frac1{2\pi i}\oint_C\frac{f(z)}{(z-z_0-h)(z-z_0)}\,dz,
$$
since $\frac1{z-z_0-h}-\frac1{z-z_0}=\frac{h}{(z-z_0-h)(z-z_0)}$.

2. Subtract the candidate $\frac1{2\pi i}\oint_C\frac{f(z)}{(z-z_0)^2}dz$ and combine:
$$
\frac{f(z_0+h)-f(z_0)}h-\frac1{2\pi i}\oint_C\frac{f(z)}{(z-z_0)^2}\,dz=\frac h{2\pi i}\oint_C\frac{f(z)}{(z-z_0-h)(z-z_0)^2}\,dz,
$$
because $\frac1{(z-z_0-h)(z-z_0)}-\frac1{(z-z_0)^2}=\frac{h}{(z-z_0-h)(z-z_0)^2}$.

3. Let $d>0$ be the distance from $z_0$ to $C$ and take $|h|<d/2$. On $C$ we have $|z-z_0|\ge d$ and $|z-z_0-h|\ge d/2$, and $|f|\le M$. By the $ML$ estimate the right side of step 2 has modulus at most $\dfrac{|h|}{2\pi}\cdot\dfrac{M}{(d/2)d^2}\cdot L=\dfrac{|h|ML}{\pi d^3}$, where $L$ is the length of $C$.

4. This tends to $0$ as $h\to0$, so $f'(z_0)=\frac1{2\pi i}\oint_C\frac{f(z)}{(z-z_0)^2}dz$, which is the case $n=1$.

5. For $n\ge2$ repeat the argument with $f(z)/(z-z_0)^n$ in place of $f(z)/(z-z_0)$: the difference quotient of $(z-z_0)^{-n}$ is $n(z-z_0)^{-n-1}$ plus a term of order $h$ that is bounded in the same way, which yields the coefficient $n!/(2\pi i)$ by induction.
:::

::: {#cor-analytic-smooth .corollary name="Analytic functions are infinitely differentiable"}
If $f$ is analytic on an open set, then $f'$ is also analytic there, and so $f$ has complex derivatives of every order, each of them analytic. In particular $f'$ is continuous, which removes the extra assumption made in the proof of @thm-cauchy.
:::

The contrast with the real line is complete: there are differentiable real functions whose derivative is not differentiable, but a complex function that is differentiable once on an open set is differentiable infinitely often.

::: {#exm-derivative-formula .example name="Integrals via derivatives"}
1. $\oint_{|z|=2}\dfrac{e^{2z}}{(z-1)^4}\,dz=\dfrac{2\pi i}{3!}\,f'''(1)$ with $f=e^{2z}$, and $f'''=8e^{2z}$, so the value is $\dfrac{2\pi i\cdot8e^2}{6}=\dfrac{8\pi i\,e^2}3\approx61.9\,i$.
2. $\oint_{|z|=1}\dfrac{\sin z}{z^2}\,dz=2\pi i\,\dfrac{(\sin z)'}{1!}\Big|_{z=0}=2\pi i\cos0=2\pi i$.
:::
