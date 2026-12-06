---
title: "The Cauchy–Riemann Equations"
sources: [mit1804-2]
requires: [math/complex-analysis/analytic-functions/complex-derivative]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 2 (sections 2.7 and 2.8), in our own wording; the matrix form of the derivative is our own addition. -->

Writing $f=u+iv$ turns one complex function into two real ones. Complex differentiability must then impose a relation between $u$ and $v$. The relation is the pair of Cauchy–Riemann equations, and it gives both a test for analyticity and a way to compute $f'$ from real partial derivatives.

::: {#thm-cauchy-riemann .theorem name="Cauchy–Riemann equations"}
Let $f=u+iv$ with $u,v$ real-valued, $z_0=x_0+iy_0$.

1. If $f$ is complex differentiable at $z_0$, then the partial derivatives of $u,v$ exist at $(x_0,y_0)$ and satisfy
$$
u_x=v_y,\qquad u_y=-v_x,
$$
and $f'(z_0)=u_x+iv_x$.
2. Conversely, if $u,v$ have continuous partial derivatives on a disk about $z_0$ satisfying the equations at every point of the disk, then $f$ is analytic on that disk.
:::

The proof of the first part has the idea that explains the equations: let $h\to0$ along the two coordinate directions and compare.

::: {.proof}
1. Let $f'(z_0)=a+ib$. The limit defining it exists along every path, so we can take $h=t$ real, $t\to0$:
$$
f'(z_0)=\lim_{t\to0}\frac{u(x_0+t,y_0)-u(x_0,y_0)}t+i\,\frac{v(x_0+t,y_0)-v(x_0,y_0)}t=u_x+iv_x.
$$
This also shows that $u_x,v_x$ exist.

2. Take $h=it$ with $t$ real, $t\to0$: since $1/i=-i$,
$$
f'(z_0)=\lim_{t\to0}\frac{f(z_0+it)-f(z_0)}{it}=-i\,(u_y+iv_y)=v_y-iu_y.
$$

3. The two expressions for $f'(z_0)$ must be equal. Comparing real and imaginary parts, $u_x=v_y$ and $v_x=-u_y$, which are the equations.

For the converse, let $h=s+it$ be small.

4. Continuous partials make $u$ and $v$ real differentiable (this is the criterion of @sec-math-calculus-multivariable-differentiation-differentials-and-chain-rule): $u(x_0+s,y_0+t)-u(x_0,y_0)=u_xs+u_yt+o(|h|)$, and likewise for $v$.

5. Combine the two linear approximations, using the equations to replace $u_y=-v_x$ and $v_y=u_x$:
$$
f(z_0+h)-f(z_0)=(u_xs-v_xt)+i(v_xs+u_xt)+o(|h|)=(u_x+iv_x)(s+it)+o(|h|).
$$

6. Divide by $h=s+it$: the quotient equals $u_x+iv_x+o(|h|)/h$, which tends to $u_x+iv_x$. So $f$ is differentiable at $z_0$. Since the hypothesis holds at all points of the disk, $f$ is analytic there.
:::

::: {#rmk-cauchy-riemann-equations-1 .remark name="The equations as a matrix condition"}
The real derivative of $(x,y)\mapsto(u,v)$ is the Jacobian $\begin{pmatrix}u_x&u_y\\v_x&v_y\end{pmatrix}$. The Cauchy–Riemann equations say exactly that it has the form $\begin{pmatrix}a&-b\\b&a\end{pmatrix}$, which is multiplication by the complex number $a+ib=f'(z_0)$ (@sec-math-complex-analysis-complex-numbers-and-functions-roots-and-de-moivre). So *complex differentiable* means *real differentiable with a Jacobian that is a rotation followed by a stretch*. The determinant is $u_x^2+v_x^2=|f'(z_0)|^2$.
:::

::: {#prp-cr-all-the-way .proposition name="Four ways to write $f'$"}
For an analytic $f=u+iv$,
$$
f'=u_x+iv_x=v_y-iu_y=\frac{\partial f}{\partial x}=-i\,\frac{\partial f}{\partial y}.
$$
:::

This is the content of steps 1 and 2 of the proof. A compact form of the equations is $\dfrac{\partial f}{\partial\bar z}=\frac12\bigl(\partial_x+i\partial_y\bigr)f=0$: analytic functions do not depend on $\bar z$.

::: {#exm-cr-computations .example name="Using the equations"}
1. $f=z^2=(x^2-y^2)+2xyi$: $u_x=2x=v_y$ and $u_y=-2y=-v_x$. The equations hold everywhere with continuous partials, so $f$ is entire, and $f'=u_x+iv_x=2x+2iy=2z$.
2. $f=e^z=e^x\cos y+ie^x\sin y$: $u_x=e^x\cos y=v_y$ and $u_y=-e^x\sin y=-v_x$. So $e^z$ is entire with $(e^z)'=u_x+iv_x=e^x\cos y+ie^x\sin y=e^z$.
3. $f=\bar z=x-iy$: $u_x=1$ but $v_y=-1$. The equations fail at every point, so $\bar z$ is nowhere differentiable, as found in @exm-conjugate-not-differentiable.
4. $f=|z|^2=x^2+y^2$ ($v=0$): the equations say $2x=0$ and $2y=0$, so they hold only at $0$. So $|z|^2$ is differentiable at $0$ but analytic nowhere.
:::

::: {#fig-cauchy-riemann-equations-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.3]
\draw[->] (-0.4,0) -- (2.6,0) node[lab, right] {$x$}; \draw[->] (0,-0.4) -- (0,2.3) node[lab, above] {$y$};
\node[dot] at (1,1) {}; \node[lab, below left] at (1,1) {$z_0$};
\draw[primary, emph, ->] (1,1) -- (2.1,1) node[midway, below, lab] {$h=t$};
\draw[accent, emph, ->] (1,1) -- (1,2.1) node[midway, left, lab] {$h=it$};
\draw[faint] (1,1) circle (0.7);
\end{tikzpicture}
\end{center}
```

The two directions used in the proof. Both must give the same limit $f'(z_0)$; comparing them yields the Cauchy–Riemann equations.

:::
