---
title: "Markov Random Fields"
sources: [cs228-2]
requires: [ai/bayesian-networks/conditional-independence, ai/bayesian-networks/variable-elimination]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "Markov random fields" (undirected models, comparison with Bayesian networks, independencies, CRFs), in our own wording; the voting numbers are our own and were computed exactly in Python. -->

Some dependencies have no direction: four friends in a ring influence each other's vote, and no Bayesian network over them expresses exactly "$A\perp C\mid\{B,D\}$ and $B\perp D\mid\{A,C\}$". Undirected graphs describe such mutual influence by scoring configurations instead of generating them.

::: {#def-mrf .definition name="Markov random field, partition function"}

Let $G$ be an undirected graph on variables $x_1,\dots,x_n$ and $\mathcal C$ a set of cliques of $G$ (fully connected subsets). A *Markov random field* (MRF, Markov network) is a distribution
$$
p(x_1,\dots,x_n)=\frac1Z\prod_{c\in\mathcal C}\phi_c(x_c),\qquad Z=\sum_{x}\prod_{c\in\mathcal C}\phi_c(x_c),
$$
with non-negative *factors* (potentials) $\phi_c$ and *partition function* $Z$. A clique need not carry a factor.

:::

A factor is not a probability: it only says which local configurations are favoured. The constant $Z$ makes the total mass $1$, and computing it is a sum over all assignments.

::: {#exm-mrf-voting .example name="Voting among four friends"}

Persons $A,B,C,D$ sit on a cycle $A\text{–}B\text{–}C\text{–}D\text{–}A$ and each votes in $\{0,1\}$. Give every edge the factor $\phi(x,y)=10$ if $x=y=1$, $5$ if $x=y=0$, and $1$ otherwise. Summing the product over the $16$ assignments gives $Z=11327$. The agreeing votes $1111$ and $0000$ have scores $10^4$ and $5^4=625$; the split $1010$ has score $1$; $1100$ has score $10\cdot1\cdot5\cdot1=50$. Hence $p(1111)=10000/11327\approx0.883$ and $P(A=1)\approx0.920$.

:::

::: {#fig-mrf-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (A) at (0,1.4) {$A$};
\node[small vertex] (B) at (1.6,1.4) {$B$};
\node[small vertex] (C) at (1.6,0) {$C$};
\node[small vertex] (D) at (0,0) {$D$};
\draw (A) -- (B); \draw (B) -- (C); \draw (C) -- (D); \draw (D) -- (A);
\node[lab] at (3.9,0.7) {$\tilde p=\phi(A,B)\phi(B,C)\phi(C,D)\phi(D,A)$};
\end{tikzpicture}
\end{center}
```

The voting MRF: one factor per edge (each edge is a clique of size $2$).

:::

## Independencies

::: {#prp-mrf-separation .proposition name="Independence in an MRF"}

Let $p$ be an MRF over $G$ and $A,B,S$ disjoint sets of nodes such that every path from $A$ to $B$ passes through $S$. Then $A\perp B\mid S$. In particular a node is independent of all others given its neighbours, so its Markov blanket (@def-markov-blanket) is its set of neighbours.

:::

::: {.proof}

1. Let $R$ be the set of nodes reachable from $A$ by paths avoiding $S$, and $R'$ the rest outside $S$; then $B\subseteq R'$ and no edge joins $R$ to $R'$.
2. A clique cannot contain nodes of both $R$ and $R'$, so each factor $\phi_c$ has scope inside $R\cup S$ or inside $R'\cup S$.
3. Hence $\prod_c\phi_c(x_c)=f(x_R,x_S)\,g(x_{R'},x_S)$ for two functions $f,g$.
4. A joint distribution of the form $f(x_R,x_S)g(x_{R'},x_S)$ makes $x_R$ and $x_{R'}$ conditionally independent given $x_S$: for fixed $x_S$ it is a product of a function of $x_R$ and a function of $x_{R'}$. Therefore $A\perp B\mid S$.

:::

Separation in an undirected graph is simpler than $d$-separation (@def-d-separation): there is no explaining away, so $X\perp Y$ with $X\not\perp Y\mid Z$ (a v-structure) cannot be expressed. Conversely the voting cycle cannot be expressed by any Bayesian network.

## Relation to Bayesian networks

A Bayesian network is an MRF with $Z=1$: moralise the graph (marry the parents of each node and drop the directions); each conditional table $p(x_i\mid\text{parents})$ is a factor on a clique of the result (see @def-moralization-test). Going the other way may need a very dense directed graph, and $Z$ is intractable in general, so directed models are preferred whenever the problem has a natural direction, and sampling from them is easy.

## Conditional random fields and factor graphs

When only $p(y\mid x)$ is needed (structured prediction), a *conditional random field* uses
$$
p(y\mid x)=\frac1{Z(x)}\prod_c\phi_c(x_c,y_c),\qquad Z(x)=\sum_y\prod_c\phi_c(x_c,y_c),
$$
so each input $x$ yields its own MRF over $y$. Factors may use arbitrary features of the whole of $x$, since $x$ is observed and only changes the factor values, not their scopes. This avoids modelling $p(x)$. The chain case is treated in @sec-ai-sequence-labeling-linear-chain-crf.

A *factor graph* draws variables and factors as the two sides of a bipartite graph, with an edge when a variable is in a factor's scope; it shows the factorisation exactly, where a plain MRF graph only shows cliques (a triangle of pairwise factors and one three-way factor have the same MRF graph).
