---
title: "The Junction Tree Algorithm"
sources: [cs228-4]
requires: [ai/graphical-models/belief-propagation]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "Junction tree algorithm", in our own wording; the cycle numbers are our own and were computed exactly in Python. -->

Message passing needs a tree. A general graph can be turned into a tree whose nodes are clusters of variables; inside a cluster the variables may be strongly coupled, between clusters the structure is a tree.

::: {#def-junction-tree .definition name="Junction tree"}

Let $G$ be an undirected graph (the moral graph if the model is directed) with factors $\phi$. A *junction tree* is a tree $T$ whose nodes are clusters $x_c$ (subsets of the variables) such that

1. *family preservation*: every factor's scope lies inside some cluster;
2. *running intersection*: for any two clusters, every cluster on the path between them contains their intersection.

The intersection of two adjacent clusters is their *sepset*.

:::

A single cluster of all variables is always a junction tree but defeats the purpose; if $G$ is itself a tree, one cluster per edge is optimal.

## The algorithm

Assign each factor to one cluster containing its scope and let $\psi_c$ be the product of the factors assigned to $c$, so that $p=\frac1Z\prod_c\psi_c$. Clusters send messages along the tree as in @def-sum-product, summing out the variables not in the sepset:
$$
m_{c\to c'}(S_{cc'})=\sum_{x_c\setminus S_{cc'}}\psi_c(x_c)\prod_{c''\in N(c)\setminus c'}m_{c''\to c}(S_{c''c}).
$$
After $2|E_T|$ messages the *belief* of a cluster is $\beta_c(x_c)=\psi_c(x_c)\prod_{c'\in N(c)}m_{c'\to c}(S_{c'c})$; summing a belief over the other variables gives the unnormalised marginal of any variable in it, and $Z=\sum_{x_c}\beta_c(x_c)$ for any $c$.

::: {#thm-junction-tree-exact .theorem name="Junction tree beliefs are exact"}

For a junction tree, $\beta_c(x_c)/Z=p(x_c)$ for every cluster $c$.

:::

::: {.proof}

1. Root the tree at $c$ and run variable elimination on the clusters from the leaves up: take a leaf $c'$ with parent $c''$, and sum out the variables of $c'$ that are not in the sepset $S_{c'c''}$.
2. By running intersection, a variable of $c'$ outside $S_{c'c''}$ occurs in no other cluster: if it did, it would have to lie in every cluster on the path from $c'$ to that cluster, in particular in $c''$. So summing it out only involves $\psi_{c'}$ and earlier messages, and by distributivity this is valid.
3. The result is the message $m_{c'\to c''}$, and multiplying it into $\psi_{c''}$ leaves a new tree with one cluster fewer.
4. Repeating up to the root leaves $\beta_c$; messages do not depend on the root chosen, which is why they are cached for all queries.

:::

The running time is exponential in the largest cluster size, so we want small clusters; finding the best tree is NP-hard. Practical ways: construct it by hand for regular models (a grid uses clusters made of two adjacent rows), or run variable elimination with a good order: each elimination step creates a cluster (the variable with its neighbours), and these clusters form a junction tree.

::: {#exm-junction-tree-cycle .example name="The voting cycle"}

The four-cycle $A\text{–}B\text{–}C\text{–}D\text{–}A$ of @exm-mrf-voting is not a tree. Add the chord $B\text{–}D$ and use clusters $\{A,B,D\}$ and $\{B,C,D\}$ with sepset $\{B,D\}$; family preservation and running intersection hold. With $\psi_1=\phi(A,B)\phi(D,A)$ and $\psi_2=\phi(B,C)\phi(C,D)$, the message $m_{1\to2}(B,D)=\sum_A\psi_1$ equals $26,15,15,101$ for $(B,D)=00,01,10,11$, and $\psi_2$ summed over $C$ gives the same table. Then $Z=\sum_{B,D}26\cdot26+\dots=676+225+225+10201=11327$, matching the brute-force sum, with clusters of size $3$ instead of a table over $16$ assignments.

:::

::: {#fig-junction-tree-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (A) at (0,1.4) {$A$};
\node[small vertex] (B) at (1.6,1.4) {$B$};
\node[small vertex] (C) at (1.6,0) {$C$};
\node[small vertex] (D) at (0,0) {$D$};
\draw (A) -- (B); \draw (B) -- (C); \draw (C) -- (D); \draw (D) -- (A); \draw[hl] (B) -- (D);
\node[box] (c1) at (4.6,1.1) {$A,B,D$};
\node[box] (c2) at (7.6,1.1) {$B,C,D$};
\draw (c1) -- node[lab,above] {$B,D$} (c2);
\end{tikzpicture}
\end{center}
```

The cycle with the chord $B\text{–}D$ (left) and its junction tree (right).

:::
