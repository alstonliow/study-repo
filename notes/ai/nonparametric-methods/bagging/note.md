---
title: "Bagging"
sources: [res-esl-bagging]
requires: [ai/nonparametric-methods/decision-trees, ai/machine-learning/bias-variance-tradeoff, math/statistics/interval-estimation/bootstrap]
status: draft
---

<!-- Added 2026-12-02 from Hastie, Tibshirani and Friedman, The Elements of Statistical Learning (2nd ed.), section 8.7 (bootstrap aggregation, voting versus averaged probabilities) and the variance of correlated averages from section 15.2, in our own wording. Out-of-bag samples are used in section 15.3.1 of the same book; the survival probability is our own derivation. Averaging of ensembles with squared loss is @prp-ensemble-squared-error. -->

A decision tree (@def-decision-tree-learning) changes a great deal when the training set changes a little: it has a low bias but a high variance (@def-bias-variance-setting). Averaging many noisy predictors with the same expected value keeps that value and lowers the noise. If we had many training sets we could fit one tree to each and average. We have one, and the bootstrap (@def-empirical-distribution) supplies the others.

::: {#def-bagging .definition name="Bagging (bootstrap aggregation)"}

Given a training set $S$ of $N$ examples and a learning algorithm that returns a predictor $\hat f_Z$ from a data set $Z$, *bagging* draws $B$ bootstrap samples $Z^{*1},\dots,Z^{*B}$ (each $N$ examples drawn from $S$ with replacement), fits $\hat f^{*b}=\hat f_{Z^{*b}}$ to each, and predicts

- for regression, by the average $\hat f_{\text{bag}}(\mathbf x)=\dfrac1B\sum_{b=1}^B\hat f^{*b}(\mathbf x)$;
- for classification, by the *vote* $\hat G_{\text{bag}}(\mathbf x)=\operatorname{arg\,max}_k\sum_{b}\mathbf 1\{\hat G^{*b}(\mathbf x)=k\}$, the class most of the $B$ classifiers predict.

:::

```{=latex}
\begin{algorithm}
\caption{Bagging}
\begin{algorithmic}
\INPUT Training set $S$ of size $N$, learning algorithm, number of samples $B$
\FOR{$b=1,\dots,B$}
    \STATE draw $Z^{*b}$: $N$ examples from $S$ with replacement
    \STATE fit $\hat f^{*b}$ to $Z^{*b}$
\ENDFOR
\RETURN the average (regression) or the majority vote (classification) of $\hat f^{*1},\dots,\hat f^{*B}$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-bagging-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (s) at (0,0) {training set $S$};
\node[box] (z1) at (3.2,1.3) {$Z^{*1}$};
\node[box] (z2) at (3.2,0) {$Z^{*2}$};
\node[box] (zb) at (3.2,-1.3) {$Z^{*B}$};
\node[box] (f1) at (5.6,1.3) {$\hat f^{*1}$};
\node[box] (f2) at (5.6,0) {$\hat f^{*2}$};
\node[box] (fb) at (5.6,-1.3) {$\hat f^{*B}$};
\node[hl box] (a) at (8.4,0) {average or vote};
\draw[map] (s) -- (z1);
\draw[map] (s) -- (z2);
\draw[map] (s) -- (zb);
\draw[map] (z1) -- (f1);
\draw[map] (z2) -- (f2);
\draw[map] (zb) -- (fb);
\draw[map] (f1) -- (a);
\draw[map] (f2) -- (a);
\draw[map] (fb) -- (a);
\node[tick] at (5.6,-0.65) {$\vdots$};
\end{tikzpicture}
\end{center}
```

Bagging: bootstrap samples of one training set, one model per sample, and their combination

:::

As $B\to\infty$ the bagged estimate tends to the expectation of $\hat f^*$ over bootstrap samples. It differs from the single fit $\hat f$ only when the algorithm is a nonlinear or adaptive function of the data: for a linear smoother with fixed inputs, the average of the fits to resamples is close to the fit itself, so bagging brings nothing, whereas trees, which split on whichever variable looks best, vary a lot from sample to sample and gain most.

::: {#prp-correlated-average-variance .proposition name="Variance of an average of correlated predictions"}

Let $T_1,\dots,T_B$ be identically distributed random variables with variance $\sigma^2$ and pairwise correlation $\rho$. Then $E[\bar T]=E[T_1]$ for $\bar T=\frac1B\sum_bT_b$, and
$$
\operatorname{Var}(\bar T)=\rho\,\sigma^2+\frac{1-\rho}{B}\,\sigma^2 .
$$

:::

::: {.proof}

1. By linearity, $E[\bar T]=\frac1B\sum_bE[T_b]=E[T_1]$.

2. Expand the variance of the sum: $\operatorname{Var}\bigl(\sum_bT_b\bigr)=\sum_b\operatorname{Var}(T_b)+\sum_{b\ne b'}\operatorname{Cov}(T_b,T_{b'})=B\sigma^2+B(B-1)\rho\sigma^2$.

3. Divide by $B^2$: $\operatorname{Var}(\bar T)=\frac{\sigma^2}{B}+\frac{B-1}{B}\rho\sigma^2=\rho\sigma^2+\frac{1-\rho}{B}\sigma^2$.

:::

Bootstrap trees are identically distributed, so by the proposition bagging leaves the bias of one bootstrap tree unchanged and removes the second term of the variance as $B$ grows; the first term, $\rho\sigma^2$, remains, so the correlation between the trees limits what averaging can do. (Reducing it is the aim of random forests, @def-random-forest.) A bootstrap tree is fitted to a sample with only about two thirds of the distinct training points, so its bias is a little larger than that of a tree fitted to all of $S$, and bagging can in rare cases make a stable classifier slightly worse.

::: {#rmk-bagging-votes .remark name="Votes are not probabilities"}

The vote shares $p_k(\mathbf x)=\frac1B\#\{b:\hat G^{*b}(\mathbf x)=k\}$ should not be read as class probabilities. If the true probability of class $1$ at $\mathbf x$ is $0.75$ and every bootstrap classifier predicts $1$ there, then $p_1(\mathbf x)=1$. When the classifier has an underlying probability estimate (for a tree, the class proportions in the leaf), averaging these estimates instead of the votes gives better probabilities and a lower-variance classifier, especially for small $B$.

:::

::: {#prp-bootstrap-omit .proposition name="Out-of-bag samples"}

An example of $S$ is missing from a given bootstrap sample of size $N$ with probability $(1-\tfrac1N)^N$, which tends to $e^{-1}\approx0.368$ as $N\to\infty$.

:::

::: {.proof}

1. Each of the $N$ draws picks a given example with probability $1/N$, so it misses it with probability $1-1/N$.

2. The draws are independent, so all $N$ miss it with probability $(1-1/N)^N$.

3. The limit is $e^{-1}$, since $(1-x/N)^N\to e^{-x}$.

:::

So each bootstrap sample leaves out about a third of the data, its *out-of-bag* (OOB) examples. Predicting each training example $i$ only with the models whose samples did not contain it gives a prediction that was not fitted to $i$, and the error of these predictions is the *OOB error*, an estimate of test error that comes for free with the fit and behaves much like cross-validation (@def-cross-validation), without refitting.
