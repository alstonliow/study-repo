---
title: "The Hajós Conjecture Fails for Random Graphs"
sources: [mit18226-5]
requires: [math/combinatorics/probabilistic-method/clique-number-of-random-graph, math/combinatorics/probabilistic-method/discrepancy]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 5, Section 5.3, in our own wording; proofs written out in steps. -->

A graph $H$ is a *subdivision* of $G$ if it arises from a subgraph of $G$ by contracting induced paths to edges (equivalently, $G$ contains $H$ after replacing edges by paths), and a *minor* of $G$ if it arises from a subgraph by contracting edges. Kuratowski's theorem says a graph with no $K_{3,3}$ or $K_5$ subdivision is planar, so by the four colour theorem it is $4$-colourable.

::: {#def-hadwiger-hajos .definition name="Hadwiger's and Hajós' conjectures"}

*Hadwiger (1936):* every graph with no $K_{t+1}$ minor is $t$-colourable. This is trivial for $t\le2$, elementary for $t=3$, and equivalent to the four colour theorem for $t=4$ and $t=5$ (Robertson–Seymour–Thomas); it is open for $t\ge6$.

*Hajós (1961):* every graph with no $K_{t+1}$ subdivision is $t$-colourable. It is true for $t\le3$ and false for all $t\ge6$ (Catlin 1979), open for $t=4,5$.

:::

::: {#thm-hajos-random .theorem name="Random graphs have no large clique subdivision (Erdős–Fajtlowicz 1981)"}

With probability $1-o(1)$, $G(n,\tfrac12)$ contains no subdivision of $K_t$ with $t=\lceil10\sqrt n\rceil$.

:::

::: {.proof}

1. Suppose $G$ contains a $K_t$-subdivision with branch vertices $S$, $|S|=t$. Each pair of vertices of $S$ is joined by a path whose internal vertices lie outside $S$ and are distinct for distinct pairs.

2. At most $n$ pairs can use a path with an internal vertex, since each such path uses a vertex outside $S$ and these are distinct. So at least $\binom t2-n$ pairs of $S$ are edges of $G$.

3. Since $n\le\frac14\binom t2$ for large $n$, a fixed $t$-set $S$ must span at least $\frac34\binom t2$ edges. In $G(n,\tfrac12)$ the number of edges in $S$ is a sum of $N=\binom t2$ independent Bernoulli$(\frac12)$ variables with mean $N/2$. By Hoeffding's inequality (@thm-hoeffding-inequality), $\Pr(e(S)\ge\frac34N)\le e^{-2(N/4)^2/N}=e^{-N/8}\le e^{-t^2/20}$ for large $n$.

4. By the union bound over the at most $\binom nt\le n^t=e^{t\ln n}$ choices of $S$, the probability that some $K_t$-subdivision exists is at most $\exp\bigl(t\ln n-t^2/20\bigr)$. With $t=10\sqrt n$, $t\ln n=10\sqrt n\ln n$ and $t^2/20=5n$, so the bound is $\exp\bigl(10\sqrt n\ln n-5n\bigr)=o(1)$.

5. Hence whp $G(n,\tfrac12)$ has no $K_t$-subdivision. $\blacksquare$

:::

::: {#rmk-hajos-conjecture-1 .remark name="Consequences"}

By the two-point concentration of the clique number (@thm-clique-two-point, applied to the complement), $\alpha(G(n,\tfrac12))\sim2\log_2n$ whp, so $\chi(G)\ge(1+o(1))\,n/(2\log_2n)\gg10\sqrt n$. Hence $G(n,\tfrac12)$ whp contradicts Hajós' conjecture: the conjecture is not just false but "very false", since almost every graph is a counterexample. For minors, Wagner (1964) proved that every graph with no $K_{t+1}$ minor is $2^{t-1}$-colourable: in a connected graph, the vertices at distance $i$ from a fixed vertex span a graph with no $K_t$ minor (or else adding the root gives a $K_{t+1}$ minor); colour layers by induction and alternate colour sets on even and odd layers. The current best bound is $O(t\log\log t)$ (Delcourt–Postle).

:::

::: {#fig-hajos-conjecture-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,0) {}; \node[small vertex] (b) at (2.4,0) {};
\node[small vertex] (c) at (1.2,2.0) {};
\node[small vertex] (m) at (1.2,0) {};
\draw[hl] (a)--(m)--(b); \draw[hl] (b)--(c)--(a);
\end{tikzpicture}
\end{center}
```

A subdivision of the triangle $K_3$: the edge $ab$ is replaced by a path through one extra vertex.

:::
