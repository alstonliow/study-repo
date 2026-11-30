---
title: "Dominating Sets by Alteration"
sources: [mit18226-3, mit18226f22-3]
requires: [math/combinatorics/probabilistic-method/first-moment-method]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 3, Section 3.1, in our own wording; proofs written out in steps. -->

The *alteration method* first builds a random object and then repairs the few defects it has. A set $U$ of vertices of a graph $G=(V,E)$ is *dominating* if every vertex outside $U$ has a neighbour in $U$.

::: {#thm-dominating-set .theorem name="Small dominating sets"}

Every $n$-vertex graph with minimum degree $\delta\ge1$ has a dominating set of size at most
$$
\frac{1+\ln(\delta+1)}{\delta+1}\,n.
$$

:::

::: {.proof}

1. A greedy choice of vertices is not obviously good: the first vertex dominates $1+\delta$ vertices, but later ones may dominate fewer new vertices.

2. *Random step.* Let $p\in[0,1]$ and let $X\subseteq V$ contain each vertex independently with probability $p$.

3. *Repair step.* Let $Y$ be the set of vertices not in $X$ and with no neighbour in $X$. Then $X\cup Y$ is dominating.

4. A vertex $v$ lies in $Y$ only if none of the at least $1+\delta$ vertices in $\{v\}\cup N(v)$ is in $X$, which has probability at most $(1-p)^{1+\delta}\le e^{-p(1+\delta)}$, using $1+x\le e^x$.

5. By linearity of expectation $E|X\cup Y|\le pn+e^{-p(\delta+1)}n$. Take $p=\ln(\delta+1)/(\delta+1)\le1$ to get $E|X\cup Y|\le\frac{\ln(\delta+1)+1}{\delta+1}n$, and fix an outcome at or below the mean. $\blacksquare$

:::

::: {#rmk-dominating-sets-1 .remark name="Why alteration"}

The same two-step pattern, a random choice followed by cheap repair whose cost is controlled by linearity of expectation, gave the Ramsey bound of @thm-ramsey-alteration, and returns in the next notes. The estimate $1+x\le e^x$ is the usual way to simplify $(1-p)^m$.

:::

::: {#fig-dominating-sets-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,0) {}; \node[small vertex] (b) at (1.4,0.6) {};
\node[small vertex] (c) at (2.8,0) {}; \node[small vertex] (d) at (1.4,-0.9) {};
\node[small vertex] (e) at (4.2,0.6) {};
\draw[faint] (a)--(b); \draw[faint] (b)--(c); \draw[faint] (a)--(d); \draw[faint] (c)--(d); \draw[faint] (c)--(e);
\draw[hl] (b) circle (0.3); \draw[hl] (c) circle (0.3);
\end{tikzpicture}
\end{center}
```

The circled vertices $X=\{b,c\}$ dominate this graph: every other vertex has a neighbour in $X$.

:::
