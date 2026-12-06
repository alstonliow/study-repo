---
title: "Flows around Cylinders: the Milne-Thomson Circle Theorem"
sources: [mit1804-10]
requires: [math/complex-analysis/conformal-maps/reflection-and-symmetry, math/complex-analysis/harmonic-functions/complex-potentials-and-flows]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 10 (sections 10.10), in our own wording; formulas are checked symbolically. -->

If we place a circular obstacle in a flow, the fluid cannot cross the boundary of the obstacle: the circle must itself be a streamline. The Milne-Thomson theorem gives the new complex potential from the old one by adding the "mirror image" of the flow in the circle. It rests on the reflection $z\mapsto r^2/\bar z$.

::: {#thm-milne-thomson .theorem name="Milne-Thomson circle theorem"}
Let $f$ be a complex potential analytic on the disk $|z|\le r$ and a bit beyond, with all its singularities (sources, vortices...) outside $|z|=r$. Then
$$
\Phi(z)=f(z)+\overline{f\!\left(\frac{r^2}{\bar z}\right)}
$$
is a complex potential for $|z|>r$ with the same singularities as $f$ there, and the circle $|z|=r$ is a streamline of $\Phi$.
:::

::: {.proof}
1. *The extra term is analytic outside the circle.* Expand $f(w)=\sum_{n\ge0}a_nw^n$ for $|w|\le r$ (and a little beyond; this is where we use that all singularities are outside the closed disk). Then $f(r^2/\bar z)=\sum a_nr^{2n}\bar z^{-n}$ and $\overline{f(r^2/\bar z)}=\sum\bar a_nr^{2n}z^{-n}$, a power series in $1/z$ that converges for $|z|\ge r$ (and a bit less). So the added term is analytic for $|z|>r$, including at $\infty$, and adds no singularity there.

2. *The circle is a streamline.* For $z=re^{i\theta}$, $\bar z=re^{-i\theta}$ and $r^2/\bar z=re^{i\theta}=z$. So $\Phi(z)=f(z)+\overline{f(z)}=2\operatorname{Re}f(z)$ is real on the circle.

3. Hence $\psi=\operatorname{Im}\Phi=0$ on $|z|=r$: the circle is a streamline (the stream function is constant on it), so no fluid crosses it.
:::

::: {#exm-uniform-cylinder .example name="Uniform flow around a cylinder"}
Start with uniform flow to the right, $f(z)=Uz$ ($U>0$). Then $f(r^2/\bar z)=Ur^2/\bar z$ and its conjugate is $Ur^2/z$. So
$$
\Phi(z)=U\left(z+\frac{r^2}z\right),\qquad \overline{\Phi'(z)}=U\left(1-\frac{r^2}{\bar z^2}\right).
$$
1. For large $|z|$ the velocity tends to $U$: uniform flow far from the obstacle.
2. On the circle, $z=re^{i\theta}$: $\Phi'(z)=U(1-e^{-2i\theta})=Ue^{-i\theta}\cdot2i\sin\theta$, so the speed is $2U|\sin\theta|$. It vanishes at $\theta=0,\pi$ (the stagnation points at the front and the rear) and is largest, $2U$, at the top and bottom.
3. The stream function is $\psi=U y\left(1-\dfrac{r^2}{x^2+y^2}\right)$, which vanishes on $y=0$ and on $|z|=r$: both are streamlines.
:::

::: {#exm-source-cylinder .example name="A source outside the cylinder"}
Take $f(z)=\log(z+2)$ (a source at $-2$) and the unit circle. Then $\overline{f(1/\bar z)}=\overline{\log(1/\bar z+2)}=\log\!\left(\frac1z+2\right)$, and
$$
\Phi(z)=\log(z+2)+\log\!\left(\frac1z+2\right)=\log(z+2)+\log\frac{1+2z}{z}.
$$
The new singularities are at $z=-1/2$ and $0$, inside the circle, so in $|z|>1$ the flow is the source at $-2$ with the circle as a streamline. For large $|z|$, $\Phi'(z)\approx\frac1{z+2}$, the velocity field of the source alone.
:::

::: {#fig-flows-around-cylinders-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.9]
\clip (-3.4,-2.6) rectangle (3.4,2.6);
\foreach \c in {0.3,0.7,1.2,1.8} {
 \draw[primary, domain=8:172, samples=60, smooth, variable=\t] plot ({(\c/sin(\t)+sqrt((\c/sin(\t))^2+4))/2*cos(\t)}, {(\c/sin(\t)+sqrt((\c/sin(\t))^2+4))/2*sin(\t)});
 \draw[primary, domain=8:172, samples=60, smooth, variable=\t] plot ({(\c/sin(\t)+sqrt((\c/sin(\t))^2+4))/2*cos(\t)}, {-(\c/sin(\t)+sqrt((\c/sin(\t))^2+4))/2*sin(\t)});
}
\draw[primary] (-3.4,0) -- (-1,0); \draw[primary] (1,0) -- (3.4,0);
\fill[neutral] (0,0) circle (1); \draw[emph, primary] (0,0) circle (1);
\draw[->, emph, accent] (-3.2,2.2) -- (-2.3,2.2); \draw[->, emph, accent] (-3.2,-2.2) -- (-2.3,-2.2);
\end{tikzpicture}
\end{center}
```

Streamlines of uniform flow around the unit cylinder, $\psi=U\,y(1-1/(x^2+y^2))=\text{const}$ ($U=1$); the circle and the $x$-axis outside it are streamlines too.

:::

Flows can also be transferred between regions by conformal maps, since the composition of a complex potential with an analytic map is again a complex potential (its imaginary part is still a stream function, because it is the imaginary part of an analytic function; its level curves are the images of streamlines under the inverse map). For instance, composing a source flow on the upper half-plane with $z\mapsto z^2$ turns it into a flow in the first quadrant, a source in a right-angled corner.

::: {#prp-joukowsky .proposition name="The Joukowsky map"}
Let $J(z)=z+\dfrac1z$.

1. For $a>0$, $a\ne1$, $J$ maps the circle $|z|=a$ onto the ellipse $\dfrac{u^2}{(a+1/a)^2}+\dfrac{v^2}{(a-1/a)^2}=1$, where $w=u+iv$; it maps the unit circle $|z|=1$ onto the segment $[-2,2]$ of the real axis.
2. $J$ is a conformal bijection of $\{|z|>1\}$ onto $\mathbb C\setminus[-2,2]$.
:::

::: {.proof}
1. On $z=ae^{it}$, $J(z)=ae^{it}+a^{-1}e^{-it}=(a+a^{-1})\cos t+i(a-a^{-1})\sin t$. For $a\neq1$ this is the stated ellipse, traversed once as $t$ runs over $[0,2\pi]$. For $a=1$ it is $2\cos t$, the segment $[-2,2]$ traversed twice.

2. Given $w$, the equation $J(z)=w$ is the quadratic $z^2-wz+1=0$, whose two roots have product $1$. If $w\notin[-2,2]$ the roots do not lie on the unit circle (that would give $w=2\cos t$), so exactly one root has modulus $>1$: $J$ is a bijection from $|z|>1$ onto $\mathbb C\setminus[-2,2]$. $J'(z)=1-1/z^2\neq0$ for $|z|>1$, so it is conformal.
:::

Thus the flow around the unit cylinder is carried by $J$ to a flow around the flat plate $[-2,2]$, and moving the centre of the circle gives flows around airfoil-like shapes. This is the use of the Joukowsky transformation in aerodynamics.
