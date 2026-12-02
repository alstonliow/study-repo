---
title: "Hierarchical Clustering"
sources: [res-esl-hierarchical-clustering]
requires: [ai/unsupervised-learning/k-means]
status: draft
---

<!-- Added 2026-12-02 from Hastie, Tibshirani and Friedman, The Elements of Statistical Learning (2nd ed.), section 14.3.12 (agglomerative and divisive clustering, linkages, dendrograms, monotonicity, cophenetic dissimilarity), in our own wording. The example is our own and was run in Python; the monotonicity argument and the link to Kruskal's algorithm are written out in steps. -->

The $k$-means algorithm (@def-k-means) needs the number of clusters $k$ and a starting configuration, and returns a single partition. *Hierarchical clustering* needs neither: it returns a whole family of nested partitions, from every point alone to all points together, and the user then chooses a level. It needs only a *dissimilarity* $d_{ii'}\ge0$ between every pair of observations (for points in $\mathbb R^d$, typically the Euclidean distance), with $d_{ii}=0$ and $d_{ii'}=d_{i'i}$.

There are two directions. *Divisive* methods start with one cluster and repeatedly split one of the clusters into two. *Agglomerative* methods, treated here, start with $N$ singleton clusters and repeatedly merge the two least dissimilar clusters. Both produce $N-1$ levels. Merging needs a dissimilarity between clusters, called a linkage.

::: {#def-linkage .definition name="Linkage"}

For disjoint clusters $G,H$ of observations, the dissimilarity $d(G,H)$ is computed from the pairwise values $d_{ii'}$ with $i\in G$ and $i'\in H$:

- *single linkage*: $d_{\mathrm{SL}}(G,H)=\min_{i\in G,\,i'\in H}d_{ii'}$, the closest pair;
- *complete linkage*: $d_{\mathrm{CL}}(G,H)=\max_{i\in G,\,i'\in H}d_{ii'}$, the furthest pair;
- *average linkage*: $d_{\mathrm{GA}}(G,H)=\dfrac1{|G|\,|H|}\sum_{i\in G}\sum_{i'\in H}d_{ii'}$, the mean over all pairs.

:::

::: {#def-agglomerative-clustering .definition name="Agglomerative clustering"}

Given the dissimilarities $d_{ii'}$ and a linkage, *agglomerative clustering* starts with the $N$ singletons $\{1\},\dots,\{N\}$ and, at each of $N-1$ steps, finds the two clusters $G,H$ with the smallest $d(G,H)$, replaces them by $G\cup H$, and records the merge and its *height* $d(G,H)$.

:::

```{=latex}
\begin{algorithm}
\caption{Agglomerative clustering}
\begin{algorithmic}
\INPUT Dissimilarities $d_{ii'}$ for $i,i'=1,\dots,N$, a linkage $d(G,H)$
\STATE $\mathcal C\gets\{\{1\},\dots,\{N\}\}$
\WHILE{$|\mathcal C|>1$}
    \STATE $(G,H)\gets\operatorname{arg\,min}_{G\ne H\in\mathcal C}d(G,H)$
    \STATE record the merge of $G$ and $H$ at height $d(G,H)$
    \STATE $\mathcal C\gets(\mathcal C\setminus\{G,H\})\cup\{G\cup H\}$
\ENDWHILE
\RETURN the recorded merges
\end{algorithmic}
\end{algorithm}
```

Ties are broken arbitrarily. The merges form a rooted binary tree whose leaves are the observations, in which each internal node is a cluster and its two children are the clusters that were merged to form it.

::: {#def-dendrogram .definition name="Dendrogram"}

A *dendrogram* draws this tree with the leaves at height $0$ and each internal node at the height of its merge. *Cutting* it at a height $t$ gives the partition into the clusters that exist just below $t$, that is, the connected pieces of the tree below the line $t$.

:::

::: {#exm-hierarchical-line .example name="Five points on a line"}

The points are $0,1,3,7,8$ with $d_{ii'}=\lvert x_i-x_{i'}\rvert$. In every linkage the first two merges are $\{0,1\}$ and $\{7,8\}$ at height $1$. After them the clusters are $\{0,1\},\{3\},\{7,8\}$:

- *Single linkage*: $d(\{3\},\{0,1\})=2$ and $d(\{3\},\{7,8\})=4$, so $3$ joins $\{0,1\}$ at height $2$. Then $d(\{0,1,3\},\{7,8\})=4$ (the pair $3,7$), the last merge at height $4$.
- *Complete linkage*: the first merge is the same, $3$ joins $\{0,1\}$ at height $3$ (the furthest pair is $0$ and $3$), and the last merge is at height $8$ (the pair $0,8$).
- *Average linkage*: heights $2.5$ for $3$ joining $\{0,1\}$ (the mean of $3$ and $2$) and $37/6\approx6.17$ for the last merge.

The single-linkage tree is drawn in @fig-hierarchical-clustering-1. Cutting it at a height between $2$ and $4$ gives the two clusters $\{0,1,3\}$ and $\{7,8\}$.

:::

::: {#fig-hierarchical-clustering-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.1cm, y=0.8cm]
\draw[->] (-0.5,0) -- (-0.5,4.8);
\foreach \h in {0,1,2,3,4} \node[tick, left] at (-0.5,\h) {$\h$};
\draw[emph] (0,0) -- (0,1) -- (1,1) -- (1,0);
\draw[emph] (3,0) -- (3,1) -- (4,1) -- (4,0);
\draw[emph] (2,0) -- (2,2) -- (0.5,2) -- (0.5,1);
\draw[hl] (1.25,2) -- (1.25,4) -- (3.5,4) -- (3.5,1);
\draw[faint] (-0.3,3) -- (4.3,3);
\foreach \x/\l in {0/0,1/1,2/3,3/7,4/8} \node[tick, below] at (\x,0) {$\l$};
\node[tick, right] at (4.3,3) {cut};
\end{tikzpicture}
\end{center}
```

The single-linkage dendrogram of @exm-hierarchical-line. A horizontal cut (grey line) at height $3$ gives the clusters $\{0,1,3\}$ and $\{7,8\}$; the long final branch shows that these two groups are far apart compared with the distances inside them

:::

Groups that merge at a height far above the heights of the merges inside them are good candidates for natural clusters. Different linkages favour different shapes: single linkage can chain together points along a thin path (a cluster may be long and thin, with its two ends far apart), complete linkage prefers compact clusters of small diameter, and average linkage lies between them.

::: {#prp-linkage-monotone .proposition name="No inversions"}

For single, complete and average linkage the merge heights never decrease from one step to the next, so the dendrogram has no crossing branches.

:::

::: {.proof}

1. Let $h=d(G,H)$ be the minimum over all pairs of current clusters at some step, and consider the next step, after $G$ and $H$ are replaced by $G\cup H$.

2. A pair of clusters that does not involve $G\cup H$ was present before, so its dissimilarity is at least $h$.

3. For another cluster $K$, each of the three linkages gives $d(G\cup H,K)$ as a value no smaller than $\min\bigl(d(G,K),d(H,K)\bigr)$: for single linkage it equals this minimum, for complete linkage it is the maximum, and for average linkage it is the weighted mean $\frac{|G|\,d(G,K)+|H|\,d(H,K)}{|G|+|H|}$.

4. Both $d(G,K)$ and $d(H,K)$ are at least $h$, so $d(G\cup H,K)\ge h$ as well. Thus every pair of clusters at the next step has dissimilarity at least $h$, and so does the minimum.

:::

Linkages that do not have this property, such as comparing the centroids of the clusters, can produce a merge below an earlier one, and then the dendrogram cannot be drawn with heights.

::: {#prp-single-linkage-kruskal .proposition name="Single linkage is Kruskal's algorithm" related="def-kruskal"}

Consider the complete graph on the observations with weights $d_{ii'}$. Single-linkage clustering performs the same merges as Kruskal's algorithm (@def-kruskal) on it, and the merge heights are the weights of the edges of a minimum spanning tree.

:::

::: {.proof}

1. At each step the clusters are the connected components of the edges accepted so far, in both procedures, so we compare the next choice.

2. Single linkage merges the two clusters $G,H$ minimising $\min_{i\in G,i'\in H}d_{ii'}$, that is, it takes the lightest edge that joins two different components.

3. Kruskal's algorithm scans the edges by increasing weight and accepts an edge exactly when it joins two different components. The first such edge is again the lightest one between different components.

4. So the two procedures accept the same edges, up to ties, and the accepted edges form a minimum spanning tree, whose weights are the merge heights.

:::

This makes single linkage cheap to compute from a minimum spanning tree. For the other linkages a direct implementation keeps all $O(N^2)$ cluster dissimilarities, finds the minimum $N-1$ times and updates them after each merge, which takes $O(N^3)$ time in the plain form and $O(N^2\log N)$ with a priority queue.

::: {#rmk-dendrogram-caution .remark name="How far to trust a dendrogram"}

The method imposes a hierarchy whether or not the data have one, and different linkages, or small changes in the data, can give quite different trees. The dissimilarity at which two observations first meet in the tree, their *cophenetic dissimilarity*, takes at most $N-1$ distinct values and satisfies the ultrametric inequality $C_{ii'}\le\max(C_{ik},C_{i'k})$, a much more restrictive structure than arbitrary dissimilarities. The correlation between the $d_{ii'}$ and the $C_{ii'}$ measures how faithfully the tree represents the data. A dendrogram is therefore best viewed as a description of the structure the algorithm found, rather than of the data themselves.

:::
