---
title: "Taylor Series of Analytic Functions"
sources: [mit1804-7]
requires: [math/complex-analysis/cauchy-integral-formula/formula-for-derivatives, math/analysis/real/power-series/radius-of-convergence]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 7 (sections 7.2 to 7.5), in our own wording; the series are checked numerically. Convergence of power series is in @sec-math-analysis-real-power-series-radius-of-convergence. -->

A convergent power series defines an analytic function inside its disk of convergence. Taylor's theorem is the converse, and it is the second great consequence of Cauchy's integral formula: *every* analytic function is locally a power series, and the disk on which the series converges is as large as the function allows. In the real case this fails badly (a smooth real function can have a Taylor series that converges to something else), so the complex theorem is genuinely stronger.

::: {#thm-taylor-analytic .theorem name="Taylor's theorem for analytic functions"}
Let $f$ be analytic on an open set $\Omega$ and $z_0\in\Omega$. Then
$$
f(z)=\sum_{n=0}^\infty a_n(z-z_0)^n,\qquad a_n=\frac{f^{(n)}(z_0)}{n!}=\frac1{2\pi i}\oint_C\frac{f(w)}{(w-z_0)^{n+1}}\,dw,
$$
and the series converges on every open disk $|z-z_0|<\rho$ contained in $\Omega$. Here $C$ is any circle about $z_0$ inside $\Omega$ together with its interior.
:::

The proof expands the kernel $1/(w-z)$ of Cauchy's formula as a geometric series in $(z-z_0)/(w-z_0)$, which converges because $z$ is closer to $z_0$ than the points $w$ of the contour.

::: {.proof}
1. Fix $0<r_1<r_2<\rho$, let $C$ be the circle $|w-z_0|=r_2$, and take $z$ with $|z-z_0|<r_1$. For $w\in C$ we have $\left|\frac{z-z_0}{w-z_0}\right|\le\frac{r_1}{r_2}<1$.

2. Therefore the geometric series applies:
$$
\frac1{w-z}=\frac1{(w-z_0)-(z-z_0)}=\frac1{w-z_0}\cdot\frac1{1-\frac{z-z_0}{w-z_0}}=\sum_{n=0}^\infty\frac{(z-z_0)^n}{(w-z_0)^{n+1}},
$$
and the convergence is uniform in $w\in C$ since the ratio is at most $r_1/r_2$.

3. By Cauchy's integral formula (@thm-cauchy-integral-formula) and the uniform convergence (which allows us to integrate term by term),
$$
f(z)=\frac1{2\pi i}\oint_C\frac{f(w)}{w-z}\,dw=\sum_{n=0}^\infty\left(\frac1{2\pi i}\oint_C\frac{f(w)}{(w-z_0)^{n+1}}\,dw\right)(z-z_0)^n.
$$

4. The bracket is $f^{(n)}(z_0)/n!$ by the integral formula for derivatives (@thm-cauchy-derivative-formula).

5. Since $r_1<r_2<\rho$ were arbitrary, the series converges to $f$ on the whole disk $|z-z_0|<\rho$.
:::

::: {#cor-taylor-uniqueness .corollary name="Uniqueness and radius of convergence"}
1. If $f(z)=\sum b_n(z-z_0)^n$ on a disk about $z_0$, then $b_n=f^{(n)}(z_0)/n!$: a power series representing $f$ is its Taylor series.
2. The radius of convergence of the Taylor series of $f$ at $z_0$ is at least the distance from $z_0$ to the nearest point where $f$ fails to be analytic; if $f$ is analytic on $\mathbb C$ minus isolated singularities, it equals this distance.
:::

::: {.proof}
1. A power series is differentiable term by term inside its disk (@thm-power-series-differentiable), so $f^{(n)}(z_0)=n!\,b_n$.

2. The first claim of part 2 is Taylor's theorem. For the second, if the radius were larger than the distance to a singularity $s$, the series would define an analytic function on a disk containing $s$ and equal to $f$ near $z_0$; the function would then be analytic at $s$ (it is bounded near $s$ and continuous on the disk), which is absurd for a genuine singularity.
:::

The corollary makes Taylor series *computable*: any way of finding a convergent series works, and we know its radius in advance.

::: {#exm-taylor-examples .example name="Computing Taylor series"}
1. $e^z=\sum z^n/n!$, since all derivatives at $0$ equal $1$.
2. $z^8e^{3z}=z^8\sum\frac{(3z)^n}{n!}=\sum_{n\ge0}\frac{3^n}{n!}z^{n+8}$, by substituting $3z$ and multiplying.
3. $\sin z=\dfrac{e^{iz}-e^{-iz}}{2i}=\dfrac1{2i}\sum\dfrac{i^n(1-(-1)^n)}{n!}z^n=\sum_{k\ge0}\dfrac{(-1)^kz^{2k+1}}{(2k+1)!}$ (only odd $n=2k+1$ survive, and $i^{2k+1}/i=(-1)^k$).
4. $\dfrac{e^z}{1-z}$ at $0$: multiply the series: $1+2z+\bigl(1+1+\tfrac12\bigr)z^2+\bigl(1+1+\tfrac12+\tfrac16\bigr)z^3+\cdots$, the coefficient of $z^n$ being $\sum_{k\le n}1/k!$. The only singularity is $z=1$, so the radius is $1$.
5. $\dfrac1{1-z}$ at $z_0=5$: $\dfrac1{1-z}=\dfrac1{-4-(z-5)}=-\dfrac14\cdot\dfrac1{1+(z-5)/4}=-\dfrac14\sum\left(-\dfrac{z-5}4\right)^n$. The ratio $|z-5|/4<1$ gives radius $4$, which is exactly the distance from $5$ to the singularity $z=1$.
6. $\log(1+z)$ at $0$ (principal branch): $\frac{d}{dz}\log(1+z)=\frac1{1+z}=\sum(-z)^n$, and integrating term by term with $\log1=0$ gives $\sum_{n\ge1}\frac{(-1)^{n-1}}nz^n$ with radius $1$ (the distance to $-1$).
:::

::: {#rmk-taylor-series-of-analytic-functions-1 .remark name="A series cannot converge at 0 and diverge at 3 around 2"}
Suppose $\sum a_n(z-2)^n$ converges at $z=0$. Then its radius of convergence is at least $|0-2|=2$. A point $z=3$ has $|3-2|=1<2$, so it lies inside the disk of convergence and the series converges there too. A power series cannot converge at one point and diverge at another point closer to its centre.
:::

::: {#fig-taylor-series-of-analytic-functions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.1]
\draw[->] (-1.4,0) -- (4.4,0); \draw[->] (0,-1.9) -- (0,1.9);
\fill[regionA] (3,0) circle (2);
\draw[emph, primary] (3,0) circle (2);
\node[dot] at (3,0) {}; \node[lab, below right] at (3,0) {$5$ (scaled)};
\node[hl dot] at (1,0) {}; \node[lab, below left, accent] at (1,0) {singularity $1$};
\draw[<->] (1,0.35) -- (3,0.35) node[midway, above, lab] {$R=4$};
\end{tikzpicture}
\end{center}
```

The Taylor series of $1/(1-z)$ around $z_0=5$ converges exactly up to the singularity at $1$ (drawn at half scale).

:::
