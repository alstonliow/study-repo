---
title: "Evaluating Language Models"
sources: [cs224na-4]
requires: [ai/language-models/language-models, ai/language-models/perplexity]
aliases: [ai/natural-language-processing/llm-evaluation]   # old ids (moved)
status: draft
---

<!-- Repaired 2026-12-25 (learning path, AI stage 5): the comparison of two models redone for paired data (standard error of the differences, McNemar's test, bootstrap), Wilson interval, seeds, test-set tuning, the judge prompt; standard statistics, our own wording and numbers; the two remarks written as prose. -->

<!-- Added 2026-11-29 from Stanford CS224N (Winter 2026), Assignment 4 (LLM evals: standard benchmarks, LLM as judge, red-teaming), in our own wording; the confidence-interval computations are our own. -->

Model A answers 70 of 100 questions and model B 75: is B better? Perplexity (@def-perplexity) measures how well a model predicts text, not whether its answers are correct, useful or safe. For that one tests the generated answers, in one of four ways, and reads every score with its uncertainty.

::: {#def-llm-evaluation-kinds .definition name="Four ways to evaluate a language model"}

1. A *closed-ended benchmark* is a set of problems with a simple automatic check of the answer, for example a maths problem scored correct when the final extracted number equals the reference.
2. *LLM as judge* uses another model to decide a property of an output that is hard to check automatically, for example which of two responses is better.
3. A *user study* has humans use the model in a controlled experiment; it is expensive and gives the strongest signal.
4. *Interactive probing*, including *red-teaming*, is open-ended: a person (the adversary, in red-teaming) tries to make the model fail, for example to disobey its system prompt.

:::

::: {#def-benchmark-accuracy .definition name="Benchmark accuracy with an answer extractor"}

A benchmark of $n$ problems comes with a *prompt template* that turns a problem into a query, an *answer extractor* that pulls an answer out of the model's free-text reply, and a comparison with the reference (*string match*). The score is the *accuracy* $\hat p=\#\text{correct}/n$. Changing the prompt template changes the score, because the model, the template and the extractor are tested together. An answer in an unexpected format counts as wrong, so read some failures before blaming the model.

:::

::: {#prp-accuracy-error .proposition name="Sampling error of an accuracy"}

If the $n$ problems are independent draws and the model answers each correctly with probability $p$, then $\hat p$ has mean $p$ and standard deviation $\sqrt{p(1-p)/n}$. An approximate $95\%$ confidence interval is $\hat p\pm1.96\sqrt{\hat p(1-\hat p)/n}$.

:::

::: {.proof}

1. The number of correct answers is binomial$(n,p)$ with mean $np$ and variance $np(1-p)$.

2. Dividing by $n$ gives mean $p$ and variance $p(1-p)/n$.

3. For large $n$ the binomial is approximately normal, and $95\%$ of a normal distribution lies within $1.96$ standard deviations; replacing $p$ by $\hat p$ in the standard deviation gives the interval.

:::

With $n=100$ and $\hat p=0.7$ the standard deviation is $\sqrt{0.21/100}\approx0.046$ and the interval is $0.70\pm0.09$. The formula fails at the ends: for $0$ correct out of $10$ it gives the interval $[0,0]$, as if the matter were certain.

::: {#def-wilson-interval .definition name="Wilson interval"}

With $z=1.96$, the *Wilson interval* contains the values $p$ with $(\hat p-p)^2\le z^2\,p(1-p)/n$, that is
$$
\frac{\hat p+\frac{z^2}{2n}\ \pm\ z\sqrt{\frac{\hat p(1-\hat p)}{n}+\frac{z^2}{4n^2}}}{1+z^2/n}.
$$

:::

For $0$ out of $10$ it is $[0,\,0.28]$ and for $10$ out of $10$ it is $[0.72,\,1]$.

To compare two models, do not check whether their two intervals overlap. If they are scored on two separate sets of problems, the variances add: the $95\%$ half-width of the difference is $1.96\sqrt{2\cdot0.21/100}\approx0.127$, about $13$ points. Usually both answer the *same* problems, and then each problem gives a difference.

::: {#prp-paired-accuracy-difference .proposition name="Paired difference of two accuracies"}

Let $a_i,b_i\in\{0,1\}$ say whether models $A$ and $B$ solve problem $i$, the problems being independent draws, and let $d_i=a_i-b_i$. The mean $\bar d$ is the difference of the accuracies, and its standard error is estimated by
$$
\mathrm{SE}=\frac{s_d}{\sqrt n},\qquad s_d^2=\frac1{n-1}\sum_{i=1}^{n}(d_i-\bar d)^2.
$$

:::

::: {.proof}

1. $\bar d=\frac1n\sum a_i-\frac1n\sum b_i$.
2. The $d_i$ are independent with a common variance $\operatorname{Var}(d)$, so $\operatorname{Var}(\bar d)=\operatorname{Var}(d)/n$.
3. $s_d^2$ estimates $\operatorname{Var}(d)$ without bias.

:::

The interval is $\bar d\pm1.96\,\mathrm{SE}$. Suppose $B$ alone solves $8$ of the $100$ problems, $A$ alone $1$, and they agree on the rest. With $d_i=b_i-a_i$, $\bar d=0.07$ and the interval is $0.07\pm0.057$: it excludes $0$, although $70$ and $77$ correct look close. The shared hard and easy problems cancel in $d_i$.

::: {#def-mcnemar-test .definition name="McNemar's test"}

Count the $n_{10}$ problems solved only by $A$ and the $n_{01}$ solved only by $B$. If the models were equally good, each of these $n_{10}+n_{01}$ problems would fall to either side with probability $\frac12$. The *p-value* of the exact *McNemar test* is the probability, under this assumption, of a split at least as uneven as the observed one, in either direction.

:::

For the split $1$ against $8$ it is $2\bigl(\binom90+\binom91\bigr)/2^9\approx0.039$, below the customary $0.05$. For small counts trust this exact test over the normal interval. For scores that are not $0$ or $1$, or not an average over problems, use the paired bootstrap test (@sec-ai-sequence-models-machine-translation).

The interval covers only the choice of problems. Sampling answers at a temperature above $0$, or training again with another random seed, also moves the score: run several seeds and report their spread. Choose prompts, checkpoints and settings on other problems than the test set, or the reported score is too high.

::: {#def-win-rate .definition name="Pairwise win rate with an LLM judge"}

To compare models $A$ and $B$ on $n$ prompts, sample a response from each, ask the judge model which response is better, and count the wins. The *win rate* of $A$ is $\#\text{wins of }A/n$, with ties counted as half a win each or discarded; the interval of @prp-accuracy-error applies, with $p$ the probability that $A$ wins.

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

The judge gets the question and both answers and must end with a verdict in a fixed form, such as one letter, which the program reads; count the replies it cannot read. A judge is a model with its own preferences. Show the two answers in random order, since judges can favour the first or the second position. Compare its choices with your own on some examples, and compare the lengths of the answers it prefers with those it rejects: if the preferred ones are systematically longer, the win rate partly rewards length.

*Red-teaming* a system prompt means, for instance, giving a model a secret, telling it never to reveal it, and searching for user messages that make it do so. One success shows that the model does not reliably follow its system prompt. Failing to find one shows little, since only a few of all possible messages were tried: red-teaming finds failures but cannot certify safety.
