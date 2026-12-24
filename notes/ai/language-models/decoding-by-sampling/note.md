---
title: "Decoding: Greedy, Temperature, Top-k and Top-p Sampling"
sources: [slp3-7.6]
requires: [ai/language-models/language-models]
status: draft
---

<!-- Added 2026-12-03 from SLP3 (3rd edition draft), section 7.6 (decoding), in our own wording; the limit statement for the temperature, the numerical example and the nesting of the truncation rules are our own. Beam search is in ai/sequence-models/beam-search. -->

A language model (@def-autoregressive-model) returns a distribution over the next token; *decoding* is the rule that turns it into one chosen token, repeated until an end-of-sequence token appears or a maximum length is reached. Choosing the most likely token every time gives dull, repetitive and deterministic text; sampling from the model verbatim lets the many unlikely tokens of the tail, which together carry a lot of mass, produce incoherent text. The three methods below sit between the two.

::: {#def-greedy-and-random-decoding .definition name="Greedy and random decoding"}

Let $u\in\mathbb R^{|V|}$ be the logits at one step and $p=\operatorname{softmax}(u)$ (@def-softmax) the next-token distribution $P(w\mid w_{<t})$.

*Greedy decoding* (@def-greedy-decoding) takes the most probable token, $\hat w_t=\arg\max_{w\in V}p_w$; *random (multinomial) sampling* draws $w_t\sim p$ instead, so the same context can give different texts.

:::

::: {#def-temperature-sampling .definition name="Temperature sampling"}

With a *temperature* $\tau>0$ the logits are divided by $\tau$ before the softmax:
$$
p^{(\tau)}_w=\frac{e^{u_w/\tau}}{\sum_{v\in V}e^{u_v/\tau}},
$$
and the next token is drawn from $p^{(\tau)}$. The case $\tau=1$ is random sampling.

:::

::: {#prp-temperature-limits .proposition name="Temperature interpolates between greedy and uniform"}

Let $u_1>u_2\ge\dots$ be the logits sorted in decreasing order, with $u_1$ strictly largest. Then $p^{(\tau)}_1\to1$ as $\tau\to0^+$, and $p^{(\tau)}_w\to1/|V|$ for every $w$ as $\tau\to\infty$. For $\tau<1$ the ratio $p^{(\tau)}_1/p^{(\tau)}_w$ is larger than at $\tau=1$ for every $w\neq1$.

:::

::: {.proof}

1. For $w\ne1$ divide numerator and denominator by $e^{u_1/\tau}$: $p^{(\tau)}_1=\bigl(1+\sum_{w\neq1}e^{-(u_1-u_w)/\tau}\bigr)^{-1}$.

2. Each exponent $-(u_1-u_w)/\tau$ is negative and tends to $-\infty$ as $\tau\to0^+$, so every term tends to $0$ and $p^{(\tau)}_1\to1$.

3. As $\tau\to\infty$ each $u_w/\tau\to0$, hence $e^{u_w/\tau}\to1$ and $p^{(\tau)}_w\to1/|V|$.

4. For the ratio, $p^{(\tau)}_1/p^{(\tau)}_w=e^{(u_1-u_w)/\tau}$, which is decreasing in $\tau$ because $u_1-u_w>0$.

:::

::: {#def-top-k-top-p .definition name="Top-k and top-p (nucleus) sampling"}

*Top-k sampling* keeps the $k$ most probable tokens, renormalises their probabilities to sum to $1$, and samples from them; $k=1$ is greedy decoding. *Top-p sampling* keeps the smallest set $V^{(p)}$ of most probable tokens whose total mass reaches $p$,
$$
V^{(p)}=\{w_{(1)},\dots,w_{(m)}\},\qquad m=\min\Bigl\{j:\sum_{i\le j}p_{w_{(i)}}\ge p\Bigr\},
$$
where $w_{(1)},w_{(2)},\dots$ sort $V$ by decreasing probability, renormalises over $V^{(p)}$ and samples from it.

:::

A fixed $k$ is too large when the model is confident (the tail gets in) and too small when it is not (plausible tokens are cut); the size of $V^{(p)}$ adapts to the shape of the distribution. The rules combine: typically top-$k$ is applied first as a hard filter and top-$p$ then adapts to the model's confidence, and the temperature can be applied to the logits before either.

::: {#exm-sampling-four-tokens .example name="One step with four tokens"}

Take logits $u=(1.2,\,0.9,\,0.1,\,-0.5)$ for the tokens *all, the, your, that*. At $\tau=1$ the probabilities are $(0.44,0.33,0.15,0.08)$. At $\tau=0.5$ they are $(0.59,0.32,0.07,0.02)$; at $\tau=0.1$ they are $(0.95,0.05,0,0)$; at $\tau=10$ they are $(0.27,0.26,0.24,0.23)$, nearly uniform.

Top-$2$ keeps *all* and *the* and renormalises to $(0.44,0.33)/0.77=(0.57,0.43)$. Top-$p$ with $p=0.8$ keeps the smallest prefix with mass $\ge0.8$: $0.44<0.8$, $0.77<0.8$, $0.92\ge0.8$, so three tokens are kept, and *that* is excluded.

:::

::: {#fig-decoding-by-sampling-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[lab, anchor=east] at (-0.2,0.0) {$\tau=1$};
\draw[hl cell] (0,-0.2) rectangle (4.4,0.2);
\draw[hl cell] (4.4,-0.2) rectangle (7.7,0.2);
\draw[hl cell] (7.7,-0.2) rectangle (9.2,0.2);
\draw[cell frame] (9.2,-0.2) rectangle (10.0,0.2);
\node[lab, anchor=east] at (-0.2,-0.7) {$\tau=0.5$};
\draw[hl cell] (0,-0.9) rectangle (5.9,-0.5);
\draw[hl cell] (5.9,-0.9) rectangle (9.1,-0.5);
\draw[hl cell] (9.1,-0.9) rectangle (9.8,-0.5);
\draw[cell frame] (9.8,-0.9) rectangle (10.0,-0.5);
\node[tick] at (2.2,0.0) {all};
\node[tick] at (6.05,0.0) {the};
\node[tick] at (8.45,0.0) {your};
\node[tick] at (9.6,0.0) {that};
\draw[map] (9.2,0.5) -- (9.2,0.9) node[above, lab] {top-$p$, $p=0.8$: cut here};
\end{tikzpicture}
\end{center}
```

The four token probabilities of @exm-sampling-four-tokens as segments of the unit interval of width $10$, at $\tau=1$ and $\tau=0.5$: lowering the temperature widens the first segment and shrinks the tail. The marker shows where top-$p$ with $p=0.8$ stops at $\tau=1$ (the first three tokens cover $0.92$)

:::
