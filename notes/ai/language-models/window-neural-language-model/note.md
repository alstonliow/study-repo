---
title: "The Window-Based Neural Language Model"
sources: [cs224n-5]
requires: [ai/language-models/n-gram-language-models, ai/natural-language-processing/window-classification]
aliases: [ai/natural-language-processing/window-neural-language-model]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N, Lecture Notes Part V (window-based neural language model, after Bengio et al., 2003), in our own wording; the parameter count is our own. -->

An $n$-gram model stores one probability per $n$-gram and cannot share information between *the cat sat* and *a dog sat*. A neural model represents each word by a vector and predicts from a function of the vectors, so similar words are treated alike.

::: {#def-window-neural-lm .definition name="Window-based neural language model"}

Fix $n-1$ context words $w_{t-n+1},\dots,w_{t-1}$ with embeddings $\mathbf{e}_{t-n+1},\dots,\mathbf{e}_{t-1}\in\mathbb{R}^d$, and let $\mathbf{x}=[\mathbf{e}_{t-n+1};\dots;\mathbf{e}_{t-1}]$ be their concatenation. The model predicts
$$
\hat{\mathbf{y}}=\operatorname{softmax}\bigl(U\tanh(W\mathbf{x}+\mathbf{b}_1)+\mathbf{b}_2\bigr)\in\mathbb{R}^{|V|},
$$
with $W\in\mathbb{R}^{h\times(n-1)d}$ and $U\in\mathbb{R}^{|V|\times h}$. The original model of Bengio et al. adds a direct linear path from $\mathbf{x}$ to the output, $+\,W^{(3)}\mathbf{x}$ inside the softmax. The embeddings are trained together with $W$ and $U$ by minimising the cross entropy of the next word.

:::

::: {#prp-window-lm-size .proposition name="Parameters grow linearly in the window"}

The model has $|V|d$ embedding parameters, $h\,(n-1)d+h$ hidden-layer parameters and $|V|h+|V|$ output parameters. Only the hidden layer depends on $n$, and linearly.

:::

For $|V|=10\,000$, $d=50$, $n-1=3$ and $h=100$ this is $500\,000+15\,100+1\,010\,000=1\,525\,100$ parameters, while a table over all $4$-grams has up to $10^{16}$ entries. Sharing the embedding across positions and generalising through similar vectors removes the sparsity problem of @prp-n-gram-sparsity, and no smoothing is needed.

::: {#fig-window-neural-language-model-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \w [count=\i from 0] in {students,opened,their} {\node[box] (w\i) at (\i*1.8,0) {\w};}
\node[hl box] (h) at (1.8,1.5) {hidden layer};
\foreach \i in {0,1,2} {\draw[map] (w\i.north) -- (h);}
\node[box] (o) at (1.8,3.0) {softmax over $V$};
\draw[map] (h) -- (o);
\node[tick, above] at (1.8,3.45) {books, exams, \dots};
\node[tick, below] at (1.8,-0.5) {window of $n-1=3$ words};
\end{tikzpicture}
\end{center}
```

A window neural language model for the next word after *students opened their*

:::

The weakness that remains is the fixed window: the context is still the last $n-1$ words, enlarging it enlarges $W$, and each position in the window has its own weights, so a word is treated differently depending on where it falls. A recurrent network (@def-vanilla-rnn) reuses one set of weights at every step and conditions on the whole history, at the price of sequential computation and of the vanishing gradients of @thm-rnn-gradient-flow.
