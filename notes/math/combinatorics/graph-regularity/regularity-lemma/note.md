---
title: "Szemerédi's Graph Regularity Lemma"
sources: [mit18225-2.1]
requires: [math/discrete/graph/basic-definitions, math/probability/random-variables/expectation-and-variance]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 2.1, in our own wording; proofs written out in steps. Only the first inheritance/robustness exercises of the section are problem-set material (not added here). The lower bound of Gowers on the number of parts and the equitable version are stated as remarks. -->

::: {#def-edge-density-between .definition name="Edge density between vertex sets"}

For vertex sets $X,Y$ of a graph $G$ (possibly overlapping), let $e(X,Y)=|\{(x,y)\in X\times Y:xy\in E(G)\}|$ and
$$
d(X,Y)=\frac{e(X,Y)}{|X||Y|}.
$$

:::

::: {#def-regular-pair .definition name="$\varepsilon$-regular pair"}

Let $U,W\subseteq V(G)$. The pair $(U,W)$ is *$\varepsilon$-regular* if for all $A\subseteq U$, $B\subseteq W$ with $|A|\ge\varepsilon|U|$ and $|B|\ge\varepsilon|W|$,
$$
|d(A,B)-d(U,W)|\le\varepsilon.
$$
Otherwise $A,B$ with $|A|\ge\varepsilon|U|$, $|B|\ge\varepsilon|W|$ and $|d(A,B)-d(U,W)|>\varepsilon$ are said to *witness* the irregularity.

:::

::: {#def-regular-partition .definition name="$\varepsilon$-regular partition"}

A partition $\mathcal P=\{V_1,\dots,V_k\}$ of $V(G)$ is *$\varepsilon$-regular* if
$$
\sum_{\substack{(i,j)\in[k]^2\\(V_i,V_j)\text{ not }\varepsilon\text{-regular}}}|V_i||V_j|\le\varepsilon|V(G)|^2 ,
$$
that is, all but an $\varepsilon$-fraction of the pairs of vertices lie between $\varepsilon$-regular parts.

:::

::: {#rmk-regular-pair-intuition .remark name="Why subsets of proportional size"}

The size condition on $A,B$ is necessary: with $A=\{x\}$, $B=\{y\}$ the density $d(A,B)$ is $0$ or $1$. A random bipartite graph is $\varepsilon$-regular with high probability, which justifies the slogan that a regular pair looks random.

:::

::: {#thm-regularity-lemma .theorem name="Szemerédi's graph regularity lemma"}

For every $\varepsilon>0$ there is $M=M(\varepsilon)$ such that every graph has an $\varepsilon$-regular partition into at most $M$ parts.

:::

::: {#fig-regularity-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \foreach \i in {0,...,4} { \foreach \j in {0,...,4} { \draw[cell frame] (\i*0.9,-\j*0.9) rectangle (\i*0.9+0.9,-\j*0.9-0.9); } }
  \foreach \i/\j/\t in {0/0/0.2,1/0/0.4,2/0/0.7,3/0/0.1,4/0/0.5,1/1/0.3,2/1/0.6,3/1/0.8,4/1/0.2,2/2/0.9,3/2/0.4,4/2/0.3,3/3/0.1,4/3/0.6,4/4/0.5} {
    \node[lab] at (\i*0.9+0.45,-\j*0.9-0.45) {\t};
    \node[lab] at (\j*0.9+0.45,-\i*0.9-0.45) {\t};
  }
  \foreach \i [count=\k] in {0,...,4} { \node[tick] at (\i*0.9+0.45,0.25) {$V_\k$}; }
\end{tikzpicture}
\end{center}
```

An $\varepsilon$-regular partition into five parts: between (almost) every pair of parts, and inside parts, the graph looks like a random graph of the density shown

:::

::: {#def-energy .definition name="Energy"}

Let $G$ have $n$ vertices. For $U,W\subseteq V(G)$ put $q(U,W)=\frac{|U||W|}{n^2}d(U,W)^2$. For partitions $\mathcal P_U=\{U_1,\dots,U_k\}$ of $U$ and $\mathcal P_W=\{W_1,\dots,W_l\}$ of $W$, put $q(\mathcal P_U,\mathcal P_W)=\sum_{i,j}q(U_i,W_j)$. The *energy* of a partition $\mathcal P=\{V_1,\dots,V_k\}$ of $V(G)$ is
$$
q(\mathcal P)=q(\mathcal P,\mathcal P)=\sum_{i,j=1}^k\frac{|V_i||V_j|}{n^2}d(V_i,V_j)^2\in[0,1].
$$

:::

::: {#lem-energy-refinement .lemma name="Energy does not decrease under refinement"}

If $\mathcal P_U,\mathcal P_W$ partition $U,W$ then $q(\mathcal P_U,\mathcal P_W)\ge q(U,W)$. Consequently, if a partition $\mathcal P'$ of $V(G)$ refines $\mathcal P$, then $q(\mathcal P')\ge q(\mathcal P)$.

:::

::: {.proof}

1. Choose $x\in U$ and $y\in W$ uniformly and independently. Let $U_i\ni x$, $W_j\ni y$ be their parts and $Z=d(U_i,W_j)$.

2. Then $\mathbb E Z=\sum_{i,j}\frac{|U_i||W_j|}{|U||W|}d(U_i,W_j)=d(U,W)$ and $\mathbb E Z^2=\sum_{i,j}\frac{|U_i||W_j|}{|U||W|}d(U_i,W_j)^2=\frac{n^2}{|U||W|}q(\mathcal P_U,\mathcal P_W)$, while $(\mathbb EZ)^2=\frac{n^2}{|U||W|}q(U,W)$.

3. By $\mathbb EZ^2\ge(\mathbb EZ)^2$ we get $q(\mathcal P_U,\mathcal P_W)\ge q(U,W)$.

4. If $\mathcal P'$ refines $\mathcal P=\{V_1,\dots,V_m\}$, let $\mathcal P'_i$ be the partition of $V_i$ that it induces. Then $q(\mathcal P)=\sum_{i,j}q(V_i,V_j)\le\sum_{i,j}q(\mathcal P'_i,\mathcal P'_j)=q(\mathcal P')$. $\blacksquare$

:::

::: {#lem-energy-boost-pair .lemma name="Energy boost for an irregular pair"}

If $(U,W)$ is not $\varepsilon$-regular, witnessed by $A\subseteq U$, $B\subseteq W$, then
$$
q(\{A,U\setminus A\},\{B,W\setminus B\})>q(U,W)+\varepsilon^4\frac{|U||W|}{n^2}.
$$

:::

::: {.proof}

1. Define $Z$ as in the previous proof for the partitions $\{A,U\setminus A\}$ and $\{B,W\setminus B\}$. Then
$$
\operatorname{Var}Z=\mathbb EZ^2-(\mathbb EZ)^2=\frac{n^2}{|U||W|}\bigl(q(\mathcal P_U,\mathcal P_W)-q(U,W)\bigr).
$$

2. With probability at least $|A||B|/(|U||W|)\ge\varepsilon^2$ we have $x\in A$, $y\in B$, and then $Z=d(A,B)$ with $|Z-\mathbb EZ|=|d(A,B)-d(U,W)|>\varepsilon$.

3. Hence $\operatorname{Var}Z=\mathbb E(Z-\mathbb EZ)^2>\varepsilon^2\cdot\varepsilon^2=\varepsilon^4$. Combining with step 1 gives the claim. $\blacksquare$

:::

::: {#lem-energy-boost-partition .lemma name="Energy boost for an irregular partition"}

If a partition $\mathcal P=\{V_1,\dots,V_k\}$ of $V(G)$ is not $\varepsilon$-regular, there is a refinement $\mathcal Q$ in which every $V_i$ is cut into at most $2^{k+1}$ parts and $q(\mathcal Q)>q(\mathcal P)+\varepsilon^5$.

:::

::: {.proof}

1. For each ordered pair $(i,j)$ such that $(V_i,V_j)$ is not $\varepsilon$-regular, choose witnesses $A_{i,j}\subseteq V_i$, $B_{i,j}\subseteq V_j$ (take $A_{j,i}=B_{i,j}$ when $i\ne j$).

2. Let $\mathcal Q$ be the common refinement of $\mathcal P$ by *all* the sets $A_{i,j}$, $B_{i,j}$ simultaneously. Inside each $V_i$ at most $k+1$ of these sets are used (the $k$ sets $A_{i,j}$ and the set $B_{i,i}$), so $V_i$ is cut into at most $2^{k+1}$ parts.

3. Let $\mathcal Q_i$ be the partition of $V_i$ induced by $\mathcal Q$. By @lem-energy-refinement, for the regular pairs $q(\mathcal Q_i,\mathcal Q_j)\ge q(V_i,V_j)$, and for the irregular pairs $q(\mathcal Q_i,\mathcal Q_j)\ge q(\{A_{i,j},V_i\setminus A_{i,j}\},\{B_{i,j},V_j\setminus B_{i,j}\})>q(V_i,V_j)+\varepsilon^4|V_i||V_j|/n^2$ by @lem-energy-boost-pair.

4. Summing over all $(i,j)$: $q(\mathcal Q)>q(\mathcal P)+\varepsilon^4\sum_{(i,j)\text{ irregular}}|V_i||V_j|/n^2>q(\mathcal P)+\varepsilon^4\cdot\varepsilon$, because $\mathcal P$ is not $\varepsilon$-regular. $\blacksquare$

:::

::: {.proof}

*Proof of @thm-regularity-lemma.*

1. Start with the trivial partition. While the current partition is not $\varepsilon$-regular, replace it by the refinement of @lem-energy-boost-partition.

2. Each step raises the energy by more than $\varepsilon^5$, and the energy is at most $1$, so there are fewer than $\varepsilon^{-5}$ steps, and the process ends with an $\varepsilon$-regular partition.

3. A partition with $k$ parts is replaced by one with at most $k2^{k+1}\le2^{2^k}$ parts, so after fewer than $\varepsilon^{-5}$ steps the number of parts is at most a tower of twos of height $\lceil2\varepsilon^{-5}\rceil$. $\blacksquare$

:::

::: {#rmk-regularity-lemma-1 .remark name="The subtleties of the proof"}

All witnessing sets must be used in one simultaneous refinement: regularity is not preserved by refining, so refining one irregular pair at a time would not give an energy gain. The proof does not make the partition "more regular" step by step: the energy only bounds the number of iterations.

:::

::: {#rmk-regularity-lemma-2 .remark name="Tower-type bounds, irregular pairs, variants"}

The tower-type dependence on $\varepsilon$ cannot be avoided (Gowers, 1997): there are graphs with no $\varepsilon$-regular partition into fewer than a tower of height $\varepsilon^{-c}$ parts. Irregular pairs cannot be avoided either: the *half graph* on $a_1,\dots,a_n,b_1,\dots,b_n$ with edges $a_ib_j$ for $i\le j$ has, in every partition into $k$ equal parts, at least $\varepsilon k$ pairs of parts that are not $\varepsilon$-regular, for some fixed $\varepsilon$ (a problem-set exercise).

The lemma is flexible. Starting the algorithm from an arbitrary partition with at most $k$ parts yields an $\varepsilon$-regular refinement of it. An *equitable* version holds: for all $\varepsilon>0$ and $m_0$ there is $M$ such that every graph has an $\varepsilon$-regular partition into $k$ parts of sizes differing by at most one, with $m_0\le k\le M$. (It is proved by re-balancing the part sizes after each refinement, which changes the energy only slightly; the details are left as an exercise in the lecture notes and are not written out here.)

:::
