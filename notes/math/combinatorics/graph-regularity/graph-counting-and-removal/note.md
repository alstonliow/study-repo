---
title: "Graph Counting and Removal Lemmas"
sources: [mit18225-2.6]
requires: [math/combinatorics/graph-regularity/triangle-removal-lemma, math/combinatorics/extremal-graph-theory/turan-theorem]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 2.6, in our own wording; the counting lemma is proved here in a slightly weaker form than the lecture notes' version (the regularity parameter depends on H through its maximum degree and size). The exercises of Sections 2.6 and 2.7 are not added here. -->

::: {#thm-graph-counting .theorem name="Graph counting lemma"}

Let $H$ be a graph with $h$ vertices and maximum degree $\Delta\ge1$, and let $0<\delta<1$. Put $\varepsilon=\delta^{\Delta+1}/(h\Delta)$. Let $G$ be a graph and $X_i\subseteq V(G)$ for $i\in V(H)$ such that for every $ij\in E(H)$ the pair $(X_i,X_j)$ is $\varepsilon$-regular with density $d_{ij}=d(X_i,X_j)\ge2\delta$. Then the number of homomorphisms $\phi:H\to G$ with $\phi(i)\in X_i$ for all $i$ is at least
$$
(1-\delta)\prod_{ij\in E(H)}(d_{ij}-\delta)\prod_{i\in V(H)}|X_i|\ \ge(1-\delta)\,\delta^{e(H)}\prod_i|X_i|.
$$
If moreover $\min_i|X_i|>\binom h2/\bigl((1-\delta)\delta^{e(H)}\bigr)$, some such homomorphism is injective, that is, $G$ contains $H$ as a subgraph.

:::

::: {.proof}

1. Order the vertices of $H$ as $1,\dots,h$ and choose $x_1\in X_1,x_2\in X_2,\dots$ in turn. For a partial choice $x_1,\dots,x_{s-1}$ (with $x_ix_j\in E(G)$ whenever $ij\in E(H)$) and $j\ge s$ let $Y_j$ be the set of $x\in X_j$ adjacent to $x_i$ for all $i<s$ with $ij\in E(H)$. Call the partial choice *abundant* if $|Y_j|\ge|X_j|\prod_{i<s,\,ij\in E(H)}(d_{ij}-\varepsilon)$ for every $j\ge s$.

2. Suppose $x_1,\dots,x_{s-1}$ is abundant. Since $d_{ij}-\varepsilon\ge\delta$, we have $|Y_j|\ge\delta^\Delta|X_j|\ge\varepsilon|X_j|$ for all $j\ge s$.

3. For each later neighbour $j>s$ of $s$ in $H$, the vertices $x\in X_s$ with fewer than $(d_{sj}-\varepsilon)|Y_j|$ neighbours in $Y_j$ form a set $A$ with $d(A,Y_j)<d_{sj}-\varepsilon$, so $|A|<\varepsilon|X_s|$ by regularity of $(X_s,X_j)$ (this uses $|Y_j|\ge\varepsilon|X_j|$).

4. Therefore the number of $x_s\in Y_s$ such that $x_1,\dots,x_s$ is again abundant is at least $|X_s|\bigl(P_s-\Delta\varepsilon\bigr)$ where $P_s=\prod_{i<s,\,is\in E(H)}(d_{is}-\varepsilon)\ge\delta^\Delta$. As $\Delta\varepsilon\le\frac{\delta}{h}\delta^\Delta\le\frac\delta hP_s$, this is at least $(1-\delta/h)P_s|X_s|$.

5. Multiplying over $s=1,\dots,h$ gives at least $(1-\delta/h)^h\prod_sP_s\prod_s|X_s|\ge(1-\delta)\prod_{ij\in E}(d_{ij}-\varepsilon)\prod|X_i|$ homomorphisms, and $d_{ij}-\varepsilon\ge d_{ij}-\delta$.

6. The homomorphisms that are not injective send some pair $i\ne j$ to the same vertex; for each of the $\binom h2$ pairs there are at most $\prod_k|X_k|/\min_k|X_k|$ of them. If $\min_k|X_k|$ is larger than the stated bound, there are more homomorphisms than non-injective ones. $\blacksquare$

:::

::: {#rmk-counting-induced .remark name="Counting induced copies"}

It is convenient to think of $G$ as a multipartite graph with parts $X_i$. The lemma then also counts *induced* copies of $H$: an induced copy of $H$ is the same as a clique $K_{v(H)}$ in the auxiliary graph obtained by replacing the bipartite graph between $X_i$ and $X_j$ by its bipartite complement whenever $ij\notin E(H)$ (regularity is preserved by taking complements).

:::

::: {#thm-graph-removal .theorem name="Graph removal lemma"}

For every graph $H$ and $\varepsilon>0$ there is $\delta=\delta(H,\varepsilon)>0$ such that every $n$-vertex graph with fewer than $\delta n^{v(H)}$ copies of $H$ can be made $H$-free by removing fewer than $\varepsilon n^2$ edges.

:::

::: {.proof}

1. Let $h=v(H)$ and apply @thm-regularity-lemma with parameter $\eta$ (chosen below) to get an $\eta$-regular partition $V_1,\dots,V_m$, $m\le M(\eta)$. Delete all edges between $V_i,V_j$ if the pair is not $\eta$-regular, or has density less than $\varepsilon/2$, or if $\min(|V_i|,|V_j|)<\varepsilon n/(4m)$. As in @thm-triangle-removal, with $\eta\le\varepsilon/4$ fewer than $\varepsilon n^2$ edges are deleted.

2. Suppose a copy of $H$ remains in the cleaned graph $G'$. Each vertex $v$ of the copy lies in some part $V_{\psi(v)}$. For each edge $uv$ of $H$ the pair $(V_{\psi(u)},V_{\psi(v)})$ survived, so it is $\eta$-regular, of density at least $\varepsilon/2$, and each part has at least $\varepsilon n/(4m)$ vertices.

3. Apply @thm-graph-counting with $\delta_0=\varepsilon/4$ and $X_v=V_{\psi(v)}$, taking $\eta\le\varepsilon_{\text{count}}(H,\delta_0)$. It gives at least $c\,n^h$ homomorphisms $H\to G'$, with $c=(1-\delta_0)\delta_0^{e(H)}(\varepsilon/4m)^h>0$ depending only on $H,\varepsilon$ (as $m\le M(\eta)$).

4. At most $\binom h2n^{h-1}$ of these are not injective, and each copy of $H$ corresponds to at most $h!$ injective homomorphisms. So for $n\ge n_0$, $G$ contains at least $cn^h/(2h!)$ copies of $H$. Choose $\delta<c/(2h!)$; for $n<n_0$ make $\delta n_0^h<1$ so that fewer than $\delta n^h$ copies means none. This contradicts the hypothesis, so $G'$ is $H$-free. $\blacksquare$

:::

::: {#prp-ess-by-regularity .proposition name="Second proof of the Erdős–Stone–Simonovits theorem"}

For every graph $H$ with at least one edge, $\operatorname{ex}(n,H)=\bigl(1-\frac1{\chi(H)-1}+o(1)\bigr)\frac{n^2}2$.

:::

::: {.proof}

1. Let $r=\chi(H)$ and let $G$ have $n$ vertices and at least $(1-\frac1{r-1}+\varepsilon)\frac{n^2}2$ edges. We show that $G\supseteq H$ for large $n$.

2. Apply the regularity lemma with a small $\eta=\eta(\varepsilon,H)$ and clean as above: delete edges in irregular pairs, pairs of density less than $\varepsilon/8$, and small parts. Fewer than $\frac{3}{8}\varepsilon n^2$ edges are deleted, so $G'$ still has more than $(1-\frac1{r-1}+\frac\varepsilon4)\frac{n^2}2$ edges.

3. By Turán's theorem (@thm-turan) $G'$ contains a $K_r$. Its vertices lie in parts $V_{i_1},\dots,V_{i_r}$ (indices possibly repeated); the corresponding pairs are $\eta$-regular, of density at least $\varepsilon/8$, and the parts have at least $\varepsilon n/(8m)$ vertices.

4. Let the $r$ colour classes of a proper colouring of $H$ be mapped into $V_{i_1},\dots,V_{i_r}$ accordingly. By @thm-graph-counting (injective case; $n$ large, $\eta$ small) there is a copy of $H$ in $G'\subseteq G$. $\blacksquare$

:::

::: {#fig-graph-counting-and-removal-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \foreach \i/\x/\y in {1/0/0, 2/1.8/0, 3/1.8/1.8, 4/0/1.8} {
    \draw[regionA] (\x-0.4,\y-0.4) rectangle (\x+0.4,\y+0.4);
    \node[lab] at (\x,\y+0.62) {$X_\i$};
  }
  \node[dot] (a) at (0,0) {}; \node[dot] (b) at (1.8,0) {}; \node[dot] (c) at (1.8,1.8) {}; \node[dot] (d) at (0,1.8) {};
  \draw[hl] (a)--(b)--(c)--(d)--(a);
  \draw[emph] (a)--(c) (b)--(d);
\end{tikzpicture}
\end{center}
```

Counting a $K_4$ in parts $X_1,\dots,X_4$: embed one vertex at a time, always keeping many candidates for the later vertices

:::
