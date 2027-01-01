---
title: "Evaluating Ranked Retrieval: Precision, Recall and MAP"
sources: [slp3-11.2]
requires: [ai/information-retrieval/tf-idf-and-bm25]
status: draft
---

<!-- Added 2026-12-03 from SLP3 (3rd edition draft), section 11.2 (evaluation of IR systems: precision and recall at a rank, precision-recall curve, interpolated precision, average precision), in our own wording; the property statements and proofs are our own, and the example was recomputed from the ranking of SLP3's table. -->

How good is a ranked list of documents? Each returned document is judged relevant or not. For an unranked set, precision is the fraction of returned documents that are relevant and recall the fraction of relevant documents that are returned (@def-confusion-matrix). A ranked list needs measures that reward putting relevant documents early.

::: {#def-precision-recall-at-k .definition name="Precision and recall at rank $k$"}

For a ranked list and a set of $U$ relevant documents in the collection, let $r_k$ be the number of relevant documents among the first $k$. Then
$$
\operatorname{Precision}_k=\frac{r_k}{k},\qquad\operatorname{Recall}_k=\frac{r_k}U.
$$
The *precision–recall curve* plots $\operatorname{Precision}_k$ against $\operatorname{Recall}_k$ as $k$ grows. *Interpolated precision* at recall level $\rho$ is $\max_{\rho'\ge\rho}\operatorname{Precision}(\rho')$ ($0$ if recall never reaches $\rho$), which smooths the curve and lets curves of several queries be averaged at fixed recall levels.

:::

::: {#def-average-precision .definition name="Average precision and MAP"}

If the relevant documents of a query are at ranks $k_1<\dots<k_m$ in the returned list, the *average precision* is the mean of the precision at those ranks,
$$
\operatorname{AP}=\frac1m\sum_{i=1}^{m}\operatorname{Precision}_{k_i}=\frac1m\sum_{i=1}^m\frac i{k_i},
$$
(with $m$ the number of relevant documents retrieved, up to a cutoff, and $\operatorname{AP}=0$ if $m=0$). The *mean average precision* (MAP) of a set $Q$ of queries is $\operatorname{MAP}=\frac1{|Q|}\sum_{q\in Q}\operatorname{AP}(q)$.

:::

This $m$ ignores the relevant documents that were never returned: a system that returns only one of $100$ relevant documents, at rank $1$, gets $\operatorname{AP}=1$. Evaluation programs therefore often divide the same sum by $U$, which counts each missed document as $0$. Both versions are computed in @exm-retrieval-evaluation-five-ranks.

::: {#prp-ap-properties .proposition name="Properties of average precision"}

If $m\ge1$, then $0<\operatorname{AP}\le1$, with $\operatorname{AP}=1$ exactly when the relevant documents occupy the first $m$ ranks. Moving one of these $m$ documents to an earlier rank, the others keeping their order, does not decrease $\operatorname{AP}$.

:::

::: {.proof}

1. Since $k_i\ge i$ we have $i/k_i\le1$, so $\operatorname{AP}\le1$, with equality iff $k_i=i$ for all $i$, that is, the relevant documents are first.

2. Every term $i/k_i>0$, so $\operatorname{AP}>0$.

3. Move one relevant document up; those it passes move down one place. For every $i$ the $i$-th smallest relevant rank stays the same or gets smaller, so no term $i/k_i$ decreases.

:::

::: {#exm-ap-25 .example name="A list of 25 documents with 9 relevant"}

Let the relevant documents be at ranks $1,3,5,6,8,11,15,18,25$. At these ranks the precision is $1,\tfrac23,\tfrac35,\tfrac46,\tfrac58,\tfrac6{11},\tfrac7{15},\tfrac8{18},\tfrac9{25}$, that is $1,0.67,0.60,0.67,0.63,0.55,0.47,0.44,0.36$, so $\operatorname{AP}=5.375/9=0.60$. Recall rises by $1/9$ at each of these ranks and ends at $1$, while precision falls from $1.0$ at rank $1$ to $0.36$ at rank $25$.

:::

::: {#fig-retrieval-evaluation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[hl cell] (0.6,0) rectangle (1.2,0.5);
\node[tick] at (0.9,-0.25) {1};
\draw[cell frame] (1.2,0) rectangle (1.8,0.5);
\node[tick] at (1.5,-0.25) {2};
\draw[hl cell] (1.8,0) rectangle (2.4,0.5);
\node[tick] at (2.1,-0.25) {3};
\draw[cell frame] (2.4,0) rectangle (3.0,0.5);
\node[tick] at (2.7,-0.25) {4};
\draw[hl cell] (3.0,0) rectangle (3.6,0.5);
\node[tick] at (3.3,-0.25) {5};
\draw[hl cell] (3.6,0) rectangle (4.2,0.5);
\node[tick] at (3.9,-0.25) {6};
\draw[cell frame] (4.2,0) rectangle (4.8,0.5);
\node[tick] at (4.5,-0.25) {7};
\draw[hl cell] (4.8,0) rectangle (5.4,0.5);
\node[tick] at (5.1,-0.25) {8};
\draw[cell frame] (5.4,0) rectangle (6.0,0.5);
\node[tick] at (5.7,-0.25) {9};
\draw[cell frame] (6.0,0) rectangle (6.6,0.5);
\node[tick] at (6.3,-0.25) {10};
\node[lab] at (3.6,0.95) {ranks 1 to 10; shaded = relevant};
\node[lab] at (3.6,-0.8) {Precision$_k$ at the shaded ranks: 1, 0.67, 0.60, 0.67, 0.63};
\end{tikzpicture}
\end{center}
```

The top ten documents of @exm-ap-25: the average precision averages the precision at the ranks of the relevant documents

:::
