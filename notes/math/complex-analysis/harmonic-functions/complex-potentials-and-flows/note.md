---
title: "Complex Potentials and Two-Dimensional Flows"
sources: [mit1804-6]
requires: [math/complex-analysis/harmonic-functions/orthogonality-of-level-curves]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 6, in our own wording; sign conventions are written out in the proofs, formulas checked symbolically. -->

An ideal fluid moving in the plane gives a vector field. When the fluid is incompressible and has no rotation, its velocity field is described by a single analytic function, the complex potential: its real part is a velocity potential and its imaginary part a stream function. Streamlines and equipotentials are then the orthogonal net of the previous note.

::: {#def-steady-flow .definition name="Ideal steady flow"}
A *steady flow* in a region $\Omega$ is a velocity field $\mathbf F(x,y)=(F_1,F_2)$, which we also write as the complex function $F=F_1+iF_2$, not depending on time. It is *incompressible* if $\operatorname{div}\mathbf F=\partial_xF_1+\partial_yF_2=0$ and *irrotational* if $\operatorname{curl}\mathbf F=\partial_xF_2-\partial_yF_1=0$ (@def-divergence-plane, @def-curl-plane).
:::

::: {#thm-potential-stream .theorem name="Velocity potential and stream function"}
Let $\mathbf F$ be a continuously differentiable incompressible and irrotational flow on a simply connected region $\Omega$. Then there are functions $\varphi$ (the *velocity potential*) and $\psi$ (the *stream function*) on $\Omega$, unique up to constants, with
$$
\mathbf F=\nabla\varphi,\qquad F_1=\psi_y,\quad F_2=-\psi_x,
$$
and both are harmonic. Moreover $\Psi=\varphi+i\psi$ is analytic and $\Psi'=\overline F=F_1-iF_2$.
:::

::: {.proof}
1. Irrotational means $\partial_xF_2=\partial_yF_1$, which is the criterion (@thm-gradient-field-criterion) for $\mathbf F$ to be a gradient on a simply connected region: $\mathbf F=\nabla\varphi$.

2. Incompressible means $\partial_xF_1=-\partial_yF_2$, which is the same criterion for the field $(-F_2,F_1)$: its components $P=-F_2$, $Q=F_1$ satisfy $Q_x=P_y$ iff $\partial_xF_1=-\partial_yF_2$. So $(-F_2,F_1)=\nabla\psi$, that is $\psi_x=-F_2$, $\psi_y=F_1$.

3. Hence $\varphi_x=F_1=\psi_y$ and $\varphi_y=F_2=-\psi_x$: the Cauchy–Riemann equations for $\varphi+i\psi$. Their partial derivatives are continuous, so $\Psi=\varphi+i\psi$ is analytic (@thm-cauchy-riemann), and $\varphi,\psi$ are harmonic (@thm-analytic-harmonic).

4. Finally $\Psi'=\varphi_x+i\psi_x=F_1-iF_2=\overline F$.
:::

Conversely every analytic $\Psi=\varphi+i\psi$ gives a flow $F=\overline{\Psi'}$; it is automatically incompressible and irrotational.

::: {#prp-streamlines .proposition name="Streamlines and equipotentials"}
Level curves of $\psi$ are the streamlines (the paths of fluid particles), and level curves of $\varphi$ are the equipotentials; they are orthogonal wherever $F\ne0$.
:::

::: {.proof}
$\mathbf F=\nabla\varphi$ is perpendicular to the level curves of $\varphi$. And $\nabla\psi=(-F_2,F_1)$ is perpendicular to $\mathbf F$, so $\mathbf F$ is tangent to the level curves of $\psi$, which are therefore the streamlines. Orthogonality is @thm-level-curves-orthogonal, as $\Psi'=\overline F\ne0$.
:::

::: {#exm-flows .example name="Standard flows"}
1. *Uniform flow.* $\Psi=\bar a\,z$ with $a=a_1+ia_2$ constant. Then $F=\overline{\Psi'}=a$: constant velocity $(a_1,a_2)$. The streamlines are lines parallel to $a$.
2. *Source.* $\Psi=\frac m{2\pi}\log z$. Then $\Psi'=\frac{m}{2\pi z}$, so $F=\frac{m}{2\pi\bar z}=\frac{m\,z}{2\pi|z|^2}$: the velocity points directly away from $0$ with speed $\frac m{2\pi r}$. The total flux out of any circle around $0$ is $\frac m{2\pi r}\cdot2\pi r=m$. ($m<0$ gives a sink.)
3. *Vortex.* $\Psi=-\frac{i\Gamma}{2\pi}\log z$. Then $F=\overline{\Psi'}=\dfrac{i\Gamma z}{2\pi|z|^2}$: speed $\frac{\Gamma}{2\pi r}$, tangent to the circles about $0$, counterclockwise for $\Gamma>0$; the circulation around any such circle is $\Gamma$.
4. *Stagnation point flow.* $\Psi=z^2=(x^2-y^2)+2xyi$, $F=\overline{2z}=(2x,-2y)$: the fluid comes in along the $y$-axis and leaves along the $x$-axis; streamlines are the hyperbolas $xy=\text{const}$.
:::

::: {#fig-complex-potentials-and-flows-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.9]
\clip (-2.8,-2.8) rectangle (3.0,2.8);
\foreach \d in {0.4,0.8,1.2,1.6,2.0} {
 \draw[primary, domain=0.15:3, samples=40, smooth, variable=\t] plot ({\t}, {\d/(\t)});
 \draw[primary, domain=0.15:3, samples=40, smooth, variable=\t] plot ({-\t}, {-\d/(\t)});
 \draw[primary, domain=0.15:3, samples=40, smooth, variable=\t] plot ({\t}, {-\d/(\t)});
 \draw[primary, domain=0.15:3, samples=40, smooth, variable=\t] plot ({-\t}, {\d/(\t)});
}
\draw[->, emph] (0,-2.7) -- (0,-0.15); \draw[->, emph] (0,2.7) -- (0,0.15);
\draw[->, emph, accent] (0.15,0) -- (2.7,0); \draw[->, emph, accent] (-0.15,0) -- (-2.7,0);
\end{tikzpicture}
\end{center}
```

Streamlines $xy=c$ of the flow $\Psi=z^2$: fluid arrives along the $y$-axis (blue arrows) and leaves along the $x$-axis (red arrows).

:::
