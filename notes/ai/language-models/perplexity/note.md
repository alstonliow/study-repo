---
title: "Perplexity"
sources: [cs224n-5]
requires: [ai/language-models/n-gram-language-models, ai/linear-models/softmax-regression]
aliases: [ai/natural-language-processing/perplexity]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N, Lecture Notes Part V (RNN loss and perplexity), in our own wording; the numbers are our own, computed in Python. -->

<!-- Repaired 2026-12-25 (learning path, AI stage 5): which tokens are counted, and zero probabilities. -->

How well does a language model predict held-out text? The natural score is the average negative log probability of the true next word, which is the cross entropy of @def-cross-entropy.

::: {#def-perplexity .definition name="Cross entropy and perplexity of a language model"}

For a test sequence $w_1,\dots,w_T$ and a model $P$, the *cross entropy per token* is
$$
H=-\frac1T\sum_{t=1}^{T}\log P(w_t\mid w_1,\dots,w_{t-1}),
$$
and the *perplexity* is $\operatorname{PPL}=e^{H}$ when $\log$ is the natural logarithm, equivalently $2^{H}$ when the logarithm is to base $2$. Equivalently $\operatorname{PPL}=\bigl(\prod_tP(w_t\mid\cdots)\bigr)^{-1/T}$: the inverse geometric mean of the probabilities given to the true words.

The $T$ predicted tokens include the end symbol $\langle/s\rangle$ of every sentence and not the start symbols $\langle s\rangle$, which are only conditioned on. For a test text of several sentences, add all the $-\log P$ and divide once, by the total number of tokens.

:::

One true token of probability $0$ makes $H$ and the perplexity infinite. An unsmoothed $n$-gram model does this on almost any real held-out text, which is why its counts are smoothed (@def-add-delta-smoothing) or mixed (@def-ngram-interpolation).

::: {#prp-perplexity-uniform .proposition name="Perplexity of a uniform model"}

1. A model that assigns probability $1/|V|$ to every token has perplexity exactly $|V|$ on any text.
2. Every model has $\operatorname{PPL}\ge1$, with equality only if it gives probability $1$ to every true word.

:::

::: {.proof}

1. Each factor is $1/|V|$, so $H=\log|V|$ and $e^{H}=|V|$.

2. Each probability is at most $1$, so each $-\log P\ge0$ and $H\ge0$. Then $e^{H}\ge1$, with equality iff all probabilities equal $1$.

:::

So perplexity is read as an *effective branching factor*: a model with perplexity $10$ is, on average, as uncertain as a fair choice among $10$ words. Lower is better, and it can be compared only for the same test text and the same vocabulary.

::: {#exm-perplexity-1 .example name="The bigram model of the n-gram note"}

Take the bigram model of @exm-n-gram-1 and the test sentence "the cat sat on the rug", padded to $T=7$ predictions (six words and the end symbol). The probabilities are $1,\frac13,\frac12,1,1,\frac16,1$ with product $\frac1{36}$, so $\operatorname{PPL}=36^{1/7}\approx1.67$. A uniform model over the $11$ tokens of $V$ (the words, $\langle/s\rangle$ and $\langle\text{UNK}\rangle$) has perplexity $11$ on the same sentence; the bigram model is much better because the training text is nearly the same as the test text.

:::

::: {#fig-perplexity-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (5,0);
\draw[->] (0,0) -- (0,3.8) node[lab, above] {perplexity};
\fill[regionA] (0.7,0) rectangle (1.7,3.3);
\fill[regionB] (2.7,0) rectangle (3.7,0.5);
\node[tick, below] at (1.2,0) {uniform};
\node[tick, below] at (3.2,0) {bigram};
\node[tick, above] at (1.2,3.3) {$11$};
\node[tick, above] at (3.2,0.5) {$1.67$};
\end{tikzpicture}
\end{center}
```

Perplexity of two models on the test sentence of @exm-perplexity-1

:::

Recurrent and transformer language models are scored in the same way (@sec-ai-language-models-language-models): the cross entropy they minimise during training is exactly $H$, so training loss and perplexity are two readings of one quantity.
