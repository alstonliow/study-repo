---
title: "Conformal Mappings"
sources: [mit1804-10]
requires: [math/complex-analysis/analytic-functions/complex-derivative]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 10 (sections 10.2 to 10.5), in our own wording. -->

When we drew the image of the grid under $z\mapsto z^2$ the parabolas met at right angles, just as the grid lines did. This was not an accident: analytic functions preserve angles between curves. This is the geometric content of the complex derivative, and it is what makes complex mappings useful for transferring problems from one region to another.

::: {#def-conformal .definition name="Conformal map"}
Let $f$ be defined near $z_0$ and let $\gamma(t)$ be a smooth curve with $\gamma(t_0)=z_0$ and tangent vector $\gamma'(t_0)\ne0$ (a complex number). The image curve is $f\circ\gamma$. $f$ is *conformal at $z_0$* if there are $\alpha\in\mathbb R$ and $s>0$ such that, for every such curve, the tangent vector $(f\circ\gamma)'(t_0)$ is $\gamma'(t_0)$ rotated by $\alpha$ and scaled by $s$, that is
$$
(f\circ\gamma)'(t_0)=se^{i\alpha}\,\gamma'(t_0).
$$
$f$ is a *conformal map* on a region if it is conformal at each point of it.
:::

The numbers $s$ and $\alpha$ may depend on the point $z_0$ but not on the curve. Since rotations and scalings preserve the angle between two vectors, a conformal map preserves the angle between any two curves through $z_0$, in size and in orientation.

::: {#thm-analytic-conformal .theorem name="Analytic functions are conformal"}
If $f$ is analytic at $z_0$ and $f'(z_0)\ne0$, then $f$ is conformal at $z_0$, with scale factor $s=|f'(z_0)|$ and rotation angle $\alpha=\arg f'(z_0)$.
:::

::: {.proof}
1. Let $\gamma$ be a smooth curve through $z_0=\gamma(t_0)$.

2. By the chain rule, $(f\circ\gamma)'(t_0)=f'(\gamma(t_0))\,\gamma'(t_0)=f'(z_0)\,\gamma'(t_0)$.

3. Multiplication by the complex number $f'(z_0)=|f'(z_0)|e^{i\arg f'(z_0)}$ scales by $|f'(z_0)|$ and rotates by $\arg f'(z_0)$, the same for every curve.
:::

::: {#exm-conformal-examples .example name="Examples"}
1. $f(z)=az$ with $a=re^{i\theta}$: $f'=a$ everywhere; the map rotates the whole plane by $\theta$ and scales by $r$.
2. $f(z)=z^2$: $f'(z)=2z$, so at $z_0=1+i$ vectors are scaled by $2\sqrt2$ and rotated by $\pi/4$, while at $z_0=1$ they are scaled by $2$ and not rotated. The grid lines through $z_0$ are orthogonal and so are their images, the parabolas.
3. $f(z)=z^2$ at $z_0=0$: $f'(0)=0$, so the theorem does not apply. The map doubles angles at $0$: the first quadrant (angle $\pi/2$) goes to the upper half-plane (angle $\pi$). It is not conformal at $0$.
4. $f(z)=e^z$: $f'=e^z\ne0$ everywhere, so $e^z$ is conformal on all of $\mathbb C$; the circles $|w|=e^x$ and the rays $\arg w=y$ are the images of orthogonal vertical and horizontal lines.
:::

::: {#fig-conformal-mappings-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.1]
\begin{scope}
\draw[->] (-0.3,0) -- (2.3,0); \draw[->] (0,-0.3) -- (0,2.1);
\draw[primary, emph] (0.5,0.5) -- (1.5,1.4); \draw[accent, emph] (0.5,0.5) -- (0.1,1.3);
\node[dot] at (0.5,0.5) {}; \node[lab] at (1,-0.6) {$\gamma_1,\gamma_2$ at $z_0$};
\end{scope}
\draw[->, emph] (2.8,1) -- (3.8,1) node[midway, above, lab] {$f$};
\begin{scope}[xshift=4.6cm]
\draw[->] (-0.3,0) -- (2.3,0); \draw[->] (0,-0.3) -- (0,2.1);
\draw[primary, emph] (0.8,0.4) -- (2.0,0.5); \draw[accent, emph] (0.8,0.4) -- (1.2,1.6);
\node[dot] at (0.8,0.4) {}; \node[lab] at (1,-0.6) {$f\circ\gamma_1,f\circ\gamma_2$};
\end{scope}
\end{tikzpicture}
\end{center}
```

A conformal map rotates and scales all tangent vectors at $z_0$ by the same amount, so the angle between the two curves is unchanged.

:::

::: {#cor-level-curves-conformal .corollary name="Orthogonal level curves, again"}
If $g=u+iv$ is analytic and $g'(z_0)\neq0$, the level curves $u=a$ and $v=b$ through $z_0$ meet at a right angle.
:::

::: {.proof}
$g$ maps the level curve $u=a$ into the vertical line $\operatorname{Re}w=a$ and the level curve $v=b$ into the horizontal line $\operatorname{Im}w=b$, and these two lines are orthogonal. Since $g$ is conformal at $z_0$ it preserves angles, so the original curves are orthogonal as well. This is the second proof of @thm-level-curves-orthogonal.
:::
