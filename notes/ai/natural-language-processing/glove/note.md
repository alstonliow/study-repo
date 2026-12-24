---
title: "GloVe"
sources: [cs224n-2]
requires: [ai/natural-language-processing/word2vec]
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N, Lecture Notes Part II (GloVe), in our own wording; the weighting function is the one of the GloVe paper (Pennington, Socher, Manning, 2014), which the notes do not specify; the numeric example is computed in Python. -->
<!-- Added 2026-12-25 (learning path, AI stage 5): the weight and biases in the definition, gradients and training loop, after the GloVe paper, in our own wording. -->

Count-based methods use global statistics but give a poorly structured space; skip-gram (@def-skip-gram) learns good structure but visits the corpus one window at a time and ignores that the same pair occurs many times. *GloVe* (global vectors) fits vectors directly to the co-occurrence counts $X_{ij}$ of @def-co-occurrence-matrix.

Write $X_i=\sum_kX_{ik}$ and $P_{ij}=X_{ij}/X_i$ for the probability that $j$ appears in the context of $i$.

::: {#prp-skip-gram-global-loss .proposition name="Skip-gram loss in terms of counts"}

Summed over the whole corpus, the naive-softmax loss of @def-skip-gram equals
$$
J=-\sum_{i\in V}\sum_{j\in V}X_{ij}\log Q_{ij},\qquad Q_{ij}=\frac{\exp(\mathbf{u}_j^\top\mathbf{v}_i)}{\sum_{w}\exp(\mathbf{u}_w^\top\mathbf{v}_i)}.
$$

:::

::: {.proof}

1. The corpus-wide loss is $-\sum\log Q_{ij}$ over all (centre, context) occurrences.

2. Occurrences of the same ordered pair $(i,j)$ contribute the same term $-\log Q_{ij}$, and there are $X_{ij}$ of them. Grouping them gives the formula.

:::

The normaliser inside $Q_{ij}$ is the expensive part. GloVe removes it, then adds two refinements.

::: {#def-glove .definition name="GloVe objective"}

1. Use unnormalised distributions $\hat P_{ij}=X_{ij}$ and $\hat Q_{ij}=\exp(\mathbf{u}_j^\top\mathbf{v}_i)$ and a weighted squared error, $\sum_{i,j}X_i(\hat P_{ij}-\hat Q_{ij})^2$.
2. Because the counts $X_{ij}$ can be huge, compare logarithms instead: $\sum_{i,j}X_i(\mathbf{u}_j^\top\mathbf{v}_i-\log X_{ij})^2$.
3. Replace the weight $X_i$ by a weight $f(X_{ij})$ of the pair, with $x_{\max}=100$ and $\alpha=3/4$:
$$
f(x)=\min\bigl((x/x_{\max})^{\alpha},\,1\bigr).
$$
4. Add a bias $b_i$ for each word $i$ and $\tilde b_j$ for each context word $j$.

The *GloVe objective* is
$$
\hat J=\sum_{i,j:\,X_{ij}>0}f(X_{ij})\bigl(\mathbf{u}_j^\top\mathbf{v}_i+b_i+\tilde b_j-\log X_{ij}\bigr)^2
$$
(a zero count has no logarithm, and $f(0)=0$).

:::

Rare pairs are noisy, so $f$ gives them small weights ($f(1)\approx0.03$, $f(10)\approx0.18$); very frequent pairs are capped at $1$ so that *the* and *of* do not dominate.

::: {#exm-glove-1 .example name="One term of the objective"}

Suppose $X_{ij}=20$, both biases are $0$ and the current vectors give $\mathbf{u}_j^\top\mathbf{v}_i=2.0$. Then $f(20)=0.2^{0.75}\approx0.299$, $\log20\approx2.996$, and the term is $0.299\cdot(2.0-2.996)^2\approx0.297$. The loss is small because the dot product is close to the log count; moving $\mathbf{u}_j^\top\mathbf{v}_i$ up to $2.996$ removes it.

:::

::: {#fig-glove-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (6.4,0) node[lab, right] {$X_{ij}$};
\draw[->] (0,0) -- (0,2.2) node[lab, above] {$f$};
\draw[emph] (0,0) -- (0.06,0.063) -- (0.3,0.211) -- (0.6,0.356) -- (1.2,0.598) -- (2.4,1.006) -- (4.2,1.53) -- (6,2.0) -- (6.4,2.0);
\node[tick, below] at (6,0) {$x_{\max}$};
\draw[faint] (6,0) -- (6,2.0);
\node[tick, left] at (0,2.0) {$1$};
\end{tikzpicture}
\end{center}
```

The weight $f$ rises steeply from $0$ for small counts and stays at $1$ from $x_{\max}=100$ on

:::

::: {#prp-glove-gradients .proposition name="Gradients of one GloVe term"}

Let $e=\mathbf{u}_j^\top\mathbf{v}_i+b_i+\tilde b_j-\log X_{ij}$, so that the term of the pair is $f(X_{ij})\,e^2$, and put $g=2f(X_{ij})\,e$. Then
$$
\frac{\partial}{\partial\mathbf{v}_i}=g\,\mathbf{u}_j,\quad
\frac{\partial}{\partial\mathbf{u}_j}=g\,\mathbf{v}_i,\quad
\frac{\partial}{\partial b_i}=\frac{\partial}{\partial\tilde b_j}=g.
$$

:::

::: {.proof}

1. $f(X_{ij})$ does not depend on the parameters, so the derivative of the term is $g$ times the derivative of $e$.

2. $e$ is linear in each parameter, with derivative $\mathbf{u}_j$ in $\mathbf{v}_i$, $\mathbf{v}_i$ in $\mathbf{u}_j$, and $1$ in each bias.

:::

To train, collect the triples $(i,j,X_{ij})$ with $X_{ij}>0$ once. Start all vectors small and random and all biases at $0$. In each epoch visit the triples in a new random order; for each one compute $g$, then change $\mathbf{v}_i,\mathbf{u}_j,b_i,\tilde b_j$ by $-\eta$ times their gradients, all taken at the old values. The paper uses AdaGrad, a rule with a separate step size for every parameter; a plain constant $\eta$ is enough to try the method. The final vector of word $w$ is $\mathbf{v}_w+\mathbf{u}_w$. A step in numbers is in @exm-glove-step.

GloVe and skip-gram optimise related quantities: both make $\mathbf{u}_j^\top\mathbf{v}_i$ track a function of the co-occurrence statistics, skip-gram through a normalised softmax over local windows, GloVe through a least squares fit of the log counts. The cost of one epoch is proportional to the number of nonzero entries of $X$, not to the corpus length. The original GloVe paper reports that, at equal corpus, vocabulary, window and training time, it beats word2vec on the word analogy task (@sec-ai-natural-language-processing-evaluating-word-vectors).
