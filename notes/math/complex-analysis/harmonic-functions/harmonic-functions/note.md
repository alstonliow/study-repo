---
title: "Harmonic Functions"
sources: [mit1804-5]
requires: [math/complex-analysis/cauchy-integral-formula/formula-for-derivatives, math/calculus/multivariable/differentiation/partial-differential-equations]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 5 (sections 5.1 to 5.4), in our own wording. The Laplace equation is introduced in @sec-math-calculus-multivariable-differentiation-partial-differential-equations; harmonic functions of Brownian motion are in @sec-math-probability-brownian-motion-harmonic-functions-and-dirichlet-problem. -->

Real and imaginary parts of an analytic function are not arbitrary: each one satisfies Laplace's equation. Functions with this property, the harmonic functions, describe steady heat flow, electrostatic potentials and ideal fluid flow, so analytic functions give a large supply of solutions to these problems for free.

::: {#def-harmonic-plane .definition name="Harmonic function (planar)"}
A real function $u(x,y)$ with continuous second partial derivatives on an open set is *harmonic* if it satisfies Laplace's equation
$$
\Delta u=u_{xx}+u_{yy}=0 .
$$
:::

::: {#thm-analytic-harmonic .theorem name="Real and imaginary parts are harmonic"}
If $f=u+iv$ is analytic on an open set, then $u$ and $v$ are harmonic there.
:::

::: {.proof}
1. By @cor-analytic-smooth, $f'$ is analytic, so $f$ is infinitely differentiable and the real and imaginary parts $u,v$ have continuous partial derivatives of all orders, in particular continuous second derivatives. Hence the mixed partials are equal: $u_{xy}=u_{yx}$.

2. The Cauchy–Riemann equations give $u_x=v_y$ and $u_y=-v_x$. Differentiate the first with respect to $x$ and the second with respect to $y$:
$$
u_{xx}=v_{yx},\qquad u_{yy}=-v_{xy}.
$$

3. Adding, $u_{xx}+u_{yy}=v_{yx}-v_{xy}=0$ since mixed partials agree. So $u$ is harmonic.

4. For $v$, differentiate $v_y=u_x$ in $y$ and $v_x=-u_y$ in $x$: $v_{yy}=u_{xy}$, $v_{xx}=-u_{yx}$, and the sum is $0$.
:::

The proof is the reason it was important that analytic functions are infinitely differentiable: without it we could not differentiate the Cauchy–Riemann equations a second time.

::: {#exm-harmonic-examples .example name="Harmonic functions from analytic functions"}
1. $z^2=(x^2-y^2)+2xyi$: so $x^2-y^2$ and $2xy$ are harmonic. Check: $\Delta(x^2-y^2)=2-2=0$.
2. $z^3=(x^3-3xy^2)+i(3x^2y-y^3)$: the real part $x^3-3xy^2$ is harmonic, since $u_{xx}=6x$ and $u_{yy}=-6x$.
3. $e^z=e^x\cos y+ie^x\sin y$: both $e^x\cos y$ and $e^x\sin y$ are harmonic.
4. $\log z$ on a branch: $\operatorname{Re}\log z=\ln|z|=\tfrac12\ln(x^2+y^2)$ is harmonic on $\mathbb C\setminus\{0\}$ and $\operatorname{Im}\log z=\arg z$ on any branch.
5. A function that is *not* harmonic: $u=x^2+y^2=|z|^2$ has $\Delta u=4$, so it is not the real part of any analytic function.
:::

::: {#rmk-harmonic-functions-1 .remark name="Del notation"}
With $\nabla=(\partial_x,\partial_y)$, the Laplacian is $\Delta=\nabla\cdot\nabla$, the divergence of the gradient: $\Delta u=\operatorname{div}\operatorname{grad}u$. So $u$ is harmonic iff its gradient field is divergence free. This is the link to fluid flow in @sec-math-complex-analysis-harmonic-functions-complex-potentials-and-flows.
:::

::: {#fig-harmonic-functions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.9]
\draw[->] (-2.2,0) -- (2.4,0) node[lab, right] {$x$}; \draw[->] (0,-2.2) -- (0,2.4) node[lab, above] {$y$};
\foreach \c in {0.5,1,1.5,2} {
 \draw[primary, domain=-2.2:2.2, samples=40, smooth, variable=\t] plot ({sqrt(\c*\c+\t*\t)}, {\t});
 \draw[primary, domain=-2.2:2.2, samples=40, smooth, variable=\t] plot ({-sqrt(\c*\c+\t*\t)}, {\t});
 \draw[accent, domain=-2.2:2.2, samples=40, smooth, variable=\t] plot ({\t}, {sqrt(\c*\c+\t*\t)});
 \draw[accent, domain=-2.2:2.2, samples=40, smooth, variable=\t] plot ({\t}, {-sqrt(\c*\c+\t*\t)});
}
\end{tikzpicture}
\end{center}
```

Level curves of the harmonic function $x^2-y^2$: the value $+c^2$ (blue) and the value $-c^2$ (red) for $c=0.5,1,1.5,2$. The level curves never close up around a maximum or minimum, as the maximum principle predicts.

:::
