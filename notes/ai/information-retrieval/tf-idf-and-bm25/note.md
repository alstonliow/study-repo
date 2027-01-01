---
title: "Sparse Retrieval: tf-idf, BM25 and the Inverted Index"
sources: [slp3-11.1]
requires: [ai/natural-language-processing/co-occurrence-vectors]
status: draft
---

<!-- Added 2026-12-03 from SLP3 (3rd edition draft), section 11.1 (ad hoc retrieval, term-document matrix, tf-idf, cosine scoring, BM25, stop words, inverted index), in our own wording; the BM25 saturation proposition and its proof are our own, and the numbers of the example were recomputed with a short program (they agree with SLP3's figure up to rounding). -->

::: {#def-ad-hoc-retrieval .definition name="Ad hoc retrieval"}

In *ad hoc retrieval* a user poses a *query* (a set of terms expressing an information need) and the system returns a ranked list of *documents* (whatever unit is indexed: pages, papers, passages) from a *collection*, ordered by a relevance score. *Sparse* retrieval, treated here, represents queries and documents by weighted word-count vectors; *dense* retrieval (@def-bi-encoder) uses embeddings.

:::

::: {#def-bag-of-words-vector .definition name="Bag-of-words document vector"}

In the *vector space model* a document is the vector of counts $\operatorname{count}(t,d)$ of the words $t$ of the vocabulary in it, with order ignored (*bag of words*); the counts of a collection form the *term–document matrix*, one row per word and one column per document (@def-co-occurrence-matrix is the word–word analogue).

:::

::: {#def-tf-idf .definition name="Term frequency, inverse document frequency and tf-idf"}

The *term frequency* of $t$ in $d$ is $\operatorname{tf}_{t,d}=1+\log_{10}\operatorname{count}(t,d)$ if $\operatorname{count}(t,d)>0$, and $0$ otherwise: the logarithm expresses that a word occurring $100$ times is not $100$ times as important. With $N$ documents in the collection and $\operatorname{df}_t$ of them containing $t$, the *inverse document frequency* is
$$
\operatorname{idf}_t=\log_{10}\frac{N}{\operatorname{df}_t},
$$
which is $0$ for a word in every document and large for a rare word. The weight is $\operatorname{tf\text{-}idf}(t,d)=\operatorname{tf}_{t,d}\cdot\operatorname{idf}_t$. A document is scored for a query $q$ by the cosine (@def-cosine-similarity) of the two weighted vectors, the query weighted in the same way as a document,
$$
\operatorname{score}(q,d)=\frac{\mathbf q\cdot\mathbf d}{|\mathbf q|\,|\mathbf d|}.
$$

:::

::: {#exm-tf-idf-nano .example name="Four nano-documents"}

Query "sweet love" against Doc 1 "sweet sweet nurse love", Doc 2 "sweet sorrow", Doc 3 "how sweet is love", Doc 4 "nurse". The document frequencies give $\operatorname{idf}_{\text{sweet}}=\log_{10}\frac43=0.125$, $\operatorname{idf}_{\text{love}}=\operatorname{idf}_{\text{nurse}}=\log_{10}2=0.301$ and $\operatorname{idf}_{\text{how}}=\operatorname{idf}_{\text{sorrow}}=\operatorname{idf}_{\text{is}}=\log_{10}4=0.602$. The cosines with the query are $0.747$ (Doc 1), $0.078$ (Doc 2), $0.358$ (Doc 3) and $0$ (Doc 4), so the ranking is Doc 1, Doc 3, Doc 2, Doc 4. Doc 1 has both query terms and two occurrences of *sweet*; Doc 4 has none.

:::

::: {#def-bm25 .definition name="BM25"}

With parameters $k>0$ and $b\in[0,1]$ and $|d_{\text{avg}}|$ the average document length, the *BM25* score of $d$ for the query $q$ is
$$
\operatorname{score}(q,d)=\sum_{t\in q}\operatorname{idf}_t\cdot\frac{c_{t,d}}{kL_d+c_{t,d}},
$$
where $c_{t,d}=\operatorname{count}(t,d)$ and $L_d=1-b+b\,|d|/|d_{\text{avg}}|$. BM25 uses the raw count, not $\operatorname{tf}$.

Typical values are $k\in[1.2,2]$ and $b=0.75$. For $b=0$ there is no length normalisation, for $b=1$ full normalisation by length.

:::

::: {#prp-bm25-saturation .proposition name="BM25 saturates and normalises for length"}

For fixed document length, the weighted count $g=c/(kL+c)$ of a term with count $c$ increases with $c$ and tends to $1$, so each query term contributes at most $\operatorname{idf}_t$. For equal $c>0$ and $b>0$, a longer document ($L$ larger) has a smaller $g$. When $k\to0$, $g\to1$ for every $c>0$ (binary term presence); when $k\to\infty$, $g\approx c/(kL)$ is proportional to the raw count.

:::

::: {.proof}

1. Write $u=kL>0$. The derivative of $c/(u+c)$ in $c\ge0$ is $u/(u+c)^2>0$, and the limit as $c\to\infty$ is $1$.

2. For fixed $c>0$ the function $u\mapsto c/(u+c)$ is decreasing, and $u=kL$ grows with $|d|$ when $b>0$.

3. For $k\to0$ we have $u\to0$ and $c/(u+c)\to1$. For large $u$, $c/(u+c)\approx c/u$.

:::

For $k=1.2$ and an average-length document ($L=1$), the factor is $0.45$, $0.63$, $0.89$ and $0.99$ for counts $1,2,10,100$: the first occurrences count most. Common words are mostly handled by idf, so *stop lists* of high-frequency function words, once standard, are now rarely used (they also break phrases such as "to be or not to be").

::: {#def-inverted-index .definition name="Inverted index"}

An *inverted index* maps each term of a *dictionary* to its *postings list*, the documents containing it, optionally with the term count in each (and positions); the dictionary also stores the document frequency. To answer a query, only the postings lists of the query terms are read: any document containing none of them has score $0$ and is ignored. A ranked retrieval system builds the index once, then for each query collects the candidate documents from the postings lists, scores them with the tf-idf cosine or BM25 and sorts them.

:::

For BM25 the scores can be added up one query term at a time, as in the following loop. The index and the scores of four documents are worked out in @exm-tf-idf-and-bm25-index.

```{=latex}
\begin{algorithm}
\caption{BM25 with an inverted index}
\begin{algorithmic}
\INPUT query $q$, postings, lengths $|d|$, $N$, $k$, $b$
\OUTPUT documents with their scores, best first
\STATE empty map $S$ from documents to scores
\FOR{each distinct term $t$ of $q$ in the index}
    \STATE $\mathrm{df}\gets$ length of the postings list of $t$
    \STATE $\mathrm{idf}\gets\log_{10}(N/\mathrm{df})$
    \FOR{each posting $(d,c)$ of $t$}
        \STATE $L\gets1-b+b\,|d|/|d_{\mathrm{avg}}|$
        \STATE $S[d]\gets S[d]+\mathrm{idf}\cdot c/(kL+c)$
    \ENDFOR
\ENDFOR
\RETURN $S$ sorted by score, ties by document number
\end{algorithmic}
\end{algorithm}
```

::: {#fig-tf-idf-and-bm25-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (w1) at (0,0) {sweet $\{3\}$};
\node[box] (w2) at (0,-0.9) {love $\{2\}$};
\node[box] (w3) at (0,-1.8) {nurse $\{2\}$};
\node[box] (a1) at (3.4,0) {1 [2]}; \node[box] (a2) at (5.2,0) {2 [1]}; \node[box] (a3) at (7.0,0) {3 [1]};
\node[box] (b1) at (3.4,-0.9) {1 [1]}; \node[box] (b2) at (5.2,-0.9) {3 [1]};
\node[box] (c1) at (3.4,-1.8) {1 [1]}; \node[box] (c2) at (5.2,-1.8) {4 [1]};
\draw[map] (w1) -- (a1); \draw[map] (a1) -- (a2); \draw[map] (a2) -- (a3);
\draw[map] (w2) -- (b1); \draw[map] (b1) -- (b2);
\draw[map] (w3) -- (c1); \draw[map] (c1) -- (c2);
\end{tikzpicture}
\end{center}
```

The inverted index of three terms of @exm-tf-idf-nano: each dictionary entry (with its document frequency) points to a postings list of document numbers with term counts

:::
