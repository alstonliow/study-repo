---
title: "Classification of Isolated Singularities"
sources: [mit1804-7, mit1804-8]
requires: [math/complex-analysis/series-and-singularities/laurent-series]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 7 (section 7.6) and topic 8 (section 8.3), in our own wording; the proof of the Casorati–Weierstrass theorem is the short argument by contradiction. -->

An isolated singularity is a point where $f$ is not analytic but is analytic all around it. What can $f$ look like there? The Laurent series on the deleted disk answers this completely, and there are exactly three kinds of behaviour.

::: {#def-isolated-singularity .definition name="Isolated singularity"}
$z_0$ is an *isolated singularity* of $f$ if $f$ is analytic on a deleted disk $0<|z-z_0|<r$ for some $r>0$ but not (known to be) analytic at $z_0$. For example $\frac{z+1}{z^2(z^2+1)}$ has isolated singularities at $0,\pm i$ and $e^{1/z}$ at $0$. The principal branch of $\log$ has a singularity at $0$ that is *not* isolated, since every disk about $0$ meets the branch cut; and $1/\sin(1/z)$ is singular at $0$ and at all $1/(k\pi)$, which accumulate at $0$, so $0$ is not isolated.
:::

::: {#def-singularity-types .definition name="Removable singularity, pole, essential singularity"}
Let $f=\sum_{n\in\mathbb Z}c_n(z-z_0)^n$ be the Laurent series of $f$ on $0<|z-z_0|<r$.

1. $z_0$ is a *removable singularity* if $c_n=0$ for all $n<0$.
2. $z_0$ is a *pole of order $k\ge1$* if $c_{-k}\neq0$ and $c_n=0$ for all $n<-k$. A pole of order $1$ is *simple*.
3. $z_0$ is an *essential singularity* if $c_n\ne0$ for infinitely many $n<0$.
:::

::: {#exm-singularity-types .example name="One of each"}
1. $\dfrac{\sin z}z=1-\dfrac{z^2}6+\cdots$ has a removable singularity at $0$; defining $f(0)=1$ makes it entire.
2. $\dfrac{\cos z}{z^2}=\dfrac1{z^2}-\dfrac12+\cdots$ has a pole of order $2$ at $0$.
3. $e^{1/z}=\sum z^{-n}/n!$ has an essential singularity at $0$.
:::

These types can be recognised without computing the series, through the behaviour of $|f|$ near $z_0$.

::: {#thm-riemann-removable .theorem name="Riemann's theorem on removable singularities"}
For an isolated singularity $z_0$ of $f$ the following are equivalent:

1. $z_0$ is removable;
2. $f$ is bounded on some deleted disk about $z_0$;
3. $\lim_{z\to z_0}f(z)$ exists (and is finite).
:::

::: {.proof}
$1\Rightarrow3$: the regular series is continuous at $z_0$. $3\Rightarrow2$ is immediate.

$2\Rightarrow1$: let $|f|\le M$ on $0<|z-z_0|<r$. For $n\ge1$ and $0<\rho<r$ the Laurent coefficient is $c_{-n}=\frac1{2\pi i}\oint_{|z-z_0|=\rho}f(z)(z-z_0)^{n-1}dz$, so by the $ML$ estimate $|c_{-n}|\le\frac1{2\pi}\cdot M\rho^{n-1}\cdot2\pi\rho=M\rho^n\to0$ as $\rho\to0$. Hence $c_{-n}=0$ for all $n\ge1$.
:::

::: {#prp-pole-criterion .proposition name="Poles and the limit of $|f|$"}
$z_0$ is a pole of $f$ if and only if $\lim_{z\to z_0}|f(z)|=\infty$. Then the order is the integer $k$ for which $\lim_{z\to z_0}(z-z_0)^kf(z)$ exists and is nonzero.
:::

::: {.proof}
If $z_0$ is a pole of order $k$, then $f(z)=(z-z_0)^{-k}g(z)$ with $g$ analytic at $z_0$ and $g(z_0)=c_{-k}\ne0$ (factor $(z-z_0)^{-k}$ out of the Laurent series). Hence $|f|\to\infty$ and $(z-z_0)^kf\to c_{-k}\neq0$. Conversely, if $|f|\to\infty$, then $1/f$ is analytic and bounded near $z_0$ (with $1/f\to0$), so it has a removable singularity with value $0$ there by Riemann's theorem; writing $1/f=(z-z_0)^kh$ with $h(z_0)\ne0$ (see @thm-zeros-isolated), we get $f=(z-z_0)^{-k}/h$, a pole of order $k$.
:::

For the remaining case, the behaviour is as wild as possible.

::: {#thm-casorati-weierstrass .theorem name="Casorati–Weierstrass"}
Near an essential singularity $z_0$, the values of $f$ come arbitrarily close to every complex number: for every $w_0\in\mathbb C$, every $\delta>0$ and every $\varepsilon>0$ there is $z$ with $0<|z-z_0|<\delta$ and $|f(z)-w_0|<\varepsilon$.
:::

::: {.proof}
1. Suppose not: there are $w_0,\delta,\varepsilon$ with $|f(z)-w_0|\ge\varepsilon$ on $0<|z-z_0|<\delta$.

2. Then $g=\dfrac1{f-w_0}$ is analytic on the deleted disk and bounded by $1/\varepsilon$. By Riemann's theorem $g$ extends analytically to $z_0$.

3. So $f=w_0+1/g$ is, near $z_0$, a quotient of analytic functions: if $g(z_0)\ne0$ it is analytic at $z_0$ (removable), and if $g$ has a zero of order $k$ it has a pole of order $k$. Either way $z_0$ is not essential, a contradiction.
:::

Example: $e^{1/z}$ takes every nonzero value infinitely often in every neighbourhood of $0$, since $e^{w}=a$ has infinitely many solutions $w$ and $z=1/w\to0$ for those with $|w|$ large.

::: {#fig-classification-of-singularities-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.9]
\foreach \x/\l in {0/{removable: $\frac{\sin z}{z}$}, 4/{pole: $\frac1{z^2}$}, 8/{essential: $e^{1/z}$}} {
 \begin{scope}[xshift=\x cm]
 \draw[->] (-1.3,0) -- (1.5,0); \draw[->] (0,-1.1) -- (0,1.5);
 \node[hollow dot] at (0,0) {};
 \node[lab] at (0.1,-1.6) {\l};
 \end{scope}}
\draw[primary, emph, domain=-1.1:1.1, samples=30, smooth, variable=\t] plot ({\t},{0.6*cos(\t*90)});
\draw[primary, emph, domain=0.3:1.2, samples=30, smooth, variable=\t] plot ({4+\t},{0.25/(\t*\t)});
\draw[primary, emph, domain=0.3:1.2, samples=30, smooth, variable=\t] plot ({4-\t},{0.25/(\t*\t)});
\draw[primary, emph, domain=0.12:1.2, samples=200, smooth, variable=\t] plot ({8+\t},{0.7*sin(deg(3/\t))});
\end{tikzpicture}
\end{center}
```

Schematic behaviour of $|f|$ near an isolated singularity: bounded with a limit (removable), tending to $\infty$ (pole), oscillating through all values (essential).

:::
