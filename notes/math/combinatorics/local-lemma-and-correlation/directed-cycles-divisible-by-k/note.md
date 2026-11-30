---
title: "Directed Cycles of Length Divisible by k"
sources: [mit18226-6]
requires: [math/combinatorics/local-lemma-and-correlation/lovasz-local-lemma, math/discrete/graph/directed-graphs]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 6, Section 6.4, in our own wording; proofs written out in steps. -->

A digraph is *$d$-regular* if every vertex has in-degree and out-degree $d$.

::: {#thm-alon-linial .theorem name="Directed cycle of length divisible by $k$ (Alon–Linial 1989)"}

Let $D$ be a directed graph with minimum out-degree $\delta$ and maximum in-degree $\Delta$. Then $D$ has a directed cycle of length divisible by $k$ whenever
$$
k\le\frac\delta{1+\ln(1+\delta\Delta)}.
$$

:::

::: {.proof}

1. Deleting edges, assume every out-degree is exactly $\delta$.

2. Give each vertex $v$ an independent uniform label $x_v\in\mathbb Z/k\mathbb Z$. Call an edge $u\to w$ *good* if $x_w=x_u+1$. A directed cycle all of whose edges are good has length divisible by $k$, because the label rises by $1$ per step and returns.

3. Let $A_v$ be the event that $v$ has no good out-edge. Then $\Pr(A_v)=(1-1/k)^\delta\le e^{-\delta/k}=:p$.

4. If every $A_v$ fails, every vertex has a good out-edge. Follow good edges from any vertex; some vertex repeats, and the closed walk it produces is a cycle with only good edges.

5. $A_v$ depends only on the labels of $\{v\}\cup N^+(v)$. Moreover, even after fixing all labels outside $N^+(v)$, $A_v$ has conditional probability $(1-1/k)^\delta$; so $A_v$ is independent of every $A_w$ with $N^+(v)\cap(N^+(w)\cup\{w\})=\emptyset$.

6. The number of other $w$ with $N^+(v)\cap(N^+(w)\cup\{w\})\ne\emptyset$ is at most $\delta+\delta(\Delta-1)=\delta\Delta$: choose $u\in N^+(v)$, then $w=u$ or $w$ is one of the at most $\Delta-1$ in-neighbours of $u$ other than $v$.

7. The local lemma applies when $ep(d+1)\le e^{1-\delta/k}(\delta\Delta+1)\le1$, i.e. $k\le\delta/(1+\ln(1+\delta\Delta))$. $\blacksquare$

:::

::: {#cor-regular-digraph-cycle .corollary name="Regular graphs"}

For every $k$ there is $d$ such that every $d$-regular directed graph has a directed cycle of length divisible by $k$, and every $2d$-regular undirected graph has a cycle of length divisible by $k$.

:::

::: {.proof}

1. Take $\delta=\Delta=d$ in @thm-alon-linial: $d/(1+\ln(1+d^2))\ge k$ for $d$ large.

2. A $2d$-regular undirected graph has an Eulerian orientation (each connected component has an Eulerian circuit), which is a $d$-regular digraph. $\blacksquare$

:::

::: {#fig-directed-cycles-divisible-by-k-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,...,5} { \node[small vertex] (c\i) at ({90-60*\i}:1.3) {\tiny \i}; }
\foreach \i/\j in {0/1,1/2,2/3,3/4,4/5,5/0} { \draw[hl,->] (c\i)--(c\j); }
\end{tikzpicture}
\end{center}
```

A directed cycle whose labels (mod $3$) increase by $1$ at each step has length divisible by $3$; here the labels are $0,1,2,0,1,2$ and the length is $6$.

:::
