---
title: "Co-occurrence Vectors"
sources: [cs224na-1]
requires: [ai/linear-models/text-representation, math/linear-algebra/positive-definite/singular-value-decomposition]
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N (Winter 2026), Assignment 1 (count-based word vectors), in our own wording; the example corpus and its numbers are our own, computed in Python. -->

A one-hot vector (@def-one-hot) says nothing about meaning: any two distinct words are orthogonal. The *distributional hypothesis* says that a word is characterised by the company it keeps, so words used in similar contexts should get similar vectors. The simplest way to act on it is to count.

::: {#def-co-occurrence-matrix .definition name="Co-occurrence matrix"}

Fix a window size $m$ and a corpus of token sequences. The *co-occurrence matrix* $X\in\mathbb{N}^{|V|\times|V|}$ has entry $X_{ij}$ equal to the number of times word $j$ appears within $m$ positions before or after an occurrence of word $i$, summed over the whole corpus. It is symmetric, and row $i$ is the *count vector* of word $i$.

:::

::: {#exm-co-occurrence-1 .example name="Two sentences"}

Take the sentences "the cat sat on the mat" and "the dog sat on the rug" and $m=1$. With the vocabulary in the order cat, dog, mat, on, rug, sat, the, the rows of $X$ for *cat* and *dog* are both $(0,0,0,0,0,1,1)$: each has the neighbours *sat* and *the* once. The row for *mat* is $(0,0,0,0,0,0,1)$ and equals the row for *rug*. The row for *on* is $(0,0,0,0,0,2,2)$.

:::

::: {#fig-co-occurrence-vectors-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \w [count=\i from 0] in {the,cat,sat,on,the,mat} {\node[box] (a\i) at (\i*1.3,1.4) {\w};}
\foreach \w [count=\i from 0] in {the,dog,sat,on,the,rug} {\node[box] (b\i) at (\i*1.3,0) {\w};}
\draw[hl] (-0.55,1.05) rectangle (2.55,1.75);
\draw[hl] (-0.55,-0.35) rectangle (2.55,0.35);
\node[lab] at (8.4,1.4) {window $m=1$ at \emph{cat}};
\node[lab] at (8.4,0) {window $m=1$ at \emph{dog}};
\end{tikzpicture}
\end{center}
```

The windows around *cat* and *dog* contain the same words, so the two count vectors coincide

:::

::: {#def-cosine-similarity-vectors .definition name="Cosine similarity of word vectors"}

The *cosine similarity* of nonzero vectors $\mathbf{u},\mathbf{v}$ is
$$
\cos(\mathbf{u},\mathbf{v})=\frac{\mathbf{u}^\top\mathbf{v}}{\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert}\in[-1,1],
$$
and the *cosine distance* is $1-\cos(\mathbf{u},\mathbf{v})$. It compares directions and ignores length, so a frequent and a rare word with the same context proportions are as similar as possible.

:::

In @exm-co-occurrence-1 the cosine similarity of *cat* and *dog* is $1$, of *cat* and *mat* it is $1/\sqrt2\approx0.71$ (both co-occur with *the*, only *cat* also with *sat*), and of *cat* and *sat* it is $0$.

Count vectors have $|V|$ entries, are sparse, and grow with the vocabulary. They can be compressed to $k$ numbers each by approximating $X$ with a matrix of rank $k$.

::: {#def-svd-word-vectors .definition name="Truncated-SVD word vectors"}

Let $X=U\Sigma V^\top$ be a singular value decomposition (@thm-svd) of the co-occurrence matrix. The *rank-$k$ word vectors* are the rows of $U_k\Sigma_k\in\mathbb{R}^{|V|\times k}$, where $U_k$ and $\Sigma_k$ keep the first $k$ columns and singular values. Normalising each row to unit length makes Euclidean closeness agree with cosine similarity.

:::

By the Eckart–Young theorem (@thm-eckart-young-spectral, proved there), $U_k\Sigma_kV_k^\top$ is the best rank-$k$ approximation of $X$, so the $k$ coordinates keep as much of the count structure as any $k$ directions can. In a program a library SVD routine computes $U$, $\Sigma$ and $V$; the sign of each singular vector is arbitrary (and with equal singular values so are the axes), so compare cosine similarities between words, not single coordinates. With $k=2$ the vectors can be plotted; words used alike land near each other, but a plane holds only a little of the structure, so some related words stay far apart and unrelated words can land close.

Raw counts make *the* and *of* the largest entries of nearly every row, so they dominate both the cosine and the SVD. Practical systems reweight the counts (for example by logarithms or by pointwise mutual information) or drop the most frequent words; GloVe (@sec-ai-natural-language-processing-glove) builds the logarithm into its objective.
