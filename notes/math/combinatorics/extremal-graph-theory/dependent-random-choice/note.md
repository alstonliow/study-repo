---
title: "Dependent Random Choice"
sources: [mit18225-1.7]
requires: [math/combinatorics/extremal-graph-theory/kovari-sos-turan]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 1.7, in our own wording; proofs written out in steps. The exercises of that section are not added here. History: Füredi (1991); this proof is by Alon, Krivelevich and Sudakov (2003). -->

::: {#thm-drc .theorem name="Dependent random choice"}

Let $n,r,m,t$ be positive integers and $\alpha>0$. Every $n$-vertex graph $G$ with at least $\alpha n^2/2$ edges contains a vertex set $U$ with
$$
|U|\ge n\alpha^t-\binom nr\Bigl(\frac mn\Bigr)^t
$$
such that every $r$-element subset of $U$ has more than $m$ common neighbours in $G$.

:::

::: {.proof}

1. Call an $r$-set of vertices *bad* if it has at most $m$ common neighbours. Choose $u_1,\dots,u_t$ independently and uniformly from $V(G)$ (repetitions allowed) and let $A$ be their common neighbourhood.

2. A vertex $v$ lies in $A$ with probability $(\deg v/n)^t$. By linearity of expectation and convexity of $x\mapsto x^t$ (Jensen), since the average degree is at least $\alpha n$,
$$
\mathbb E|A|=\sum_v\Bigl(\frac{\deg v}n\Bigr)^t\ge n\Bigl(\frac1n\sum_v\frac{\deg v}n\Bigr)^t\ge n\alpha^t.
$$

3. For a fixed $r$-set $R$, $\Pr[R\subseteq A]=(\#\text{common neighbours of }R/n)^t$. If $R$ is bad this is at most $(m/n)^t$. Summing over all $\binom nr$ $r$-sets, $\mathbb E[\#\text{bad }r\text{-subsets of }A]\le\binom nr(m/n)^t$.

4. Let $U$ be $A$ with one vertex deleted from each bad $r$-subset. Then $U$ has no bad $r$-subset, and $\mathbb E|U|\ge\mathbb E|A|-\binom nr(m/n)^t\ge n\alpha^t-\binom nr(m/n)^t$. Some outcome attains at least the expectation. $\blacksquare$

:::

::: {#fig-dependent-random-choice-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \foreach \y [count=\k] in {0.9,0,-0.9} { \node[hl dot] (u\k) at (0,\y) {}; }
  \draw[regionB] (2.2,-1.5) rectangle (3.4,1.5);
  \foreach \y [count=\k] in {1.0,0.5,0,-0.5,-1.0} { \node[dot] (w\k) at (2.8,\y) {}; \foreach \j in {1,2,3} { \draw[faint] (u\j)--(w\k); } }
  \node[lab] at (0,-1.5) {$u_1,\dots,u_t$};
  \node[lab] at (2.8,-1.9) {$A$};
\end{tikzpicture}
\end{center}
```

The random hosts $u_1,\dots,u_t$ and the guests $A$ adjacent to all of them; the few guests lying in bad $r$-sets are then removed

:::

::: {#thm-bounded-degree-bipartite .theorem name="Bipartite graphs with a low-degree side"}

Let $H$ be a bipartite graph with parts $A\cup B$ in which every vertex of $A$ has degree at most $r$. There is $C=C_H$ with $\operatorname{ex}(n,H)\le C\,n^{2-1/r}$ for all $n$.

:::

::: {.proof}

1. Let $G$ be an $n$-vertex graph with at least $Cn^{2-1/r}$ edges, so we may take $\alpha=2Cn^{-1/r}$. Write $a=|A|+|B|$.

2. Apply @thm-drc with $t=r$ and $m=a$. The set $U$ has size at least $n\alpha^r-\binom nr(a/n)^r\ge(2C)^r-a^r/r!$, which is at least $|B|$ once $C$ is large enough in terms of $|A|+|B|$. Every $r$-subset of $U$ has more than $a$ common neighbours.

3. Embed the vertices of $B$ into $U$ injectively.

4. Embed the vertices of $A$ one at a time. A vertex of $A$ has at most $r$ neighbours in $B$, whose images have more than $|A|+|B|$ common neighbours. Fewer than $|A|+|B|$ vertices have been used already, so an unused common neighbour remains; map the vertex there.

5. This gives a copy of $H$ in $G$. $\blacksquare$

:::

::: {#rmk-drc-1 .remark name="Intuition and tightness"}

Picture $G$ as a friendship graph and choose $U$ to be the guests at a party hosted by a few random people: all guests know all hosts, so they tend to share many friends; the few guests who do not are sent home. The exponent $2-1/r$ is best possible as a function of $r$: by @thm-norm-graph-tightness, $\operatorname{ex}(n,K_{r,s})\ge cn^{2-1/r}$ for large $s$. For individual graphs it may be far from tight; $\operatorname{ex}(n,C_6)=\Theta(n^{4/3})$ while this gives only $O(n^{3/2})$.

:::
