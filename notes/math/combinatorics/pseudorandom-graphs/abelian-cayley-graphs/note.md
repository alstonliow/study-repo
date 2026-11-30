---
title: "Abelian Cayley Graphs and Paley Graphs"
sources: [mit18225-3.3]
requires: [math/combinatorics/pseudorandom-graphs/quasirandom-graphs, math/linear-algebra/eigenvalues/complex-matrices, math/discrete/number-theory/modular-arithmetic]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 3.3, in our own wording; proofs written out in steps. The determination of the sign of the Gauss sum is not needed and not proved. -->

::: {#def-cayley-graph .definition name="Cayley graph"}

For a finite group $\Gamma$ and $S\subseteq\Gamma\setminus\{1\}$ with $S=S^{-1}$, the *Cayley graph* $\mathrm{Cay}(\Gamma,S)$ has vertex set $\Gamma$ and an edge $g\sim gs$ for all $g\in\Gamma$, $s\in S$. For an abelian group written additively, $g\sim g+s$. For example $\mathrm{Cay}(\mathbb Z/n\mathbb Z,\{\pm1\})$ is the $n$-cycle and $\mathrm{Cay}(\mathbb F_2^n,\{e_1,\dots,e_n\})$ is the $n$-cube.

:::

::: {#thm-cayley-eigenvalues .theorem name="Eigenvalues of Cayley graphs on $\mathbb Z/n\mathbb Z$"}

Let $S\subseteq\mathbb Z/n\mathbb Z$ with $0\notin S=-S$ and $\omega=e^{2\pi i/n}$. The vectors $v_j\in\mathbb C^n$, $j=0,\dots,n-1$, with coordinates $(v_j)_x=\omega^{jx}/\sqrt n$ form an orthonormal eigenbasis of the adjacency matrix of $\mathrm{Cay}(\mathbb Z/n\mathbb Z,S)$, with eigenvalue
$$
\lambda_j=\sum_{s\in S}\omega^{js}.
$$
In particular $\lambda_0=|S|$.

:::

::: {.proof}

1. The $x$-coordinate of $\sqrt n\,Av_j$ is $\sum_{s\in S}\omega^{j(x+s)}=\bigl(\sum_s\omega^{js}\bigr)\omega^{jx}$, so $Av_j=\lambda_jv_j$.

2. $\langle v_j,v_k\rangle=\frac1n\sum_x\omega^{(k-j)x}$, which is $1$ for $j=k$ and $0$ otherwise, since the sum of all powers of a nontrivial $n$-th root of unity vanishes. So the $v_j$ are orthonormal, hence a basis. $\blacksquare$

:::

::: {#rmk-cayley-fourier .remark name="Fourier transform"}

For every finite abelian group $\Gamma$ the characters $\chi:\Gamma\to\mathbb C^\times$ give an eigenbasis $v_\chi=(\chi(g)/\sqrt{|\Gamma|})_g$ for all Cayley graphs on $\Gamma$ simultaneously, with eigenvalue $\sum_{s\in S}\chi(s)$, the Fourier transform of the indicator of $S$. For nonabelian groups no common eigenbasis exists; the representation-theoretic analogue is in the notes on quasirandom groups.

:::

::: {#def-paley-graph .definition name="Paley graph"}

For a prime $p\equiv1\pmod4$ the *Paley graph* of order $p$ is $\mathrm{Cay}(\mathbb Z/p\mathbb Z,S)$ with $S$ the set of nonzero quadratic residues. Since $-1$ is a quadratic residue for $p\equiv1\pmod 4$, $S=-S$, and $|S|=(p-1)/2$ (the squares form an index-two subgroup of $\mathbb F_p^\times$).

:::

::: {#fig-abelian-cayley-graphs-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[dot] (v0) at (90.0:1.5) {};
\node[dot] (v1) at (62.3:1.5) {};
\node[dot] (v2) at (34.6:1.5) {};
\node[dot] (v3) at (6.9:1.5) {};
\node[dot] (v4) at (-20.8:1.5) {};
\node[dot] (v5) at (-48.5:1.5) {};
\node[dot] (v6) at (-76.2:1.5) {};
\node[dot] (v7) at (-103.8:1.5) {};
\node[dot] (v8) at (-131.5:1.5) {};
\node[dot] (v9) at (-159.2:1.5) {};
\node[dot] (v10) at (-186.9:1.5) {};
\node[dot] (v11) at (-214.6:1.5) {};
\node[dot] (v12) at (-242.3:1.5) {};
\draw[faint] (v0)--(v1);
\draw[faint] (v0)--(v3);
\draw[faint] (v0)--(v4);
\draw[faint] (v1)--(v2);
\draw[faint] (v1)--(v4);
\draw[faint] (v1)--(v5);
\draw[faint] (v2)--(v3);
\draw[faint] (v2)--(v5);
\draw[faint] (v2)--(v6);
\draw[faint] (v3)--(v4);
\draw[faint] (v3)--(v6);
\draw[faint] (v3)--(v7);
\draw[faint] (v4)--(v5);
\draw[faint] (v4)--(v7);
\draw[faint] (v4)--(v8);
\draw[faint] (v5)--(v6);
\draw[faint] (v5)--(v8);
\draw[faint] (v5)--(v9);
\draw[faint] (v6)--(v7);
\draw[faint] (v6)--(v9);
\draw[faint] (v6)--(v10);
\draw[faint] (v7)--(v8);
\draw[faint] (v7)--(v10);
\draw[faint] (v7)--(v11);
\draw[faint] (v8)--(v9);
\draw[faint] (v8)--(v11);
\draw[faint] (v8)--(v12);
\draw[faint] (v9)--(v10);
\draw[faint] (v9)--(v12);
\draw[faint] (v9)--(v0);
\draw[faint] (v10)--(v11);
\draw[faint] (v10)--(v0);
\draw[faint] (v10)--(v1);
\draw[faint] (v11)--(v12);
\draw[faint] (v11)--(v1);
\draw[faint] (v11)--(v2);
\draw[faint] (v12)--(v0);
\draw[faint] (v12)--(v2);
\draw[faint] (v12)--(v3);
\end{tikzpicture}
\end{center}
```

The Paley graph of order $13$, $\mathrm{Cay}(\mathbb Z/13\mathbb Z,\{\pm1,\pm3,\pm4\})$

:::

::: {#thm-gauss-sum .theorem name="Gauss sum"}

Let $p$ be an odd prime, $\omega=e^{2\pi i/p}$ and $j\in\mathbb F_p^\times$. Then $\bigl|\sum_{x\in\mathbb F_p}\omega^{jx^2}\bigr|=\sqrt p$.

:::

::: {.proof}

1. $\bigl|\sum_x\omega^{jx^2}\bigr|^2=\sum_{x,y}\omega^{j(x^2-y^2)}=\sum_{x,t}\omega^{j(2xt+t^2)}$ with $y=x+t$ (up to the sign of $t$).

2. For fixed $t\ne0$ the sum over $x$ of $\omega^{2jxt}$ vanishes since $2jt\ne0$; for $t=0$ it equals $p$. So the total is $p$. $\blacksquare$

:::

::: {#thm-paley-eigenvalues .theorem name="Eigenvalues of Paley graphs"}

For a prime $p\equiv1\pmod4$ the Paley graph has top eigenvalue $(p-1)/2$ and every other eigenvalue equals $(-1+\sqrt p)/2$ or $(-1-\sqrt p)/2$. In particular Paley graphs are quasirandom of density $1/2$.

:::

::: {.proof}

1. By @thm-cayley-eigenvalues, $\lambda_j=\sum_{s\in S}\omega^{js}$. Every nonzero square $s$ equals $x^2$ for exactly two nonzero $x$, so $\lambda_j=\frac12\sum_{x\ne0}\omega^{jx^2}=\frac12\bigl(-1+\sum_{x}\omega^{jx^2}\bigr)$.

2. For $j\ne0$, the Gauss sum has absolute value $\sqrt p$ (@thm-gauss-sum); it is real because $\lambda_j$ is real (the graph is symmetric). So it is $\pm\sqrt p$.

3. Hence all eigenvalues except $\lambda_0=(p-1)/2$ have absolute value at most $(1+\sqrt p)/2=o(p)$, which is the EIG condition at density $1/2$. $\blacksquare$

:::

<!-- The trace of the adjacency matrix is 0, so the nontop eigenvalues are split equally between the two values; the sign of each Gauss sum is not determined here. -->
