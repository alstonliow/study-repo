---
title: "Nearly Equiangular Vectors"
sources: [mit18226-5]
requires: [math/combinatorics/probabilistic-method/discrepancy]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 5, Section 5.2, in our own wording; proofs written out in steps. -->

How many unit vectors in $\mathbb R^n$ can have all pairwise inner products equal to a fixed $\alpha$? Their Gram matrix is $(1-\alpha)I_m+\alpha J_m$, which has eigenvalues $(m-1)\alpha+1$ (once) and $1-\alpha$ ($m-1$ times). Positive semidefiniteness forces $\alpha\ge-1/(m-1)$. If $\alpha\ne-1/(m-1)$ the matrix is non-singular, and has rank at most $n$, so $m\le n$. If $\alpha=-1/(m-1)$ it has rank $m-1\le n$, so $m\le n+1$. These bounds are attained. If the inner products are only approximately equal, there can be exponentially many vectors.

::: {#thm-approx-equiangular .theorem name="Exponentially many approximately equiangular vectors"}

For every $\alpha\in(0,1)$ and $\varepsilon>0$ there is $c>0$ such that for every $n$ there are at least $2^{cn}$ unit vectors in $\mathbb R^n$ whose pairwise inner products all lie in $[\alpha-\varepsilon,\alpha+\varepsilon]$.

:::

::: {.proof}

1. Put $p=(1+\sqrt\alpha)/2$. Choose $m$ independent random vectors $v_1,\dots,v_m\in\{-1,1\}^n$, each coordinate being $+1$ with probability $p$ and $-1$ otherwise.

2. For $i\ne j$ the product $v_{i,r}v_{j,r}$ of a coordinate is $\pm1$ with mean $p^2+(1-p)^2-2p(1-p)=(2p-1)^2=\alpha$. These $n$ products are independent, so $v_i\cdot v_j$ is a sum of $n$ independent $\pm1$ variables with mean $\alpha$ each.

3. By Hoeffding's inequality (@thm-hoeffding-inequality), $\Pr(|v_i\cdot v_j-n\alpha|\ge n\varepsilon)\le2e^{-n\varepsilon^2/2}$.

4. By the union bound over the $\binom m2$ pairs, the probability that some pair deviates by $n\varepsilon$ is below $m^2e^{-n\varepsilon^2/2}$, which is less than $1$ for $m=\lfloor e^{n\varepsilon^2/4}\rfloor/2$ with $n$ large, i.e. for some $m\ge2^{cn}$.

5. Then the vectors $v_i/\sqrt n$ are unit vectors with all pairwise inner products in $[\alpha-\varepsilon,\alpha+\varepsilon]$. $\blacksquare$

:::

::: {#rmk-nearly-equiangular-vectors-1 .remark name="Upper bounds and exact equiangular lines"}

Such a set is a *spherical code*; volumes of spherical caps give an upper bound $2^{C_{\alpha,\varepsilon}n}$. For lines at a fixed *exact* angle (inner products $\pm\alpha$), the maximum number grows only linearly in $n$, with a rate that depends on spectral graph theory (Jiang–Tidor–Yao–Zhang–Zhao, 2021).

:::

::: {#fig-nearly-equiangular-vectors-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[faint] (0,0) circle (1.4);
\foreach \a in {20,55,90,125,160} { \draw[hl,->] (0,0)--(\a:1.4); }
\end{tikzpicture}
\end{center}
```

Unit vectors with nearly the same pairwise angle; the theorem finds exponentially many in high dimension.

:::
