---
title: "Quasirandom Groups"
sources: [mit18225-3.4]
requires: [math/combinatorics/pseudorandom-graphs/expander-mixing-lemma, math/combinatorics/pseudorandom-graphs/abelian-cayley-graphs]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 3.4, in our own wording; proofs written out in steps. The equivalence theorem of Gowers is stated without proof, as in the lectures. -->

::: {#def-group-representation .definition name="Representation of a finite group"}

A *representation* of a finite group $\Gamma$ is a homomorphism $\rho:\Gamma\to\mathrm{GL}(V)$ for a complex vector space $V$; its *dimension* is $\dim V$. It is *trivial* if $\rho(g)=\mathrm{id}$ for all $g$. A subspace $W\subseteq V$ with $\rho(g)W\subseteq W$ for all $g$ is a *subrepresentation*. For a group of permutations of $[n]$, letting $g$ permute the coordinates of $\mathbb C^n$ is a representation.

:::

::: {#def-vertex-transitive .definition name="Vertex-transitive graph"}

A group $\Gamma$ of automorphisms of a graph $G$ *acts vertex-transitively* if for all vertices $v,w$ there is $g\in\Gamma$ with $gv=w$. Every group $\Gamma$ acts vertex-transitively on $\mathrm{Cay}(\Gamma,S)$ by left multiplication $x\mapsto gx$, since it maps the edge $(x,xs)$ to $(gx,gxs)$.

:::

::: {#thm-vertex-transitive-eigenvalue .theorem name="Vertex-transitive graphs under a group without small representations"}

Let $\Gamma$ be a finite group all of whose nontrivial representations have dimension at least $K$. Every $n$-vertex $d$-regular graph on which $\Gamma$ acts vertex-transitively is an $(n,d,\lambda)$-graph (@def-nd-lambda-graph) with $\lambda<\sqrt{dn/K}$. In particular this holds for every $d$-regular Cayley graph on $\Gamma$.

:::

::: {.proof}

1. Let $A$ be the adjacency matrix and let $v\perp\mathbf 1$ satisfy $Av=\mu v$. Each $g\in\Gamma$ permutes coordinates and is a graph automorphism, so $A(gv)=\mu\,gv$.

2. The span $W$ of $\{gv:g\in\Gamma\}$ is a subrepresentation. Since $v$ is not constant and $\Gamma$ is transitive on vertices, some $g$ has $gv\ne v$, so $W$ is nontrivial and $\dim W\ge K$.

3. All of $W$ lies in the $\mu$-eigenspace, so $\mu$ has multiplicity at least $K$. Together with the eigenvalue $d$ of $\mathbf 1$,
$$
d^2+K\mu^2\le\sum_j\lambda_j^2=\operatorname{tr}A^2=nd.
$$

4. Hence $|\mu|\le\sqrt{d(n-d)/K}<\sqrt{dn/K}$. $\blacksquare$

:::

::: {#def-bipartite-cayley .definition name="Bipartite Cayley graph"}

For a finite group $\Gamma$ and $S\subseteq\Gamma$ (not necessarily symmetric), $\mathrm{BiCay}(\Gamma,S)$ is the bipartite graph with a copy of $\Gamma$ on each side and an edge from $g$ on the left to $gs$ on the right for every $g\in\Gamma$, $s\in S$.

:::

::: {#thm-bicayley-quasirandom .theorem name="Bipartite Cayley graphs on quasirandom groups"}

If $\Gamma$ has order $n$, no nontrivial representation of dimension below $K$, and $|S|=d$, then $\mathrm{BiCay}(\Gamma,S)$ is a bipartite-$(n,d,\lambda)$-graph with $\lambda<\sqrt{nd/K}$.

:::

::: {.proof}

1. Let $B$ be the $n\times n$ biadjacency matrix, $B_{g,h}=1[g^{-1}h\in S]$. Its nonzero singular values are the square roots of the eigenvalues of $BB^{\mathsf T}$.

2. $(BB^{\mathsf T})_{g,g'}=|\{(s,s'):gs=g's'\}|$ depends only on $g'^{-1}g$, so $BB^{\mathsf T}$ commutes with left translation by every $x\in\Gamma$.

3. Exactly as in @thm-vertex-transitive-eigenvalue, an eigenvector $v\perp\mathbf 1$ of $BB^{\mathsf T}$ with eigenvalue $\sigma^2$ generates a nontrivial subrepresentation inside that eigenspace, so $\sigma^2$ has multiplicity at least $K$.

4. Then $d^2+K\sigma^2\le\operatorname{tr}BB^{\mathsf T}=nd$, which gives $\sigma<\sqrt{nd/K}$. $\blacksquare$

:::

::: {#thm-quasirandom-group-mixing .theorem name="Mixing in quasirandom groups"}

If $\Gamma$ has no nontrivial representation of dimension below $K$ and $X,Y,Z\subseteq\Gamma$, then
$$
\Bigl|\,|\{(x,y,z)\in X\times Y\times Z:xy=z\}|-\frac{|X||Y||Z|}{|\Gamma|}\Bigr|<\sqrt{\frac{|X||Y||Z||\Gamma|}{K}}.
$$

:::

::: {.proof}

1. A solution $xy=z$ is exactly an edge between $x\in X$ (left) and $z\in Z$ (right) of $\mathrm{BiCay}(\Gamma,Y)$, since $z=xy$ with $y\in Y$.

2. By @thm-bicayley-quasirandom this graph is a bipartite-$(|\Gamma|,|Y|,\lambda)$-graph with $\lambda<\sqrt{|\Gamma||Y|/K}$; apply @thm-bipartite-expander-mixing. $\blacksquare$

:::

::: {#cor-product-free-bound .corollary name="Product-free sets"}

In a group $\Gamma$ with no nontrivial representation of dimension below $K$, if no $(x,y,z)\in X\times Y\times Z$ has $xy=z$ then $|X||Y||Z|<|\Gamma|^3/K$. In particular every product-free set has size less than $|\Gamma|/K^{1/3}$.

:::

::: {.proof}

With no solutions the count in @thm-quasirandom-group-mixing is $0$, so $|X||Y||Z|/|\Gamma|<\sqrt{|X||Y||Z||\Gamma|/K}$; squaring and rearranging gives the claim. $\blacksquare$

:::

::: {#rmk-abelian-contrast .remark name="Abelian groups are the opposite extreme"}

An abelian group has many one-dimensional nontrivial representations (its characters), so it is never quasirandom. Correspondingly $\{x:n/3<x<2n/3\}\subseteq\mathbb Z/n\mathbb Z$ is sum-free of size about $n/3$, and $\mathrm{Cay}(\mathbb Z/n\mathbb Z,\{|x|\le n/4\})$ is not quasirandom.

:::

::: {#thm-psl2-quasirandom .theorem name="Frobenius: $\mathrm{PSL}(2,p)$ is quasirandom"}

For a prime $p$, every nontrivial representation of $\mathrm{SL}(2,p)$ and of $\mathrm{PSL}(2,p)=\mathrm{SL}(2,p)/\{\pm I\}$ has dimension at least $(p-1)/2$.

:::

::: {.proof}

1. For $p=2$ there is nothing to show, so let $p$ be odd. A representation of $\mathrm{PSL}(2,p)$ is one of $\mathrm{SL}(2,p)$ through the quotient, so it suffices to treat $\mathrm{SL}(2,p)$.

2. $\mathrm{SL}(2,p)$ is generated by $g=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ and $h=\begin{pmatrix}1&0\\-1&1\end{pmatrix}$ (a standard fact). They are conjugate: $gz=zh$ for $z=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$.

3. Let $\rho$ be nontrivial. If $\rho(g)=I$ then $\rho(h)=I$ by conjugation and $\rho$ would be trivial, so $\rho(g)\ne I$. Since $g^p=I$, $\rho(g)$ is diagonalizable with eigenvalues $p$-th roots of unity, and some eigenvalue $\lambda\ne1$ is a primitive $p$-th root of unity.

4. For $a\in\mathbb F_p^\times$, conjugating $g$ by $\mathrm{diag}(a,a^{-1})$ gives $\begin{pmatrix}1&a^2\\0&1\end{pmatrix}=g^{a^2}$. So $\rho(g)$ and $\rho(g)^{a^2}$ are conjugate and have the same eigenvalues; hence $\lambda^{a^2}$ is an eigenvalue of $\rho(g)$ for every $a$.

5. As $a$ ranges over $\mathbb F_p^\times$, $a^2$ takes $(p-1)/2$ distinct values mod $p$, and the powers $\lambda^{a^2}$ are distinct. So $\rho(g)$ has at least $(p-1)/2$ distinct eigenvalues and $\dim\rho\ge(p-1)/2$. $\blacksquare$

:::

::: {#cor-gowers-product-free .corollary name="Gowers: groups with small product-free sets"}

Every product-free subset of $\mathrm{PSL}(2,p)$ has size $O(p^{3-1/3})$. Since $|\mathrm{PSL}(2,p)|=(p^3-p)/2$, there are infinitely many groups of order $n$ whose largest product-free subset has size $O(n^{8/9})$.

:::

::: {.proof}

Apply @cor-product-free-bound with $K=(p-1)/2$ and $|\Gamma|\approx p^3/2$: the bound is $|\Gamma|/K^{1/3}=O(p^{3-1/3})=O(n^{8/9})$. $\blacksquare$

:::

::: {#rmk-babai-sos .remark name="Babai–Sós question"}

Babai and Sós asked whether every group of order $n$ has a product-free subset of size $\ge cn$; the corollary answers no. In the other direction, Kedlaya showed every group of order $n$ has one of size $\gtrsim n^{11/14}$.

:::

::: {#thm-quasirandom-group-equivalence .theorem name="Gowers: quasirandom groups"}

For a sequence $\Gamma_n$ of finite groups of increasing order the following are equivalent.

- **REP**: the smallest dimension of a nontrivial representation of $\Gamma_n$ tends to infinity.
- **GRAPH**: every sequence of bipartite Cayley graphs on the $\Gamma_n$ is quasirandom.
- **PRODFREE**: the largest product-free subset of $\Gamma_n$ has size $o(|\Gamma_n|)$.
- **QUOTIENT**: for every proper normal subgroup $H$ of $\Gamma_n$, the quotient $\Gamma_n/H$ is nonabelian and its order tends to infinity.

:::

::: {#fig-quasirandom-groups-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[>=Stealth]
\node[box] (rep) at (0,0) {REP};
\node[box] (gr) at (3.2,1.1) {GRAPH};
\node[box] (pf) at (3.2,0) {PRODFREE};
\node[box] (qu) at (3.2,-1.1) {QUOTIENT};
\draw[->,emph] (rep)--(gr);
\draw[->,emph] (rep)--(pf);
\draw[->,emph] (rep)--(qu);
\draw[->,faint] (gr) to[bend left=25] (rep);
\draw[->,faint] (pf) to[bend left=25] (rep);
\draw[->,faint] (qu) to[bend left=25] (rep);
\end{tikzpicture}
\end{center}
```

The implications REP $\Rightarrow$ the other three are proved above (thick); the converses (thin) are in Gowers' paper.

:::

::: {#rmk-nonabelian-fourier .remark name="Nonabelian Fourier transform"}

For an irreducible representation $\rho$ of $\Gamma$ put $M_\rho=\sum_{s\in S}\rho(s)$. The eigenvalues of $\mathrm{Cay}(\Gamma,S)$ are those of the matrices $M_\rho$, each taken with multiplicity $\dim\rho$; for abelian $\Gamma$ this is the character formula of @thm-cayley-eigenvalues.

:::
