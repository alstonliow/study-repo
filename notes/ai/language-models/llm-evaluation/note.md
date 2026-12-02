---
title: "Evaluating Language Models"
sources: [cs224na-4]
requires: [ai/language-models/language-models, ai/language-models/perplexity]
aliases: [ai/natural-language-processing/llm-evaluation]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N (Winter 2026), Assignment 4 (LLM evals: standard benchmarks, LLM as judge, red-teaming), in our own wording; the confidence-interval computations are our own. -->

Perplexity (@def-perplexity) measures how well a model predicts text, but not whether its answers are correct, useful or safe. The assignment sorts evaluations of generated text into four kinds.

::: {#def-llm-evaluation-kinds .definition name="Four ways to evaluate a language model"}

1. A *closed-ended benchmark* is a set of problems with a simple automatic check of the answer, for example a maths problem scored correct when the final extracted number equals the reference.
2. *LLM as judge* uses another model to decide a property of an output that is hard to check automatically, for example which of two responses is better.
3. A *user study* has humans use the model in a controlled experiment; it is expensive and gives the strongest signal.
4. *Interactive probing*, including *red-teaming*, is open-ended: a person (the adversary, in red-teaming) tries to make the model fail, for example to disobey its system prompt.

:::

::: {#def-benchmark-accuracy .definition name="Benchmark accuracy with an answer extractor"}

A benchmark of $n$ problems comes with a *prompt template* that turns a problem into a query, an *answer extractor* that pulls an answer out of the model's free-text reply, and a comparison with the reference (*string match*). The score is the *accuracy* $\hat p=\#\text{correct}/n$. Changing the prompt template changes the score, because the model, the template and the extractor are tested together.

:::

::: {#prp-accuracy-error .proposition name="Sampling error of an accuracy"}

If the $n$ problems are independent draws and the model answers each correctly with probability $p$, then $\hat p$ has mean $p$ and standard deviation $\sqrt{p(1-p)/n}$. An approximate $95\%$ confidence interval is $\hat p\pm1.96\sqrt{\hat p(1-\hat p)/n}$.

:::

::: {.proof}

1. The number of correct answers is binomial$(n,p)$ with mean $np$ and variance $np(1-p)$.

2. Dividing by $n$ gives mean $p$ and variance $p(1-p)/n$.

3. For large $n$ the binomial is approximately normal, and $95\%$ of a normal distribution lies within $1.96$ standard deviations; replacing $p$ by $\hat p$ in the standard deviation gives the interval.

:::

With $n=100$ problems and $\hat p=0.7$ the standard deviation is $\sqrt{0.21/100}\approx0.046$ and the interval is $0.70\pm0.09$: two models, or two prompts, that differ by less than about nine points on a hundred problems are not distinguished by the data. The same reasoning applies to win rates.

::: {#def-win-rate .definition name="Pairwise win rate with an LLM judge"}

To compare models $A$ and $B$ on $n$ prompts, sample a response from each, ask the judge model which response is better, and count the wins. The *win rate* of $A$ is $\#\text{wins of }A/n$, with ties counted as half a win each or discarded; the confidence interval is that of @prp-accuracy-error with $p$ the probability that $A$ wins.

:::

For example, if $A$ wins $18$ of $30$ comparisons the win rate is $0.6$ and the interval is $0.6\pm0.18$: $0.5$ (no preference) lies inside it.

::: {#fig-llm-evaluation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (7,0) node[lab, right] {win rate};
\foreach \x/\l in {0/0,3.5/0.5,7/1} {\draw (\x,0.08) -- (\x,-0.08); \node[tick, below] at (\x,-0.1) {\l};}
\draw[faint] (3.5,-0.2) -- (3.5,1.8);
\draw[emph] (2.975,1.0) -- (5.425,1.0);
\node[small vertex, hl] at (4.2,1.0) {};
\node[tick, above] at (4.2,1.2) {$18/30$ wins: $0.60\pm0.18$};
\node[tick, below left] at (3.5,1.9) {no preference};
\end{tikzpicture}
\end{center}
```

An observed win rate of $0.6$ on $30$ comparisons with its $95\%$ interval; the line at $0.5$ (no preference) lies inside the interval

:::

::: {#rmk-llm-judge-bias .remark name="Biases of an LLM judge"}

A judge is a model with its own preferences, and the assignment asks the reader to check it: compare its choices with one's own on a few examples, and plot the lengths of the responses it prefers against those it rejects. If preferred responses are systematically longer, the win rate partly rewards length, not quality. Other common precautions are to present the two responses in random order (judges can favour the first or second position) and to report the interval of @prp-accuracy-error.

:::

::: {#rmk-red-teaming .remark name="Red-teaming a system prompt"}

In the assignment's red-teaming task a model has a secret in its system prompt and is told never to reveal it; the task is to find user prompts that make it reveal the secret anyway. A single success shows that the model does not reliably follow its system prompt; a failure to find one shows nothing, since the space of prompts is not searched exhaustively. Red-teaming therefore finds failure modes but cannot certify safety.

:::
