---
title: "Independent Transversals"
sources: [mit18226-6]
requires: [math/combinatorics/local-lemma-and-correlation/lovasz-local-lemma]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 6, Section 6.3, in our own wording; proofs written out in steps. -->

A graph with maximum degree $\Delta$ has an independent set of size at least $|V|/(\Delta+1)$ (greedy). If the vertex set is partitioned into parts, can the independent set take one vertex from each part? The point of the proof is the choice of bad events.

::: {#thm-independent-transversal .theorem name="Independent transversal (Alon)"}

Let $G=(V,E)$ have maximum degree $\Delta$ and let $V=V_1\cup\dots\cup V_r$ be a partition with $|V_i|\ge2e\Delta$ for all $i$. Then $G$ has an independent set containing exactly one vertex from each $V_i$.

:::

::: {.proof}

1. We may delete vertices so that $|V_i|=k:=\lceil2e\Delta\rceil$ for all $i$ (deleting vertices only lowers degrees). This trimming is essential: without it the dependency counts below are too large.

2. Choose $v_i\in V_i$ uniformly and independently. This is the random variable model with variables $v_1,\dots,v_r$.

3. *Attempt 1 (fails).* Take for every pair $i<j$ with an edge between $V_i$ and $V_j$ the event "$v_i\sim v_j$". Its probability is at most $\Delta/k$ but the canonical dependency graph has degree up to $2\Delta k$, far too large.

4. *Attempt 2.* For each edge $e=xy\in E$ with $x\in V_i$, $y\in V_j$ let $A_e$ be the event that both endpoints are chosen. Then $\Pr(A_e)=1/k^2$ for edges between different parts. If no $A_e$ occurs, $\{v_1,\dots,v_r\}$ is independent.

5. $A_e$ and $A_f$ are adjacent in the canonical dependency graph iff some $V_i$ meets both $e$ and $f$. For $e$ between $V_i$ and $V_j$, $f\ne e$ must have an endpoint in $V_i\cup V_j$, a set of $2k$ vertices of degree at most $\Delta$, so $d\le2k\Delta-1$.

6. Then $ep(d+1)\le e\cdot\frac1{k^2}\cdot2k\Delta=\frac{2e\Delta}k\le1$. By @thm-lll-symmetric with positive probability no $A_e$ occurs. $\blacksquare$

:::

::: {#rmk-independent-transversal-1 .remark name="Sharper versions"}

Alon (1988) used this as a lemma in his near-solution of the linear arboricity conjecture. Haxell (1995, 2001) lowered the hypothesis to $|V_i|\ge2\Delta$; it is false for $2\Delta-1$ (Szabó–Tardos 2006).

:::

::: {#fig-independent-transversal-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \p/\x in {1/0,2/2.4,3/4.8} {
  \draw[box] (\x,-0.2) rectangle (\x+1.4,1.9);
  \foreach \r/\y in {0/0,1/0.75,2/1.5} { \node[small vertex] (p\p\r) at (\x+0.7,\y) {}; }
}
\draw[faint] (p10) -- (p21); \draw[faint] (p21) -- (p32); \draw[faint] (p12) -- (p22);
\draw[hl] (p11) circle (0.22); \draw[hl] (p20) circle (0.22); \draw[hl] (p32) circle (0.22);
\end{tikzpicture}
\end{center}
```

Three parts and one chosen vertex from each (highlighted circles) with no edge between the chosen vertices: an independent transversal.

:::
