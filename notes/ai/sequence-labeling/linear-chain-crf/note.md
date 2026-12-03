---
title: "Linear-Chain Conditional Random Fields"
sources: [res-slp3-crfs, res-slp3-sequence-labeling-further-details]
requires: [ai/sequence-labeling/part-of-speech-tagging, ai/linear-models/softmax-regression]
status: draft
---

<!-- Added 2026-12-03 from Jurafsky and Martin, Speech and Language Processing (3rd ed. draft, Aug 2026), sections 18.5.1-18.5.2 and 18.7, in our own wording; the HMM comparison and its proof, and the numbers, are our own. -->

An HMM tagger (@def-hmm-tagger) models how words are generated from tags. We do not need that: we only want $P(y\mid x)$ for the tags given the words. A *conditional random field* models exactly that, as a log-linear model (the model behind softmax regression, @def-softmax) over whole tag sequences. Any feature of the input words and of neighbouring tags can then be used.

## The model

::: {#def-linear-chain-crf .definition name="Linear-chain CRF" uses="def-softmax"}

Let $x=(x_1,\dots,x_n)$ be the input and $y=(y_1,\dots,y_n)\in\mathcal T^n$ the tags, with $y_0=\langle s\rangle$ a start symbol. Choose $K$ *local feature functions* $f_k(y_{i-1},y_i,x,i)\in\mathbb R$, each allowed to look at the current tag, the previous tag, the whole input and the position, and weights $w\in\mathbb R^K$. The *global features* are the sums over positions
$$F_k(x,y)=\sum_{i=1}^{n}f_k(y_{i-1},y_i,x,i),$$
and a *linear-chain conditional random field* defines
$$P(y\mid x)=\frac{1}{Z(x)}\exp\Big(\sum_{k=1}^{K}w_kF_k(x,y)\Big),\qquad Z(x)=\sum_{y'\in\mathcal T^n}\exp\Big(\sum_{k=1}^{K}w_kF_k(x,y')\Big).$$

:::

The partition function $Z(x)$ sums over all $|\mathcal T|^n$ tag sequences, so the probability is normalised *globally*, not tag by tag. The restriction to the previous tag only is what makes $Z(x)$ and the best sequence computable by dynamic programming (@thm-crf-viterbi, @thm-crf-forward). The same weights $w_k$ are used at every position, so a sentence of any length has the same $K$ parameters.

It is convenient to write $s_i(a,b)=\sum_kw_kf_k(a,b,x,i)$ for the *local score* of tags $a,b$ at position $i$, so that $P(y\mid x)\propto\exp\sum_is_i(y_{i-1},y_i)$.

## Features

Feature functions are usually 0/1 indicators produced from *templates*: each template, filled with every observed combination in the training data, creates many features.

::: {#exm-crf-features .example name="Features for a POS tagger and an NER system"}

For the sentence "Janet will back the bill" with tags PROPN AUX VERB DET NOUN, at position $i=3$ ($x_3=$ back) the templates $\langle y_i,x_i\rangle$, $\langle y_i,y_{i-1}\rangle$ and $\langle y_i,x_{i-1},x_{i+2}\rangle$ generate the features that are 1 here:

- $y_i=\text{VERB}$ and $x_i=\text{back}$,
- $y_i=\text{VERB}$ and $y_{i-1}=\text{AUX}$,
- $y_i=\text{VERB}$ and $x_{i-1}=\text{will}$ and $x_{i+2}=\text{bill}$.

Features for unknown words use the spelling: prefixes and suffixes of length at most 2 to 4 (*-ed* suggests a past tense), the *word shape* (upper-case letters become X, lower-case x, digits d, punctuation kept, so *DC10-30* becomes XXdd-dd and its short form Xd-d), and capitalisation. NER systems add the part-of-speech tags of the word and its neighbours and *gazetteer* features, indicators that the word appears in a list of place names or organisations. Rare features (count below about 5) are usually dropped.

:::

Note that the weight of a feature such as "$y_i=\text{VERB}$ and $x_i=\text{back}$" is learned once; the global feature $F_k$ counts how many positions of the sentence it fires at.

::: {#fig-linear-chain-crf-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {1,2,3,4} {
  \node[vertex] (y\i) at (\i*1.8,1.5) {$y_{\i}$};
}
\node[vertex] (y0) at (0,1.5) {$y_0$};
\draw (y0) -- (y1) -- (y2) -- (y3) -- (y4);
\draw[cell frame] (-0.2,-0.6) rectangle (7.4,0); \node[lab] at (3.6,-0.3) {whole input $x$};
\foreach \i in {1,2,3,4} { \draw[faint] (y\i) -- (\i*1.8,0.0); }
\end{tikzpicture}
\end{center}
```

A linear-chain CRF: each local score looks at two neighbouring tags and the whole input

:::

## Relation to the HMM

::: {#prp-hmm-is-crf .proposition name="An HMM tagger is a special CRF" uses="def-hmm-tagger"}

Let an HMM tagger have transition probabilities $P(t\mid t')$ and emission probabilities $P(w\mid t)$. Take one indicator feature $f_{t',t}=\mathbf 1\{y_{i-1}=t',y_i=t\}$ for every tag pair, with weight $\log P(t\mid t')$, and one indicator feature $g_{t,w}=\mathbf 1\{y_i=t,x_i=w\}$ for every tag-word pair, with weight $\log P(w\mid t)$. The resulting linear-chain CRF has $P_{\mathrm{CRF}}(y\mid x)=P_{\mathrm{HMM}}(y\mid x)$ and $Z(x)=P_{\mathrm{HMM}}(x)$.

:::

::: {.proof}

1. With these weights, $\sum_kw_kF_k(x,y)=\sum_{i=1}^n\big[\log P(y_i\mid y_{i-1})+\log P(x_i\mid y_i)\big]=\log P_{\mathrm{HMM}}(x,y)$.

2. Hence $\exp(\sum_kw_kF_k)=P_{\mathrm{HMM}}(x,y)$ and $Z(x)=\sum_{y'}P_{\mathrm{HMM}}(x,y')=P_{\mathrm{HMM}}(x)$.

3. Dividing, $P_{\mathrm{CRF}}(y\mid x)=P_{\mathrm{HMM}}(x,y)/P_{\mathrm{HMM}}(x)=P_{\mathrm{HMM}}(y\mid x)$. $\square$

:::

So a CRF can do everything an HMM does; it additionally allows overlapping features of the whole input, for example a word's suffix, its spelling and the following word at the same time, without having to say how they are generated. The price is training: the weights have no closed form and must be fitted by gradient ascent (@thm-crf-gradient).

::: {#rmk-neural-crf .remark name="Neural taggers"}

Modern taggers replace the hand-made features by a neural encoder (a bidirectional LSTM or a pretrained transformer such as BERT) that produces for each position a vector of scores over the tags. A tagger may simply pick the best tag at each position, or place a CRF layer on top: the encoder supplies the unary scores $s_i(y_i)$, the transition scores $s(y_{i-1},y_i)$ are learned weights, and training and decoding are exactly those of the next note. The transition scores help most for tagsets with hard constraints such as BIO (@def-bio-tagging), where I-PER should not follow O.

:::
