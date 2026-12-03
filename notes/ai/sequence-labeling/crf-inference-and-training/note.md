---
title: "Inference and Training for CRFs"
sources: [res-slp3-crfs]
requires: [ai/sequence-labeling/linear-chain-crf, ai/temporal-models/viterbi-algorithm]
status: draft
---

<!-- Added 2026-12-03 from Jurafsky and Martin, Speech and Language Processing (3rd ed. draft, Aug 2026), section 18.5.3, in our own wording; the forward recursion, the gradient formula with proofs and the numerical example are our own and were checked by hand. -->

A linear-chain CRF (@def-linear-chain-crf) has three computational tasks: find the best tag sequence, compute the normaliser $Z(x)$, and fit the weights. All three run in time $O(n|\mathcal T|^2)$ per sentence, because the score decomposes along a chain. Write $s_i(a,b)=\sum_kw_kf_k(a,b,x,i)$ for the local scores, $s_1(\langle s\rangle,b)$ for the first position.

## Decoding

::: {#thm-crf-viterbi .theorem name="Viterbi decoding for a CRF" uses="thm-viterbi"}

$\hat y=\arg\max_yP(y\mid x)$ is the maximiser of $\sum_{i=1}^ns_i(y_{i-1},y_i)$, found by
$$v_1(b)=s_1(\langle s\rangle,b),\qquad v_i(b)=\max_{a}\big[v_{i-1}(a)+s_i(a,b)\big],$$
with back pointers, then backtracking from $\arg\max_bv_n(b)$. The cost is $O(n|\mathcal T|^2)$.

:::

::: {.proof}

1. $P(y\mid x)=\exp(\sum_is_i)/Z(x)$ and $Z(x)$ does not depend on $y$. The exponential is increasing, so the maximiser of $P(y\mid x)$ is that of $\sum_is_i(y_{i-1},y_i)$.

2. This is a longest-path problem in a layered graph with one layer of $|\mathcal T|$ nodes per position, edge weights $s_i(a,b)$. The argument of @thm-viterbi applies word for word with sums of scores in place of products of probabilities (the logarithm of the HMM product). $\square$

:::

Compared with HMM decoding (@thm-hmm-tagger-viterbi), the only change is that the log-probabilities $\log P(b\mid a)+\log P(x_i\mid b)$ are replaced by the learned local score $s_i(a,b)$.

## The normaliser and the forward algorithm

::: {#thm-crf-forward .theorem name="Forward algorithm for Z(x)" uses="thm-forward-algorithm"}

Define $\alpha_i(b)=\sum_{y_{1:i-1}}\exp\sum_{j\le i}s_j(y_{j-1},y_j)$ with $y_i=b$, the total weight of all prefixes ending in $b$. Then
$$\alpha_1(b)=\exp s_1(\langle s\rangle,b),\qquad \alpha_i(b)=\sum_a\alpha_{i-1}(a)\,e^{s_i(a,b)},\qquad Z(x)=\sum_b\alpha_n(b),$$
computed in $O(n|\mathcal T|^2)$ time, instead of summing $|\mathcal T|^n$ sequences.

:::

::: {.proof}

1. A prefix of length $i$ ending in $b$ consists of a prefix of length $i-1$ ending in some $a$, followed by the step $a\to b$, which contributes the factor $e^{s_i(a,b)}$.

2. Grouping the sum over prefixes of length $i$ by the last tag $a$ of the shorter prefix gives the recursion.

3. $Z(x)$ is the sum over all full sequences, grouped by their last tag. $\square$

:::

It is the forward algorithm of the HMM with probabilities replaced by exponentiated scores. In practice one works with logarithms and the log-sum-exp.

::: {#exm-crf-forward .example name="Two positions, two tags"}

Tags $\{A,B\}$, $n=2$. Take unary scores $u_1(A)=1,u_1(B)=0,u_2(A)=0,u_2(B)=1$ (added to the local score of the position) and transition scores $t(A,A)=t(B,B)=0$, $t(A,B)=t(B,A)=1$; scores involving the start symbol are $0$. The four sequences score $AA:1$, $AB:3$, $BA:1$, $BB:1$. Forward: $\alpha_1(A)=e$, $\alpha_1(B)=1$, $\alpha_2(A)=e^0(\alpha_1(A)e^0+\alpha_1(B)e^1)=2e\approx5.44$, $\alpha_2(B)=e^1(\alpha_1(A)e^1+\alpha_1(B)e^0)=e^3+e\approx22.80$, so $Z=3e+e^3\approx28.24$, the same as summing the four sequences. The best sequence $AB$ has $P(AB\mid x)=e^3/Z\approx0.711$, and Viterbi finds it with $v_2(B)=\max(1+1+1,\,0+0+1)=3$.

:::

## Training

Training maximises the conditional log-likelihood of the gold tag sequences, with L1 or L2 regularisation as for logistic regression.

::: {#thm-crf-gradient .theorem name="Gradient of the CRF log-likelihood"}

For one training pair $(x,y)$,
$$\frac{\partial}{\partial w_k}\log P(y\mid x)=F_k(x,y)-\mathbb E_{y'\sim P(\cdot\mid x)}\big[F_k(x,y')\big],$$
the observed feature count minus the expected count under the model. The expectation equals
$$\sum_{i=1}^n\sum_{a,b}P(y_{i-1}=a,\,y_i=b\mid x)\,f_k(a,b,x,i),\qquad P(y_{i-1}=a,y_i=b\mid x)=\frac{\alpha_{i-1}(a)\,e^{s_i(a,b)}\,\beta_i(b)}{Z(x)},$$
where $\beta_i(b)$ is the total weight of all suffixes after position $i$ given $y_i=b$, computed by the backward recursion $\beta_n(b)=1$, $\beta_{i}(b)=\sum_{c}e^{s_{i+1}(b,c)}\beta_{i+1}(c)$.

:::

::: {.proof}

1. $\log P(y\mid x)=\sum_kw_kF_k(x,y)-\log Z(x)$. The first term has derivative $F_k(x,y)$.

2. $\dfrac{\partial\log Z}{\partial w_k}=\dfrac1Z\sum_{y'}\exp\big(\sum_jw_jF_j(x,y')\big)F_k(x,y')=\sum_{y'}P(y'\mid x)F_k(x,y')$, the expected count.

3. By linearity $\mathbb E[F_k]=\sum_i\mathbb E[f_k(y_{i-1},y_i,x,i)]$, which only involves the pairwise marginals.

4. The weight of all sequences with $y_{i-1}=a$, $y_i=b$ is the weight of the prefix up to $a$ (that is $\alpha_{i-1}(a)$), times the step $e^{s_i(a,b)}$, times the weight of the suffix after $b$ (that is $\beta_i(b)$), since the exponent splits into three independent sums. Dividing by $Z(x)$ gives the formula. $\square$

:::

The log-likelihood is concave in $w$ (it is a log-sum-exp minus a linear term, as in softmax regression), so gradient methods (stochastic gradient ascent, L-BFGS) reach the global optimum. At the optimum of the unregularised problem the gradient vanishes: for every feature, the model's expected count equals the count observed in the training data.

```{=latex}
\begin{algorithm}
\caption{One CRF training step on a sentence}
\begin{algorithmic}
\INPUT sentence $x$, gold tags $y$, weights $w$
\OUTPUT gradient of the log-likelihood
\STATE compute local scores $s_i(a,b)$
\STATE run the forward algorithm for $\alpha$ and $Z(x)$, the backward algorithm for $\beta$
\STATE compute pairwise marginals $P(y_{i-1}=a,y_i=b\mid x)$
\STATE $\nabla_k\gets F_k(x,y)-\sum_{i,a,b}P(y_{i-1}=a,y_i=b\mid x)f_k(a,b,x,i)$ for all $k$
\end{algorithmic}
\end{algorithm}
```
