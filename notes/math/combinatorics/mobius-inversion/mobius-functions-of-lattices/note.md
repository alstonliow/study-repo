---
title: "Möbius Functions of Partition and Subspace Lattices"
sources: [stanley-ec1-3.9]
requires: [math/combinatorics/mobius-inversion/mobius-inversion-formula, math/combinatorics/posets-and-lattices/lattices, math/combinatorics/q-analogues/grassmannians-over-finite-fields]
status: draft
---

<!-- Added 2026-11-30 from Stanley, Enumerative Combinatorics vol. 1 (2nd ed.), Section 3.9, in our own wording; proofs written out in steps. -->

::: {#thm-mobius-partition-lattice .theorem name="Möbius function of the partition lattice"}

In the partition lattice $\Pi_n$ (@exm-partition-lattice), with least element $\hat0=1|2|\cdots|n$ and greatest element $\hat1$ the one-block partition,
$$
\mu(\hat0,\hat1)=(-1)^{n-1}(n-1)!.
$$
More generally, $\sum_{\pi\in\Pi_n}\mu(\hat0,\pi)\,x^{|\pi|}=(x)_n$, where $|\pi|$ is the number of blocks of $\pi$ and $(x)_n=x(x-1)\cdots(x-n+1)$.

:::

::: {#fig-mobius-functions-of-lattices-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.7cm,y=1.1cm]
  \node[box] (z) at (0,0) {$1|2|3$};
  \node[box] (a) at (-1.7,1.6) {$12|3$};
  \node[box] (b) at (0,1.6) {$13|2$};
  \node[box] (c) at (1.7,1.6) {$23|1$};
  \node[box] (o) at (0,3.2) {$123$};
  \draw (z)--(a)--(o) (z)--(b)--(o) (z)--(c)--(o);
  \node[lbl, accent, anchor=west] at (0.55,0) {$\mu=1$};
  \node[lbl, accent, anchor=north] at (-1.7,1.15) {$-1$};
  \node[lbl, accent, anchor=north] at (0,1.15) {$-1$};
  \node[lbl, accent, anchor=north] at (1.7,1.15) {$-1$};
  \node[lbl, accent, anchor=west] at (0.55,3.2) {$\mu=2$};
\end{tikzpicture}
\end{center}
```

The lattice $\Pi_3$ with the values $\mu(\hat0,\pi)$. Indeed $\mu(\hat0,\hat1)=-(1-1-1-1)=2=(-1)^2\,2!$, and the sum $x^3-3x^2+2x=(x)_3$ is read off the diagram: one partition with $3$ blocks, three with $2$ blocks (value $-1$) and one with a single block (value $2$)

:::

::: {.proof}

1. Count the functions $f:[n]\to[x]$ by their *kernel*, the partition $\ker f$ of $[n]$ into the non-empty fibres $f^{-1}(j)$. For a fixed partition $\pi$ there are $(x)_{|\pi|}$ functions with $\ker f=\pi$: the blocks are sent injectively to $[x]$.

2. For a partition $\sigma$, the functions that are constant on every block of $\sigma$ are those with $\ker f\ge\sigma$ in refinement order, and there are $x^{|\sigma|}$ of them. Hence
$$
x^{|\sigma|}=\sum_{\pi\ge\sigma}(x)_{|\pi|}.
$$

3. Apply the dual Möbius inversion (@thm-mobius-inversion) to $g(\sigma)=x^{|\sigma|}$ and $f(\pi)=(x)_{|\pi|}$ on $\Pi_n$: $(x)_{|\sigma|}=\sum_{\pi\ge\sigma}\mu(\sigma,\pi)\,x^{|\pi|}$. Taking $\sigma=\hat0$, where $|\sigma|=n$, gives $(x)_n=\sum_\pi\mu(\hat0,\pi)x^{|\pi|}$ for all $x\in\mathbb{N}$, hence as polynomials.

4. Compare the coefficients of $x^1$. The only $\pi$ with $|\pi|=1$ is $\hat1$, so $\mu(\hat0,\hat1)$ is the coefficient of $x$ in $x(x-1)\cdots(x-n+1)$, which is $(-1)(-2)\cdots(-(n-1))=(-1)^{n-1}(n-1)!$. $\blacksquare$

:::

::: {#thm-mobius-subspace-lattice .theorem name="Möbius function of the subspace lattice"}

Let $L_n(q)$ be the lattice of subspaces of $\mathbb{F}_q^n$ ordered by inclusion, with $\hat0=\{0\}$ and $\hat1=\mathbb{F}_q^n$. Then
$$
\mu(\hat0,\hat1)=(-1)^nq^{\binom n2}.
$$
More generally, $\sum_{W}\mu(\hat0,W)\,X^{\,n-\dim W}=\prod_{i=0}^{n-1}(X-q^i)$.

:::

::: {.proof}

1. Let $V=\mathbb{F}_q^n$ and let $m\ge1$. For a subspace $K\le V$ let $g(K)$ be the number of linear maps $\psi:V\to\mathbb{F}_q^m$ with $K\subseteq\ker\psi$. Such maps are the linear maps $V/K\to\mathbb{F}_q^m$, so $g(K)=q^{m(n-\dim K)}$.

2. Let $h(K)$ be the number of $\psi$ with $\ker\psi=K$ exactly. These are the injective linear maps $V/K\to\mathbb{F}_q^m$. Choosing the images of a basis one vector at a time gives $h(K)=\prod_{i=0}^{n-\dim K-1}(q^m-q^i)$.

3. Every $\psi$ has exactly one kernel, so $g(K)=\sum_{K'\supseteq K}h(K')$. Dual Möbius inversion (@thm-mobius-inversion) gives $h(K)=\sum_{K'\supseteq K}\mu(K,K')\,g(K')$.

4. Put $K=\hat0$ and $X=q^m$:
$$
\prod_{i=0}^{n-1}(X-q^i)=\sum_{K'}\mu(\hat0,K')\,X^{\,n-\dim K'}
$$
for infinitely many values of $X$, so it is a polynomial identity.

5. The constant term of the left-hand side is $\prod_i(-q^i)=(-1)^nq^{\binom n2}$. On the right-hand side only $K'=V$ contributes to the constant term. $\blacksquare$

:::

::: {#rmk-mobius-functions-of-lattices-1 .remark name="The same argument three times"}

For the Boolean lattice, the partition lattice and the subspace lattice the method is identical: count functions (or linear maps) by their kernel, express "kernel at least $\sigma$" in closed form, and invert. The three results are $(-1)^{\#T}$, $(-1)^{n-1}(n-1)!$ and $(-1)^nq^{\binom n2}$. With $q\to1$ the last formula looks like the Boolean case, a first sign of the $q\to1$ philosophy of the $q$-analogue notes.

:::
