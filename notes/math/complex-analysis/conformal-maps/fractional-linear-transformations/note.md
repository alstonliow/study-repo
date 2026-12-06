---
title: "Fractional Linear Transformations"
sources: [mit1804-10]
requires: [math/complex-analysis/conformal-maps/conformal-mappings, math/complex-analysis/analytic-functions/point-at-infinity]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 10 (section 10.7), in our own wording; the map of the half-plane to the disk is checked numerically. -->

To transfer a problem between regions we need maps we can write down. The most flexible family is that of fractional linear transformations (also called Möbius transformations): quotients of two linear functions. They map the extended plane to itself, send lines and circles to lines and circles, and can be composed by multiplying $2\times2$ matrices.

::: {#def-flt .definition name="Fractional linear transformation"}
A *fractional linear transformation* (FLT) is
$$
T(z)=\frac{az+b}{cz+d},\qquad a,b,c,d\in\mathbb C,\ ad-bc\ne0 .
$$
On the extended plane $\mathbb C\cup\{\infty\}$ we set $T(-d/c)=\infty$ and $T(\infty)=a/c$ if $c\ne0$, and $T(\infty)=\infty$ if $c=0$.
:::

If $ad-bc=0$ then $T$ is constant (for $c\ne0$: $az+b=\frac ac(cz+d)$ when $ad=bc$, so $T=a/c$). The condition $ad-bc\neq0$ excludes this and makes $T$ conformal: $T'(z)=\dfrac{ad-bc}{(cz+d)^2}\ne0$.

::: {#exm-flt-basic .example name="Basic FLTs"}
1. $T(z)=az+b$ ($c=0$, $d=1$): scaling, rotation and translation.
2. $T(z)=1/z$ (inversion; $a=d=0$, $b=c=1$): $0\leftrightarrow\infty$, it turns the unit circle inside out.
3. $T(z)=\dfrac{z-i}{z+i}$ (Cayley map): see below.
:::

::: {#prp-flt-matrices .proposition name="FLTs and matrices"}
Associate to $T(z)=\frac{az+b}{cz+d}$ the matrix $M_T=\begin{pmatrix}a&b\\c&d\end{pmatrix}$.

1. A nonzero multiple $\lambda M_T$ gives the same FLT.
2. The composition $T\circ S$ corresponds to the product $M_TM_S$.
3. $T$ is invertible, and $T^{-1}$ corresponds to $M_T^{-1}$, equivalently to $\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.
:::

::: {.proof}
1. Multiplying numerator and denominator by $\lambda$ does not change the quotient.

2. Let $S(z)=\frac{ez+f}{gz+h}$. Then
$$
T(S(z))=\frac{a\frac{ez+f}{gz+h}+b}{c\frac{ez+f}{gz+h}+d}=\frac{(ae+bg)z+(af+bh)}{(ce+dg)z+(cf+dh)},
$$
whose coefficient matrix is $\begin{pmatrix}ae+bg&af+bh\\ce+dg&cf+dh\end{pmatrix}=M_TM_S$.

3. By part 2, $M_T^{-1}$ gives a transformation $S$ with $T\circ S$ corresponding to $M_TM_T^{-1}=I$, the identity map. And $M_T^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$, which by part 1 gives the same FLT as $\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.
:::

::: {#thm-flt-three-points .theorem name="Three points determine an FLT"}
Given distinct points $z_1,z_2,z_3$ and distinct points $w_1,w_2,w_3$ of the extended plane, there is exactly one FLT with $T(z_k)=w_k$.
:::

::: {.proof}
1. *Existence.* The FLT $S_1(z)=\dfrac{(z-z_1)(z_2-z_3)}{(z-z_3)(z_2-z_1)}$ sends $z_1,z_2,z_3$ to $0,1,\infty$ (put $z=z_1,z_2,z_3$). Likewise $S_2$ built from the $w_k$ sends $w_1,w_2,w_3$ to $0,1,\infty$. Then $T=S_2^{-1}\circ S_1$ is an FLT with $T(z_k)=w_k$. (If one of the points is $\infty$, drop the factors containing it.)

2. *Uniqueness.* If $T$ and $T'$ both satisfy the conditions, then $U=T'^{-1}\circ T$ fixes $z_1,z_2,z_3$, and so $V=S_1\circ U\circ S_1^{-1}$ fixes $0,1,\infty$. $V(\infty)=\infty$ forces $c=0$, so $V(z)=\alpha z+\beta$; $V(0)=0$ gives $\beta=0$; $V(1)=1$ gives $\alpha=1$. So $V=\mathrm{id}$, hence $U=\mathrm{id}$ and $T=T'$.
:::

::: {#thm-flt-circles .theorem name="FLTs map lines and circles to lines and circles"}
An FLT maps every line and every circle to a line or a circle.
:::

The statement does not say that circles go to circles: the Cayley map sends the real line to the unit circle.

::: {.proof}
1. *Inversion.* A line or circle in the plane has an equation $A(x^2+y^2)+Bx+Cy+D=0$ with real $A,B,C,D$ (a line if $A=0$). For $w=1/z=u+iv$ we have $x=\frac{u}{u^2+v^2}$, $y=-\frac{v}{u^2+v^2}$, $x^2+y^2=\frac1{u^2+v^2}$. Substituting and multiplying by $u^2+v^2$ gives $A+Bu-Cv+D(u^2+v^2)=0$, again of the same form. So inversion maps lines and circles to lines and circles.

2. *General FLT.* If $c=0$, $T(z)=\frac adz+\frac bd$ is a rotation, scaling and translation, which clearly preserve lines and circles. If $c\ne0$, polynomial division gives
$$
T(z)=\frac ac+\frac{bc-ad}{c}\cdot\frac1{cz+d},
$$
a composition of $z\mapsto cz+d$, the inversion, and a map of the first kind. Each step preserves lines and circles.
:::

::: {#exm-cayley .example name="The Cayley map"}
$T(z)=\dfrac{z-i}{z+i}$ maps the upper half-plane onto the unit disk and the real axis onto the unit circle.

1. If $z=x$ is real, $|z-i|=|z+i|$ (the point is equidistant from $i$ and $-i$), so $|T(x)|=1$.

2. If $\operatorname{Im}z>0$, $z$ is closer to $i$ than to $-i$, so $|z-i|<|z+i|$ and $|T(z)|<1$.

3. Values: $T(i)=0$, $T(\infty)=1$, $T(-1)=i$, $T(0)=-1$, $T(1)=-i$. So the real axis is traversed counterclockwise, starting from $1$ at $x=\infty$. The inverse is $T^{-1}(w)=i\,\dfrac{1+w}{1-w}$.
:::

::: {#fig-fractional-linear-transformations-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.9]
\begin{scope}
\fill[regionA] (-2.2,0) rectangle (2.2,2.2);
\draw[->] (-2.4,0) -- (2.5,0); \draw[->] (0,-0.3) -- (0,2.4);
\node[dot] at (0,1) {}; \node[lab, right] at (0,1.0) {$i$};
\node[lab] at (0,-0.7) {$z$-plane};
\end{scope}
\draw[->, emph] (3,1) -- (4.2,1) node[midway, above, lab] {$\frac{z-i}{z+i}$};
\begin{scope}[xshift=7.2cm, yshift=1cm]
\fill[regionA] (0,0) circle (1.6); \draw[emph, primary] (0,0) circle (1.6);
\draw[->] (-2.2,0) -- (2.2,0); \draw[->] (0,-2.0) -- (0,2.0);
\node[dot] at (0,0) {}; \node[lab, below right] at (0,0) {$0$};
\node[lab] at (0,-2.4) {$w$-plane};
\end{scope}
\end{tikzpicture}
\end{center}
```

The Cayley map sends the upper half-plane onto the unit disk and the real axis onto the unit circle.

:::
