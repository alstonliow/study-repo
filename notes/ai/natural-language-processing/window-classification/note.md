---
title: "Window Classification and the Max-Margin Objective"
sources: [cs224n-2, cs224n-3]
requires: [ai/deep-learning/neural-networks, ai/natural-language-processing/word2vec, ai/machine-learning/multiclass-svm-loss]
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N, Lecture Notes Parts II and III (window classification, retraining word vectors, the max-margin objective), in our own wording; the numbers are our own. -->

Many tagging tasks decide a label for one word using its neighbours: is "Paris" in "Museums in Paris are amazing" a named entity? A word vector alone would give the same answer in every sentence, and a bag of neighbours loses their order.

::: {#def-window-classifier .definition name="Window-based scoring network"}

For a window of $2m+1$ words with word vectors $\mathbf{e}_1,\dots,\mathbf{e}_{2m+1}\in\mathbb{R}^d$ around the word to label, let $\mathbf{x}=[\mathbf{e}_1;\dots;\mathbf{e}_{2m+1}]\in\mathbb{R}^{(2m+1)d}$ be their concatenation. A one-hidden-layer network gives a score
$$
s=\mathbf{u}^\top f(W\mathbf{x}+\mathbf{b}),\qquad W\in\mathbb{R}^{h\times(2m+1)d},\ \mathbf{b}\in\mathbb{R}^{h},\ \mathbf{u}\in\mathbb{R}^{h},
$$
where $f$ is a nonlinearity. For several classes the output layer is a softmax regression (@def-softmax), trained with cross entropy.

:::

Concatenation keeps each neighbour in its own slot, and the hidden layer can score interactions between slots ("*Museums* matters only if the second word is *in*"), which a softmax on $\mathbf{x}$ could not.

::: {#exm-window-classifier-1 .example name="Counting parameters"}

With $d=4$, a window of five words ($\mathbf{x}\in\mathbb{R}^{20}$) and $h=8$ hidden units, $W$ is $8\times20$, so the network has $8\cdot20+8+8=176$ parameters.

:::

::: {#fig-window-classification-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \w [count=\i from 0] in {Museums,in,Paris,are,amazing} {\node[box] (w\i) at (\i*1.6,0) {\w};}
\draw[hl] (-0.7,-0.4) rectangle (7.1,0.4);
\foreach \i in {0,...,4} {\draw[map] (w\i.north) -- (3.2,1.1);}
\node[hl box] (h) at (3.2,1.5) {$\mathbf h=f(W\mathbf x+\mathbf b)$};
\node[box] (s) at (3.2,2.9) {$s=\mathbf u^\top\mathbf h$};
\draw[map] (h) -- (s);
\node[lab] at (3.2,-0.8) {concatenate the five word vectors into $\mathbf x$};
\end{tikzpicture}
\end{center}
```

A window classifier: the vectors of the five words are concatenated and scored through one hidden layer

:::

::: {#def-max-margin-loss .definition name="Max-margin objective"}

Let $s$ be the score of a true window and $s_c$ the score of a corrupted one (for example the same window with a different centre word). The *max-margin loss* with margin $\Delta$ is
$$
J=\max(0,\ \Delta+s_c-s).
$$
Scaling the scores makes $\Delta=1$ without loss of generality. Summed over training windows this is the hinge loss of @def-multiclass-svm-loss for a pair of scores.

:::

::: {#prp-max-margin-gradient .proposition name="When the loss updates"}

If $s-s_c\ge\Delta$ then $J=0$ and every gradient vanishes, so no parameter changes. If $s-s_c<\Delta$ then $\partial J/\partial s=-1$ and $\partial J/\partial s_c=+1$: a gradient step raises $s$ and lowers $s_c$.

:::

For example, with $\Delta=1$, $s=1.2$ and $s_c=0.9$, $J=\max(0,1+0.9-1.2)=0.7$ and the update fires; with $s=2$ and $s_c=0.9$ it does not. Only windows the model still gets wrong or too narrowly right drive learning.

::: {#rmk-window-classification-retrain .remark name="Retrain the word vectors or not"}

The embeddings can be treated as ordinary parameters and trained along with the classifier ("retraining"). With a large labelled set this adapts the vectors to the task. With a small one it is risky: words that appear in training move, while similar words that do not appear stay where they were, so the classifier sees a space in which related words have been pulled apart. The advice is to keep pretrained vectors fixed on a small training set and fine-tune them only with plenty of data.

:::
