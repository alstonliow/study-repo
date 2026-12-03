---
title: "Speculative Sampling"
sources: [cs336-10]
requires: [ai/llm-systems/inference-prefill-and-generation, ai/bayesian-networks/rejection-sampling]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS336 (Spring 2025), Lecture 10 (speculative sampling: drafting with a cheap model and verifying in parallel; proof by example for two tokens), in our own wording; the general proof, the expected-length formula and the numerical example are our own. -->

Checking is cheaper than generating: a model can score $k$ given tokens in one parallel pass, like prefill, whereas generating them takes $k$ sequential memory-bound steps. Speculative sampling uses this to produce samples of the large *target* model $q$ faster, with the help of a cheap *draft* model $p$.

::: {#def-speculative-sampling .definition name="Speculative sampling"}

At a position, with next-token distributions $p$ (draft) and $q$ (target) over the vocabulary:

1. Sample $x\sim p$.
2. Accept $x$ with probability $\min\bigl(1,\,q(x)/p(x)\bigr)$.
3. If $x$ is rejected, sample the token from the *residual* distribution $r(y)=\max\bigl(q(y)-p(y),0\bigr)\big/\sum_{z}\max\bigl(q(z)-p(z),0\bigr)$ instead.

In practice the draft model proposes $k$ tokens in a row, the target model computes $q$ at all $k$ positions in one pass, and the tokens are checked from left to right; at the first rejection the residual token is sampled and the rest is discarded. If all $k$ are accepted, one more token is sampled from $q$ at the end, so every pass yields at least one token.

:::

::: {#thm-speculative-exact .theorem name="Speculative sampling is exact"}

The token produced by steps 1 to 3 has distribution exactly $q$.

:::

::: {.proof}

1. Let $\alpha(x)=\min(1,q(x)/p(x))$. The probability that $x$ is proposed and accepted is $p(x)\alpha(x)=\min(p(x),q(x))$.

2. The probability of rejection is $\rho=1-\sum_z\min(p(z),q(z))=\sum_z\max(q(z)-p(z),0)$, because $q$ and $p$ both sum to $1$.

3. The residual distribution has the form $r(y)=\max(q(y)-p(y),0)/\rho$, so the probability of producing $y$ through a rejection is $\rho\,r(y)=\max(q(y)-p(y),0)$.

4. Adding the two ways of producing $y$: $\min(p(y),q(y))+\max(q(y)-p(y),0)=q(y)$, since if $q(y)\le p(y)$ the sum is $q(y)+0$ and otherwise it is $p(y)+q(y)-p(y)$.

:::

::: {#prp-speculative-speed .proposition name="Expected tokens per target pass"}

If every draft token is accepted independently with the same probability $\alpha=\sum_x\min(p(x),q(x))=1-\mathrm{TV}(p,q)$, then with $k$ drafted tokens one target pass yields in expectation
$$
\frac{1-\alpha^{k+1}}{1-\alpha}=1+\alpha+\dots+\alpha^{k}
$$
tokens.

:::

::: {.proof}

1. The number $J$ of accepted draft tokens is at least $j$ exactly when the first $j$ are accepted, which has probability $\alpha^j$, for $j\le k$.

2. The pass yields $J+1$ tokens: the accepted ones and one token from the residual or from the target at the end.

3. Hence $\mathbb E[J+1]=1+\sum_{j=1}^{k}\Pr[J\ge j]=1+\sum_{j=1}^k\alpha^j$.

:::

::: {#exm-speculative-numbers .example name="Three tokens"}

Let $q=(0.5,0.3,0.2)$ and $p=(0.2,0.5,0.3)$. Then $\alpha=0.2+0.3+0.2=0.7$ and the rejection probability is $\rho=0.3$. The residual is $\max(q-p,0)=(0.3,0,0)$, normalised $(1,0,0)$. The probability of producing the first token is $0.2+0.3\cdot1=0.5=q(1)$, of the second $0.3=q(2)$ and of the third $0.2=q(3)$, as @thm-speculative-exact says. With $k=4$ the expected number of tokens per target pass is $1+0.7+0.49+0.343+0.24=2.77$.

:::

The draft model is typically a smaller model of the same family (for instance $8$B drafting for $70$B), ideally distilled from the target; the closer $p$ is to $q$, the larger $\alpha$. Variants let the draft model emit several tokens at once or use the target's hidden features.

::: {#fig-speculative-sampling-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (d1) at (0,0) {draft $x_1$};
\node[box] (d2) at (2.4,0) {draft $x_2$};
\node[box] (d3) at (4.8,0) {draft $x_3$};
\draw[map] (d1) -- (d2); \draw[map] (d2) -- (d3);
\node[hl box] (t) at (10.6,0) {target: one pass over $x_1,x_2,x_3$};
\draw[map] (d3) -- (t);
\node[lab] at (5.0,-1.0) {accept $x_1$, accept $x_2$, reject $x_3$: resample $x_3'\sim r$};
\end{tikzpicture}
\end{center}
```

One round of speculative sampling with three drafted tokens: the target checks them all in one pass, the first rejection is replaced by a sample from the residual distribution and the later draft tokens are dropped

:::
