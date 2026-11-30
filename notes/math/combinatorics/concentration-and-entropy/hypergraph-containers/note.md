---
title: "The Container Method"
sources: [mit18226-11]
requires: [math/combinatorics/probabilistic-method/first-moment-method, math/combinatorics/extremal-graph-theory/mantel-theorem]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 11, in our own wording; proofs written out in steps where the lecture proves, the container theorems themselves and the algorithms are quoted or sketched as in the lecture. -->

Many problems in combinatorics ask about independent sets in hypergraphs (sets of vertices containing no edge). A model question: how many triangle-free graphs are there on $n$ vertices? Taking all subgraphs of $K_{n/2,n/2}$ gives $2^{n^2/4}$.

::: {#thm-ekr-triangle-free-count .theorem name="Counting triangle-free graphs (Erdős–Kleitman–Rothschild 1973)"}

The number of triangle-free graphs on $n$ vertices is $2^{n^2/4+o(n^2)}$.

:::

Encode this as independent sets of the $3$-uniform hypergraph $H$ with $V(H)=\binom{[n]}2$ (the possible edges) whose hyperedges are the triples $\{xy,xz,yz\}$ forming a triangle; a subset of $V(H)$ is a graph on $[n]$, and an independent set is a triangle-free graph. A union bound over all graphs is hopeless: there are too many events. Each triangle-free graph has $2^{e(G)}$ triangle-free subgraphs, but there are $2^{n^2/8+o(n^2)}$ maximal triangle-free graphs, so a union bound over maximal ones is wasteful too. Independent sets cluster: a maximal triangle-free graph is close to many others. The container method takes the clustering into account.

::: {#thm-containers-triangle-free .theorem name="Containers for triangle-free graphs, quoted"}

For every $\varepsilon>0$ there is $C>0$ such that for every $n$ there is a family $\mathcal C$ of graphs on $[n]$ with $|\mathcal C|\le n^{Cn^{3/2}}$ such that (a) every $G\in\mathcal C$ has at most $(\frac14+\varepsilon)n^2$ edges, and (b) every triangle-free graph is contained in some $G\in\mathcal C$.

:::

::: {.proof}

*Proof of @thm-ekr-triangle-free-count from @thm-containers-triangle-free.* The lower bound is the subgraphs of $K_{n/2,n/2}$. For the upper bound, every triangle-free graph is a subgraph of some container, so the number is at most $|\mathcal C|\,2^{(1/4+\varepsilon)n^2}\le2^{(1/4+\varepsilon)n^2+O_\varepsilon(n^{3/2}\log n)}$. Since $\varepsilon$ is arbitrary, the count is $2^{(1/4+o(1))n^2}$. $\blacksquare$

:::

::: {#thm-erdos-stone-count .theorem name="Counting $H$-free graphs, quoted"}

For a fixed non-bipartite graph $H$ the number of $n$-vertex $H$-free graphs is $2^{(1+o(1))\operatorname{ex}(n,H)}$, where $\operatorname{ex}(n,H)=(1-\frac1{\chi(H)-1}+o(1))\binom n2$ by the Erdős–Stone–Simonovits theorem. For bipartite $H$ with a cycle it is conjectured to be $2^{O(\operatorname{ex}(n,H))}$ (known for $C_4$ and some others).

:::

::: {#thm-mantel-random .theorem name="Mantel's theorem in random graphs"}

If $p\gg n^{-1/2}\log n$ then whp every triangle-free subgraph of $G(n,p)$ has at most $(\frac14+o(1))pn^2$ edges.

:::

::: {.proof}

1. Let $\varepsilon>0$ and $\mathcal C$ as in @thm-containers-triangle-free. For $G\in\mathcal C$, $e(G\cap G(n,p))$ is a sum of independent Bernoulli variables with mean $p\,e(G)\le(\frac14+\varepsilon)n^2p$, so by the Chernoff bound $\Pr\bigl(e(G\cap G(n,p))>(\frac14+2\varepsilon)n^2p\bigr)\le e^{-\Omega_\varepsilon(n^2p)}$.

2. Every triangle-free subgraph of $G(n,p)$ lies in $G(n,p)\cap G$ for some container $G$. By the union bound over $\mathcal C$,
$$
\Pr\bigl(\exists\text{ triangle-free subgraph with}>(\tfrac14+2\varepsilon)n^2p\text{ edges}\bigr)\le|\mathcal C|e^{-\Omega_\varepsilon(n^2p)}\le e^{O_\varepsilon(n^{3/2}\log n)-\Omega_\varepsilon(n^2p)}=o(1)
$$
when $p\gg n^{-1/2}\log n$. $\blacksquare$

:::

::: {#rmk-containers-1 .remark name="Sharper results"}

The range $p\gg n^{-1/2}$ follows from the container theorem with fingerprints. DeMarco–Kahn (2015) showed that the maximum triangle-free subgraph of $G(n,p)$ is whp bipartite. The statement is false for $p\ll n^{-1/2}$: then there are about $n^3p^3\ll n^2p$ triangles and $\approx n^2p/2$ edges, so deleting $o(n^2p)$ edges makes the graph triangle-free. Erdős–Kleitman–Rothschild proved that almost all triangle-free graphs are bipartite, which the container method alone does not give.

:::

::: {#thm-graph-containers .theorem name="Container theorem for graphs, quoted"}

For every $c>0$ there is $\delta>0$ such that for every graph $G=(V,E)$ with average degree $d$ and maximum degree at most $cd$ there is a family $\mathcal C$ of subsets of $V$ with $|\mathcal C|\le\binom{|V|}{\le2\delta|V|/d}\le2^{\delta'|V|/d}$, where $\delta'\to0$ as $\delta\to0$ such that (1) every independent set of $G$ lies in some $C\in\mathcal C$ and (2) $|C|\le(1-\delta)|V|$ for all $C$. The members of $\mathcal C$ are *containers*.

:::

The proof is an algorithm that turns a maximal independent set $I$ into a small *fingerprint* $S\subseteq I$ and a container $C\supseteq I$ determined by $S$. Maintain a partition $V=A\cup S\cup X$ (available, fingerprint, excluded), initially $A=V$, $S=X=\emptyset$. While $|X|<\delta|V|$: let $v$ be the first vertex of $I\cap A$ in the *max-degree order* of $G[A]$ (largest degree first, ties broken by a fixed order); add $v$ to $S$; add the neighbours of $v$ and the vertices preceding $v$ in the order to $X$; remove all new vertices of $S\cup X$ from $A$. By the degree hypothesis at least $d/2$ new vertices enter $X$ in each round, so $|S|\le2\delta|V|/d$ when the loop stops. Two maximal independent sets with the same fingerprint produce the same partition; and $S\cup A\supseteq I$ since only vertices outside $I$ are excluded. So the possible containers $S\cup A$ are at most the number of possible $S$, and $|S\cup A|\le(1-\delta)|V|$.

::: {#thm-graph-containers-fingerprints .theorem name="Container theorem with fingerprints, quoted"}

For every $c>0$ there is $\delta>0$ such that for $G$ as above there are functions $S:\mathcal I\to2^V$ and $A:2^V\to2^V$ on the family $\mathcal I$ of independent sets with $S(I)\subseteq I\subseteq S(I)\cup A(S(I))$, $|S(I)|\le2\delta|V|/d$ and $|S(I)\cup A(S(I))|\le(1-\delta)|V|$.

:::

::: {#thm-hypergraph-containers .theorem name="Container theorem for $3$-uniform hypergraphs, quoted"}

For every $c>0$ there is $\delta>0$ such that the following holds. Let $H$ be a $3$-uniform hypergraph with average degree $d\ge\delta^{-1}$, $\Delta_1(H)\le cd$ and $\Delta_2(H)\le c\sqrt d$, where $\Delta_\ell(H)$ is the maximum number of edges containing a set of $\ell$ vertices. Then there is a family $\mathcal C$ of subsets of $V(H)$ with $|\mathcal C|\le\binom{v(H)}{\le v(H)/\sqrt d}$ such that every independent set of $H$ lies in some $C\in\mathcal C$ and $|C|\le(1-\delta)v(H)$.

:::

::: {#rmk-containers-2 .remark name="The algorithm, iteration, and references"}

The $3$-uniform algorithm (sketched in the lecture) maintains a fingerprint $S$, a hypergraph $A$ and a graph $G$ of forbidden pairs: it takes the first vertex $u$ of $I$ in the max-degree order, adds $u$ to $S$, adds the pair $xy$ to $G$ whenever $uxy$ is an edge, deletes $u$ and its predecessors, deletes vertices of large $G$-degree and edges containing an edge of $G$. At the end either many vertices were removed or $G$ has $\Omega(\sqrt dn)$ edges and maximum degree $O(\sqrt d)$, so the graph container lemma applies. In applications one iterates the theorem on the subgraphs induced by the containers until they are close to the size of a largest independent set; this needs a *supersaturation* result (a set slightly larger than the independence number induces many edges). The graph container method goes back to Kleitman–Winston (1982) and Sapozhenko (2001); the hypergraph container theorem is due to Balogh–Morris–Samotij and Saxton–Thomason (2015). Applications include counting $H$-free graphs and $k$-AP-free sets, Szemerédi's theorem in sparse random sets and, via Saxton–Thomason, $\operatorname{ch}(G)\ge(1+o(1))\log_2d$ for average degree $d$ (see the note on list colouring of $K_{n,n}$).

:::

::: {#fig-hypergraph-containers-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[box] (0,0) rectangle (4.4,2.4);
\draw[hl box] (0.3,0.3) rectangle (2.2,1.5);
\draw[faint] (0.3,0.3) rectangle (3.0,2.0);
\draw[faint] (1.2,0.5) rectangle (4.0,1.4);
\node[lab] at (1.3,0.9) {$I$};
\node[lab] at (2.2,2.7) {independent sets are covered by a few containers};
\end{tikzpicture}
\end{center}
```

An independent set $I$ (highlighted) inside two of the containers (faint rectangles). The method counts independent sets by counting containers and the subsets of each.

:::
