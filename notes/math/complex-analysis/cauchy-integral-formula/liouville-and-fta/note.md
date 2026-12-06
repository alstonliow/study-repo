---
title: "Liouville's Theorem and the Fundamental Theorem of Algebra"
sources: [mit1804-1, mit1804-4]
requires: [math/complex-analysis/cauchy-integral-formula/formula-for-derivatives]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 1 (section 1.2) and topic 4 (section 4.6), in our own wording. -->

The derivative formula bounds $f'$ at the centre of a circle by the size of $f$ on it. If $f$ is bounded on the whole plane we may take the circle as large as we like, and the bound on $f'$ goes to zero. This turns out to settle the old question of whether every polynomial has a root.

::: {#thm-cauchy-estimates .theorem name="Cauchy's estimate"}
If $f$ is analytic on a disk containing $|z-z_0|\le r$ and $|f|\le M$ on the circle $|z-z_0|=r$, then
$$
|f^{(n)}(z_0)|\le\frac{n!\,M}{r^n}.
$$
:::

::: {.proof}
By @thm-cauchy-derivative-formula with $C$ the circle, $f^{(n)}(z_0)=\frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z-z_0)^{n+1}}dz$. On $C$ the integrand has modulus at most $M/r^{n+1}$ and $C$ has length $2\pi r$, so by the $ML$ estimate $|f^{(n)}(z_0)|\le\frac{n!}{2\pi}\cdot\frac{M}{r^{n+1}}\cdot2\pi r=\frac{n!M}{r^n}$.
:::

::: {#thm-liouville .theorem name="Liouville's theorem"}
A bounded entire function is constant.
:::

::: {.proof}
1. Let $|f|\le M$ on $\mathbb C$ and fix $z_0$. By Cauchy's estimate with $n=1$, $|f'(z_0)|\le M/r$ for every $r>0$.

2. Letting $r\to\infty$ gives $f'(z_0)=0$. Since $z_0$ was arbitrary, $f'\equiv0$.

3. A function whose derivative vanishes everywhere is constant: by @thm-ftc-complex, $f(z)-f(0)=\int_{[0,z]}f'\,d\zeta=0$ for every $z$.
:::

This explains why $\sin z$ and $\cos z$ are unbounded (@prp-trig-real-imag): they are entire and not constant.

::: {#thm-fta-complex .theorem name="Fundamental theorem of algebra"}
Every nonconstant polynomial $p(z)=a_nz^n+\dots+a_0$ with complex coefficients has a root in $\mathbb C$. Consequently $p(z)=a_n(z-r_1)\cdots(z-r_n)$ with $n$ roots counted with multiplicity.
:::

::: {.proof}
1. *$|p(z)|\to\infty$.* Let $A=\max_{k<n}|a_k/a_n|$. For $|z|\ge1$,
$$
\left|\frac{a_{n-1}}{a_n}z^{n-1}+\dots+\frac{a_0}{a_n}\right|\le nA|z|^{n-1},
$$
so $|p(z)|\ge|a_n||z|^n\bigl(1-\tfrac{nA}{|z|}\bigr)\ge\tfrac12|a_n||z|^n$ for $|z|\ge\max(1,2nA)$. Thus $|p(z)|\to\infty$ as $|z|\to\infty$.

2. Suppose $p$ has no root. Then $g=1/p$ is entire.

3. By step 1 there is $R$ with $|p(z)|\ge1$ for $|z|\ge R$, so $|g|\le1$ there. On the compact disk $|z|\le R$ the continuous $g$ is bounded. Hence $g$ is bounded and entire, so constant by Liouville. Then $p$ is constant, contradicting $n\ge1$.

4. So $p$ has a root $r_1$. Dividing, $p(z)=(z-r_1)q(z)$ with $q$ a polynomial of degree $n-1$ (the remainder is $p(r_1)=0$); induction on $n$ gives the factorization.
:::
