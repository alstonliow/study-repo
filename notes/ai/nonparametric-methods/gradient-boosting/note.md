---
title: "Gradient Boosting"
sources: [res-esl-gradient-boosting, res-esl-boosting-regularization]
requires: [ai/nonparametric-methods/adaboost, math/optimization/foundations/gradient-descent]
status: draft
---

<!-- Added 2026-12-02 from Hastie, Tibshirani and Friedman, The Elements of Statistical Learning (2nd ed.), sections 10.10 (numerical optimisation via gradient boosting, pseudo-residuals, Algorithm 10.3) and 10.12 (shrinkage, subsampling), in our own wording. The example is our own and was run in Python. -->

AdaBoost (@thm-adaboost-exponential-loss) fits an additive model $f=\sum_m\beta_mG_m$ stagewise, and its weights are tied to the exponential loss. *Gradient boosting* does the same for any differentiable loss, by taking the weak learner to be a regression tree fitted to the negative gradient of the loss. It is gradient descent (@def-gradient-descent) carried out in the space of functions.

Let $L(y,f)$ be a loss, and $\mathcal L(f)=\sum_{i=1}^NL(y_i,f(\mathbf x_i))$ the training loss of a model $f$.

::: {#def-gradient-boosting .definition name="Gradient tree boosting"}

Start from the best constant model $f_0=\operatorname*{arg\,min}_\gamma\sum_iL(y_i,\gamma)$. For $m=1,\dots,M$:

1. compute the *pseudo-residuals* $r_{im}=-\dfrac{\partial L(y_i,f(\mathbf x_i))}{\partial f(\mathbf x_i)}\Big|_{f=f_{m-1}}$ for $i=1,\dots,N$;
2. fit a regression tree to the targets $r_{im}$ by least squares, giving leaf regions $R_{jm}$, $j=1,\dots,J_m$;
3. for each leaf, solve the one-dimensional problem $\gamma_{jm}=\operatorname*{arg\,min}_\gamma\sum_{\mathbf x_i\in R_{jm}}L\bigl(y_i,f_{m-1}(\mathbf x_i)+\gamma\bigr)$;
4. update $f_m(\mathbf x)=f_{m-1}(\mathbf x)+\nu\sum_{j=1}^{J_m}\gamma_{jm}\mathbf 1\{\mathbf x\in R_{jm}\}$.

The output is $f_M$. The constant $0<\nu\le1$ is the *learning rate* (shrinkage); the basic algorithm has $\nu=1$.

:::

```{=latex}
\begin{algorithm}
\caption{Gradient tree boosting}
\begin{algorithmic}
\INPUT Examples $(\mathbf x_i,y_i)$, differentiable loss $L$, rounds $M$, tree size $J$, learning rate $\nu$
\STATE $f_0\gets\operatorname{arg\,min}_\gamma\sum_iL(y_i,\gamma)$
\FOR{$m=1,\dots,M$}
    \STATE $r_i\gets-\partial L(y_i,f)/\partial f\,\big|_{f=f_{m-1}(\mathbf x_i)}$ for all $i$
    \STATE fit a regression tree with $J$ leaves $R_1,\dots,R_J$ to the targets $r_i$
    \FOR{$j=1,\dots,J$}
        \STATE $\gamma_j\gets\operatorname{arg\,min}_\gamma\sum_{\mathbf x_i\in R_j}L(y_i,f_{m-1}(\mathbf x_i)+\gamma)$
    \ENDFOR
    \STATE $f_m\gets f_{m-1}+\nu\sum_j\gamma_j\mathbf 1\{\cdot\in R_j\}$
\ENDFOR
\RETURN $f_M$
\end{algorithmic}
\end{algorithm}
```

Why it is gradient descent: regard the vector $\mathbf f=(f(\mathbf x_1),\dots,f(\mathbf x_N))\in\mathbb R^N$ as the parameter and $\mathcal L(\mathbf f)$ as the function to minimise. Steepest descent moves along $-\nabla\mathcal L$, whose components are the pseudo-residuals $r_{im}$. That direction is defined only at the training points and would not generalise, so the algorithm fits a tree to it, which extends it to every $\mathbf x$; step 3 is the line search, done separately in each leaf.

::: {#prp-pseudo-residuals .proposition name="Pseudo-residuals of common losses"}

The pseudo-residual at $f=f(\mathbf x_i)$ is

| loss | $L(y,f)$ | $r=-\partial L/\partial f$ |
|---|---|---|
| squared error | $\tfrac12(y-f)^2$ | $y-f$ |
| absolute error | $\lvert y-f\rvert$ | $\operatorname{sign}(y-f)$ |
| logistic ($y\in\{-1,+1\}$) | $\log(1+e^{-yf})$ | $y\,\sigma(-yf)=\mathbf 1\{y=+1\}-p$, with $p=\sigma(f)$ |
| exponential | $e^{-yf}$ | $y\,e^{-yf}$ |

:::

::: {.proof}

1. Squared error: $\partial L/\partial f=-(y-f)$.

2. Absolute error: $\partial\lvert y-f\rvert/\partial f=-\operatorname{sign}(y-f)$ for $f\ne y$.

3. Logistic loss: $\partial L/\partial f=\dfrac{-ye^{-yf}}{1+e^{-yf}}=-y\,\sigma(-yf)$, so $r=y\,\sigma(-yf)$. For $y=+1$ this is $1-\sigma(f)=1-p$, and for $y=-1$ it is $-\sigma(f)=-p$.

4. Exponential loss: $\partial L/\partial f=-ye^{-yf}$.

:::

For squared error the pseudo-residual is the ordinary residual, so each round fits a tree to the current residuals: the algorithm repeatedly corrects its own errors. For the absolute error it fits the sign of the residual, which makes it robust to outliers. For the logistic loss each round fits the gap between the label and the predicted probability, and $\sigma(f_M)$ is the probability estimate. For $K>2$ classes there is one model per class, fitted with the multinomial deviance, and the pseudo-residual of class $k$ is $\mathbf 1\{y=k\}-p_k(\mathbf x)$; the leaf values for this case are not given here.

## Trees and leaf values

*The tree.* Grow a regression tree (@sec-ai-nonparametric-methods-classification-and-regression-trees) on the targets $r_i$, either to a small depth, or by always splitting the leaf whose best split lowers the squared error most, until there are $J$ leaves.

*The leaves.* The tree is fitted by squared error, but the value in a leaf $R$ must minimise the loss $L$ itself (step 3).

| loss | $f_0$ | leaf value $\gamma$ |
|---|---|---|
| squared error | mean of the $y_i$ | mean of the $r_i$ in $R$ |
| absolute error | median of the $y_i$ | median of $y_i-f_{m-1}(\mathbf x_i)$ in $R$ |
| logistic | $\log(N_+/N_-)$ | $\sum_{R}r_i\big/\sum_{R}p_i(1-p_i)$, one Newton step |
| exponential | $\tfrac12\log(N_+/N_-)$ | $\tfrac12\log\bigl(\sum_{R,\,y_i=+1}w_i\big/\sum_{R,\,y_i=-1}w_i\bigr)$ with $w_i=e^{-y_if_{m-1}(\mathbf x_i)}$ |

Here $N_+$ and $N_-$ count the two labels. For the exponential loss the sum over $R$ is $e^{-\gamma}W_++e^{\gamma}W_-$ with the two sums of weights $W_\pm$, smallest at $e^{2\gamma}=W_+/W_-$. For the logistic loss the minimum over $\gamma$ has no closed form; in a leaf with one label only it is even infinite (for the exponential loss too; there, add a tiny number to both sums). Therefore take one Newton step (@def-newton-step) from $\gamma=0$: the first derivative of $\sum_RL(y_i,f_{m-1}(\mathbf x_i)+\gamma)$ there is $-\sum_Rr_i$, and the second is $\sum_Rp_i(1-p_i)$. Keep the denominator above a tiny bound such as $10^{-12}$. @exm-gradient-boosting-logistic computes two rounds.

::: {#exm-gradient-boosting-squares .example name="Boosting stumps with squared error"}

Take the data $x=1,\dots,6$, $y=1,2,2,5,6,6$, the squared loss, stumps ($J=2$) and $\nu=1$. Then $f_0=\bar y=11/3$ with training sum of squares $76/3\approx25.3$.

1. Round 1. The residuals are $(-\tfrac83,-\tfrac53,-\tfrac53,\tfrac43,\tfrac73,\tfrac73)$. The best split is between $x=3$ and $x=4$, with leaf means $-2$ and $2$ (for squared error the leaf optimum of step 3 is the mean of the residuals). So $f_1=\tfrac53$ for $x\le3$ and $\tfrac{17}3$ for $x\ge4$, with sum of squares $4/3$.

2. Round 2. The residuals are $(-\tfrac23,\tfrac13,\tfrac13,-\tfrac23,\tfrac13,\tfrac13)$. The best split is between $x=1$ and $x=2$, with leaf means $-\tfrac23$ and $\tfrac2{15}$. So $f_2=1$ at $x=1$, $\tfrac95$ at $x=2,3$ and $\tfrac{29}5$ at $x=4,5,6$, with sum of squares $0.8$.

Every round fits only two constants, yet the sum of squares falls from $25.3$ to $1.33$ to $0.8$.

:::

::: {#fig-gradient-boosting-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm, y=0.6cm]
\draw[->] (0.2,0) -- (7,0) node[lab, right] {$x$};
\draw[->] (0.2,0) -- (0.2,7) node[lab, above] {$y$};
\draw[faint] (0.5,3.667) -- (6.5,3.667);
\draw[emph] (0.5,1.667) -- (3.5,1.667) -- (3.5,5.667) -- (6.5,5.667);
\draw[hl] (0.5,1) -- (1.5,1) -- (1.5,1.8) -- (3.5,1.8) -- (3.5,5.8) -- (6.5,5.8);
\foreach \x/\y in {1/1,2/2,3/2,4/5,5/6,6/6} \fill[dot] (\x,\y) circle[pt];
\foreach \x in {1,...,6} \node[tick, below] at (\x,0) {$\x$};
\node[tick, right] at (6.55,3.667) {$f_0$};
\node[tick, right] at (6.55,5.667) {$f_1$};
\node[tick, right] at (6.55,6.4) {$f_2$};
\end{tikzpicture}
\end{center}
```

The data of @exm-gradient-boosting-squares with the models after rounds $0$ (grey), $1$ and $2$ (highlighted). Each round adds a step function with two levels, fitted to what the previous model leaves over

:::

## How many rounds, and how fast

With a small step the training loss keeps falling, so many rounds overfit (@def-overfitting). (A full Newton step can overshoot and raise it.) Watch the loss on a validation set and stop when it no longer falls. A learning rate $\nu<1$ (*shrinkage*, step 4) needs more rounds but usually gives a smaller test error: take a small $\nu$, below $0.1$, and let early stopping choose $M$. *Subsampling* fits each tree to a random part of the training data, drawn without replacement; this lowers the variance, as in bagging (@def-bagging), and makes each round cheaper.

With the exponential loss the pseudo-residual is $y_ie^{-y_if_{m-1}(\mathbf x_i)}$, the label times the weight of AdaBoost (@thm-adaboost-exponential-loss). The trees of a random forest (@def-random-forest) are grown separately from one another, and their average has a smaller variance, so they are deep. The trees of a boosted model come one after another and reduce the bias, so they are small, with a few leaves each.
