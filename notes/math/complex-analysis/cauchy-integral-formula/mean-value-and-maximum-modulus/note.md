---
title: "The Mean Value Property and the Maximum Modulus Principle"
sources: [mit1804-4, mit1804-5]
requires: [math/complex-analysis/cauchy-integral-formula/integral-formula]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 4 (section 4.6) and topic 5 (section 5.5), in our own wording; the connectedness step in the global version is ours. -->

Applying the integral formula on a circle gives a formula for $f$ at the centre in terms of an average over the circle. The average of $|f|$ cannot exceed its maximum, and this forces an analytic function to have no peaks inside its domain.

::: {#thm-analytic-mean-value .theorem name="Mean value property"}
Let $f$ be analytic on an open set containing the closed disk $|z-z_0|\le r$. Then
$$
f(z_0)=\frac1{2\pi}\int_0^{2\pi}f\bigl(z_0+re^{it}\bigr)\,dt .
$$
That is, $f(z_0)$ is the average of $f$ over the circle of radius $r$ about $z_0$.
:::

::: {.proof}
1. Take $C$ to be the circle, parametrized by $z=z_0+re^{it}$, so $z-z_0=re^{it}$ and $dz=ire^{it}\,dt$.

2. By @thm-cauchy-integral-formula, $f(z_0)=\dfrac1{2\pi i}\displaystyle\int_0^{2\pi}\frac{f(z_0+re^{it})}{re^{it}}\,ire^{it}\,dt=\frac1{2\pi}\int_0^{2\pi}f(z_0+re^{it})\,dt$.
:::

::: {#thm-local-maximum-modulus .theorem name="Maximum modulus principle, local form"}
Let $f$ be analytic on a disk $D$ about $z_0$ with $|f(z)|\le|f(z_0)|$ for all $z\in D$. Then $f$ is constant on $D$.
:::

::: {.proof}
1. Take any circle of radius $r$ about $z_0$ inside $D$. By the mean value property and $|\int g|\le\int|g|$,
$$
|f(z_0)|=\left|\frac1{2\pi}\int_0^{2\pi}f(z_0+re^{it})\,dt\right|\le\frac1{2\pi}\int_0^{2\pi}|f(z_0+re^{it})|\,dt\le|f(z_0)|.
$$

2. So equality holds throughout. The continuous function $|f(z_0+re^{it})|\le|f(z_0)|$ has average $|f(z_0)|$, so it equals $|f(z_0)|$ for all $t$. As $r$ was arbitrary, $|f|$ is constant on $D$; call the constant $c$.

3. If $c=0$, $f=0$. Otherwise write $f=u+iv$ with $u^2+v^2=c^2$. Differentiating in $x$ and in $y$ gives $uu_x+vv_x=0$ and $uu_y+vv_y=0$. Using the Cauchy–Riemann equations $u_y=-v_x$, $v_y=u_x$, the second equation becomes $-uv_x+vu_x=0$.

4. The two equations $uu_x+vv_x=0$ and $vu_x-uv_x=0$ are a linear system for $(u_x,v_x)$ with determinant $-(u^2+v^2)=-c^2\ne0$. So $u_x=v_x=0$, hence $f'=u_x+iv_x=0$ on $D$ and $f$ is constant there.
:::

::: {#thm-maximum-modulus .theorem name="Maximum modulus principle"}
1. If $f$ is analytic on a region $\Omega$ and $|f|$ attains its maximum over $\Omega$ at a point of $\Omega$, then $f$ is constant.
2. If $\Omega$ is bounded and $f$ is analytic on $\Omega$ and continuous on its closure $\overline\Omega$, then $|f|$ attains its maximum over $\overline\Omega$ at a point of the boundary.
:::

::: {.proof}
1. Let $|f(z_0)|=\max_\Omega|f|$ and $S=\{z\in\Omega:f(z)=f(z_0)\}$. The set $S$ is closed in $\Omega$ because $f$ is continuous. It is open: if $z_1\in S$, then $|f|\le|f(z_1)|$ everywhere in $\Omega$ (as $|f(z_1)|=|f(z_0)|$ is the maximum), so by the local form $f$ is constant on a disk about $z_1$, and this constant is $f(z_1)=f(z_0)$. Since $\Omega$ is connected and $S\neq\varnothing$, $S=\Omega$.

2. $\overline\Omega$ is compact and $|f|$ is continuous, so the maximum is attained at some point. If it is attained at a point of $\Omega$, $f$ is constant by part 1 and hence also the maximum is attained on the boundary (a continuous constant on $\overline\Omega$). Otherwise it is attained on the boundary.
:::

::: {#exm-max-modulus .example name="Using the principle"}
On the closed unit disk, $|z^2+1|\le2$ with equality at $z=\pm1$: by part 2 the maximum is on the circle $|z|=1$, where $|z^2+1|\le|z|^2+1=2$, and $z=1$ attains it. The minimum of $|f|$ for a function without zeros is also on the boundary (apply the principle to $1/f$).
:::

::: {#fig-mean-value-and-maximum-modulus-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.3]
\draw[regionA] (0,0) circle (1);
\node[dot] at (0,0) {}; \node[lab, below] at (0,-0.05) {$z_0$};
\foreach \a in {0,30,...,330} {\node[dot] at (\a:1) {};}
\draw[->, accent] (0,0) -- (40:1) node[midway, above left, lab] {$r$};
\end{tikzpicture}
\end{center}
```

The value at the centre is the average of the values on the circle (the mean value property).

:::
