---
title: "Harmonic Conjugates"
sources: [mit1804-5]
requires: [math/complex-analysis/harmonic-functions/harmonic-functions]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 5 (section 5.2) and recitation 5, in our own wording; the examples are ours, checked symbolically. -->

Every analytic function gives a harmonic $u=\operatorname{Re}f$. Conversely, given a harmonic $u$, can we find $v$ so that $u+iv$ is analytic? Locally, yes, and $v$ is unique up to a constant. The construction is a good illustration of the Cauchy–Riemann equations as differential equations for $v$.

::: {#def-harmonic-conjugate .definition name="Harmonic conjugate"}
If $u$ and $v$ are harmonic on a region and $u+iv$ is analytic there, then $v$ is a *harmonic conjugate* of $u$.
:::

The order matters: if $v$ is a conjugate of $u$ then $-u$ is a conjugate of $v$, because $v-iu=-i(u+iv)$ is analytic, but $v$ is not in general a conjugate of $u$ the other way round.

::: {#thm-conjugate-exists .theorem name="Existence and uniqueness of a conjugate"}
Let $u$ be harmonic on a simply connected region $\Omega$. Then $u$ has a harmonic conjugate $v$ on $\Omega$, and it is unique up to adding a real constant.
:::

::: {.proof}
1. By the Cauchy–Riemann equations $v$ must satisfy $v_x=-u_y$ and $v_y=u_x$. So we look for $v$ with gradient field $(-u_y,u_x)$.

2. By the criterion for gradient fields on a simply connected region (@thm-gradient-field-criterion), a field $(P,Q)=(-u_y,u_x)$ is a gradient iff $Q_x=P_y$. Here $Q_x=u_{xx}$ and $P_y=-u_{yy}$, and $u_{xx}=-u_{yy}$ is exactly the harmonicity of $u$. So a potential $v$ exists.

3. Any two potentials differ by a constant, since their gradients agree on a connected set.

4. For this $v$ the Cauchy–Riemann equations hold by construction, and its partial derivatives are continuous (they are $-u_y,u_x$), so $u+iv$ is analytic by @thm-cauchy-riemann. It follows that $v$ is harmonic by @thm-analytic-harmonic.
:::

::: {#exm-conjugate-computation .example name="Computing a conjugate"}
Find a harmonic conjugate of $u=x^3-3xy^2$.

1. $u_x=3x^2-3y^2$ and $u_y=-6xy$. We need $v_y=u_x=3x^2-3y^2$ and $v_x=-u_y=6xy$.

2. Integrate the first equation in $y$: $v=3x^2y-y^3+g(x)$.

3. Differentiate in $x$ and compare with the second equation: $v_x=6xy+g'(x)=6xy$, so $g'=0$ and $g$ is constant.

4. So $v=3x^2y-y^3$ (plus a constant), and indeed $u+iv=z^3$.
:::

::: {#exm-conjugate-sin-cosh .example name="A conjugate with hyperbolic functions"}
Let $u=\sin x\cosh y$. Then $u_x=\cos x\cosh y$, $u_y=\sin x\sinh y$, and $u_{xx}+u_{yy}=-\sin x\cosh y+\sin x\cosh y=0$, so $u$ is harmonic. We need $v_y=\cos x\cosh y$, so $v=\cos x\sinh y+g(x)$; then $v_x=-\sin x\sinh y+g'(x)$ must equal $-u_y=-\sin x\sinh y$, so $g$ is constant. Thus $v=\cos x\sinh y$, and $u+iv=\sin z$ by @prp-trig-real-imag.
:::

::: {#rmk-harmonic-conjugates-1 .remark name="Simple connectivity cannot be dropped"}
On the punctured plane $u=\ln|z|=\frac12\ln(x^2+y^2)$ is harmonic. A conjugate would have to be a continuous branch of $\arg z$ on the whole punctured plane, and none exists (@sec-math-complex-analysis-complex-numbers-and-functions-argument-and-branches). So $u$ has local conjugates (the branches of $\arg$ on slit planes) but no conjugate on $\mathbb C\setminus\{0\}$.
:::
