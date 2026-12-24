---
title: "Greedy Decoding and Beam Search"
sources: [res-slp3-beam-search]
requires: [ai/sequence-models/encoder-decoder]
status: draft
---

<!-- Added 2026-12-02 from Jurafsky and Martin, SLP3 (Aug 2026 draft), section 13.4 (greedy decoding, search tree, beam search, length normalization), in our own wording. The three-token example and its numbers, and the cost proposition with its proof, are our own. -->

<!-- Repaired 2026-12-25 (learning path, AI stage 5): pseudocode with tie rule, end symbol, maximum length and length normalisation; the remark written as prose; the program's choices are our own. -->

A trained sequence-to-sequence model (@def-seq2seq) gives $P(y\mid\mathbf{x})$ for every output $y$ (@prp-seq2seq-factorization), but the translation we want is the output with the highest probability. *Decoding* is the search for it.

::: {#def-greedy-decoding .definition name="Greedy decoding"}

*Greedy decoding* generates the output one token at a time, choosing at each step the most probable next token given the prefix and the input:

$$
\hat y_i=\operatorname*{arg\,max}_{w\in V}P(w\mid\hat y_{<i},\mathbf{x}),
$$

where $V$ is the vocabulary, until the end-of-sequence token is chosen.

:::

A token that looks best now can force poor continuations later, so greedy decoding need not find the most probable output; checking all outputs of length up to $T$ would need $|V|^T$ probability computations, which is far too many.

::: {#exm-greedy-fails .example name="Greedy decoding misses the best output"}

Let $V=\{\text{yes},\text{ok},\text{EOS}\}$ with these probabilities. First token: $P(\text{yes})=0.5$, $P(\text{ok})=0.4$, $P(\text{EOS})=0.1$. After *yes*: ok $0.3$, yes $0.4$, EOS $0.3$. After *ok*: ok $0.7$, yes $0.2$, EOS $0.1$. After any two-token prefix of yes and ok, EOS has probability $1$.

Greedy takes *yes* ($0.5$), then *yes* ($0.4$), then EOS, with probability $0.5\cdot 0.4\cdot 1=0.20$. The output *ok ok* EOS has probability $0.4\cdot 0.7\cdot 1=0.28$, which is larger.

:::

Beam search keeps several prefixes instead of one.

::: {#def-beam-decoding .definition name="Beam search for decoding"}

*Beam search* with *beam width* $k$ keeps the $k$ best partial outputs, the *hypotheses*, with their scores

$$
\operatorname{score}(y_{\le i})=\log P(y_{\le i}\mid\mathbf{x})=\sum_{t=1}^{i}\log P(y_t\mid y_{<t},\mathbf{x}).
$$

At every step:

1. Extend each hypothesis by every token $w\in V$; its score grows by $\log P(w\mid\cdot)$.
2. Keep the $k$ candidates of highest score as the new hypotheses.
3. A hypothesis ending in EOS is complete: remove it from the beam, set it aside, and reduce $k$ by one.

The search stops when $k$ reaches $0$ or at a maximum length $T$; among the completed hypotheses it returns the best.

:::

The probability of an output is a product of factors at most $1$, so longer outputs tend to have lower probability. The raw score therefore favours short outputs, even the empty one. *Length normalisation* compares completed hypotheses by $\frac1t\log P(y\mid\mathbf{x})$ instead, where $t$ counts the tokens including EOS. During the search all hypotheses have the same length, so no correction is needed there.

```{=latex}
\begin{algorithm}
\caption{Beam search with length normalisation}
\begin{algorithmic}
\INPUT model $P(w\mid y,\mathbf{x})$, vocabulary $V$, width $k$, maximum length $T$
\OUTPUT an output $y$
\STATE $B\gets$ the empty hypothesis with score $0$; $D\gets\emptyset$
\FOR{$i=1$ \TO $T$}
    \STATE $C\gets\emptyset$
    \FOR{each $(y,s)$ in $B$, in order, and each $w\in V$, in order}
        \STATE add $(yw,\;s+\log P(w\mid y,\mathbf{x}))$ to $C$
    \ENDFOR
    \STATE $B\gets$ the $k$ highest of $C$, best first; ties keep the order of $C$
    \STATE move the members of $B$ that end in EOS to $D$
    \STATE $k\gets k-$ the number moved
    \IF{$k=0$}
        \STATE \textbf{break}
    \ENDIF
\ENDFOR
\IF{$D$ is empty}
    \STATE $D\gets B$
\ENDIF
\RETURN the $y$ in $D$ with the highest $s/|y|$, the first such
\end{algorithmic}
\end{algorithm}
```

Here $|y|$ is the number of tokens of $y$, EOS included. Hypotheses still unfinished at length $T$ are dropped, unless nothing was completed. The search is the decoding form of beam search for search problems (@def-beam-search). A run in which normalisation changes the answer is in @exm-beam-search-length.

::: {#fig-beam-search-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (s) at (0,0) {start};
\node[hl box] (a) at (2.6,0.9) {yes\\0.50};
\node[hl box] (b) at (2.6,-0.9) {ok\\0.40};
\draw[map] (s) -- (a);
\draw[map] (s) -- (b);
\node[box] (a2) at (6.2,1.5) {yes yes\\0.20};
\node[box] (a1) at (6.2,0.5) {yes ok\\0.15};
\node[hl box] (b1) at (6.2,-0.5) {ok ok\\0.28};
\node[box] (b2) at (6.2,-1.5) {ok yes\\0.08};
\draw[map] (a) -- (a2);
\draw[map] (a) -- (a1);
\draw[map] (b) -- (b1);
\draw[map] (b) -- (b2);
\node[tick] at (2.6,2.0) {step 1: keep both};
\node[tick] at (6.2,2.4) {step 2: keep best two};
\end{tikzpicture}
\end{center}
```

Beam search with $k=2$ on @exm-greedy-fails (EOS continuations left out); after step 2 the beam holds *ok ok* ($0.28$) and *yes yes* ($0.20$), and the next token EOS completes *ok ok*, the best output

:::

::: {#prp-beam-search-cost .proposition name="Cost of beam search"}

Beam search with width $k$ and outputs of length at most $T$ computes at most $kT$ next-token distributions, each costing one decoder step, and compares at most $k|V|$ candidates per step. For $k=1$ it is greedy decoding.

:::

::: {.proof}

1. At each of the at most $T$ steps, each of at most $k$ hypotheses needs one decoder step to give its next-token distribution, so there are at most $kT$ decoder steps in all.
2. Each distribution has $|V|$ entries, so at most $k|V|$ extended candidates are scored and sorted at each step.
3. For $k=1$ the single candidate of highest score is the token of highest probability, which is @def-greedy-decoding.

:::

Beam search is a heuristic: it keeps the best prefixes by probability so far and may discard a prefix that would have led to the best complete output. A larger $k$ searches more at proportionally higher cost; machine translation systems typically use $k$ between $5$ and $10$.

The most probable output is not always the best one. *Minimum Bayes risk decoding* chooses instead, among a set of candidate outputs, the one most similar by an evaluation metric to the other candidates, hoping to minimise expected error rather than maximise probability.
