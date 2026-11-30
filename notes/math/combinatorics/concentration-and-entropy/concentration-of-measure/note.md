---
title: "Isoperimetric Inequalities and Concentration of Measure"
sources: [mit18226-9]
requires: [math/combinatorics/concentration-and-entropy/bounded-differences-inequality]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 9, Section 9.4, in our own wording; proofs written out in steps; the quoted theorems (Euclidean, Harper, Lévy, Gaussian isoperimetry, Johnson–Lindenstrauss) are not proved here, as in the lecture. -->

Probability and geometry meet here: *concentration of Lipschitz functions* is the probabilistic face of *isoperimetric inequalities*. For $A$ in a metric space put $A_t=\{x:d(x,A)\le t\}$.

::: {#thm-isoperimetric-euclidean .theorem name="Isoperimetric inequality in $\mathbb R^n$, quoted"}

If $A\subseteq\mathbb R^n$ is measurable and $B$ is a ball with $\operatorname{vol}A=\operatorname{vol}B$, then $\operatorname{vol}A_t\ge\operatorname{vol}B_t$ for all $t\ge0$. (Equivalent to the surface-area form $\operatorname{vol}_{n-1}\partial A\ge\operatorname{vol}_{n-1}\partial B$; one proof is by Brunn–Minkowski.)

:::

::: {#thm-harper-cube .theorem name="Harper's isoperimetric inequality on the Hamming cube (1966), quoted"}

If $A\subseteq\{0,1\}^n$ and $B$ is a Hamming ball with $|A|\ge|B|$, then $|A_t|\ge|B_t|$ for all $t\ge0$. More precisely, $|A_t|$ is minimised by an initial segment of the simplicial order (by weight, then lexicographic).

:::

::: {#thm-cube-expansion .theorem name="Rapid expansion in the cube"}

1. If $A\subseteq\{0,1\}^n$ has $|A|\ge2^{n-1}$, then $|A_t|>(1-e^{-2t^2/n})2^n$ for all $t>0$.
2. If $|A|\ge\varepsilon2^n$ and $C=\sqrt{2\ln(1/\varepsilon)}$, then $|A_{C\sqrt n}|\ge(1-\varepsilon)2^n$.

:::

::: {.proof}

1. Let $B=\{x:\operatorname{wt}(x)<n/2\}$, so $|B|\le2^{n-1}\le|A|$. By @thm-harper-cube, $|A_t|\ge|B_t|=\#\{x:\operatorname{wt}(x)<n/2+t\}>(1-e^{-2t^2/n})2^n$ by Hoeffding's inequality (@thm-hoeffding-inequality).

2. *Without Harper:* choose $x\in\{0,1\}^n$ uniformly and put $X=\operatorname{dist}(x,A)$, which changes by at most $1$ when one coordinate changes. By @thm-bounded-differences, $\Pr(X-E[X]\le-\lambda)\le e^{-2\lambda^2/n}$.

3. $X=0$ iff $x\in A$, so $\varepsilon\le\Pr(X=0)\le e^{-2E[X]^2/n}$, giving $E[X]\le\sqrt{n\ln(1/\varepsilon)/2}=C\sqrt n/2$.

4. The upper tail gives $\Pr(X>C\sqrt n)\le\Pr(X\ge E[X]+C\sqrt n/2)\le e^{-2(C\sqrt n/2)^2/n}=e^{-C^2/2}=\varepsilon$. Hence $|A_{C\sqrt n}|\ge(1-\varepsilon)2^n$. $\blacksquare$

:::

::: {#def-lipschitz .definition name="Lipschitz function"}

A function $f:X\to Y$ between metric spaces is *$C$-Lipschitz* if $d_Y(f(x),f(x'))\le Cd_X(x,x')$.

:::

::: {#thm-concentration-equivalence .theorem name="Isoperimetry versus concentration"}

For a probability space with a metric and $t,\varepsilon\ge0$ the following are equivalent.

1. *(Expansion)* If $\Pr(A)\ge1/2$ then $\Pr(A_t)\ge1-\varepsilon$.
2. *(Concentration)* If $f$ is $1$-Lipschitz and $\Pr(f\le m)\ge1/2$ then $\Pr(f>m+t)\le\varepsilon$.

:::

::: {.proof}

1. (1)$\Rightarrow$(2). Let $A=\{f\le m\}$, so $\Pr(A)\ge\frac12$. Since $f$ is $1$-Lipschitz, $f\le m+t$ on $A_t$, so $\Pr(f>m+t)\le\Pr(A_t^c)\le\varepsilon$.

2. (2)$\Rightarrow$(1). Let $f(x)=d(x,A)$ and $m=0$. Then $f$ is $1$-Lipschitz and $\Pr(f\le0)=\Pr(A)\ge\frac12$, so $\Pr(A_t^c)=\Pr(f>t)\le\varepsilon$. $\blacksquare$

:::

::: {#thm-sphere-concentration .theorem name="Concentration on the sphere (Lévy), quoted with the cap estimate"}

Lévy's isoperimetric inequality says that among subsets of the sphere $S^{n-1}$ of given measure, spherical caps have the smallest neighbourhoods. A uniformly random unit vector in $\mathbb R^n$ satisfies $\Pr(x_1\ge\varepsilon)\le e^{-n\varepsilon^2/2}$. Consequently, if $A\subseteq S^{n-1}$ has measure at least $\frac12$ then $\operatorname{vol}(A_t)/\operatorname{vol}(S^{n-1})\ge1-e^{-nt^2/4}$, and every $1$-Lipschitz $f:S^{n-1}\to\mathbb R$ has some $m$ with $\Pr(|f-m|>t)\le2e^{-nt^2/4}$.

:::

::: {#thm-gaussian-isoperimetric .theorem name="Gaussian isoperimetric inequality (Borell; Sudakov–Tsirelson), quoted"}

In Gauss space $(\mathbb R^n,\gamma_n)$, if $\gamma(A)=\gamma(H)$ for a half-space $H$ then $\gamma(A_t)\ge\gamma(H_t)$. For $H=\{x_1\le0\}$, $H_t=\{x_1\le t\}$ has measure at least $1-e^{-t^2/2}$, so for every $1$-Lipschitz $f$ and $Z\sim N(0,I_n)$ there is $m$ with $\Pr(|f(Z)-m|\ge t)\le2e^{-t^2/2}$.

:::

::: {#def-subgaussian .definition name="Sub-Gaussian"}

A random variable $X$ is *$K$-subGaussian about its mean* if $\Pr(|X-E[X]|\ge t)\le2e^{-t^2/K^2}$ for all $t\ge0$. (Replacing the mean by a median or a constant within $O(K)$ changes only constants.) The results above say that a $1$-Lipschitz function of a random point is $O(\sqrt n)$-subGaussian on $\{0,1\}^n$ (Hamming), $O(1/\sqrt n)$-subGaussian on $S^{n-1}$ (Euclidean), and $O(1)$-subGaussian on Gauss space.

:::

::: {#thm-jl .theorem name="Johnson–Lindenstrauss lemma (1982)"}

There is $C>0$ such that for every $\varepsilon>0$ and every set $X$ of $N$ points in $\mathbb R^m$, and every $d>C\varepsilon^{-2}\log N$, there is $f:X\to\mathbb R^d$ with $(1-\varepsilon)|x-y|\le|f(x)-f(y)|\le(1+\varepsilon)|x-y|$ for all $x,y\in X$.

:::

::: {.proof}

1. Take $f=\sqrt{m/d}\,P$ where $P$ is the orthogonal projection onto a uniformly random $d$-dimensional subspace. For fixed $x\ne x'$ put $z=(x-x')/|x-x'|$. The length of the projection of $z$ has the distribution of $Y=|Pz'|$ for $z'$ uniform on the unit sphere of $\mathbb R^m$ and $P$ the projection onto the first $d$ coordinates.

2. $E[Y^2]=d/m$ since $\sum z_i^2=1$ and the coordinates are exchangeable. $P$ is $1$-Lipschitz, so by sphere concentration $\Pr(|Y-M_Y|\ge t)\le2e^{-mt^2/4}$ for a median $M_Y$, and the median and the $L^2$-norm $\sqrt{d/m}$ differ by $O(1/\sqrt m)$ (a standard lemma on sub-Gaussian variables). So $\Pr(|Y-\sqrt{d/m}|\ge t)\le2e^{-cmt^2}$.

3. With $t=\varepsilon\sqrt{d/m}$, $\Pr(|\sqrt{m/d}\,Y-1|\ge\varepsilon)\le2e^{-c\varepsilon^2d}<2N^{-cC}$.

4. A union bound over fewer than $N^2/2$ pairs shows that, for $C>2/c$, with positive probability $f$ works. $\blacksquare$

:::

::: {#cor-jl-simplex .corollary name="Many nearly equidistant points"}

There is $c>0$ such that for every $d$ and $\varepsilon$ there are $e^{c\varepsilon^2d}$ points in $\mathbb R^d$ with all pairwise distances in $[1-\varepsilon,1+\varepsilon]$.

:::

::: {.proof}

Apply @thm-jl to the $N$ vertices of a regular simplex with unit edges (in $\mathbb R^{N-1}$) with $d\approx C\varepsilon^{-2}\log N$. $\blacksquare$

:::

::: {#fig-concentration-of-measure-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[faint] (0,0) circle (1.5);
\draw[hl box] (-1.5,-0.05) rectangle (1.5,0.05);
\node[lab] at (0,1.9) {most of the sphere lies near the equator};
\end{tikzpicture}
\end{center}
```

On a high-dimensional sphere almost all the measure lies in a thin band around any equator: the geometry behind concentration of Lipschitz functions.

:::
