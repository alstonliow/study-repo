---
title: "The Residue Theorem"
sources: [mit1804-8]
requires: [math/complex-analysis/residues/residues-and-computation]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 8 (section 8.5), in our own wording; the values are checked by numerical integration. -->

Cauchy's theorem says an integral is zero when the function has no singularities inside the curve. The residue theorem says what the integral is when there are some: the total contribution is $2\pi i$ times the sum of the residues. This is the main computational tool of the course.

::: {#thm-residue-theorem .theorem name="Cauchy's residue theorem"}
Let $f$ be analytic on an open set containing a simple closed counterclockwise curve $C$ and its interior, except for finitely many isolated singularities $z_1,\dots,z_m$ inside $C$ (none on $C$). Then
$$
\oint_Cf(z)\,dz=2\pi i\sum_{k=1}^m\operatorname{Res}(f,z_k).
$$
:::

The proof reduces to the case of a single singularity by deformation, and that case is the definition of the residue.

::: {.proof}
1. Choose disjoint small circles $C_k$ about each $z_k$, inside $C$, counterclockwise. The function $f$ is analytic on the region between $C$ and the circles.

2. By the deformation theorem (@thm-deformation) in its form with several holes, $\oint_Cf\,dz=\sum_k\oint_{C_k}f\,dz$.

3. By the definition of the residue (@def-residue), $\oint_{C_k}f\,dz=2\pi i\operatorname{Res}(f,z_k)$; summing gives the claim.
:::

::: {#exm-residue-theorem-examples .example name="Using the theorem"}
1. $\displaystyle\oint_{|z|=2}\frac{dz}{z^2+1}$: residues $\frac1{2i}$ at $i$ and $-\frac1{2i}$ at $-i$, both inside; the total is $2\pi i\left(\frac1{2i}-\frac1{2i}\right)=0$, as found with partial fractions in @exm-two-poles.
2. $\displaystyle\oint_{|z|=2}\frac{dz}{z^2(z-1)}=2\pi i\,(-1+1)=0$, with the residues of @exm-residue-computations.
3. $\displaystyle\oint_{|z|=2}\tan z\,dz$: the poles of $\tan z=\sin z/\cos z$ inside are $\pm\pi/2$ (as $\pi/2\approx1.57<2<3\pi/2$). By $g/h'$ the residue at each is $\sin z/(-\sin z)=-1$. So the integral is $2\pi i(-2)=-4\pi i$.
4. $\displaystyle\oint_{|z|=1}e^{1/z}\,dz=2\pi i$, since $\operatorname{Res}(e^{1/z},0)=1$ (essential singularity: the residue comes from the series).
5. $\displaystyle\oint_{|z|=1}\frac{e^{z}}{z^3}\,dz=2\pi i\cdot\tfrac12=\pi i$.
:::

::: {#rmk-residue-theorem-1 .remark name="Relation to Cauchy's formulas"}
Cauchy's integral formula and the formula for derivatives are special cases: for $g$ analytic, $g(z)/(z-z_0)^{n+1}$ has a pole of order at most $n+1$ at $z_0$ with residue $g^{(n)}(z_0)/n!$ (the coefficient of $(z-z_0)^n$ in the Taylor series of $g$), so the residue theorem gives $\oint\frac{g(z)}{(z-z_0)^{n+1}}dz=\frac{2\pi i}{n!}g^{(n)}(z_0)$. The residue theorem, however, handles the case of several singularities and singularities of $f$ that are not of this form in one step.
:::

::: {#fig-residue-theorem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.2]
\fill[regionA] (0,0) ellipse (2 and 1.3);
\draw[emph, primary] (0,0) ellipse (2 and 1.3);
\foreach \p/\l in {(-0.9,0.3)/{$z_1$}, (0.8,0.5)/{$z_2$}, (0.1,-0.6)/{$z_3$}} {
 \node[hl dot] at \p {}; \node[lab, above right] at \p {\l};
 \draw[accent] \p circle (0.28);}
\node[lab, primary] at (1.75,1.0) {$C$};
\end{tikzpicture}
\end{center}
```

The integral over $C$ equals the sum of the integrals over small circles around the singularities, each $2\pi i\operatorname{Res}$.

:::
