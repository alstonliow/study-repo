---
title: "Elementary Functions: Sine, Cosine, Hyperbolic Functions and Powers"
sources: [mit1804-1, mit1804-2]
requires: [math/complex-analysis/analytic-functions/cauchy-riemann-equations]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 2 (section 2.9), in our own wording; formulas checked in Python. -->

The functions of calculus extend to the complex plane, and their complex versions are both simpler and richer than the real ones. For the exponential the extension is already defined; the others follow from it through Euler's formula.

::: {#def-complex-trig .definition name="Complex sine, cosine and hyperbolic functions"}
$$
\cos z=\frac{e^{iz}+e^{-iz}}2,\quad \sin z=\frac{e^{iz}-e^{-iz}}{2i},\quad \cosh z=\frac{e^{z}+e^{-z}}2,\quad \sinh z=\frac{e^{z}-e^{-z}}2.
$$
For real $z$ they are the usual functions, by Euler's formula. All four are entire, being combinations of $e^{z}$ and $e^{-z}$.
:::

::: {#prp-trig-identities .proposition name="Identities and derivatives"}
For all complex $z,w$:

1. $\cos^2z+\sin^2z=1$, $\cosh^2z-\sinh^2z=1$.
2. $\cos(z+w)=\cos z\cos w-\sin z\sin w$ and $\sin(z+w)=\sin z\cos w+\cos z\sin w$.
3. $\cos(iz)=\cosh z$, $\sin(iz)=i\sinh z$.
4. $(\sin z)'=\cos z$, $(\cos z)'=-\sin z$, $(\sinh z)'=\cosh z$, $(\cosh z)'=\sinh z$.
:::

::: {.proof}
1. Compute $\cos^2z+\sin^2z=\frac{(e^{iz}+e^{-iz})^2-(e^{iz}-e^{-iz})^2}{4}=\frac{4e^{iz}e^{-iz}}{4}=1$; the hyperbolic identity is the same with $e^{z}$ in place of $e^{iz}$.

2. Put $a=e^{iz}$ and $b=e^{iw}$. Then $\cos z\cos w=\frac14(a+a^{-1})(b+b^{-1})$ and $\sin z\sin w=-\frac14(a-a^{-1})(b-b^{-1})$, so
$$
\cos z\cos w-\sin z\sin w=\tfrac14\bigl[(a+a^{-1})(b+b^{-1})+(a-a^{-1})(b-b^{-1})\bigr]=\tfrac14\bigl[2ab+2a^{-1}b^{-1}\bigr]=\cos(z+w),
$$
because $ab=e^{i(z+w)}$. The sine formula is proved in the same way.

3. Replace $z$ by $iz$ in the definitions: $\cos(iz)=\frac{e^{-z}+e^{z}}{2}=\cosh z$ and $\sin(iz)=\frac{e^{-z}-e^{z}}{2i}=i\,\frac{e^{z}-e^{-z}}{2}$ since $\frac{-1}{i}=i$.

4. Differentiate using $(e^{az})'=ae^{az}$ (@exm-cr-computations): $(\sin z)'=\frac{ie^{iz}+ie^{-iz}}{2i}=\cos z$, and similarly for the others.
:::

::: {#prp-trig-real-imag .proposition name="Real and imaginary parts"}
With $z=x+iy$,
$$
\cos z=\cos x\cosh y-i\sin x\sinh y,\qquad \sin z=\sin x\cosh y+i\cos x\sinh y.
$$
In particular $\sin z$ and $\cos z$ are unbounded on $\mathbb C$, and $\sin z=0$ exactly for $z=k\pi$, $k\in\mathbb Z$.
:::

::: {.proof}
1. By the addition formula, $\cos(x+iy)=\cos x\cos(iy)-\sin x\sin(iy)=\cos x\cosh y-i\sin x\sinh y$ using @prp-trig-identities part 3. The formula for $\sin$ is analogous.

2. Therefore $|\sin z|^2=\sin^2x\cosh^2y+\cos^2x\sinh^2y=\sin^2x+\sinh^2y$, using $\cosh^2=1+\sinh^2$. This is at least $\sinh^2y\to\infty$ as $|y|\to\infty$, so $\sin$ is unbounded, and it vanishes iff $\sin x=0$ and $\sinh y=0$, that is $y=0$ and $x\in\pi\mathbb Z$.
:::

Unlike the real sine, the complex sine is not bounded by $1$, although the identities look the same. This is a first sign that "bounded" is not a property of nonconstant entire functions; @thm-liouville makes it precise.

::: {#exm-trig-values .example name="Values to check"}
$\cos(i)=\cosh1\approx1.543$, and $\sin(1+i)=\sin1\cosh1+i\cos1\sinh1\approx1.298+0.635i$. (Both verified numerically.)
:::

::: {#prp-power-functions .proposition name="Powers and roots as analytic functions"}
1. On a domain where a branch of $\log$ is analytic, $(\log z)'=1/z$. The principal branch is analytic on $\mathbb C\setminus(-\infty,0]$.
2. On the same domain, $z^a=e^{a\log z}$ is analytic with $(z^a)'=az^{a-1}$ (with the same branch used in $z^{a-1}=e^{(a-1)\log z}$).
:::

::: {.proof}
1. A branch of $\log$ is continuous and satisfies $e^{\log z}=z$. If $w=\log z$ and $w'=\log(z+h)$, then $z+h-z=e^{w'}-e^{w}$, and $\dfrac{\log(z+h)-\log z}{h}=\dfrac{w'-w}{e^{w'}-e^{w}}\to\dfrac1{e^{w}}=\dfrac1z$ since $w'\to w$ by continuity and $(e^{w})'=e^{w}$.

2. By the chain rule, $(e^{a\log z})'=e^{a\log z}\,\dfrac az=a\,e^{(a-1)\log z}$, because $e^{a\log z}/z=e^{a\log z-\log z}$.
:::
