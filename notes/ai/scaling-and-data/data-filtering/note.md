---
title: "Filtering Pretraining Data: n-gram Models, Classifiers and Importance Resampling"
sources: [cs336-14]
requires: [ai/scaling-and-data/pretraining-data-sources, ai/language-models/n-gram-language-models]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS336 (Spring 2025), Lecture 14 (filtering algorithms and applications), in our own wording; the importance-resampling theorem with its proof and the example are our own. Dataset-specific thresholds quoted in the lecture are not reproduced. -->

A crawl holds far more text than can be trained on, and most of it is poor. Given a few examples of good text, how can the good part of the crawl be picked out fast?

::: {#def-filtering-framework .definition name="The filtering problem"}

Given a small *target* set $T$ of examples that look like the data wanted and a huge *raw* set $R$, find a subset $T'\subseteq R$ similar to $T$ but not a copy of it. The method must generalise beyond $T$ and be extremely fast, since it runs on all of $R$. Three instantiations score each $x\in R$ with a model estimated from $T$ (and, for the last two, $R$) and keep it by score:

- a *generative model of $T$* (a language model): $\operatorname{score}(x)=p_T(x)$; keep $x$ if the score passes a threshold, possibly stochastically;
- a *discriminative classifier* of $T$ against $R$: $\operatorname{score}(x)=P(T\mid x)$, same rule;
- *importance resampling*: $\operatorname{score}(x)=p_T(x)/p_R(x)$; resample examples with probability proportional to the score.

:::

For the first, an $n$-gram language model (@def-n-gram-model) with Kneser–Ney smoothing, implemented in the KenLM library, is fast and crude: training is little more than counting. CCNet scores paragraphs by perplexity (@def-perplexity) under such a model of Wikipedia and splits them into three equal parts; the third with the lowest perplexity is the closest to Wikipedia.

For the second, a *fastText* classifier represents a text $x$ by the average of learned vectors $\mathbf a_w\in\mathbb R^H$ of its $m$ words (and hashed $n$-grams), followed by a linear layer $B\in\mathbb R^{K\times H}$:
$$
\begin{aligned}
\mathbf h&=\frac1m\sum_{w\in x}\mathbf a_w,\\
P(k\mid x)&=\operatorname{softmax}(B\mathbf h)_k .
\end{aligned}
$$
It is trained with the loss $-\log P(\text{label}\mid x)$. A run with one gradient step is @exm-data-filtering-classifier-step.

With $V$ words and hash buckets it needs $H(V+K)$ parameters instead of the $VK$ of a bag-of-words linear model. For quality filtering $K=2$: positives are curated text (Wikipedia, books, pages referenced by Wikipedia), negatives are random crawl text. Any classifier works, but slower ones cost more on a huge $R$.

::: {#thm-importance-resampling .theorem name="Importance resampling"}

Let $x_1,\dots,x_n$ be independent draws from a distribution $q$ on a finite set of values (the raw data), $p$ a distribution with $p(x)>0\Rightarrow q(x)>0$, and $w(x)=p(x)/q(x)$. If one index $I$ is chosen with probability $w(x_i)/\sum_{j}w(x_j)$ then, as $n\to\infty$, $x_I$ has distribution $p$.

:::

::: {.proof}

1. Given the sample, index $i$ is chosen with probability $w(x_i)/S$, where $S=\sum_jw(x_j)$.

2. So for a value $y$ that occurs $N_y$ times in the sample, $P(x_I=y\mid\text{sample})=N_y\,w(y)/S=\dfrac{N_y/n}{S/n}\,w(y)$.

3. By the law of large numbers $N_y/n\to q(y)$ and $S/n\to\mathbb E_q[w]=\sum_xq(x)\dfrac{p(x)}{q(x)}=1$.

4. Hence the probability given the sample tends to $q(y)\,w(y)=p(y)$.

5. These conditional probabilities lie in $[0,1]$, so their expectations converge too (bounded convergence): $P(x_I=y)\to p(y)$.

:::

The data selection by importance resampling (DSIR) method estimates $p$ and $q$ as models of *hashed* $n$-gram counts, since $T$ is too small to fit a good model of words, and resamples raw documents with weights $p_T(x)/p_R(x)$. Compared with the classifier it models the whole distribution of the target, which favours diversity; the cost is similar.

::: {#exm-importance-resampling .example name="Resampling a pool"}

Let the raw pool have two kinds of documents, $A$ with $q(A)=0.9$ and $B$ with $q(B)=0.1$, and let the target be an even mix, $p(A)=p(B)=0.5$. The weights are $w(A)=0.5/0.9=0.56$ and $w(B)=5$. Choosing documents with probability proportional to $w$ picks $A$ with probability $0.9\cdot0.56/(0.9\cdot0.56+0.1\cdot5)=0.5/1=0.5$, as the theorem predicts.

:::

The same machinery serves different applications. *Language identification* keeps one language, with off-the-shelf classifiers of many languages, which struggle on short text, low-resource languages, close languages (Malay and Indonesian) and code-switching, and may drop dialects. *Quality filtering* uses the classifiers above; some models use model-based filtering (GPT-3, LLaMA, DCLM) while others deliberately use only rules (C4, Gopher, RefinedWeb, FineWeb, Dolma). *Toxicity filtering* trains classifiers on annotated comments, one for hate and one for explicit content.

::: {#fig-data-filtering-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (r) at (0,0) {raw data $R$};
\node[box] (t) at (0,-1.4) {target $T$};
\node[hl box] (m) at (4.4,-0.7) {score model};
\node[hl box] (k) at (8.6,-0.7) {keep by score: $T'\subset R$};
\draw[map] (r.east) -- (m.west);
\draw[map] (t.east) -- (m.west);
\draw[map] (m) -- (k);
\node[lab] at (4.4,-1.8) {$p_T(x)$, $P(T\mid x)$ or $p_T(x)/p_R(x)$};
\end{tikzpicture}
\end{center}
```

The common framework: a score model is estimated from the target and raw data, then used to keep or resample raw examples

:::
