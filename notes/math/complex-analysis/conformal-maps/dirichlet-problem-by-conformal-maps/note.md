---
title: "The Dirichlet Problem by Conformal Maps"
sources: [mit1804-10]
requires: [math/complex-analysis/conformal-maps/riemann-mapping-theorem, math/complex-analysis/harmonic-functions/harmonic-conjugates]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 10 (section 10.9), in our own wording; the disk solution is checked numerically (boundary values, harmonicity, value at the centre). -->

A Dirichlet problem asks for a harmonic function on a region with prescribed boundary values. On the upper half-plane we can write the solution down with logarithms. Because harmonic functions are preserved by composing with analytic maps, a conformal map transfers the solution to any other region we can map the half-plane to.

::: {#thm-harmonic-composition .theorem name="Harmonic functions compose with analytic maps"}
Let $f:\Omega\to\Omega'$ be analytic and $u$ harmonic on $\Omega'$. Then $u\circ f$ is harmonic on $\Omega$.
:::

::: {.proof}
Near a point $z_0\in\Omega$ choose a disk $D$ around $f(z_0)$ inside $\Omega'$. It is simply connected, so by @thm-conjugate-exists $u=\operatorname{Re}g$ for some analytic $g$ on $D$. Then on a small disk about $z_0$, $u\circ f=\operatorname{Re}(g\circ f)$ is the real part of an analytic function, hence harmonic by @thm-analytic-harmonic. Harmonicity is local, so $u\circ f$ is harmonic on $\Omega$.
:::

Boundary values move along with the map: if $f$ maps the boundary of $\Omega$ to the boundary of $\Omega'$, then $(u\circ f)(z)=u(f(z))$ takes at each boundary point of $\Omega$ the value of $u$ at the image point.

::: {#prp-half-plane-steps .proposition name="Piecewise constant data on the upper half-plane"}
Let $x_1<\dots<x_n$ and constants $c_0,\dots,c_n$. The function
$$
u(z)=c_n+\frac1\pi\sum_{k=1}^n(c_{k-1}-c_k)\,\arg(z-x_k),\qquad 0<\arg<\pi\ \text{on the upper half-plane},
$$
is harmonic on the upper half-plane and has boundary values $c_0$ for $x<x_1$, $c_j$ for $x_j<x<x_{j+1}$, and $c_n$ for $x>x_n$.
:::

::: {.proof}
1. $\arg(z-x_k)=\operatorname{Im}\log(z-x_k)$ is the imaginary part of an analytic function (the branch with the cut in the lower half-plane), so it is harmonic; $u$ is a constant plus a combination of harmonic functions.

2. On the real axis, $\arg(x-x_k)=0$ if $x>x_k$ and $=\pi$ if $x<x_k$.

3. For $x_j<x<x_{j+1}$, the terms with $k\le j$ vanish and those with $k>j$ contribute $\pi$ each, so $u(x)=c_n+\sum_{k>j}(c_{k-1}-c_k)=c_n+(c_j-c_n)=c_j$ (a telescoping sum). The cases $x<x_1$ and $x>x_n$ are included with $j=0$ and $j=n$.
:::

For $n=1$, $c_0=1$, $c_1=0$: $u=\frac1\pi\arg z$ equals $1$ on the negative real axis and $0$ on the positive one.

::: {#exm-dirichlet-disk .example name="A disk with half the circle at 1"}
Find $u$ harmonic on the unit disk with $u(e^{i\theta})=1$ for $-\pi/2<\theta<\pi/2$ and $0$ for $\pi/2<\theta<3\pi/2$.

1. We need a conformal map from the upper half-plane to the disk; the Cayley map $T(w)=\frac{w-i}{w+i}$ and its inverse $w=T^{-1}(z)=i\dfrac{1+z}{1-z}$ do this.

2. Boundary correspondence: for $z=e^{i\theta}$, $w=i\dfrac{1+e^{i\theta}}{1-e^{i\theta}}=-\cot(\theta/2)$. So $\theta\in(-\pi/2,0)\mapsto w\in(1,\infty)$, $\theta\in(0,\pi/2)\mapsto w\in(-\infty,-1)$ (the right half-circle goes to $|w|>1$), and $\theta\in(\pi/2,3\pi/2)\mapsto w\in(-1,1)$.

3. So on the half-plane the boundary values are $\phi=1$ for $|w|>1$ and $\phi=0$ for $|w|<1$: in the notation of the proposition $x_1=-1$, $x_2=1$, $c_0=1$, $c_1=0$, $c_2=1$, giving $\phi(w)=1+\frac1\pi\bigl[(1-0)\arg(w+1)+(0-1)\arg(w-1)\bigr]=1-\frac1\pi\bigl(\arg(w-1)-\arg(w+1)\bigr)$.

4. Transfer back: $u(z)=\phi\bigl(i\tfrac{1+z}{1-z}\bigr)$. At the centre $z=0$, $w=i$, $\arg(i-1)=3\pi/4$, $\arg(i+1)=\pi/4$, so $u(0)=1-\frac12=\frac12$, the average of the boundary values, as the mean value property requires. Numerical checks give boundary values $1$ and $0$ on the two arcs and a vanishing Laplacian at interior points.
:::

::: {#fig-dirichlet-problem-by-conformal-maps-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.1]
\begin{scope}
\fill[regionA] (0,0) circle (1.2);
\draw[emph, accent] (0,-1.2) arc (-90:90:1.2); \draw[emph, primary] (0,1.2) arc (90:270:1.2);
\node[lab, accent] at (1.55,0) {$u=1$}; \node[lab, primary] at (-1.55,0) {$u=0$};
\end{scope}
\draw[->, emph] (2.4,0) -- (3.6,0) node[midway, above, lab] {$w=i\frac{1+z}{1-z}$};
\begin{scope}[xshift=7cm]
\fill[regionA] (-2.4,0) rectangle (2.4,1.8);
\draw[emph, primary] (-1,0) -- (1,0); \draw[emph, accent] (-2.4,0) -- (-1,0); \draw[emph, accent] (1,0) -- (2.4,0);
\node[lab, primary] at (0,-0.3) {$\phi=0$}; \node[lab, accent] at (-1.8,-0.3) {$\phi=1$}; \node[lab, accent] at (1.8,-0.3) {$\phi=1$};
\end{scope}
\end{tikzpicture}
\end{center}
```

A Dirichlet problem on the disk (left) becomes one on the half-plane (right); the arcs go to the real half-lines and the segment.

:::
