---
title: "Dense Retrieval: Cross-Encoders, Bi-Encoders and ColBERT"
sources: [slp3-11.3]
requires: [ai/information-retrieval/tf-idf-and-bm25, ai/language-models/masked-language-models]
status: draft
---

<!-- Added 2026-12-03 from SLP3 (3rd edition draft), section 11.3 (information retrieval with dense vectors: vocabulary mismatch, joint encoder, bi-encoder, reranking, ColBERT), in our own wording; the cost comparison is our own. Dataset sections 11.5 and 11.6 are not used. -->

Sparse retrieval matches only exact words: the user must guess the words of the answer, the *vocabulary mismatch problem* (a query about a "car" misses a document about an "automobile"). Dense retrieval replaces count vectors by embeddings from a language model, so that synonyms and paraphrases are close.

::: {#def-cross-encoder .definition name="Cross-encoder (joint encoder)"}

A *cross-encoder* feeds query and document together to one encoder (@def-three-architectures), so that self-attention sees all tokens of both, and puts a linear layer $U$ on the `[CLS]` output:
$$
z=\operatorname{BERT}(q\,[\mathrm{SEP}]\,d)_{\text{CLS}},\qquad \operatorname{score}(q,d)=\operatorname{softmax}(Uz)_{\text{relevant}}.
$$
Here $Uz$ is a pair of numbers, one for *relevant* and one for *not relevant*.
Documents are split into passages of about $100$ tokens, and query and passage must fit the $512$-token window. It is fine-tuned on queries with relevant and non-relevant passages.

:::

::: {#def-bi-encoder .definition name="Bi-encoder"}

A *bi-encoder* uses two separate encoders, $\mathrm{BERT}_Q$ for queries and $\mathrm{BERT}_D$ for passages, and scores by the dot product of the two `[CLS]` vectors,
$$
\operatorname{score}(q,d)=\mathbf z_q\cdot\mathbf z_d .
$$
All passage vectors are computed once in advance and stored.

:::

::: {#prp-encoder-cost .proposition name="Cost of cross- and bi-encoders"}

For a collection of $M$ passages, a cross-encoder needs $M$ encoder passes over (query, passage) pairs for every new query, since no part of the computation can be shared between queries. A bi-encoder needs one encoder pass over the query and $M$ dot products with stored vectors, which are cheap and can be sped up by approximate nearest-neighbour search; the cost of the $M$ passage encodings is paid once for all queries.

:::

::: {.proof}

1. In a cross-encoder the passage representation depends on the query through attention, so it cannot be precomputed: $M$ forward passes per query.

2. In a bi-encoder the passage vector $\mathbf z_d=\mathrm{BERT}_D(d)_{\text{CLS}}$ does not depend on the query, so it is computed once per passage and reused.

3. Per query only $\mathrm{BERT}_Q(q)$ and $M$ inner products of two vectors remain.

:::

The price is accuracy: the bi-encoder cannot model interactions between individual query and passage tokens. Two compromises sit between the extremes. *Reranking* ranks the whole collection cheaply (BM25 or a bi-encoder), then rescores only the top $N$ with a cross-encoder. *ColBERT* encodes query and passage separately but keeps one vector per token (normalised, after a linear layer to reduce the dimension), stored for the passages, and scores by *maximum similarity*:
$$
\operatorname{score}(q,d)=\sum_{i=1}^{n}\max_{j=1,\dots,m}\ \mathbf E_{q_i}\cdot\mathbf E_{d_j}.
$$
For every query token it finds the most similar passage token and adds the similarities.

A bi-encoder or ColBERT is trained end to end on triples $(q,d^+,d^-)$ of a query, a relevant and a non-relevant passage. With $s^+$ and $s^-$ the two scores, the cross-entropy loss is
$$
L=-\log\frac{e^{s^+}}{e^{s^+}+e^{s^-}} .
$$
Negatives can be sampled from the top results of an existing system. Both kinds of score and this loss are computed in @exm-dense-retrieval-two-scores.

::: {#fig-dense-retrieval-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (q1) at (0,1.2) {query};
\node[box] (e1) at (2.4,1.2) {$\mathrm{BERT}_Q$};
\node[hl box] (z1) at (4.6,1.2) {$\mathbf z_q$};
\node[box] (d1) at (0,0) {passage};
\node[box] (e2) at (2.4,0) {$\mathrm{BERT}_D$};
\node[hl box] (z2) at (4.6,0) {$\mathbf z_d$ (stored)};
\draw[map] (q1) -- (e1); \draw[map] (e1) -- (z1);
\draw[map] (d1) -- (e2); \draw[map] (e2) -- (z2);
\node[lab] at (8.0,0.6) {score $=\mathbf z_q\cdot\mathbf z_d$};
\draw[map] (z1.east) -- (6.9,0.8); \draw[map] (z2.east) -- (6.9,0.4);
\end{tikzpicture}
\end{center}
```

A bi-encoder: queries and passages are encoded independently, the passage vectors are precomputed, and the score is a dot product

:::
