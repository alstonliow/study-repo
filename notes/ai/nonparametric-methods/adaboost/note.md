---
title: "AdaBoost"
sources: [res-esl-boosting-methods, res-esl-exponential-loss-adaboost]
requires: [ai/nonparametric-methods/classification-and-regression-trees]
status: draft
---

<!-- Added 2026-12-02 from Hastie, Tibshirani and Friedman, The Elements of Statistical Learning (2nd ed.), sections 10.1 (AdaBoost.M1) and 10.4 (AdaBoost as forward stagewise fitting of exponential loss), in our own wording. The training-error bound (Freund and Schapire) is the standard argument, written out here; it is not in those sections. The example is our own and was run in Python. Boosting in general (gradient boosting) is in @def-gradient-boosting. -->

Bagging (@def-bagging) trains its models independently and averages them. *Boosting* trains them one after another: each new model is fitted to concentrate on the examples the earlier ones got wrong, and the final classifier is a weighted vote. A *weak learner* is a classifier only slightly better than guessing (a decision *stump*, a tree with one split, is typical). AdaBoost turns a weak learner into a strong classifier.

Labels are $y_i\in\{-1,+1\}$.

::: {#def-adaboost .definition name="AdaBoost"}

Given training examples $(\mathbf x_i,y_i)_{i=1}^N$ and a weak learner that accepts example weights, *AdaBoost* starts with $w_i=1/N$ and, for $m=1,\dots,M$:

1. fits a classifier $G_m$ to the training data with weights $w_i$;
2. computes the weighted error $\mathrm{err}_m=\dfrac{\sum_iw_i\mathbf 1\{y_i\ne G_m(\mathbf x_i)\}}{\sum_iw_i}$ and the weight $\alpha_m=\log\dfrac{1-\mathrm{err}_m}{\mathrm{err}_m}$ of the classifier;
3. multiplies the weight of each misclassified example by $e^{\alpha_m}$: $w_i\leftarrow w_i\exp\bigl(\alpha_m\mathbf 1\{y_i\ne G_m(\mathbf x_i)\}\bigr)$.

The output is $G(\mathbf x)=\operatorname{sign}\Bigl(\sum_{m=1}^M\alpha_mG_m(\mathbf x)\Bigr)$.

:::

```{=latex}
\begin{algorithm}
\caption{AdaBoost}
\begin{algorithmic}
\INPUT Examples $(\mathbf x_i,y_i)$, $y_i\in\{-1,+1\}$; weak learner; number of rounds $M$
\STATE $w_i\gets 1/N$ for all $i$
\FOR{$m=1,\dots,M$}
    \STATE fit $G_m$ to the data with weights $w$
    \STATE $\mathrm{err}_m\gets\sum_iw_i\mathbf 1\{y_i\ne G_m(\mathbf x_i)\}/\sum_iw_i$
    \IF{$\mathrm{err}_m=0$}
        \RETURN $G_m$
    \ENDIF
    \IF{$\mathrm{err}_m\ge\tfrac12$}
        \STATE set $M\gets m-1$ and leave the loop
    \ENDIF
    \STATE $\alpha_m\gets\log\bigl((1-\mathrm{err}_m)/\mathrm{err}_m\bigr)$
    \STATE $w_i\gets w_i\exp\bigl(\alpha_m\mathbf 1\{y_i\ne G_m(\mathbf x_i)\}\bigr)$ for all $i$
\ENDFOR
\RETURN $\operatorname{sign}\bigl(\sum_m\alpha_mG_m\bigr)$
\end{algorithmic}
\end{algorithm}
```

A classifier with $\mathrm{err}_m<\tfrac12$ has $\alpha_m>0$: the better it is, the larger its vote. A misclassified example has its weight multiplied by $e^{\alpha_m}=(1-\mathrm{err}_m)/\mathrm{err}_m>1$, so the next learner pays more attention to it. The two tests in the loop are the cases in which $\alpha_m$ makes no sense: a classifier without error needs no vote, and if even the best one has error $\tfrac12$, the weak learner has nothing left to offer. If this happens in the first round, there is no classifier. If the final sum is $0$, predict $+1$.

*The best stump.* Normalise the weights to sum $1$. The stump that says $+1$ for $x_j\le t$ and $-1$ otherwise has $1-2\,\mathrm{err}=s_L-s_R$, where $s_L,s_R$ are the sums of $w_iy_i$ on the two sides; the opposite stump has $1-2\,\mathrm{err}=s_R-s_L$. So the better of the two has error $\frac12(1-\lvert s_L-s_R\rvert)$. Sort every feature once, before the first round, and find the best threshold in each round by running sums, as in @sec-ai-nonparametric-methods-classification-and-regression-trees. A round then costs $O(pN)$. If a weak learner cannot use weights, draw a sample with probabilities proportional to $w_i$ instead.

::: {#exm-adaboost-stumps .example name="Three stumps on a line"}

Six points $x=1,\dots,6$ on a line have labels $+,+,-,-,+,-$. The stumps are of the form "$+1$ left of a threshold, $-1$ right of it" or the reverse. Weights are normalised after each round.

1. Round 1, uniform weights $1/6$. The best stump is $+1$ for $x<2.5$; it errs on $x=5$ only, $\mathrm{err}_1=1/6$, $\alpha_1=\log5\approx1.61$. The weight of $x=5$ is multiplied by $5$, giving the weights $(1,1,1,1,5,1)/10$.

2. Round 2. The best stump is $+1$ for $x<5.5$; it errs on $x=3,4$, $\mathrm{err}_2=0.2$, $\alpha_2=\log4\approx1.39$. Their weights are multiplied by $4$, giving the weights $(1,1,4,4,5,1)/16$.

3. Round 3. The best stump is $-1$ for $x<4.5$ and $+1$ after; it errs on $x=1,2,6$, $\mathrm{err}_3=3/16$, $\alpha_3=\log(13/3)\approx1.47$.

At $x=1$ the score is $1.61+1.39-1.47>0$; at $x=3,4$ it is $-1.61+1.39-1.47<0$; at $x=5$ it is $-1.61+1.39+1.47>0$; at $x=6$ it is $-1.61-1.39+1.47<0$. So the vote classifies all six points correctly, although no single stump gets more than five right. (At $x=2$ the score equals that at $x=1$.)

:::

::: {#fig-adaboost-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[faint] (0.4,-0.0) -- (5.2,-0.0);
\path[bar] (0.55,0.0) rectangle (1.05,0.667);
\path[bar] (1.35,0.0) rectangle (1.85,0.667);
\path[bar] (2.15,0.0) rectangle (2.65,0.667);
\path[bar] (2.95,0.0) rectangle (3.45,0.667);
\path[bar] (3.75,0.0) rectangle (4.25,0.667);
\path[bar] (4.55,0.0) rectangle (5.05,0.667);
\draw[hl] (2.0,-0.15) -- (2.0,2.1);
\node[tick, left] at (0.2,1.0) {round 1};
\draw[faint] (0.4,-2.7) -- (5.2,-2.7);
\path[bar] (0.55,-2.7) rectangle (1.05,-2.300);
\path[bar] (1.35,-2.7) rectangle (1.85,-2.300);
\path[bar] (2.15,-2.7) rectangle (2.65,-2.300);
\path[bar] (2.95,-2.7) rectangle (3.45,-2.300);
\path[bar] (3.75,-2.7) rectangle (4.25,-0.700);
\path[bar] (4.55,-2.7) rectangle (5.05,-2.300);
\draw[hl] (4.4,-2.85) -- (4.4,-0.6);
\node[tick, left] at (0.2,-1.7) {round 2};
\draw[faint] (0.4,-5.4) -- (5.2,-5.4);
\path[bar] (0.55,-5.4) rectangle (1.05,-5.150);
\path[bar] (1.35,-5.4) rectangle (1.85,-5.150);
\path[bar] (2.15,-5.4) rectangle (2.65,-4.400);
\path[bar] (2.95,-5.4) rectangle (3.45,-4.400);
\path[bar] (3.75,-5.4) rectangle (4.25,-4.150);
\path[bar] (4.55,-5.4) rectangle (5.05,-5.150);
\draw[hl] (3.6,-5.55) -- (3.6,-3.3);
\node[tick, left] at (0.2,-4.4) {round 3};
\node[tick] at (0.8,-6.2) {$+$};
\node[tick] at (1.6,-6.2) {$+$};
\node[tick] at (2.4,-6.2) {$-$};
\node[tick] at (3.2,-6.2) {$-$};
\node[tick] at (4.0,-6.2) {$+$};
\node[tick] at (4.8,-6.2) {$-$};
\end{tikzpicture}
\end{center}
```

The example weights (bar heights) at the start of each round of @exm-adaboost-stumps, with the threshold of the stump chosen in that round (vertical line) and the gold labels below. The points a stump gets wrong gain weight in the next round

:::

AdaBoost is not an ad hoc rule: it fits an additive model by minimising a particular loss.

::: {#thm-adaboost-exponential-loss .theorem name="AdaBoost minimises exponential loss"}

Suppose that in every round $G_m$ has the smallest weighted error of all classifiers of the weak learner, and that $0<\mathrm{err}_m<\tfrac12$. Then AdaBoost is forward stagewise additive modelling of $f(\mathbf x)=\sum_m\beta_mG_m(\mathbf x)$, with $\beta_m=\alpha_m/2$, under the exponential loss $L(y,f)=e^{-yf}$. That is, with $f_{m-1}$ the model after $m-1$ rounds, round $m$ solves
$$
(\beta_m,G_m)=\operatorname*{arg\,min}_{\beta,G}\ \sum_{i=1}^Ne^{-y_i\left(f_{m-1}(\mathbf x_i)+\beta G(\mathbf x_i)\right)}
$$
over the classifiers $G$ of the weak learner and $\beta>0$, and $f_m=f_{m-1}+\beta_mG_m$.

:::

::: {.proof}

1. Put $w_i^{(m)}=e^{-y_if_{m-1}(\mathbf x_i)}$. These do not depend on $\beta$ or $G$, so the criterion is $\sum_iw_i^{(m)}e^{-\beta y_iG(\mathbf x_i)}$.

2. Split the sum over the examples $G$ classifies correctly ($y_iG(\mathbf x_i)=1$) and wrongly ($-1$): the criterion is
$$
e^{-\beta}\sum_iw_i^{(m)}+(e^{\beta}-e^{-\beta})\sum_iw_i^{(m)}\mathbf 1\{y_i\ne G(\mathbf x_i)\}.
$$

3. For any fixed $\beta>0$ we have $e^\beta-e^{-\beta}>0$, so the criterion is minimised over $G$ by the classifier with the smallest weighted error $\sum_iw_i^{(m)}\mathbf 1\{y_i\ne G(\mathbf x_i)\}$. That is step 1 of AdaBoost, with the weights $w_i^{(m)}$.

4. Let $\mathrm{err}_m$ be that minimal weighted error divided by $\sum_iw_i^{(m)}$. The criterion divided by $\sum_iw_i^{(m)}$ is $e^{-\beta}(1-\mathrm{err}_m)+e^{\beta}\mathrm{err}_m$. Its derivative in $\beta$ is $-e^{-\beta}(1-\mathrm{err}_m)+e^{\beta}\mathrm{err}_m$, which vanishes at $e^{2\beta}=(1-\mathrm{err}_m)/\mathrm{err}_m$, that is $\beta_m=\tfrac12\log\frac{1-\mathrm{err}_m}{\mathrm{err}_m}=\alpha_m/2$. The function is convex in $\beta$, so this is the minimum.

5. The next weights are $w_i^{(m+1)}=w_i^{(m)}e^{-\beta_my_iG_m(\mathbf x_i)}$. Since $-y_iG_m(\mathbf x_i)=2\cdot\mathbf 1\{y_i\ne G_m(\mathbf x_i)\}-1$, this equals $w_i^{(m)}e^{\alpha_m\mathbf 1\{y_i\ne G_m(\mathbf x_i)\}}\cdot e^{-\beta_m}$. The factor $e^{-\beta_m}$ is common to all examples and disappears when the weights are normalised, so this is step 3 of AdaBoost.

:::

::: {#thm-adaboost-training-error .theorem name="Training error of AdaBoost"}

Let $0<\mathrm{err}_m<\tfrac12$ in every round and let $\gamma_m=\tfrac12-\mathrm{err}_m$ be the *edge* of round $m$. The training error of the AdaBoost classifier satisfies
$$
\frac1N\sum_{i=1}^N\mathbf 1\{y_i\ne G(\mathbf x_i)\}\ \le\ \prod_{m=1}^M2\sqrt{\mathrm{err}_m(1-\mathrm{err}_m)}\ =\ \prod_{m=1}^M\sqrt{1-4\gamma_m^2}\ \le\ \exp\Bigl(-2\sum_{m=1}^M\gamma_m^2\Bigr).
$$

:::

::: {.proof}

1. If $G(\mathbf x_i)\ne y_i$ then $y_if_M(\mathbf x_i)\le0$ with $f_M=\sum_m\beta_mG_m$, so $e^{-y_if_M(\mathbf x_i)}\ge1$. Hence the training error is at most $\frac1N\sum_ie^{-y_if_M(\mathbf x_i)}$.

2. Use normalised weights, $w_i^{(1)}=1/N$ and $w_i^{(m+1)}=w_i^{(m)}e^{-\beta_my_iG_m(\mathbf x_i)}/Z_m$, where $Z_m=\sum_iw_i^{(m)}e^{-\beta_my_iG_m(\mathbf x_i)}$ is the normaliser. By induction, $w_i^{(M+1)}=\dfrac{e^{-y_if_M(\mathbf x_i)}}{N\prod_mZ_m}$.

3. The weights $w_i^{(M+1)}$ sum to $1$, so $\frac1N\sum_ie^{-y_if_M(\mathbf x_i)}=\prod_mZ_m$.

4. In round $m$ the correctly classified examples carry total weight $1-\mathrm{err}_m$ and the others $\mathrm{err}_m$, so $Z_m=(1-\mathrm{err}_m)e^{-\beta_m}+\mathrm{err}_me^{\beta_m}$. With $e^{\beta_m}=\sqrt{(1-\mathrm{err}_m)/\mathrm{err}_m}$ this is $2\sqrt{\mathrm{err}_m(1-\mathrm{err}_m)}$, which is $\sqrt{1-4\gamma_m^2}$ because $4\,\mathrm{err}_m(1-\mathrm{err}_m)=1-4\gamma_m^2$.

5. Finally $\sqrt{1-t}\le e^{-t/2}$ for $t\in[0,1]$, with $t=4\gamma_m^2$.

:::

If every round has an edge of at least $\gamma>0$, the training error is at most $e^{-2M\gamma^2}$, so it falls exponentially in the number of rounds. In @exm-adaboost-stumps the bound is $\frac{\sqrt5}{3}\cdot0.8\cdot\frac{\sqrt{39}}{8}\approx0.47$, while the actual error is $0$.

The training error can reach $0$ while the exponential loss $\frac1N\sum_ie^{-y_if_M(\mathbf x_i)}$ keeps falling, since every correct vote can still become more confident. The test error often keeps improving at the same time. The same loss makes AdaBoost sensitive to mislabelled examples, whose weights grow without bound. Replacing the loss by another one, and the weighted fit by a fit to the gradient of that loss, gives gradient boosting.
