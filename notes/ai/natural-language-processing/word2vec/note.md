---
title: "Word2vec: the Skip-gram Model"
sources: [cs224na-2]
requires: [ai/machine-learning/softmax-regression, ai/natural-language-processing/co-occurrence-vectors]
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N (Winter 2026), Assignment 2 part 1 (the mathematics of word2vec), in our own wording; the gradient derivation, the numeric example (checked against finite differences in Python) and the negative-sampling remark are our own. -->

Count vectors (@sec-ai-natural-language-processing-co-occurrence-vectors) are computed from the whole corpus at once. Word2vec instead learns vectors by *predicting* context words from a centre word, with gradient descent.

::: {#def-skip-gram .definition name="Skip-gram model"}

Let $V$ be the vocabulary. Every word $w$ gets two vectors in $\mathbb{R}^d$: a *centre vector* $\mathbf{v}_w$ and an *outside vector* $\mathbf{u}_w$. Let $U\in\mathbb{R}^{d\times|V|}$ have the $\mathbf{u}_w$ as columns. For a centre word $c$ and a word $o$ in its context window, the model assigns
$$
P(O=o\mid C=c)=\frac{\exp(\mathbf{u}_o^\top\mathbf{v}_c)}{\sum_{w\in V}\exp(\mathbf{u}_w^\top\mathbf{v}_c)},
$$
that is, $\hat{\mathbf{y}}=\operatorname{softmax}(U^\top\mathbf{v}_c)$ (@def-softmax). The *naive-softmax loss* of one pair $(c,o)$ is $J(\mathbf{v}_c,o,U)=-\log P(O=o\mid C=c)$.

:::

Training slides a window over the corpus; each centre word is paired with each of the words within $m$ positions of it, and the losses are summed. The scores $\mathbf{u}_w^\top\mathbf{v}_c$ are bilinear in the two vectors, so the model is a softmax regression (@def-softmax) whose input is a lookup of $\mathbf{v}_c$ and whose weight matrix is $U^\top$.

::: {#fig-word2vec-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \w [count=\i from 0] in {turning,into,banking,crises,as} {\node[box] (w\i) at (\i*1.8,0) {\w};}
\node[hl box] at (3.6,0) {banking};
\foreach \i in {0,1,3,4} {\draw[map] (w2.north) to[bend left=25] (w\i.north);}
\node[lab] at (3.6,1.2) {predict each outside word from the centre word};
\end{tikzpicture}
\end{center}
```

Skip-gram with window size $2$: the centre word *banking* predicts each of the four words around it

:::

::: {#prp-cross-entropy-one-hot .proposition name="Naive softmax is a cross entropy"}

Let $\mathbf{y}$ be the one-hot vector of the true outside word $o$. Then $-\sum_{w\in V}y_w\log\hat y_w=-\log\hat y_o=J(\mathbf{v}_c,o,U)$.

:::

::: {.proof}

1. All terms with $w\ne o$ have $y_w=0$ and vanish.
2. The term $w=o$ has $y_o=1$, which leaves $-\log\hat y_o$.

:::

::: {#thm-skip-gram-gradients .theorem name="Gradients of the naive-softmax loss"}

With $\hat{\mathbf{y}}=\operatorname{softmax}(U^\top\mathbf{v}_c)$ and $\mathbf{y}$ the one-hot vector of $o$,
$$
\frac{\partial J}{\partial\mathbf{v}_c}=U(\hat{\mathbf{y}}-\mathbf{y}),\qquad
\frac{\partial J}{\partial\mathbf{u}_w}=(\hat y_w-y_w)\,\mathbf{v}_c\quad\text{for every }w\in V,
$$
so $\partial J/\partial U=\mathbf{v}_c(\hat{\mathbf{y}}-\mathbf{y})^\top$. The gradient with respect to $\mathbf{v}_c$ is zero exactly when $U\hat{\mathbf{y}}=\mathbf{u}_o$.

:::

::: {.proof}

1. Write $\mathbf{z}=U^\top\mathbf{v}_c$, so $J=-z_o+\log\sum_{w}e^{z_w}$.

2. Then $\partial J/\partial z_w=-y_w+e^{z_w}/\sum_{w'}e^{z_{w'}}=\hat y_w-y_w$.

3. Since $z_w=\mathbf{u}_w^\top\mathbf{v}_c$, the chain rule gives $\partial J/\partial\mathbf{u}_w=(\hat y_w-y_w)\mathbf{v}_c$ and $\partial J/\partial\mathbf{v}_c=\sum_w(\hat y_w-y_w)\mathbf{u}_w=U(\hat{\mathbf{y}}-\mathbf{y})$.

4. The second factor of $U(\hat{\mathbf{y}}-\mathbf{y})=U\hat{\mathbf{y}}-\mathbf{u}_o$ vanishes when the model's expected outside vector $U\hat{\mathbf{y}}=\sum_w\hat y_w\mathbf{u}_w$ equals the true one $\mathbf{u}_o$.

:::

The gradient of $\mathbf{v}_c$ is a difference of two vectors. A gradient step subtracts it, so $\mathbf{v}_c$ moves towards the true outside vector $\mathbf{u}_o$ and away from the model's current average $U\hat{\mathbf{y}}$ of outside vectors. For $\mathbf{u}_o$ itself the factor $\hat y_o-1<0$ makes the step add a multiple of $\mathbf{v}_c$, pulling $\mathbf{u}_o$ toward the centre vector; every other $\mathbf{u}_w$ is pushed away in proportion to its predicted probability.

::: {#exm-skip-gram-1 .example name="A three-word vocabulary"}

Let $d=2$, $U=\begin{pmatrix}1&0&1\\0&1&1\end{pmatrix}$, $\mathbf{v}_c=(0.5,-0.5)^\top$ and $o=3$. The scores are $\mathbf{z}=U^\top\mathbf{v}_c=(0.5,-0.5,0)^\top$, so $\hat{\mathbf{y}}\approx(0.506,0.186,0.307)^\top$ and $J=-\log0.307\approx1.180$. Then $\hat{\mathbf{y}}-\mathbf{y}\approx(0.506,0.186,-0.693)^\top$ and $\partial J/\partial\mathbf{v}_c=U(\hat{\mathbf{y}}-\mathbf{y})\approx(-0.186,-0.506)^\top$, which agrees with central finite differences.

:::

::: {#rmk-word2vec-negative-sampling .remark name="The cost of the normaliser, and negative sampling"}

The denominator sums over all of $V$, so one pair costs $O(|V|d)$ for the forward pass and for $\partial J/\partial U$. Word2vec in practice replaces the loss by a binary one: raise $\sigma(\mathbf{u}_o^\top\mathbf{v}_c)$ for the true pair and lower $\sigma(\mathbf{u}_k^\top\mathbf{v}_c)$ for a few randomly sampled words $k$ (*negative sampling*), which touches only a handful of vectors. This remark is background knowledge, not taken from the CS224N files available here, which only mention the variant.

:::

::: {#rmk-word2vec-two-vectors .remark name="Two vectors per word"}

The centre and outside vectors are separate parameters so that a word is not forced to be its own most likely neighbour ($\mathbf{v}_w^\top\mathbf{v}_w$ would be large). After training, one usually uses $\mathbf{v}_w$ alone or the average of $\mathbf{v}_w$ and $\mathbf{u}_w$.

:::
