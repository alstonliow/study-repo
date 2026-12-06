---
title: "Zeros, Poles and Meromorphic Functions"
sources: [mit1804-7, mit1804-8]
requires: [math/complex-analysis/series-and-singularities/classification-of-singularities]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 7 (section 7.4.1) and topic 8 (sections 8.1 and 8.2), in our own wording; the identity theorem is our own addition, proved with the connectedness argument used for the maximum modulus principle. -->

The Taylor expansion at a zero shows that an analytic function vanishes "like a power" there. Reciprocals turn zeros into poles, which explains why poles are as tame as zeros. This note collects the consequences: zeros are isolated, an analytic function is determined by its values near a point, and quotients of analytic functions have only poles.

::: {#def-order-of-zero .definition name="Order of a zero"}
Let $f$ be analytic at $z_0$ with $f\not\equiv0$ near $z_0$. Its Taylor series is $f(z)=\sum_{n\ge m}a_n(z-z_0)^n$ with $a_m\ne0$ (the first nonzero coefficient); $m\ge0$ is the *order of the zero* of $f$ at $z_0$. A zero of order $1$ is *simple*; $f(z_0)\ne0$ means order $0$. Equivalently $f(z)=(z-z_0)^mg(z)$ with $g$ analytic and $g(z_0)\ne0$.
:::

::: {#thm-zeros-isolated .theorem name="Zeros are isolated"}
If $f$ is analytic and not identically zero on a disk about $z_0$ with $f(z_0)=0$, then there is a deleted disk about $z_0$ on which $f\ne0$.
:::

::: {.proof}
Write $f(z)=(z-z_0)^mg(z)$ as above, $m\ge1$. Since $g$ is continuous at $z_0$ with $g(z_0)\ne0$, $g\ne0$ on a small disk about $z_0$. On the corresponding deleted disk both $(z-z_0)^m$ and $g(z)$ are nonzero, so $f\ne0$.
:::

::: {#thm-identity .theorem name="Identity theorem"}
Let $f,g$ be analytic on a region $\Omega$. If $f=g$ on a set that has a limit point in $\Omega$ (for example on a small disk, or on a sequence $z_n\to z^*\in\Omega$), then $f=g$ on all of $\Omega$.
:::

::: {.proof}
1. Put $h=f-g$ and let $S$ be the set of $z\in\Omega$ such that $h\equiv0$ on some disk about $z$. By definition $S$ is open.

2. $S$ is nonempty: let $z^*\in\Omega$ be the limit point, $h(z_n)=0$, $z_n\to z^*$, $z_n\ne z^*$. By continuity $h(z^*)=0$. If $h\not\equiv0$ near $z^*$, then $z^*$ would be a zero of finite order and isolated (@thm-zeros-isolated), contradicting that the zeros $z_n$ accumulate at it. So $h\equiv0$ near $z^*$ and $z^*\in S$.

3. $S$ is closed in $\Omega$: let $w\in\Omega$ be a limit of points of $S$. Then $h=0$ on a set accumulating at $w$, so by the argument of step 2, $h\equiv0$ near $w$, that is $w\in S$.

4. As $\Omega$ is connected, $S=\Omega$, so $f=g$ on $\Omega$.
:::

The identity theorem is why analytic continuation is unique (analytic continuation, treated later in this part) and why a formula valid on the real axis, such as $\sin^2x+\cos^2x=1$, remains valid in the complex plane.

::: {#prp-pole-order-quotient .proposition name="Poles from quotients"}
1. $z_0$ is a pole of order $k$ of $f$ iff $f(z)=\dfrac{g(z)}{(z-z_0)^k}$ with $g$ analytic at $z_0$ and $g(z_0)\ne0$.
2. $z_0$ is a pole of order $k$ of $f$ iff $1/f$ has a zero of order $k$ there.
3. If $f=g/h$ with $g,h$ analytic at $z_0$, $h$ has a zero of order $m$ and $g$ has a zero of order $n$ ($n<m$ or $g(z_0)\neq0$), then $f$ has a pole of order $m-n$ at $z_0$; if $n\ge m$ the singularity is removable.
:::

::: {.proof}
1. This is the Laurent series of a pole with the factor $(z-z_0)^{-k}$ pulled out.

2. By part 1, $1/f=(z-z_0)^k/g$ and $1/g$ is analytic near $z_0$ and nonzero there; conversely a zero of order $k$ of $1/f$ is $(z-z_0)^kg_1$ with $g_1(z_0)\neq0$, so $f=(z-z_0)^{-k}/g_1$.

3. Write $g=(z-z_0)^ng_1$, $h=(z-z_0)^mh_1$ with $g_1(z_0),h_1(z_0)\neq0$; then $f=(z-z_0)^{n-m}\,g_1/h_1$, and $g_1/h_1$ is analytic and nonzero at $z_0$.
:::

::: {#def-meromorphic .definition name="Holomorphic and meromorphic"}
A function is *holomorphic* on an open set if it is complex differentiable at each point (a synonym of analytic in this course). It is *meromorphic* on the set if it is analytic everywhere except at isolated points, each of which is a pole. Rational functions and $\tan z$, $\cot z$, $1/\sin z$ are meromorphic on $\mathbb C$; $e^{1/z}$ is not meromorphic at $0$.
:::

::: {#exm-zeros-and-poles .example name="Locating zeros and poles"}
1. $\sin z$ has simple zeros at $k\pi$: $\sin z=\pm(z-k\pi)\bigl(1-\cdots\bigr)$ since $(\sin z)'=\cos k\pi=\pm1\ne0$. So $\dfrac1{\sin z}$ has simple poles there.
2. $\dfrac1{\sin^2z}$ has a double pole at $0$: $\sin z=z(1-z^2/6+\cdots)$, so $\sin^2z=z^2(1-z^2/3+\cdots)$.
3. $\tan z=\dfrac{\sin z}{\cos z}$: $\cos z=0$ at $\pi/2+k\pi$ with $(\cos z)'=-\sin z=\mp1\ne0$, simple zero, while $\sin z\neq0$ there: simple poles.
4. $\dfrac{z^2-1}{z^3-z}$ has numerator zeros at $\pm1$ and denominator zeros at $0,\pm1$; since $\dfrac{z^2-1}{z(z^2-1)}=\dfrac1z$, the points $\pm1$ are removable and $0$ is a simple pole.
5. $\dfrac1{e^z-1}$ has simple poles at $2\pi ik$ (derivative of $e^z-1$ there is $1$).
:::
