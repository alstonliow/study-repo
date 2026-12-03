---
title: "HMM Part-of-Speech Tagging"
sources: [res-slp3-hmm-pos-tagging]
requires: [ai/sequence-labeling/part-of-speech-tagging, ai/temporal-models/viterbi-algorithm]
status: draft
---

<!-- Added 2026-12-03 from Jurafsky and Martin, Speech and Language Processing (3rd ed. draft, Aug 2026), section 18.4, in our own wording; the toy corpus and the numbers are our own and were checked by hand. -->

A tagger can be built as a hidden Markov model (@def-hmm) whose hidden states are tags and whose observations are words. The model is *generative*: it says how a tagged sentence is produced, and tagging is inference from the words back to the tags.

::: {#def-hmm-tagger .definition name="HMM tagger" uses="def-hmm"}

An *HMM tagger* is an HMM with state set $\mathcal T$ (the tags) and observations the words, with two kinds of parameters:

- transition probabilities $P(t_i\mid t_{i-1})$, the probability that tag $t_i$ follows tag $t_{i-1}$, including a start symbol $\langle s\rangle$ before the first word;
- emission probabilities $P(w_i\mid t_i)$, the probability of the word given its tag.

It assigns to a pair $(x,y)$ the joint probability
$$P(x,y)=\prod_{i=1}^{n}P(y_i\mid y_{i-1})\,P(x_i\mid y_i),\qquad y_0=\langle s\rangle.$$

:::

Two assumptions are built in: a tag depends only on the previous tag, and a word depends only on its own tag.

## Estimating the parameters

With a tagged corpus nothing needs to be hidden during training, and the maximum-likelihood estimates are ratios of counts.

::: {#prp-hmm-tagger-mle .proposition name="Counting estimates"}

Let $C(t)$ be the number of tokens tagged $t$, $C(t',t)$ the number of times $t'$ is immediately followed by $t$, and $C(t,w)$ the number of times $w$ carries tag $t$. The estimates that maximise the likelihood of the corpus are
$$\hat P(t\mid t')=\frac{C(t',t)}{C(t')},\qquad \hat P(w\mid t)=\frac{C(t,w)}{C(t)}.$$

:::

::: {.proof}

1. The corpus likelihood is the product of $P(y_i\mid y_{i-1})P(x_i\mid y_i)$ over all tokens, which splits into one factor containing only transition probabilities and one containing only emission probabilities.

2. In the transition factor, the probabilities out of a fixed tag $t'$ form a distribution, and the factor for $t'$ is $\prod_tP(t\mid t')^{C(t',t)}$. Maximising a product of this form subject to $\sum_tP(t\mid t')=1$ gives the relative frequencies $C(t',t)/\sum_sC(t',s)=C(t',t)/C(t')$ (by a Lagrange multiplier, or Gibbs' inequality).

3. The same argument applies to each tag's emission distribution. $\square$

:::

::: {#exm-hmm-tagger-counts .example name="A toy tagger"}

Tag set $\{\text{D},\text{N},\text{V}\}$. Suppose the counts from a small corpus are

| | $C(\langle s\rangle,\cdot)$ | $C(\text{D},\cdot)$ | $C(\text{N},\cdot)$ | $C(\text{V},\cdot)$ |
|---|---|---|---|---|
| next tag D | 6 | 0 | 1 | 6 |
| next tag N | 3 | 10 | 2 | 0 |
| next tag V | 1 | 0 | 7 | 0 |

(row totals: $C(\langle s\rangle)=10$, $C(\text{D})=10$, $C(\text{N})=10$, $C(\text{V})=6$). Then $\hat P(\text{D}\mid\langle s\rangle)=0.6$ and $\hat P(\text{N}\mid\text{D})=1$. Suppose also $C(\text{N},\textit{back})=2$ and $C(\text{V},\textit{back})=3$ with $C(\text{V})=6$, so $\hat P(\textit{back}\mid\text{N})=0.2$ and $\hat P(\textit{back}\mid\text{V})=0.5$.

:::

## Decoding

::: {#thm-hmm-tagger-viterbi .theorem name="Tagging by the Viterbi algorithm" uses="thm-viterbi"}

For a sentence $x_1,\dots,x_n$ the highest-probability tag sequence $\hat y=\arg\max_yP(y\mid x)=\arg\max_yP(x,y)$ is found by the Viterbi recursion
$$v_1(t)=P(t\mid\langle s\rangle)P(x_1\mid t),\qquad v_i(t)=P(x_i\mid t)\max_{t'}v_{i-1}(t')\,P(t\mid t'),$$
followed by backtracking from $\arg\max_tv_n(t)$, in time $O(n|\mathcal T|^2)$.

:::

::: {.proof}

1. By Bayes' rule $P(y\mid x)=P(x,y)/P(x)$, and $P(x)$ does not depend on $y$, so maximising $P(y\mid x)$ and $P(x,y)$ are the same problem.

2. $P(x,y)$ is the HMM joint probability $P(x_{1:n},y_{1:n})$ of @def-most-likely-sequence, so @thm-viterbi applies with the tags as states and the words as evidence. The cost is $n$ steps, each filling $|\mathcal T|$ cells by a maximum over $|\mathcal T|$ predecessors. $\square$

:::

::: {#exm-hmm-tagger-viterbi .example name="Tagging a two-word sentence"}

With the counts of @exm-hmm-tagger-counts and *the* emitted only by D with probability $0.5$, tag "the back". At $i=1$ only D has $v_1(\text{D})=0.6\cdot0.5=0.3$ (the other tags emit *the* with probability $0$). At $i=2$:

$$v_2(\text{N})=0.2\cdot v_1(\text{D})\cdot P(\text{N}\mid\text{D})=0.2\cdot0.3\cdot1=0.06,$$

while $v_2(\text{V})=0.5\cdot0.3\cdot P(\text{V}\mid\text{D})=0$ since $C(\text{D},\text{V})=0$. The answer is D N: the context *the* overrules the fact that, taken alone, *back* is more often a verb here.

:::

::: {#fig-hmm-tagging-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex, fill=accentLight, draw=accent] (a0) at (0,1.3) {D};
\node[small vertex] (b0) at (0,0) {N};
\node[small vertex] (c0) at (0,-1.3) {V};
\node[small vertex] (a1) at (3,1.3) {D};
\node[small vertex, fill=accentLight, draw=accent] (b1) at (3,0) {N};
\node[small vertex] (c1) at (3,-1.3) {V};
\draw[->,hl] (a0)--(b1);
\draw[->,faint] (a0)--(c1);
\draw[->,faint] (a0)--(a1);
\node[lab, anchor=north] at (0,-2.0) {the};
\node[lab, anchor=north] at (3,-2.0) {back};
\node[tick] at (1.5,1.0) {$0.06$};
\end{tikzpicture}
\end{center}
```

The Viterbi path for "the back": the highest-scoring transition is D to N, with value $0.06$

:::

## Weaknesses

An HMM tagger works only through the two tables $P(t\mid t')$ and $P(w\mid t)$. Unknown words have no emission probability, so they are handled by a separate guess, for example an emission model over suffixes and capitalisation. Every new source of evidence (the previous word, the word's shape, a dictionary) has to be squeezed into one of the two tables, which becomes awkward quickly. A discriminative model that scores arbitrary features of the input removes this limitation (@def-linear-chain-crf).
