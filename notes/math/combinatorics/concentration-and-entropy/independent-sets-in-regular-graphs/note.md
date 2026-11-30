---
title: "Independent Sets in Regular Graphs: Kahn and Zhao"
sources: [mit18226-10]
requires: [math/combinatorics/concentration-and-entropy/shearers-lemma]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 10, Section 10.4, in our own wording; proofs written out in steps. -->

Fix $d$. Which $d$-regular graph on $n$ vertices has the most independent sets? Let $i(G)$ be the number of independent sets; it is multiplicative over disjoint unions, so the question is to maximise $i(G)^{1/v(G)}$. Alon and Kahn conjectured that for $n$ divisible by $2d$ a disjoint union of copies of $K_{d,d}$ is optimal. Alon (1991) proved an approximate version; Kahn (2001) proved it for bipartite graphs; Zhao (2010) in general.

::: {#thm-kahn-zhao .theorem name="Kahn, Zhao"}

If $G$ is an $n$-vertex $d$-regular graph, then $i(G)\le i(K_{d,d})^{n/(2d)}=(2^{d+1}-1)^{n/(2d)}$.

:::

::: {.proof}

*The bipartite case (Kahn).*

1. Let $V=A\cup B$ be the bipartition and let $X=(X_v)_{v\in V}\in\{0,1\}^V$ be the indicator vector of a uniformly random independent set; write $X_S=(X_v)_{v\in S}$. Then $d\log_2i(G)=dH(X)=dH(X_A)+dH(X_B\mid X_A)$ by the chain rule.

2. Each $a\in A$ lies in exactly $d$ of the sets $N(b)$, $b\in B$ ($G$ is $d$-regular). By Shearer's lemma (@thm-shearer), $dH(X_A)\le\sum_{b\in B}H(X_{N(b)})$.

3. Given $X_A$, the variables $X_b$ ($b\in B$) are conditionally independent, so $dH(X_B\mid X_A)=d\sum_bH(X_b\mid X_A)\le d\sum_bH(X_b\mid X_{N(b)})$, by dropping conditioning (in fact with equality, since given $X_{N(b)}$ the variable $X_b$ is independent of the rest of $X_A$).

4. For each $b$ let $X_b^{(1)},\dots,X_b^{(d)}$ be conditionally independent copies of $X_b$ given $X_{N(b)}$. Then $H(X_{N(b)})+dH(X_b\mid X_{N(b)})=H(X_{N(b)},X_b^{(1)},\dots,X_b^{(d)})$ by the chain rule.

5. The vector $(X_{N(b)},X_b^{(1)},\dots,X_b^{(d)})$ is the indicator vector of an independent set of $K_{d,d}$ (one side $N(b)$, the other side the $d$ copies), though not necessarily a uniform one; so its entropy is at most $\log_2i(K_{d,d})$ by the uniform bound.

6. Summing over $b\in B$ gives $d\log_2i(G)\le|B|\log_2i(K_{d,d})$. By symmetry the same holds with $A$ and $B$ exchanged; since $|A|=|B|=n/2$, $\log_2i(G)\le\frac n{2d}\log_2i(K_{d,d})$.

*The general case (Zhao).* Let $G\times K_2$ be the bipartite double cover, with vertex set $V\times\{0,1\}$ and edges $u_0v_1$ for $uv\in E(G)$. It is bipartite and $d$-regular on $2n$ vertices.

7. @lem-double-cover below gives $i(G)^2\le i(G\times K_2)$, and the bipartite case gives $i(G\times K_2)\le i(K_{d,d})^{n/d}$. Taking square roots finishes. $\blacksquare$

:::

::: {#lem-double-cover .lemma name="Double cover"}

For every graph $G$ (regular or not), $i(G)^2\le i(G\times K_2)$.

:::

::: {.proof}

1. Let $2G$ be two disjoint copies of $G$ with vertices $v_i$, $v\in V$, $i\in\{0,1\}$, and edges $u_iv_i$. Then $i(G)^2=i(2G)$, so it suffices to find an injection $\phi:I(2G)\to I(G\times K_2)$.

2. Fix an ordering of all subsets of $V$. For $S\in I(2G)$ let $E_{\mathrm{bad}}(S)=\{uv\in E(G):u_0,v_1\in S\}$. It is bipartite: an edge has exactly one endpoint in $\{v:v_0\in S\}$, since otherwise $S$ would contain both ends of an edge of the first copy.

3. Let $A$ be the first subset of $V$ such that every edge of $E_{\mathrm{bad}}(S)$ has one end in $A$ and one outside. Define $\phi(S)$ by swapping the two copies on $A$: for $v\in A$, $v_i\in\phi(S)$ iff $v_{1-i}\in S$; for $v\notin A$, $v_i\in\phi(S)$ iff $v_i\in S$.

4. Swapping repairs the bad edges, so $\phi(S)$ is an independent set of $G\times K_2$.

5. $\phi$ is injective: from $T=\phi(S)$ recover $E_{\mathrm{bad}}(S)=\{uv:u_i,v_i\in T\text{ for some }i\}$, then find $A$ as above and swap back. $\blacksquare$

:::

::: {#thm-galvin-tetali .theorem name="Homomorphism counts (Galvin–Tetali 2004), quoted"}

If $G$ is an $n$-vertex $d$-regular bipartite graph and $H$ any graph (loops allowed), then $\hom(G,H)\le\hom(K_{d,d},H)^{n/(2d)}$. Special cases: $H$ = an edge with one loop gives $i(G)$, and $H=K_q$ gives the number of proper $q$-colourings.

:::

::: {#rmk-independent-sets-1 .remark name="Beyond bipartite graphs"}

The bipartite hypothesis cannot always be dropped: if $H$ consists of two vertices each with a loop and no edge between them, then $\log_2\hom(G,H)$ is the number of connected components of $G$, and the maximisers of $\log_2\hom(G,H)/v(G)$ are disjoint unions of $K_{d+1}$. For proper $q$-colourings it was removed (Sah–Sawhney–Stoner–Zhao 2020): $c_q(G)\le c_q(K_{d,d})^{n/(2d)}$ for every $n$-vertex $d$-regular $G$. The same paper shows that "bipartite" in Galvin–Tetali can be weakened to "triangle-free", which is the weakest hypothesis that works for all $H$.

:::

::: {#fig-independent-sets-in-regular-graphs-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {1,2,3} { \node[small vertex] (x\i) at (0,-\i*0.9) {}; \node[small vertex] (y\i) at (2.4,-\i*0.9) {}; }
\foreach \i in {1,2,3} { \foreach \j in {1,2,3} { \draw[faint] (x\i)--(y\j); } }
\draw[hl] (x1) circle (0.2); \draw[hl] (x3) circle (0.2);
\end{tikzpicture}
\end{center}
```

$K_{3,3}$, the extremal graph for $d=3$, with a highlighted independent set (two vertices on one side). Here $i(K_{d,d})=2^{d+1}-1=15$: an independent set lies inside one side.

:::
