---
title: "Random Forests"
sources: [res-esl-random-forest-definition, res-esl-random-forest-details]
requires: [ai/nonparametric-methods/bagging]
status: draft
---

<!-- Added 2026-12-02 from Hastie, Tibshirani and Friedman, The Elements of Statistical Learning (2nd ed.), chapter 15, sections 15.2 and 15.3 (the algorithm, the choice of m, out-of-bag error, variable importance), in our own wording. The figure plots the formula of @prp-correlated-average-variance. -->

Bagging trees (@def-bagging) averages models whose variance is large but whose bias is small. By @prp-correlated-average-variance the average of $B$ identically distributed trees with pairwise correlation $\rho$ has variance $\rho\sigma^2+\frac{1-\rho}{B}\sigma^2$, which tends to $\rho\sigma^2$ and not to $0$. The bootstrap trees are correlated because they see largely the same data: if one predictor is strong, nearly every tree splits on it first. Random forests lower $\rho$ by making each split choose among a random subset of the variables.

::: {#def-random-forest .definition name="Random forest"}

A *random forest* is a bagged ensemble of trees (@def-bagging) in which each tree is grown on a bootstrap sample, and at each node only $m\le p$ of the $p$ input variables, drawn at random afresh for that node, are candidates for the split. The tree is grown without pruning until its leaves are small (at most $n_{\min}$ examples). Prediction averages the trees for regression, $\hat f_{\text{rf}}(\mathbf x)=\frac1B\sum_bT_b(\mathbf x)$, and takes the majority vote for classification.

:::

```{=latex}
\begin{algorithm}
\caption{Random forest}
\begin{algorithmic}
\INPUT Training set of size $N$ with $p$ variables, number of trees $B$, subset size $m$, leaf size $n_{\min}$
\FOR{$b=1,\dots,B$}
    \STATE draw a bootstrap sample $Z^{*b}$ of size $N$
    \STATE grow a tree $T_b$ on $Z^{*b}$: at each node with more than $n_{\min}$ examples
    \STATE \quad choose $m$ of the $p$ variables at random, find the best variable and split point among them, split the node
\ENDFOR
\RETURN $\{T_b\}_{b=1}^B$
\end{algorithmic}
\end{algorithm}
```

With $m=p$ the algorithm is bagging. Smaller $m$ makes the trees less alike (smaller $\rho$) at the price of a weaker, more random individual tree (larger variance $\sigma^2$ and some bias), and the better value depends on how many variables are informative. The usual defaults are $m=\lfloor\sqrt p\rfloor$ with $n_{\min}=1$ for classification and $m=\lfloor p/3\rfloor$ with $n_{\min}=5$ for regression; both are tuning parameters.

::: {#fig-random-forests-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.28cm, y=2.2cm]
\draw[->] (0,0) -- (21.5,0) node[lab, right] {$B$};
\draw[->] (0,0) -- (0,1.15) node[lab, above] {$\operatorname{Var}(\bar T)/\sigma^2$};
\draw[hl] (1,1.000) -- (2,0.600) -- (3,0.467) -- (4,0.400) -- (5,0.360) -- (6,0.333) -- (7,0.314) -- (8,0.300) -- (9,0.289) -- (10,0.280) -- (12,0.267) -- (14,0.257) -- (16,0.250) -- (18,0.244) -- (20,0.240);
\draw[emph] (1,1.000) -- (2,0.800) -- (3,0.733) -- (4,0.700) -- (5,0.680) -- (6,0.667) -- (7,0.657) -- (8,0.650) -- (9,0.644) -- (10,0.640) -- (12,0.633) -- (14,0.629) -- (16,0.625) -- (18,0.622) -- (20,0.620);
\draw[faint] (1,0.6) -- (20,0.6);
\draw[faint] (1,0.2) -- (20,0.2);
\node[tick, left] at (0,1) {$1$};
\node[tick, left] at (0,0.6) {$0.6$};
\node[tick, left] at (0,0.2) {$0.2$};
\node[tick] at (17.5,0.78) {$\rho=0.6$};
\node[tick] at (17.5,0.38) {$\rho=0.2$};
\end{tikzpicture}
\end{center}
```

The variance of an average of $B$ trees as $B$ grows, for correlation $\rho=0.6$ and $\rho=0.2$ (unit variance). The curves level off at $\rho$ (horizontal lines): more trees cannot beat the correlation floor, but a forest that lowers $\rho$ lowers the floor

:::

Adding trees does not overfit in the usual sense: the variance of the average only decreases with $B$ (@prp-correlated-average-variance), and the bias of the average equals that of one tree. A large $B$ costs time but not accuracy.

::: {#rmk-rf-oob .remark name="Out-of-bag error and importance"}

Every tree leaves out about a third of the data (@prp-bootstrap-omit), so the out-of-bag error comes with the fit, and training can stop once it levels off, with no cross-validation. A *variable importance* score adds up, for each variable, the improvement of the split criterion at every split on it across all trees, so that the variables that do most of the work stand out. A second measure permutes one variable among the out-of-bag examples of each tree and records how much the OOB accuracy drops.

:::
