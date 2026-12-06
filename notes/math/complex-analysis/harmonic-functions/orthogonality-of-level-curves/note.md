---
title: "Orthogonality of Level Curves"
sources: [mit1804-5]
requires: [math/complex-analysis/harmonic-functions/harmonic-conjugates]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 5 (section 5.6), in our own wording. -->

Pictures of an analytic function $f=u+iv$ often show the level curves of $u$ and of $v$ together: a net of curves meeting at right angles. This is a consequence of the Cauchy–Riemann equations, and it is the reason why equipotential lines and streamlines of a flow are orthogonal.

::: {#thm-level-curves-orthogonal .theorem name="Level curves of $u$ and $v$ are orthogonal"}
Let $f=u+iv$ be analytic and $f'(z_0)\neq0$. Then the level curve of $u$ through $z_0$ and the level curve of $v$ through $z_0$ are smooth curves that meet at right angles at $z_0$.
:::

The proof uses that the gradient of a function is perpendicular to its level curves (@sec-math-calculus-multivariable-differentiation-differentials-and-chain-rule).

::: {.proof}
1. The gradients are $\nabla u=(u_x,u_y)$ and $\nabla v=(v_x,v_y)$. By the Cauchy–Riemann equations, $v_x=-u_y$ and $v_y=u_x$, so $\nabla v=(-u_y,u_x)$.

2. Their dot product is $\nabla u\cdot\nabla v=-u_xu_y+u_yu_x=0$.

3. Moreover $|\nabla u|^2=u_x^2+u_y^2=u_x^2+v_x^2=|f'(z_0)|^2\ne0$, and $|\nabla v|=|\nabla u|$. So both gradients are nonzero: each level curve is smooth near $z_0$ and its tangent is perpendicular to the gradient.

4. Perpendicular gradients give perpendicular tangents, so the two level curves cross at a right angle.
:::

::: {#exm-orthogonal-examples .example name="Two families"}
1. $f=z^2$: $u=x^2-y^2=c$ (hyperbolas with asymptotes $y=\pm x$) and $v=2xy=d$ (hyperbolas with the axes as asymptotes) cross orthogonally everywhere except at the origin, where $f'=0$ and the two level curves $u=0$ (the lines $y=\pm x$) and $v=0$ (the axes) meet at $45^\circ$ instead.
2. $f=\log z$: $u=\ln r=c$ are circles about $0$ and $v=\theta=d$ are rays from $0$.
3. $f=z$: the lines $x=c$ and $y=d$.
:::

::: {#fig-orthogonality-of-level-curves-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.9]
\clip (-2.8,-2.8) rectangle (3.2,3.0);
\draw[->] (-2.6,0) -- (2.8,0) node[lab, right] {$x$}; \draw[->] (0,-2.6) -- (0,2.8) node[lab, above] {$y$};
\foreach \c in {0.5,1,1.5,2} {
 \draw[primary, domain=-2.6:2.6, samples=40, smooth, variable=\t] plot ({sqrt(\c*\c+\t*\t)}, {\t});
 \draw[primary, domain=-2.6:2.6, samples=40, smooth, variable=\t] plot ({-sqrt(\c*\c+\t*\t)}, {\t});
 \draw[primary, domain=-2.6:2.6, samples=40, smooth, variable=\t] plot ({\t}, {sqrt(\c*\c+\t*\t)});
 \draw[primary, domain=-2.6:2.6, samples=40, smooth, variable=\t] plot ({\t}, {-sqrt(\c*\c+\t*\t)});
}
\foreach \d in {0.5,1,1.5,2,3} {
 \draw[accent, domain=0.12:2.6, samples=40, smooth, variable=\t] plot ({\t}, {\d/(2*\t)});
 \draw[accent, domain=0.12:2.6, samples=40, smooth, variable=\t] plot ({-\t}, {-\d/(2*\t)});
 \draw[accent, domain=0.12:2.6, samples=40, smooth, variable=\t] plot ({\t}, {-\d/(2*\t)});
 \draw[accent, domain=0.12:2.6, samples=40, smooth, variable=\t] plot ({-\t}, {\d/(2*\t)});
}
\end{tikzpicture}
\end{center}
```

Level curves of $u=x^2-y^2$ (blue) and $v=2xy$ (red), the real and imaginary parts of $z^2$, form an orthogonal net.

:::
