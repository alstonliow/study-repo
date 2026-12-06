---
title: "The Complex Derivative and Analytic Functions"
sources: [mit1804-2]
requires: [math/complex-analysis/analytic-functions/limits-and-continuity]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 2 (section 2.6), in our own wording. -->

We copy the real definition of the derivative as the limit of a difference quotient. The change is that $h$ now ranges over a whole neighbourhood of $0$ in the plane, so the quotient has to tend to the same number however $h$ approaches $0$. This is a far stronger demand than for real functions, and it is the reason complex differentiable functions are so rigid.

::: {#def-complex-derivative .definition name="Complex derivative"}
Let $f$ be defined on a disk about $z_0$. If the limit
$$
f'(z_0)=\lim_{h\to0}\frac{f(z_0+h)-f(z_0)}{h}
$$
exists ($h\in\mathbb C\setminus\{0\}$), $f$ is *complex differentiable* at $z_0$ and $f'(z_0)$ is its derivative.
:::

::: {#def-analytic .definition name="Analytic (holomorphic) function"}
$f$ is *analytic* (also called *holomorphic*) at $z_0$ if it is complex differentiable at every point of some disk about $z_0$. It is analytic on an open set $\Omega$ if it is analytic at each point of $\Omega$. A function analytic on all of $\mathbb C$ is *entire*.
:::

Being differentiable at the single point $z_0$ is not enough; analyticity requires a whole neighbourhood. We will see in @sec-math-complex-analysis-cauchy-integral-formula-formula-for-derivatives that an analytic function is automatically differentiable infinitely often.

::: {#prp-derivative-rules .proposition name="Rules of differentiation"}
If $f,g$ are differentiable at $z_0$ then so are $f+g$, $cf$, $fg$, and $f/g$ (when $g(z_0)\ne0$), and
$$
(fg)'=f'g+fg',\qquad \Bigl(\frac fg\Bigr)'=\frac{f'g-fg'}{g^2}.
$$
If $g$ is differentiable at $z_0$ and $f$ at $g(z_0)$, the chain rule $(f\circ g)'(z_0)=f'(g(z_0))\,g'(z_0)$ holds. For a positive integer $n$, $(z^n)'=nz^{n-1}$.
:::

::: {.proof}
The proofs for real functions use only the algebra of limits and the identity
$$
f(z_0+h)g(z_0+h)-f(z_0)g(z_0)=\bigl(f(z_0+h)-f(z_0)\bigr)g(z_0+h)+f(z_0)\bigl(g(z_0+h)-g(z_0)\bigr),
$$
together with continuity of $g$ at $z_0$ (which follows from differentiability: $g(z_0+h)-g(z_0)=h\cdot\frac{g(z_0+h)-g(z_0)}h\to0$). Dividing by $h$ and letting $h\to0$ gives the product rule; the other rules are proved as in the real case from @prp-limit-rules. For $z^n$, the binomial theorem gives $(z+h)^n-z^n=nz^{n-1}h+\binom n2z^{n-2}h^2+\dots+h^n$, so the difference quotient is $nz^{n-1}+h\,(\cdots)\to nz^{n-1}$.
:::

Consequently polynomials are entire and rational functions are analytic wherever the denominator does not vanish.

::: {#exm-conjugate-not-differentiable .example name="The conjugate is nowhere differentiable"}
Let $f(z)=\bar z$. Then
$$
\frac{f(z_0+h)-f(z_0)}h=\frac{\bar h}{h}.
$$
Take $h=t$ real: the quotient is $1$. Take $h=it$ with $t$ real: it is $\overline{it}/(it)=-it/(it)=-1$. The two limits differ, so $\bar z$ has no derivative at any point. The same happens with $\operatorname{Re}z$, $\operatorname{Im}z$ and $|z|^2$ (except that $|z|^2$ is differentiable at $0$ only).
:::

::: {#exm-derivative-direction .example name="Why direction matters"}
For $f(z)=z^2$ and $h=re^{i\alpha}$ we have $\dfrac{(z+h)^2-z^2}h=2z+h\to2z$ for every direction $\alpha$ of approach, so the limit exists. For $\bar z$ the quotient $\bar h/h=e^{-2i\alpha}$ depends on the direction, which is why no limit exists. In the matrix picture of @sec-math-complex-analysis-complex-numbers-and-functions-roots-and-de-moivre, a complex derivative means that the real derivative of $(x,y)\mapsto(u,v)$ acts as a rotation-stretch; see @thm-cauchy-riemann.
:::
