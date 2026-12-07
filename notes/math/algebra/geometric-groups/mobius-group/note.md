---
title: "The Möbius Group"
sources: [camia-groups-10]
requires: [math/algebra/matrix-groups/general-and-special-linear-groups]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Sections 10.1-10.2, in our own wording; proofs written out in steps. -->

Fractional linear maps of the extended complex plane form a group, which is a quotient of $\mathrm{GL}_2(\mathbb C)$ by its scalar matrices.

::: {#def-mobius-map .definition name="Möbius map"}

On the extended plane $\mathbb C_\infty=\mathbb C\cup\{\infty\}$, a *Möbius map* is
$$f(z)=\frac{az+b}{cz+d},\qquad a,b,c,d\in\mathbb C,\ ad-bc\ne0,$$
with $f(-d/c)=\infty$ and $f(\infty)=a/c$ when $c\ne0$, and $f(\infty)=\infty$ when $c=0$. The condition $ad-bc\ne0$ excludes constant maps, since $f(z)-f(w)=\dfrac{(ad-bc)(z-w)}{(cz+d)(cw+d)}$.

:::

::: {#thm-mobius-group .theorem name="The Möbius group"}

The Möbius maps form a group $M$ under composition, and
$$\theta\colon\mathrm{GL}_2(\mathbb C)\to M,\qquad\begin{pmatrix}a&b\\c&d\end{pmatrix}\mapsto\frac{az+b}{cz+d}$$
is a surjective homomorphism with kernel $Z=\{\lambda I:\lambda\in\mathbb C^{\times}\}$. Hence $M\cong\mathrm{GL}_2(\mathbb C)/Z\cong\mathrm{SL}_2(\mathbb C)/\{\pm I\}$.

:::

::: {.proof}

1. Composition: for $A_1,A_2$ with maps $f_1,f_2$, $f_2\circ f_1(z)=\dfrac{a_2\frac{a_1z+b_1}{c_1z+d_1}+b_2}{c_2\frac{a_1z+b_1}{c_1z+d_1}+d_2}=\dfrac{(a_2a_1+b_2c_1)z+(a_2b_1+b_2d_1)}{(c_2a_1+d_2c_1)z+(c_2b_1+d_2d_1)}$, which is the map of the matrix product $A_2A_1$ (the cases involving $\infty$ and poles are checked directly). So $\theta(A_2A_1)=\theta(A_2)\circ\theta(A_1)$, $\theta$ is a homomorphism, and its image is closed under composition.

2. $\theta$ is surjective by definition of $M$; $\det(A_2A_1)\ne0$ so composites are Möbius maps. The identity is $\theta(I)$ and $\theta(A)^{-1}=\theta(A^{-1})$, so $M$ is a group (and each Möbius map is a bijection of $\mathbb C_\infty$).

3. Kernel: $\theta(A)=\mathrm{id}$ means $f(z)=z$ for all $z$. Taking $z=\infty$ gives $c=0$, $z=0$ gives $b=0$, $z=1$ gives $a=d$; so $A=aI$. Conversely $\theta(\lambda I)=\mathrm{id}$.

4. By @thm-first-isomorphism, $M\cong\mathrm{GL}_2(\mathbb C)/Z$. Restricting to $\mathrm{SL}_2(\mathbb C)$ is still onto (scale $A$ by $\lambda=(\det A)^{-1/2}$), with kernel $\{\pm I\}$.

:::

::: {#prp-mobius-generators .proposition name="Generators of $M$"}

Every Möbius map is a composite of maps of the forms $z\mapsto az$ ($a\ne0$), $z\mapsto z+b$, and $z\mapsto1/z$.

:::

::: {.proof}

1. If $c=0$, then $f(z)=\frac ad z+\frac bd$: a dilation/rotation followed by a translation.

2. If $c\ne0$, then
$$z\mapsto z+\frac dc\ \mapsto\ \frac1{z+d/c}\ \mapsto\ -\frac{ad-bc}{c^2}\cdot\frac1{z+d/c}\ \mapsto\ \frac ac-\frac{ad-bc}{c^2(z+d/c)}=\frac{az+b}{cz+d}.$$

:::

::: {#fig-mobius-group-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (a) at (0,0) {$z$};
\node[box] (b) at (2.6,0) {$z+\tfrac dc$};
\node[box] (c) at (5.4,0) {$\tfrac1{z+d/c}$};
\node[box] (d) at (8.4,0) {$-\tfrac{ad-bc}{c^2}\tfrac1{z+d/c}$};
\node[box] (e) at (11.9,0) {$\tfrac{az+b}{cz+d}$};
\draw[->, emph] (a)--(b); \draw[->, emph] (b)--(c); \draw[->, emph] (c)--(d); \draw[->, emph] (d)--(e);
\end{tikzpicture}
\end{center}
```

A translation, an inversion, a dilation/rotation and a translation compose to $\frac{az+b}{cz+d}$.

:::

::: {#prp-mobius-fixed-points .proposition name="Fixed points"}

A non-identity Möbius map has one or two fixed points in $\mathbb C_\infty$. If $f$ has exactly one fixed point, then $f$ is conjugate in $M$ to $z\mapsto z+1$; if it has two, to $z\mapsto\lambda z$ for some $\lambda\ne0,1$.

:::

::: {.proof}

1. If $c=0$, then $\infty$ is fixed, and a fixed point $z\in\mathbb C$ satisfies $(a-d)z=b$: one such $z$ if $a\ne d$ (two fixed points in all), none if $a=d$, $b\ne0$ (a translation, whose only fixed point is $\infty$), and every $z$ if $a=d$, $b=0$ (the identity).

2. If $c\ne0$, then $\infty$ is not fixed and the fixed points in $\mathbb C$ are the roots of the non-trivial quadratic $cz^2+(d-a)z-b=0$: one or two of them. So a map with three fixed points is the identity.

3. Two fixed points $p\ne q$: let $g\in M$ send $p\mapsto0$ and $q\mapsto\infty$ (e.g. $g(z)=\frac{z-p}{z-q}$). Then $gfg^{-1}$ fixes $0$ and $\infty$, so has the form $z\mapsto\lambda z$.

4. One fixed point $p$: let $g$ send $p\mapsto\infty$; then $gfg^{-1}$ fixes only $\infty$, so is $z\mapsto\alpha z+\beta$ with $\alpha=1$ (a second fixed point would otherwise exist), $\beta\ne0$, and conjugating by $z\mapsto z/\beta$ gives $z\mapsto z+1$.

:::
