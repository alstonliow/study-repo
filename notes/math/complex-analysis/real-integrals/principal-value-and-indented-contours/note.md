---
title: "Principal Values and Indented Contours"
sources: [mit1804-9]
requires: [math/complex-analysis/real-integrals/integrals-over-the-real-line]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 9 (sections 9.6 and 9.7), in our own wording; the example value is checked numerically. -->

What if the integrand has a pole on the real axis? Then $\int_{-\infty}^\infty f\,dx$ diverges as an ordinary integral, but the divergence on the two sides of the pole may cancel. Cutting out a symmetric gap around the pole gives a value that makes sense. To compute it we detour around the pole on a small semicircle, and the semicircle contributes half of the usual residue term.

::: {#def-principal-value .definition name="Cauchy principal value"}
Let $f$ be continuous on $\mathbb R$ except at a point $x_0$. The *principal value* is
$$
\operatorname{PV}\!\int_{-\infty}^\infty f(x)\,dx=\lim_{\substack{R\to\infty\\\varepsilon\to0}}\left(\int_{-R}^{x_0-\varepsilon}f\,dx+\int_{x_0+\varepsilon}^{R}f\,dx\right),
$$
when the limit exists (the two limits are taken independently of each other, with the gap symmetric around $x_0$ and the interval $[-R,R]$ symmetric around $0$).
:::

For instance $\operatorname{PV}\int_{-1}^1\frac{dx}x=0$ by symmetry, although $\int_0^1\frac{dx}x=\infty$.

::: {#lem-small-semicircle .lemma name="Integral over a small semicircle"}
Let $f$ have a simple pole at $x_0\in\mathbb R$ and let $C_\varepsilon$ be the upper semicircle $z=x_0+\varepsilon e^{i\theta}$, $\theta$ going from $\pi$ to $0$ (clockwise). Then
$$
\lim_{\varepsilon\to0}\int_{C_\varepsilon}f(z)\,dz=-\pi i\operatorname{Res}(f,x_0).
$$
:::

::: {.proof}
1. Write $f(z)=\dfrac{c}{z-x_0}+g(z)$ with $c=\operatorname{Res}(f,x_0)$ and $g$ analytic near $x_0$, hence bounded by some $M$ near $x_0$.

2. On $C_\varepsilon$, $\dfrac{dz}{z-x_0}=\dfrac{i\varepsilon e^{i\theta}d\theta}{\varepsilon e^{i\theta}}=i\,d\theta$, so $\int_{C_\varepsilon}\dfrac c{z-x_0}dz=c\int_\pi^0i\,d\theta=-i\pi c$.

3. The part with $g$ has modulus at most $M\cdot\pi\varepsilon\to0$.
:::

::: {#prp-pv-rational .proposition name="Principal values of rational functions"}
Let $f=P/Q$ be rational with $\deg Q\ge\deg P+2$ and only simple poles on the real axis. Then
$$
\operatorname{PV}\!\int_{-\infty}^\infty f(x)\,dx=2\pi i\sum_{\operatorname{Im}z_k>0}\operatorname{Res}(f,z_k)+\pi i\sum_{x_j\in\mathbb R}\operatorname{Res}(f,x_j).
$$
:::

::: {.proof}
Close the real line, indented over each real pole by a small upper semicircle $C_\varepsilon^{(j)}$, with the large semicircle $C_R$. The closed curve encloses the poles in the open upper half-plane, so
$$
\int\bigl(\text{real line minus the gaps}\bigr)+\sum_j\int_{C_\varepsilon^{(j)}}f\,dz+\int_{C_R}f\,dz=2\pi i\sum_{\operatorname{Im}z_k>0}\operatorname{Res}(f,z_k).
$$
As $R\to\infty$ the last integral on the left tends to $0$ (as in @thm-rational-real-line), and as $\varepsilon\to0$ each small semicircle gives $-\pi i\operatorname{Res}(f,x_j)$ by the lemma. Moving these terms to the right side gives the formula.
:::

::: {#exm-pv .example name="A principal value"}
Let $f(x)=\dfrac1{(x-1)(x^2+1)}$. It has a real pole $1$ with $\operatorname{Res}=\frac12$, and the upper pole $i$ with $\operatorname{Res}=\dfrac1{(i-1)(2i)}=-\dfrac{1-i}4$. Then
$$
\operatorname{PV}\!\int_{-\infty}^\infty f\,dx=2\pi i\cdot\Bigl(-\frac{1-i}4\Bigr)+\pi i\cdot\frac12=\frac{-\pi i-\pi}2+\frac{\pi i}2=-\frac\pi2.
$$
Numerical integration with a symmetric gap gives $-1.5708$, in agreement.
:::

::: {#fig-principal-value-and-indented-contours-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.3]
\draw[->] (-1.9,0) -- (2.2,0); \draw[->] (0,-0.3) -- (0,1.9);
\draw[primary, emph] (-1.5,0) -- (0.7,0); \draw[primary, emph] (0.7,0) arc (180:0:0.2); \draw[primary, emph] (1.1,0) -- (1.5,0);
\draw[primary, emph] (1.5,0) arc (0:180:1.5);
\node[hl dot] at (0.9,0) {}; \node[lab, below, accent] at (0.9,-0.05) {$x_0$};
\node[lab, primary] at (0.9,0.55) {$C_\varepsilon$};
\end{tikzpicture}
\end{center}
```

The contour is indented over the real pole $x_0$ by a small semicircle $C_\varepsilon$.

:::
