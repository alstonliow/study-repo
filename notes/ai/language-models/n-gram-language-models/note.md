---
title: "n-gram Language Models"
sources: [cs224n-5]
requires: [ai/linear-models/text-representation]
aliases: [ai/natural-language-processing/n-gram-language-models]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N, Lecture Notes Part V (language models, n-gram models, sparsity and storage), in our own wording; the example corpus and its numbers are our own, computed in Python. -->

A *language model* assigns a probability to a sequence of words. It is what lets a speech or translation system prefer "the cat is small" to "small the is cat".

::: {#def-language-model .definition name="Language model"}

A *language model* gives a probability $P(w_1,\dots,w_m)$ to every word sequence. By the chain rule of probability
$$
P(w_1,\dots,w_m)=\prod_{i=1}^{m}P(w_i\mid w_1,\dots,w_{i-1}),
$$
so it is enough to model the probability of the next word given the history.

:::

The history grows with the position, so the first simplification is to forget all but the last few words.

::: {#def-n-gram-model .definition name="n-gram model"}

An *$n$-gram model* assumes $P(w_i\mid w_1,\dots,w_{i-1})\approx P(w_i\mid w_{i-n+1},\dots,w_{i-1})$, so only the previous $n-1$ words matter. Its maximum-likelihood estimate from counts is
$$
\hat P(w_i\mid w_{i-n+1},\dots,w_{i-1})=\frac{\operatorname{count}(w_{i-n+1},\dots,w_i)}{\operatorname{count}(w_{i-n+1},\dots,w_{i-1})},
$$
for example $\hat P(w_2\mid w_1)=\operatorname{count}(w_1,w_2)/\operatorname{count}(w_1)$ for a bigram model. Sentences are padded with a start symbol $\langle s\rangle$ and an end symbol $\langle/s\rangle$.

:::

::: {#exm-n-gram-1 .example name="A bigram model on three sentences"}

Train on "the cat sat on the mat", "the cat ate the fish" and "the dog sat on the rug". The word *the* occurs $6$ times as a history and is followed by *cat* twice, so $\hat P(\text{cat}\mid\text{the})=2/6=1/3$; $\hat P(\text{mat}\mid\text{the})=\hat P(\text{rug}\mid\text{the})=1/6$. Also $\hat P(\text{sat}\mid\text{cat})=1/2$, $\hat P(\text{on}\mid\text{sat})=1$ and $\hat P(\text{the}\mid\text{on})=1$. The sentence "the cat sat on the mat" has probability $1\cdot\frac13\cdot\frac12\cdot1\cdot1\cdot\frac16\cdot1=\frac1{36}$.

:::

::: {#fig-n-gram-language-models-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \w [count=\i from 0] in {As,the,proctor,started,the,clock,the,students,opened,their} {\node[box] (w\i) at (\i*1.15,0) {\w};}
\draw[hl] (6.3,-0.4) rectangle (11.0,0.4);
\node[lab] at (8.7,-0.9) {trigram context: $n-1=3$ words};
\node[tick, above] at (3.3,0.5) {the evidence for \emph{exam} is here};
\end{tikzpicture}
\end{center}
```

A fixed window sees only the last three words; the cue *proctor* that favours *exam* over *books* lies outside it

:::

The model has two weaknesses.

::: {#prp-n-gram-sparsity .proposition name="Sparsity and storage"}

1. If an $n$-gram never occurs in the training text, its estimated probability is $0$, and the whole sentence containing it gets probability $0$. If the history occurs zero times, the estimate is $0/0$.
2. A table over all $n$-grams has up to $|V|^n$ entries, and the stored counts grow with the corpus and with $n$.

:::

In @exm-n-gram-1, "the dog ate the fish" contains the bigram (dog, ate) that was never seen, so $\hat P=0$ although the sentence is perfectly good. Two repairs are standard. *Smoothing* adds a small constant $\delta$ to every count; with add-one smoothing and $|V|=10$ possible next tokens, $P(\text{ate}\mid\text{dog})=(0+1)/(1+10)=1/11$. *Backoff* replaces an unseen history by a shorter one, conditioning on the last $n-2$ words instead. Increasing $n$ makes sparsity worse, so $n\le5$ is typical; this is why the same text with a longer cue, as in the figure, cannot be used by an $n$-gram model at all.
