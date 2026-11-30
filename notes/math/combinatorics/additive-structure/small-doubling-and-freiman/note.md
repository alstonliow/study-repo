---
title: "Sets of Small Doubling and Freiman's Theorem"
sources: [mit18225-7.1]
requires: [math/combinatorics/fourier-and-roth/progressions-and-szemeredi]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 7.1, in our own wording. Freiman's theorem is stated here and proved in the note on its proof; the remarks on quantitative bounds are quoted. -->

::: {#def-sumset .definition name="Sumsets"}

For finite subsets $A,B$ of an abelian group, $A+B=\{a+b\}$, $A-B=\{a-b\}$ (as sets, ignoring multiplicities), $kA=A+\dots+A$ ($k$ times), and $\lambda\cdot A=\{\lambda a\}$ is a dilate, a different thing from $kA$.

:::

::: {#prp-sumset-easy-bounds .proposition name="Easy bounds on sumsets"}

For a finite $A\subseteq\mathbb Z$, $2|A|-1\le|A+A|\le\binom{|A|+1}2$, and both bounds are attained: the lower bound by arithmetic progressions, the upper bound by sets with no nontrivial solution to $a+b=c+d$ such as powers of $2$.

:::

::: {.proof}

If $a_1<\dots<a_n$ then $a_1+a_1<a_1+a_2<\dots<a_1+a_n<a_2+a_n<\dots<a_n+a_n$ are $2n-1$ distinct sums. The upper bound counts unordered pairs. $\blacksquare$

:::

::: {#def-doubling-constant .definition name="Doubling constant"}

The *doubling constant* of a finite $A$ in an abelian group is $|A+A|/|A|$. In any abelian group $|A+A|\ge|A|$, with equality iff $A$ is a coset of a subgroup.

:::

::: {#def-gap .definition name="Generalized arithmetic progression"}

A *GAP* in an abelian group $\Gamma$ is the image of an affine map $\phi:[L_1]\times\dots\times[L_d]\to\Gamma$, $\phi(x)=a_0+a_1x_1+\dots+a_dx_d$. It has *dimension* $d$ and *volume* $L_1\cdots L_d$, and is *proper* if $\phi$ is injective. A proper GAP of dimension $d$ has doubling at most $2^d$, and a subset of density $1/K$ in it has doubling at most $K2^d$.

:::

::: {#thm-freiman .theorem name="Freiman's theorem"}

If $A\subseteq\mathbb Z$ is finite with $|A+A|\le K|A|$, then $A$ is contained in a GAP of dimension at most $d(K)$ and volume at most $f(K)|A|$, where $d(K),f(K)$ depend only on $K$.

:::

::: {#rmk-freiman-bounds .remark name="Bounds, history and generalizations"}

The proof given in these notes has $d(K)=e^{K^{O(1)}}$ and $f(K)=e^{d(K)}$ (Ruzsa 1994); Chang improved it to $d(K)=K^{O(1)}$, $f=e^{K^{O(1)}}$, Schoen to $K^{1+o(1)}$, and Sanders, with convex progressions, to $d=K(\log2K)^{O(1)}$. One cannot beat $d(K)\le K-1$ and $f(K)=e^{O(K)}$ in general. The GAP can be made proper at the cost of dimension $\le d$ and a factor $d^{O(d^3)}$ in volume (Tao–Vu). Freiman's original proof was hard; Ruzsa's simplification is followed here, and Freiman's theorem plays a key role in Gowers' proof of Szemerédi's theorem. Green and Ruzsa extended it to every abelian group, with *coset progressions* $P+H$ ($P$ a GAP, $H$ a subgroup, volume $|H|\operatorname{vol}P$).

:::

::: {#fig-small-doubling-and-freiman-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.7]
\foreach \i in {0,...,5}{\foreach \j in {0,...,3}{\node[dot] at (\i,\j) {};}}
\foreach \i/\j in {0/0,1/0,3/0,0/1,2/1,4/1,5/1,1/2,2/2,5/2,0/3,3/3,4/3}{\node[hl dot] at (\i,\j) {};}
\draw[faint] (-0.4,-0.4) rectangle (5.4,3.4);
\node[tick] at (2.5,-0.9) {a proper GAP of dimension $2$ containing a dense subset $A$};
\end{tikzpicture}
\end{center}
```

Sets of small doubling live inside a bounded-dimension GAP of volume comparable to $|A|$.

:::
