---
title: "Structure Learning and the Chow–Liu Algorithm"
sources: [cs228-12]
requires: [ai/bayesian-networks/parameter-learning, ai/graphical-models/i-maps-and-equivalence, cs/graph-algorithms/kruskal]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "Structure learning", in our own wording; the eight-sample numbers are our own and were computed exactly in Python. -->

So far the graph of a Bayesian network was given. Structure learning chooses it from data. Maximising the likelihood alone always prefers the complete graph, which overfits, so the score must penalise complexity or the family must be restricted.

::: {#def-structure-score .definition name="Penalised likelihood and Bayesian scores"}

A *score-based* method maximises over DAGs $G$ a score such as
$$
\mathrm{Score}(G:D)=\mathrm{LL}(G:D)-\phi(|D|)\,\|G\|,
$$
where $\mathrm{LL}$ is the log-likelihood with maximum-likelihood parameters, $\|G\|$ the number of parameters and $\phi$ a penalty weight (for example BIC, $\phi=\tfrac12\log|D|$). The *Bayesian–Dirichlet* score instead uses the marginal likelihood $P(D\mid G)=\int P(D\mid G,\Theta)P(\Theta\mid G)\,d\Theta$ with Dirichlet priors, in which overfitting is penalised implicitly by the integral.

:::

::: {#def-chow-liu .definition name="Chow–Liu algorithm"}

Given data on $X_1,\dots,X_n$ with empirical distribution $\hat p$:

1. compute the empirical mutual information $I(X_i;X_j)=\sum_{x,y}\hat p(x,y)\log\frac{\hat p(x,y)}{\hat p(x)\hat p(y)}$ for all pairs;
2. find a maximum-weight spanning tree of the complete graph with these weights (Kruskal or Prim);
3. choose any root and direct all edges away from it.

:::

::: {#thm-chow-liu .theorem name="Chow–Liu finds the best tree"}

The Chow–Liu tree maximises the likelihood over all tree-structured Bayesian networks (each node having at most one parent).

:::

::: {.proof}

1. For a graph $G$ with parent sets $\mathrm{pa}(i)$ and maximum-likelihood parameters, $\frac1{|D|}\log p(D\mid\theta_{\rm ML},G)=\sum_i\sum_{x_i,x_{\rm pa}}\hat p(x_i,x_{\rm pa})\log\hat p(x_i\mid x_{\rm pa})$.
2. Write $\log\hat p(x_i\mid x_{\rm pa})=\log\frac{\hat p(x_i,x_{\rm pa})}{\hat p(x_i)\hat p(x_{\rm pa})}+\log\hat p(x_i)$. The sum becomes $\sum_iI(X_i;X_{\mathrm{pa}(i)})-\sum_iH_{\hat p}(X_i)$.
3. The entropies do not depend on $G$, so maximising the likelihood means maximising $\sum_iI(X_i;X_{\mathrm{pa}(i)})$.
4. For a tree each non-root node has one parent, so this is the total weight of the edges of the tree; mutual information is symmetric, so the directions are irrelevant (the trees with the same skeleton are $I$-equivalent, @prp-i-equivalence).
5. Hence the best tree is a maximum-weight spanning tree.

:::

Computing all the mutual informations takes $O(n^2)$ (for a fixed data size) and the spanning tree $O(n^2)$ on the complete graph.

::: {#exm-chow-liu .example name="Three binary variables"}

Take the eight samples $(X_1,X_2,X_3)=000,001,111,111,110,000,101,010$. The empirical mutual informations in nats are $I(X_1;X_2)=0.131$, $I(X_1;X_3)=0.131$ and $I(X_2;X_3)=0$. The maximum spanning tree consists of the edges $X_1X_2$ and $X_1X_3$; rooting at $X_1$ gives $X_1\to X_2$, $X_1\to X_3$.

:::

::: {#fig-structure-learning-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,1.2) {$X_1$}; \node[small vertex] (b) at (-1.2,0) {$X_2$}; \node[small vertex] (c) at (1.2,0) {$X_3$};
\draw[hl] (a) -- node[lab,left] {$0.131$} (b);
\draw[hl] (a) -- node[lab,right] {$0.131$} (c);
\draw[faint] (b) -- node[lab,below] {$0$} (c);
\end{tikzpicture}
\end{center}
```

Mutual-information weights; the highlighted edges form the maximum spanning tree.

:::

## Search and constraints

For general DAGs the problem is hard, and two heuristics are standard. *Local search* starts from the empty or complete graph and applies single edge additions, deletions or reversals that keep the graph acyclic and raise the score. *Greedy search* (K3) fixes a topological order and, for each variable, adds the earlier variable that raises the score most until no gain remains. Neither carries a guarantee, since the score landscape is non-convex. *Constraint-based* methods run independence tests (for example to tell a v-structure from a fork, @prp-i-equivalence) and build a DAG consistent with the outcomes; they need much data or expert knowledge. Order-search methods also search over the topological order, and integer-programming methods bound the number of parents.
