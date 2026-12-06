---
title: "The Maximum Principle and Mean Value Property for Harmonic Functions"
sources: [mit1804-5]
requires: [math/complex-analysis/harmonic-functions/harmonic-conjugates, math/complex-analysis/cauchy-integral-formula/mean-value-and-maximum-modulus]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 5 (section 5.5) and recitation 6, in our own wording; the trick with $e^{f}$ is the one of the course notes. -->

The properties of analytic functions proved in the last branch carry over to their real parts. Since every harmonic function on a disk is locally the real part of an analytic function (by the conjugate), we deduce the mean value property directly, and the maximum principle by an auxiliary analytic function.

::: {#thm-harmonic-mean-value .theorem name="Mean value property for harmonic functions"}
Let $u$ be harmonic on an open set containing the closed disk $|z-z_0|\le r$. Then
$$
u(z_0)=\frac1{2\pi}\int_0^{2\pi}u\bigl(z_0+re^{it}\bigr)\,dt .
$$
:::

::: {.proof}
A slightly larger open disk is simply connected, so by @thm-conjugate-exists $u=\operatorname{Re}f$ for an analytic $f=u+iv$ there. By @thm-analytic-mean-value, $f(z_0)=\frac1{2\pi}\int_0^{2\pi}f(z_0+re^{it})dt$; take real parts of both sides.
:::

::: {#thm-harmonic-maximum .theorem name="Maximum principle for harmonic functions"}
Let $u$ be harmonic on a region $\Omega$.

1. If $u$ has a local maximum at a point $z_0\in\Omega$ (or a local minimum), then $u$ is constant on a disk about $z_0$.
2. If $u$ attains its maximum or minimum over $\Omega$ at a point of $\Omega$, then $u$ is constant on $\Omega$.
3. If $\Omega$ is bounded and $u$ is continuous on $\overline\Omega$, then $\max_{\overline\Omega}u$ and $\min_{\overline\Omega}u$ are attained on the boundary.
:::

The idea for 1 is to convert a maximum of $u$ into a maximum of the modulus of an analytic function, since $|e^{f}|=e^{\operatorname{Re}f}$.

::: {.proof}
1. Take a disk $D$ about $z_0$ on which $u(z)\le u(z_0)$, and an analytic $f=u+iv$ on $D$ (@thm-conjugate-exists). Put $g=e^{f}$, analytic on $D$ with $|g|=e^{u}$.

2. Since $e^{x}$ is increasing, $|g(z)|=e^{u(z)}\le e^{u(z_0)}=|g(z_0)|$ on $D$: $|g|$ has its maximum at $z_0$. By @thm-local-maximum-modulus, $g$ is constant on $D$.

3. Then $0=g'=f'e^{f}$ and $e^{f}\ne0$, so $f'=0$ on $D$, $f$ is constant, and so is $u=\operatorname{Re}f$.

4. For a local minimum apply the same argument to $-u$.

5. Part 2 follows from part 1 by the connectedness argument used in @thm-maximum-modulus, and part 3 from part 2 as there.
:::

::: {#exm-harmonic-max .example name="Using the principle"}
$u=x^2-y^2$ on the unit disk: its maximum is at the boundary point $(1,0)$ and the minimum at $(0,\pm1)$; there are no critical extrema inside, since $\nabla u=(2x,-2y)=0$ only at the origin, which is a saddle. Both the mean value property and the maximum principle fail for non-harmonic functions such as $x^2+y^2$ (maximum at the boundary but mean value $\ne$ centre value).
:::

::: {#fig-maximum-principle-and-mean-value-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.3]
\fill[regionA] (0,0) circle (1.1);
\draw[emph, primary] (0,0) circle (1.1);
\node[lab] at (0,0) {no extremum};
\node[hl dot] at (0:1.1) {}; \node[lab, right, accent] at (0:1.12) {max};
\node[hl dot] at (180:1.1) {}; \node[lab, left, accent] at (180:1.12) {min};
\end{tikzpicture}
\end{center}
```

The maximum and the minimum of a harmonic function on a disk lie on the boundary circle.

:::
