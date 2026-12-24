---
title: "n-gram Language Models"
sources: [cs224n-5]
requires: [ai/linear-models/text-representation]
aliases: [ai/natural-language-processing/n-gram-language-models]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N, Lecture Notes Part V (language models, n-gram models, sparsity and storage), in our own wording; the example corpus and its numbers are our own, computed in Python. -->

<!-- Repaired 2026-12-25 (learning path, AI stage 5): start symbols, <UNK>, add-delta smoothing, linear interpolation and the counting program added; our own wording of the standard methods; numbers computed by a script. -->

A *language model* assigns a probability to a sequence of words. It is what lets a speech or translation system prefer "the cat is small" to "small the is cat". The oldest way to build one is to count: which words followed the last few words in a large training text?

::: {#def-language-model .definition name="Language model"}

A *language model* gives a probability $P(w_1,\dots,w_m)$ to every word sequence. By the chain rule of probability
$$
P(w_1,\dots,w_m)=\prod_{i=1}^{m}P(w_i\mid w_1,\dots,w_{i-1}),
$$
so it is enough to model the probability of the next word given the history.

:::

The history grows with the position, so the first simplification is to forget all but the last few words.

::: {#def-n-gram-model .definition name="n-gram model"}

An *$n$-gram model* assumes $P(w_i\mid w_1,\dots,w_{i-1})\approx P(w_i\mid w_{i-n+1},\dots,w_{i-1})$, so only the previous $n-1$ words matter. Its maximum-likelihood estimate counts, for a history $h$ of $n-1$ words, how often $w$ followed it:
$$
\begin{gathered}
\hat P(w\mid h)=\frac{\operatorname{count}(h,w)}{\operatorname{count}(h)},\\
\operatorname{count}(h)=\sum_{v}\operatorname{count}(h,v),
\end{gathered}
$$

for example $\operatorname{count}(w_1,w_2)/\operatorname{count}(w_1)$ for a bigram model ($n=2$). Each sentence gets $n-1$ start symbols $\langle s\rangle$ in front, so that its first word has a full history, and one end symbol $\langle/s\rangle$, which is predicted like a word.

:::

::: {#exm-n-gram-1 .example name="A bigram model on three sentences"}

Train on "the cat sat on the mat", "the cat ate the fish" and "the dog sat on the rug". The word *the* occurs $6$ times as a history and is followed by *cat* twice, so $\hat P(\text{cat}\mid\text{the})=2/6=1/3$; $\hat P(\text{mat}\mid\text{the})=\hat P(\text{rug}\mid\text{the})=1/6$. Also $\hat P(\text{sat}\mid\text{cat})=1/2$, $\hat P(\text{on}\mid\text{sat})=1$ and $\hat P(\text{the}\mid\text{on})=1$. The sentence "the cat sat on the mat" has probability $1\cdot\frac13\cdot\frac12\cdot1\cdot1\cdot\frac16\cdot1=\frac1{36}$.

:::

::: {#fig-n-gram-language-models-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \w [count=\i from 0] in {As,the,proctor,started,the,clock,the,students,opened,their} {\node[box] (w\i) at (\i*1.15,0) {\w};}
\draw[hl] (7.45,-0.4) rectangle (11.0,0.4);
\node[lab] at (9.2,-0.9) {4-gram context: $n-1=3$ words};
\node[tick, above] at (3.3,0.5) {the evidence for \emph{exam} is here};
\end{tikzpicture}
\end{center}
```

A fixed window sees only the last three words; the cue *proctor* that favours *exam* over *books* lies outside it

:::

Counting has two weaknesses.

::: {#prp-n-gram-sparsity .proposition name="Sparsity and storage"}

1. If an $n$-gram never occurs in the training text, its estimated probability is $0$, and the whole sentence containing it gets probability $0$. If the history occurs zero times, the estimate is $0/0$.
2. A table over all $n$-grams has up to $|V|^n$ entries, and the stored counts grow with the corpus and with $n$.

:::

In @exm-n-gram-1, "the dog ate the fish" contains the bigram (dog, ate) that was never seen, so $\hat P=0$ although the sentence is perfectly good. A test text may also contain a word that never occurred in training. So the vocabulary $V$, the set of tokens that can be predicted, is fixed before counting: the words kept from the training text, $\langle/s\rangle$, and one token $\langle\text{UNK}\rangle$ for every other word; $\langle s\rangle$ is not in $V$, since it is never predicted. Rare training words, for example those seen once, are replaced by $\langle\text{UNK}\rangle$, so that $\langle\text{UNK}\rangle$ gets counts of its own.

::: {#def-add-delta-smoothing .definition name="Add-delta smoothing"}

For a constant $\delta>0$, *add-$\delta$ smoothing* pretends that every token of $V$ followed every history $\delta$ more times:

$$
P_\delta(w\mid h)=\frac{\operatorname{count}(h,w)+\delta}{\operatorname{count}(h)+\delta\,|V|}.
$$

:::

The values still sum to $1$ over $w\in V$, none is $0$, and an unseen history gives the uniform distribution $1/|V|$. $\delta=1$ is *add-one* smoothing. It moves much probability to unseen $n$-grams, so a smaller $\delta$ is usually better.

::: {#def-ngram-interpolation .definition name="Linear interpolation"}

*Linear interpolation* mixes the estimates for histories of different lengths; for a trigram model

$$
\begin{aligned}
P(w\mid u,v)={}&\lambda_3\hat P(w\mid u,v)+\lambda_2\hat P(w\mid v)\\
&+\lambda_1\hat P(w),
\end{aligned}
$$

with $\lambda_i\ge0$ and $\lambda_1+\lambda_2+\lambda_3=1$.

:::

Here $\hat P(w)=\operatorname{count}(w)/N$, where $N$ is the number of predicted tokens of the training text. If a history was never seen, leave its term out and divide by the sum of the remaining weights. The weights are chosen to make the perplexity (@sec-ai-language-models-perplexity) of held-out *development* text small, never of the test text. A related idea, *backoff*, uses the shorter history only when the longer one gives no count.

```{=latex}
\begin{algorithm}
\caption{An n-gram model with add-delta smoothing}
\begin{algorithmic}
\INPUT training sentences, order $n$, vocabulary $V$, $\delta\ge0$
\OUTPUT the probability $P(w\mid h)$
\STATE all counts $\operatorname{count}(h,w)$ and $\operatorname{count}(h)$ start at $0$
\FOR{each training sentence}
    \STATE replace every word outside $V$ by $\langle\text{UNK}\rangle$
    \STATE add $n-1$ times $\langle s\rangle$ in front and $\langle/s\rangle$ at the end
    \FOR{each token $w$ after the start symbols}
        \STATE $h\gets$ the $n-1$ tokens before $w$
        \STATE add $1$ to $\operatorname{count}(h,w)$ and to $\operatorname{count}(h)$
    \ENDFOR
\ENDFOR
\RETURN $P(w\mid h)=(\operatorname{count}(h,w)+\delta)/(\operatorname{count}(h)+\delta|V|)$
\end{algorithmic}
\end{algorithm}
```

To score new text, replace and pad it in the same way. The corpus of @exm-n-gram-1 is scored with add-one smoothing in @exm-n-gram-add-one. Increasing $n$ makes sparsity worse, so $n\le5$ is typical; this is why the cue *proctor* of the figure cannot be used by an $n$-gram model in practice.
