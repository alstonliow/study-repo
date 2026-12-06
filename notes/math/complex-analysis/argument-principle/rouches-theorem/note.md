---
title: "Rouché's Theorem"
sources: [mit1804-11]
requires: [math/complex-analysis/argument-principle/principle-of-the-argument]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 11 (section 11.2.3), in our own wording; the proof uses that $(f+h)/f$ stays in a disk avoiding $0$, which is a shortcut of the course's argument. The root location is checked numerically. -->

If we perturb a function by something smaller than the function itself on a curve, we do not change how many zeros it has inside. This lets us count zeros of complicated functions by comparing them with simple ones, and it gives a short proof of the fundamental theorem of algebra.

::: {#thm-rouche .theorem name="Rouché's theorem"}
Let $C$ be a simple closed curve, and let $f,h$ be analytic on and inside $C$ except for finitely many poles, none on $C$. Suppose
$$
|h(z)|<|f(z)|\quad\text{for all }z\in C.
$$
Then $f$ and $f+h$ have no zeros on $C$, and
$$
Z_{f+h,C}-P_{f+h,C}=Z_{f,C}-P_{f,C}.
$$
In particular, if $f$ and $h$ have no poles, then $f$ and $f+h$ have the same number of zeros inside $C$.
:::

The picture behind the proof: a person (the point $f(z)$) walks along the curve $f\circ C$ with a dog (the point $f(z)+h(z)$) on a leash shorter than the distance of the person to the tree at $0$. The dog can never get around the tree without the person doing so too.

::: {.proof}
1. On $C$, $|f|>|h|\ge0$, so $f\ne0$ there; and $|f+h|\ge|f|-|h|>0$, so $f+h\ne0$ on $C$. Neither has poles on $C$. So the argument principle applies to $f$ and to $f+h$.

2. Put $g=(f+h)/f=1+h/f$. On $C$, $|g-1|=|h|/|f|<1$: the curve $g\circ C$ lies in the open disk of radius $1$ about $1$, which does not contain $0$ and lies in the right half-plane. A closed curve in the right half-plane cannot wind around $0$ (its argument stays in $(-\pi/2,\pi/2)$ and returns to its start), so $\operatorname{Ind}(g\circ C,0)=0$, that is $\frac1{2\pi i}\oint_C\frac{g'}g\,dz=0$.

3. Since $g=(f+h)/f$, $\dfrac{g'}g=\dfrac{(f+h)'}{f+h}-\dfrac{f'}f$.

4. Integrating over $C$ and using step 2: $\oint_C\frac{(f+h)'}{f+h}dz=\oint_C\frac{f'}fdz$. By the argument principle these are $2\pi i(Z_{f+h,C}-P_{f+h,C})$ and $2\pi i(Z_{f,C}-P_{f,C})$, which proves the claim.
:::

::: {#exm-rouche-roots .example name="Locating roots"}
1. *All five roots of $z^5+3z+1$ lie in $|z|<2$.* Take $f=z^5$ and $h=3z+1$ on $|z|=2$: $|f|=32$ and $|h|\le7<32$. $f$ has the root $0$ with multiplicity $5$ inside the circle, so $f+h$ has $5$ roots inside as well, all of them.
2. *$z+3+2e^z$ has exactly one root in the left half-plane.* Take $f=z+3$ and $h=2e^z$ on the contour $C_R$ consisting of the imaginary segment from $iR$ to $-iR$ and the left semicircle of radius $R$. On the segment $z=iy$: $|f|=|3+iy|\ge3>2=|2e^{iy}|=|h|$. On the semicircle $z=x+iy$ with $x\le0$: $|h|=2e^x\le2$ while $|f|\ge R-3>2$ for $R>5$. The only zero of $f$ in the half-plane is $-3$, so $f+h$ has exactly one zero there for every large $R$, hence one in the whole left half-plane (numerically it is $z\approx-3.09$).
:::

::: {#thm-fta-rouche .theorem name="Fundamental theorem of algebra, by Rouché"}
Every polynomial $p(z)=z^n+a_{n-1}z^{n-1}+\dots+a_0$ has exactly $n$ roots in $\mathbb C$, and they all lie in the disk $|z|\le\max\bigl(1,n|a_{n-1}|,\dots,n|a_0|\bigr)$.
:::

::: {.proof}
1. Let $M=\max(1,n|a_{n-1}|,\dots,n|a_0|)$ and $\rho>M$; take $f=z^n$, $h=p-f=a_{n-1}z^{n-1}+\dots+a_0$ on $|z|=\rho$.

2. Then $|h|\le|a_{n-1}|\rho^{n-1}+\dots+|a_0|\le\frac{M}{n}\bigl(\rho^{n-1}+\dots+1\bigr)\le M\rho^{n-1}<\rho^n=|f|$ (using $\rho>1$ so that each $\rho^k\le\rho^{n-1}$, and $\rho>M$).

3. By Rouché, $p=f+h$ has as many zeros in $|z|<\rho$ as $z^n$, namely $n$. Letting $\rho\downarrow M$ (or just $\rho\to\infty$) shows $p$ has $n$ roots in all, none of modulus larger than $M$.
:::
