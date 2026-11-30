---
title: "Talagrand's Inequality"
sources: [mit18226-9]
requires: [math/combinatorics/concentration-and-entropy/concentration-of-measure]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 9, Section 9.5, in our own wording; proofs written out in steps; Talagrand's convex distance inequality itself is quoted without proof, as in the lecture. -->

The bounded differences inequality measures distance in the Hamming metric and loses a factor $\sqrt n$ whenever the natural geometry is Euclidean. Talagrand's inequality repairs this for convex sets and combinatorial optimisation problems.

::: {#exm-distance-to-subspace .example name="Distance to a subspace"}

Let $V\subseteq\mathbb R^n$ be a $d$-dimensional subspace and $x$ uniform in $\{-1,1\}^n$. If $P$ is the projection onto $V^\perp$, $\operatorname{dist}(x,V)^2=x^\top Px$ has mean $\operatorname{tr}P=n-d$. For a hyperplane $V=\alpha^\perp$, $\operatorname{dist}=|\alpha\cdot x|$ is $O(1)$-subGaussian by bounded differences. For general $V$, bounded differences only gives $O(\sqrt n)$, a poor bound.

:::

::: {#thm-talagrand-convex .theorem name="Talagrand's inequality for convex sets, quoted"}

Let $A\subseteq\mathbb R^n$ be convex and $x$ uniform in $\{0,1\}^n$. Then for every $t\ge0$,
$$
\Pr(x\in A)\,\Pr(\operatorname{dist}(x,A)\ge t)\le e^{-t^2/4},
$$
with Euclidean distance. Convexity is needed: for the discrete set $A=\{x:\operatorname{wt}(x)\le n/2-\sqrt n\}$ the conclusion fails at $t=n^{1/4}$.

:::

::: {#cor-talagrand-lipschitz .corollary name="Convex Lipschitz functions"}

Let $f:\mathbb R^n\to\mathbb R$ be convex and $1$-Lipschitz for the Euclidean distance and $x$ uniform in $\{0,1\}^n$. Then $\Pr(f(x)\le r)\Pr(f(x)\ge r+t)\le e^{-t^2/4}$, and for a median $M$ of $f(x)$, $\Pr(|f(x)-M|\ge t)\le4e^{-t^2/4}$. So $f(x)$ is $O(1)$-subGaussian.

:::

::: {.proof}

1. Take $A=\{f\le r\}$, which is convex. Since $f$ is $1$-Lipschitz, $\operatorname{dist}(x,A)\le t$ implies $f(x)\le r+t$; so $\Pr(f\ge r+t)\le\Pr(\operatorname{dist}(x,A)\ge t)$ and the first claim follows from @thm-talagrand-convex.

2. Taking $r=M$ gives $\Pr(f\ge M+t)\le2e^{-t^2/4}$, and $r=M-t$ gives $\Pr(f\le M-t)\le2e^{-t^2/4}$. Add. $\blacksquare$

:::

::: {#exm-distance-subspace-subgaussian .example name="Subspace distance and operator norm"}

The function $x\mapsto\operatorname{dist}(x,V)$ is convex and $1$-Lipschitz, so it is $O(1)$-subGaussian: $\Pr(|\operatorname{dist}(x,V)-\sqrt{n-d}|\ge t)\le Ce^{-ct^2}$. Likewise the operator norm of a random $n\times n$ matrix with i.i.d. $\pm1$ entries is $O(1)$-subGaussian about its mean, since $\|\cdot\|_{\mathrm{op}}$ is a norm and at most the Frobenius norm.

:::

::: {#def-convex-distance .definition name="Talagrand's convex distance"}

For $\Omega=\Omega_1\times\dots\times\Omega_n$ with a product measure, $\alpha\in\mathbb R^n_{\ge0}$ and $x,y\in\Omega$ let $d_\alpha(x,y)=\sum_{i:x_i\ne y_i}\alpha_i$, $d_\alpha(x,A)=\inf_{y\in A}d_\alpha(x,y)$ and
$$
d_T(x,A)=\sup_{|\alpha|=1}d_\alpha(x,A).
$$
For $\Omega=\{0,1\}^n$ this is the Euclidean distance from $x$ to the convex hull of $A$.

:::

::: {#thm-talagrand-general .theorem name="Talagrand's inequality, general form, quoted"}

For $A\subseteq\Omega$ and $x$ with independent coordinates, $\Pr(x\in A)\Pr(d_T(x,A)\ge t)\le e^{-t^2/4}$.

:::

::: {#thm-talagrand-certificates .theorem name="Talagrand for functions with weighted certificates"}

Suppose $f:\Omega\to\mathbb R$ and for every $x$ there is $\alpha(x)\in\mathbb R^n_{\ge0}$ with $f(y)\ge f(x)-\sum_{i:x_i\ne y_i}\alpha_i(x)$ for all $y$. Then with $K=2\sup_x|\alpha(x)|$ and a median $M$ of $f$, $\Pr(|f-M|\ge t)\le4e^{-t^2/K^2}$.

:::

::: {.proof}

1. Let $r\in\mathbb R$, $A=\{y:f(y)\le r-t\}$, and $x$ with $f(x)\ge r$. For $y\in A$, $d_{\alpha(x)}(x,y)\ge f(x)-f(y)\ge t$ by the hypothesis, so $|\alpha(x)|\,d_T(x,A)\ge t$ and $d_T(x,A)\ge t/|\alpha(x)|\ge2t/K$.

2. By @thm-talagrand-general, $\Pr(f\le r-t)\Pr(f\ge r)\le\Pr(A)\Pr(d_T(x,A)\ge2t/K)\le e^{-t^2/K^2}$.

3. With $r=M+t$ get $\Pr(f\ge M+t)\le2e^{-t^2/K^2}$; with $r=M$ get $\Pr(f\le M-t)\le2e^{-t^2/K^2}$. $\blacksquare$

:::

::: {#thm-largest-eigenvalue .theorem name="Largest eigenvalue of a random symmetric matrix"}

Let $A$ be a symmetric random matrix with independent entries on and above the diagonal, with values in $[-1,1]$. Then $\Pr(|\lambda_1(A)-M\lambda_1(A)|\ge t)\le4e^{-t^2/32}$.

:::

::: {.proof}

1. Let $v$ be a unit eigenvector of $A$ for $\lambda_1(A)$. For any symmetric $B$ with entries in $[-1,1]$, $v^\top Bv\le\lambda_1(B)$, so $\lambda_1(A)-\lambda_1(B)\le v^\top(A-B)v\le\sum_{i,j:a_{ij}\ne b_{ij}}2|v_iv_j|$.

2. So the hypothesis of @thm-talagrand-certificates holds with $\alpha_{ij}=4|v_iv_j|$ for $i<j$ and $\alpha_{ii}=2v_i^2$ (each off-diagonal entry occurs twice).

3. $\sum_{i\le j}\alpha_{ij}^2\le8\sum_{i,j}v_i^2v_j^2=8$, so $K^2=4\cdot8=32$. $\blacksquare$

:::

::: {#def-certifiable .definition name="Certifiable sets"}

$A\subseteq\Omega$ is *$s$-certifiable* if every $x\in A$ has a set $I(x)\subseteq[n]$ with $|I(x)|\le s$ such that every $y$ with $y_i=x_i$ for $i\in I(x)$ lies in $A$.

:::

::: {#thm-talagrand-certifiable .theorem name="Talagrand for certifiable functions"}

Let $f:\Omega\to\mathbb R$ be $1$-Lipschitz for the Hamming distance and suppose $\{f\ge r\}$ is $s$-certifiable. Then $\Pr(f\le r-t)\Pr(f\ge r)\le e^{-t^2/(4s)}$ for all $t\ge0$.

:::

::: {.proof}

1. Let $A=\{f\le r-t\}$ and $B=\{f\ge r\}$. For $y\in B$ let $I(y)$ be a certificate with $|I|\le s$ and let $\alpha(y)$ be the indicator vector of $I(y)$ scaled to a unit vector.

2. Every $x\in A$ disagrees with $y$ in at least $t$ coordinates of $I(y)$. Indeed, let $x'$ agree with $x$ except on the coordinates of $I(y)$ where $x$ and $y$ disagree, where $x'$ is set equal to $y$. Then $x'$ agrees with $y$ on $I(y)$, so $x'\in B$ and $f(x')\ge r$, while $f(x)\le r-t$. Since $f$ is $1$-Lipschitz, $x$ and $x'$ differ in at least $t$ coordinates, all of them inside $I(y)$.

3. Hence $d_{\alpha(y)}(x,y)\ge t/\sqrt s$, so $d_T(y,A)\ge t/\sqrt s$ and by @thm-talagrand-general $\Pr(A)\Pr(B)\le\Pr(A)\Pr(d_T(y,A)\ge t/\sqrt s)\le e^{-t^2/(4s)}$. $\blacksquare$

:::

::: {#cor-lis-concentration .corollary name="Longest increasing subsequence"}

If $X$ is the length of the longest increasing subsequence of a uniform random permutation of $[n]$, then for every $\varepsilon>0$ there is $C$ with $\Pr(|X-MX|\le Cn^{1/4})\ge1-\varepsilon$.

:::

::: {.proof}

1. Generate the permutation from i.i.d. uniform $x_1,\dots,x_n\in[0,1]$ by recording their order. Then $X$ is a function of independent variables, $1$-Lipschitz in the Hamming distance, and $\{X\ge r\}$ is $r$-certifiable (by the indices of an increasing subsequence of length $r$).

2. @thm-talagrand-certifiable with $r=M$ and $r=M+t$ gives $\Pr(X\le M-t)\le2e^{-t^2/(4M)}$ and $\Pr(X\ge M+t)\le2e^{-t^2/(4(M+t))}$.

3. Since $M=\Theta(\sqrt n)$, the window is $O(\sqrt M)=O(n^{1/4})$, whereas bounded differences only gives $O(\sqrt n)$. $\blacksquare$

:::

::: {#rmk-talagrand-inequality-1 .remark name="Tracy–Widom"}

The true scale of the fluctuations of $X$ is $n^{1/6}$, and so for $\lambda_1$ of a random matrix: $n^{-1/6}$-scaled variables converge to the Tracy–Widom distribution, which is universal across many problems.

:::

::: {#fig-talagrand-inequality-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[box] (0,0) rectangle (3,2.4);
\draw[hl box] (0.2,0.2) rectangle (1.6,1.6);
\node at (0.9,0.9) {$A$};
\node[small vertex] (x) at (2.5,2.0) {};
\draw[faint] (x)--(1.6,1.6);
\node[lab] at (2.7,2.35) {$x$};
\end{tikzpicture}
\end{center}
```

The distance from a point $x$ to a convex set $A$. Talagrand's inequality says a random point is far from a convex $A$ only if $A$ itself has small probability.

:::
