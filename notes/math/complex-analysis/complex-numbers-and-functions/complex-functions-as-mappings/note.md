---
title: "Complex Functions as Mappings"
sources: [mit1804-1]
requires: [math/complex-analysis/complex-numbers-and-functions/complex-logarithm-and-powers]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 1 (section 1.11), in our own wording; images of curves are computed by hand. -->

The graph of $w=f(z)$ lives in four real dimensions, so we cannot draw it. Instead we draw two planes, the $z$-plane and the $w$-plane, and watch where $f$ sends curves and regions. This is the picture that makes the functions of the course understandable, and it is the one that returns in conformal mappings.

::: {#def-mapping .definition name="Image and mapping"}
A function $w=f(z)$ is also called a *mapping* of the $z$-plane to the $w$-plane, written $z\mapsto w$. The point $w=f(z)$ is the *image* of $z$; the *image of a set* $S$ is $f(S)=\{f(z):z\in S\}$. The *punctured plane* is $\mathbb C\setminus\{0\}$.
:::

::: {#prp-square-mapping .proposition name="The mapping $z\mapsto z^2$"}
Let $f(z)=z^2$ and write $z=x+iy=re^{i\theta}$.

1. A ray at angle $\theta$ is mapped onto the ray at angle $2\theta$, and the circle $|z|=r$ onto the circle $|w|=r^2$, traversed twice.
2. A vertical line $x=c\neq0$ is mapped onto the left-opening parabola $u=c^2-\frac{v^2}{4c^2}$, where $w=u+iv$.
3. The map is 2-to-1 on $\mathbb C\setminus\{0\}$: $z$ and $-z$ have the same image, and the upper half-plane is mapped onto $\mathbb C$ minus the nonnegative real axis.
:::

::: {.proof}
1. In polar form $w=z^2=r^2e^{2i\theta}$, which gives the statements on rays and circles directly.

2. In real parts, $w=(x^2-y^2)+2xyi$, so $u=x^2-y^2$ and $v=2xy$. On the line $x=c$ we get $u=c^2-y^2$ and $v=2cy$, so $y=v/(2c)$ and $u=c^2-v^2/(4c^2)$.

3. $z^2=(-z)^2$ is clear. A point $w=\rho e^{i\varphi}$ with $\rho>0$ has the two preimages $\pm\sqrt\rho\,e^{i\varphi/2}$ for $\varphi\in(0,2\pi)$; exactly one of them lies in the upper half-plane. The preimages of nonnegative reals are real, so the upper open half-plane is mapped onto the plane without $[0,\infty)$.
:::

::: {#prp-exp-mapping .proposition name="The mapping $z\mapsto e^z$"}
Let $f(z)=e^z$ with $z=x+iy$.

1. The vertical line $x=c$ is mapped onto the circle $|w|=e^{c}$, and the horizontal line $y=c$ onto the ray $\arg w=c$.
2. Every horizontal strip $\{a\le y<a+2\pi\}$ is mapped one-to-one onto the punctured plane $\mathbb C\setminus\{0\}$.
:::

::: {.proof}
1. $e^{x+iy}=e^xe^{iy}$ has modulus $e^x$ and argument $y$. On $x=c$ the modulus is the constant $e^c$ and the argument sweeps all angles, a circle. On $y=c$ the argument is constant and the modulus $e^x$ sweeps $(0,\infty)$, a ray.

2. Given $w\ne0$ there is exactly one $y\in[a,a+2\pi)$ that is an argument of $w$, and then $x=\ln|w|$ is forced, so the preimage in the strip is unique.
:::

::: {#fig-complex-functions-as-mappings-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.8]
\begin{scope}
\draw[->] (-0.4,0) -- (3.6,0) node[lab, right] {$x$}; \draw[->] (0,-1.9) -- (0,1.9) node[lab, above] {$y$};
\foreach \c in {1,2,3} {\draw[primary] (\c,-1.5) -- (\c,1.5);}
\node[lab] at (1.8,-2.4) {lines $x=1,2,3$};
\end{scope}
\draw[->, emph] (4.4,0) -- (5.6,0) node[midway, above, lab] {$z^2$};
\begin{scope}[xshift=6.4cm]
\draw[->] (-1.8,0) -- (3.8,0) node[lab, right] {$u$}; \draw[->] (0,-2.8) -- (0,2.8) node[lab, above] {$v$};
\foreach \c in {1,2,3} {\draw[primary, domain=-1.5:1.5, samples=40, smooth, variable=\t] plot ({0.4*(\c*\c-\t*\t)}, {0.6*\c*\t});}
\node[lab] at (1.2,-3.3) {images: parabolas};
\end{scope}
\end{tikzpicture}
\end{center}
```

Under $z\mapsto z^2$ the vertical lines $x=c$ become parabolas opening to the left. The right-hand picture is scaled horizontally.

:::
