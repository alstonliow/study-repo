---
title: "Progressions and Szemerédi's Theorem"
sources: [mit18225-0.2, mit18225-0.3]
requires: [math/combinatorics/extremal-graph-theory/schur-theorem]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Sections 0.2 and 0.3, in our own wording. This is an overview note: all results are stated without proof, and the proofs of Roth's theorem and of the Green–Tao theorem appear in later notes. -->

::: {#def-arithmetic-progression .definition name="Arithmetic progressions and density"}

A *$k$-term arithmetic progression* ($k$-AP) is a set $\{a,a+d,\dots,a+(k-1)d\}$ with $d\ne0$. A set $A\subseteq\mathbb Z$ has *positive upper density* if
$$
\limsup_{N\to\infty}\frac{|A\cap\{-N,\dots,N\}|}{2N+1}>0.
$$
Write $[N]=\{1,\dots,N\}$. A set is *$k$-AP-free* if it contains no $k$-AP.

:::

::: {#thm-van-der-waerden .theorem name="Van der Waerden's theorem"}

If $\mathbb Z$ is coloured with finitely many colours, there are arbitrarily long monochromatic arithmetic progressions.

:::

<!-- Stated without proof. Arbitrarily long finite progressions are very different from infinite ones: Z can be 2-coloured with no infinite monochromatic arithmetic progression (a problem-set exercise). -->

::: {#thm-szemeredi .theorem name="Szemerédi's theorem"}

Every subset of $\mathbb Z$ of positive upper density contains arbitrarily long arithmetic progressions. Equivalently, for each $k$, every $k$-AP-free subset of $[N]$ has size $o(N)$.

:::

<!-- Stated without proof (Szemerédi 1975, conjectured by Erdős and Turán 1936). -->

::: {#thm-roth .theorem name="Roth's theorem"}

Every subset of $\mathbb Z$ of positive upper density contains a $3$-AP. Equivalently, every $3$-AP-free subset of $[N]$ has size $o(N)$.

:::

<!-- Stated without proof here: two proofs follow in this part (graph regularity: roth-by-graph-regularity; Fourier analysis: roth-in-the-integers). -->

::: {#rmk-szemeredi-proofs .remark name="Proofs and the structure–randomness dichotomy"}

Szemerédi's theorem has several quite different proofs: the ergodic-theoretic approach of Furstenberg (1977); higher-order Fourier analysis by Gowers (2001); hypergraph regularity (Rödl and coauthors, Gowers, 2005); and the density Hales–Jewett theorem (Furstenberg–Katznelson 1978, with a combinatorial proof from the first Polymath project). The ergodic approach gives no quantitative bounds but extends to higher dimensions and polynomial patterns, while Fourier analysis gives the best bounds. A theme common to all of them is the dichotomy between *structure* and *pseudorandomness*.

:::

::: {#rmk-szemeredi-bounds .remark name="Quantitative bounds"}

Roth's own proof shows that a $3$-AP-free set in $[N]$ has size $O(N/\log\log N)$. The best known upper bound is $N/(\log N)^{1+c}$ (Bloom–Sisask 2020); for $4$-APs it is $N/(\log N)^c$ (Green–Tao 2017), and for $k\ge5$ it is $N/(\log\log N)^{c_k}$ (Gowers 2001). Behrend's construction gives $3$-AP-free sets of size $Ne^{-c\sqrt{\log N}}$. Erdős conjectured that every set $A$ with $\sum_{a\in A}1/a=\infty$ contains arbitrarily long progressions; it is proved for $k=3$ (a consequence of Bloom–Sisask) and open for $k\ge4$.

:::

::: {#thm-multidimensional-szemeredi .theorem name="Multidimensional Szemerédi theorem"}

Every subset of $\mathbb Z^d$ of positive upper density contains every finite pattern up to dilation and translation: for each finite $F\subseteq\mathbb Z^d$ there are $a\in\mathbb Z^d$ and $t\in\mathbb Z_{>0}$ with $a+t\cdot F\subseteq A$.

:::

<!-- Stated without proof (Furstenberg–Katznelson 1978). The case F = {(0,0),(1,0),(0,1)} is the corners theorem, proved in roth-by-graph-regularity. -->

::: {#thm-furstenberg-sarkozy .theorem name="Furstenberg–Sárközy theorem"}

Every subset of $\mathbb Z$ of positive upper density contains two elements differing by a perfect square.

:::

::: {#thm-polynomial-szemeredi .theorem name="Polynomial Szemerédi theorem"}

If $A\subseteq\mathbb Z$ has positive upper density and $P_1,\dots,P_k\in\mathbb Z[X]$ satisfy $P_i(0)=0$, then there are $x\in\mathbb Z$ and $y\in\mathbb Z_{>0}$ with $x+P_1(y),\dots,x+P_k(y)\in A$. (Bergelson–Leibman 1996.)

:::

<!-- Furstenberg–Sárközy and the polynomial Szemerédi theorem are stated without proof; only the ergodic proof of the general case is known. -->

::: {#thm-green-tao .theorem name="Green–Tao theorem"}

The primes contain arbitrarily long arithmetic progressions.

:::

<!-- Stated here without proof; proved in the additive-structure branch (relative Szemerédi, transference). -->

::: {#fig-progressions-and-szemeredi-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \foreach \i in {1,...,12} {
    \ifnum\i=2 \draw[hl cell] (\i*0.6,0) rectangle (\i*0.6+0.6,0.6);
    \else \ifnum\i=5 \draw[hl cell] (\i*0.6,0) rectangle (\i*0.6+0.6,0.6);
    \else \ifnum\i=8 \draw[hl cell] (\i*0.6,0) rectangle (\i*0.6+0.6,0.6);
    \else \draw[cell frame] (\i*0.6,0) rectangle (\i*0.6+0.6,0.6); \fi\fi\fi
    \node[lab] at (\i*0.6+0.3,0.3) {\i};
  }
  \draw[->] (2*0.6+0.3,0.75) to[bend left=40] (5*0.6+0.3,0.75);
  \draw[->] (5*0.6+0.3,0.75) to[bend left=40] (8*0.6+0.3,0.75);
\end{tikzpicture}
\end{center}
```

The set $\{2,5,8\}\subseteq[12]$ is a $3$-term arithmetic progression with common difference $3$

:::
