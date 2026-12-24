---
title: "Evaluating Word Vectors"
sources: [cs224n-2]
requires: [ai/natural-language-processing/glove]
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N, Lecture Notes Part II (intrinsic and extrinsic evaluation, analogies, hyperparameters) and Assignment 1 (polysemy, synonyms and antonyms), in our own wording; the toy analogy is our own, computed in Python. -->
<!-- Added 2026-12-25 (learning path, AI stage 5): the Spearman correlation and the paragraph on bias (Bolukbasi et al., 2016; Gonen and Goldberg, 2019), in our own wording; no course source. -->

How do we know whether a set of word vectors is good? There are two kinds of test.

::: {#def-intrinsic-extrinsic .definition name="Intrinsic and extrinsic evaluation"}

An *intrinsic evaluation* scores the vectors on a small, fast subtask that tests the vector space itself (word similarity, analogies). An *extrinsic evaluation* scores them on the real downstream task (question answering, tagging) by plugging them into the full system.

:::

Extrinsic evaluation is the true goal, but each run retrains a large system and, when the score is poor, does not say which component is at fault. Intrinsic evaluation is cheap and diagnostic, but it only helps if it correlates with extrinsic performance, which has to be checked. A change that improves an extrinsic score when only the vectors are swapped is likely a real improvement.

::: {#def-word-analogy .definition name="Word analogy task"}

An analogy $a:b::c:{?}$ asks for the word $d$ in the vocabulary that maximises the cosine similarity (@def-cosine-similarity-vectors)
$$
d=\arg\max_{i}\ \frac{(\mathbf{x}_b-\mathbf{x}_a+\mathbf{x}_c)^\top\mathbf{x}_i}{\lVert\mathbf{x}_b-\mathbf{x}_a+\mathbf{x}_c\rVert\ \lVert\mathbf{x}_i\rVert}.
$$
It is exact when $\mathbf{x}_b-\mathbf{x}_a=\mathbf{x}_d-\mathbf{x}_c$, that is, when the relation between the first pair is the same *direction* as the relation between the second.

:::

::: {#exm-word-analogy-1 .example name="A toy analogy"}

Let the vectors be man $=(0,1)$, woman $=(0,-1)$, king $=(1,1)$, queen $=(1,-1)$, prince $=(0.5,1)$ and apple $=(-1,0.1)$, with the first coordinate "royalty" and the second "male". For man : king :: woman : ? the query is $\mathbf{x}_{\text{king}}-\mathbf{x}_{\text{man}}+\mathbf{x}_{\text{woman}}=(1,-1)$. The cosines are queen $1$, woman $0.71$, king $0$, prince $-0.32$, man $-0.71$, apple $-0.77$, so the answer is queen. (Implementations exclude the three query words from the search; without that, the nearest word is often one of them.)

:::

::: {#fig-evaluating-word-vectors-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[faint] (-1.4,0) -- (1.8,0) (0,-1.6) -- (0,1.6);
\node[small vertex] (m) at (0,1) {};
\node[tick, left] at (m) {man};
\node[small vertex] (w) at (0,-1) {};
\node[tick, left] at (w) {woman};
\node[small vertex] (k) at (1.4,1) {};
\node[tick, right] at (k) {king};
\node[small vertex, hl] (q) at (1.4,-1) {};
\node[tick, right] at (q) {queen};
\draw[map] (m) -- (k);
\draw[map] (w) -- (q);
\node[lab] at (0.7,1.35) {royalty};
\end{tikzpicture}
\end{center}
```

The offset from *man* to *king* is the same as from *woman* to *queen*: parallel arrows are what the analogy task tests

:::

Analogies come in semantic (capital city : country) and syntactic (past tense, superlative) forms, and must be read with care: several cities share a name (*Phoenix*), a capital can change (Kazakhstan moved its capital), so a vector trained on one corpus may give a defensible answer that the test marks wrong. Hyperparameters that are tuned on such tasks include the vector dimension, corpus size and source, the window size and whether the window is symmetric.

::: {#def-similarity-correlation .definition name="Correlation with human judgement"}

A second intrinsic test takes word pairs with human similarity ratings and compares two rankings of the pairs: by rating and by the cosine similarity of the vectors. In each ranking the pairs get the ranks $1,\dots,n$ from lowest to highest, and tied pairs get the average of the ranks they share. The *Spearman rank correlation* is the ordinary (Pearson) correlation of the two lists of ranks $r_i$ and $s_i$, with means $\bar r,\bar s$:
$$
\rho=\frac{\sum_i(r_i-\bar r)(s_i-\bar s)}{\sqrt{\sum_i(r_i-\bar r)^2}\,\sqrt{\sum_i(s_i-\bar s)^2}}\in[-1,1].
$$

:::

Without ties this equals $1-6\sum_i(r_i-s_i)^2/(n(n^2-1))$; the ranks $(1,2,3,4)$ against $(1,3,2,4)$ give $\rho=1-6\cdot2/60=0.8$.

A word with several meanings (*leaves*, *scoop*) gets one vector, which is an average over its uses, so its nearest neighbours may mix the meanings. Also, similar *contexts* do not mean similar *meaning*: antonyms such as *happy* and *sad* occur in the same contexts, and their cosine distance can be smaller than between synonyms. Two-dimensional plots of the vectors (@def-svd-word-vectors) lose most of the structure and must not be over-read.

Vectors also learn the social bias of their corpus. It shows in analogies (*man* : *programmer* :: *woman* : *homemaker*, Bolukbasi et al., 2016) and in neighbours, when names of occupations lie closer to *he* or to *she*. The source is the counts: the text mentions these words in different company. One can balance the corpus, for example by adding copies with *he* and *she* swapped, or remove from neutral words their component along a direction such as *he* minus *she*. Neither is a cure: words with the same old associations still cluster together (Gonen and Goldberg, 2019).
