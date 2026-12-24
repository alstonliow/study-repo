---
title: "Evaluation Metrics for Classifiers"
sources: [res-slp3-precision-recall-f-measure, res-esl-roc-curves]
requires: [ai/machine-learning/generalization]
status: draft
---

<!-- Added 2026-12-02 from Jurafsky and Martin, Speech and Language Processing (3rd ed. draft, Aug 2026), section 4.9 (confusion matrix, precision, recall, F-measure, macro and micro averaging) and Hastie, Tibshirani and Friedman, The Elements of Statistical Learning (2nd ed.), section 9.2.5 (ROC curve, area under it), in our own wording. The numerical examples are our own and were checked in Python; the proofs are written out in steps. -->

The test error of @def-test-error counts mistakes and treats them alike. When one class is rare, or one kind of mistake costs more than the other, other summaries of a classifier's behaviour on held-out data are needed. This note treats a binary classifier with a *positive* class (the thing to be found: spam, a disease, a relevant document) and a *negative* class.

::: {#def-confusion-matrix .definition name="Confusion matrix, accuracy"}

Compare a classifier's output with the gold labels on a test set. Each example falls into one of four cells:

| | gold positive | gold negative |
|---|---|---|
| **predicted positive** | true positives (TP) | false positives (FP) |
| **predicted negative** | false negatives (FN) | true negatives (TN) |

The *confusion matrix* is this table of counts. The *accuracy* is the fraction classified correctly,
$$
\begin{aligned}
&\text{accuracy}\\
&\quad=\frac{TP+TN}{TP+FP+FN+TN}.
\end{aligned}
$$

:::

Accuracy hides rare classes. Suppose $100$ of $1\,000\,000$ messages are about a product and a classifier answers "not about the product" every time. It has $TN=999\,900$ and $FN=100$, so its accuracy is $99.99\%$, yet it finds nothing. With unbalanced classes the majority-class baseline already has a high accuracy, so accuracy says little about the rare class.

::: {#def-precision-recall .definition name="Precision, recall"}

The *precision* is the fraction of the examples predicted positive that are positive, and the *recall* (also *sensitivity* or *true positive rate*) is the fraction of the positive examples that are found:
$$
\begin{gathered}
P=\frac{TP}{TP+FP},\\
R=\frac{TP}{TP+FN}.
\end{gathered}
$$
The *false positive rate* is $\mathrm{FPR}=\dfrac{FP}{FP+TN}$, and the *specificity* is $1-\mathrm{FPR}$. A quotient with denominator $0$ (precision when nothing is predicted positive, recall when there is no positive example) is usually set to $0$; say so when reporting it.

:::

Both ignore the true negatives, so they stay informative when negatives are abundant. The classifier that always answers "negative" in the example above has recall $0$. They pull against each other: predicting positive more often raises recall and usually lowers precision.

::: {#def-f-measure .definition name="F-measure"}

For $\beta>0$ the *$F_\beta$ measure* is the weighted harmonic mean of precision and recall,
$$
F_\beta=\frac{(\beta^2+1)\,PR}{\beta^2P+R}.
$$
Values $\beta>1$ favour recall and $\beta<1$ favour precision. For $\beta=1$,
$$
F_1=\frac{2PR}{P+R}=\frac{2}{1/P+1/R}.
$$
In a program use $F_1=2TP/(2TP+FP+FN)$, which needs no division by $P$ or $R$; it is set to $0$ if $TP=FP=FN=0$.

:::

::: {#prp-f1-bounds .proposition name="F1 lies between the minimum and the mean"}

For $P,R>0$,
$$
\min(P,R)\ \le\ F_1\ \le\ \frac{P+R}{2}.
$$

:::

::: {.proof}

1. Let $a=\min(P,R)$. Then $1/P\le 1/a$ and $1/R\le 1/a$, so $1/P+1/R\le 2/a$ and $F_1=2/(1/P+1/R)\ge a$.

2. For the upper bound, $(P+R)^2\ge 4PR$ (the square $(P-R)^2$ is non-negative), so $\dfrac{2PR}{P+R}\le\dfrac{P+R}{2}$.

3. Equality holds in both bounds exactly when $P=R$.

:::

The harmonic mean is used because it is pulled towards the smaller value: a classifier cannot make up for a recall near $0$ with a perfect precision, as the arithmetic mean would let it.

::: {#def-macro-micro .definition name="Macro and micro averaging"}

With $K>2$ classes the confusion matrix is $K\times K$. For each class $k$, treat $k$ as positive and all others as negative, which gives $TP_k,FP_k,FN_k$ and a precision $P_k$ and recall $R_k$. Two ways give one number:

- the *macro average* averages the per-class values, $P_{\text{macro}}=\frac1K\sum_kP_k$, so every class counts equally;
- the *micro average* pools the counts first, $P_{\text{micro}}=\dfrac{\sum_kTP_k}{\sum_k(TP_k+FP_k)}$, so every example counts equally.

The recalls are averaged in the same way.

:::

The micro average is dominated by the frequent classes, and the macro average shows how the rare classes are doing, so the macro average suits tasks where all classes matter equally. When every example has exactly one gold and one predicted class, each error is a false positive for one class and a false negative for another, so $\sum_kFP_k=\sum_kFN_k$ and $P_{\text{micro}}=R_{\text{micro}}=$ accuracy.

::: {#exm-macro-micro .example name="Three classes"}

A classifier assigns $100$ test items to the classes $A,B,C$. Rows are predictions and columns gold labels:

| | gold $A$ | gold $B$ | gold $C$ |
|---|---|---|---|
| predicted $A$ | $20$ | $5$ | $0$ |
| predicted $B$ | $10$ | $30$ | $5$ |
| predicted $C$ | $0$ | $15$ | $15$ |

Precision is the diagonal entry over the row sum, and recall over the column sum:

| | $A$ | $B$ | $C$ |
|---|---|---|---|
| $P_k$ | $20/25=0.80$ | $30/45\approx0.67$ | $15/30=0.50$ |
| $R_k$ | $20/30\approx0.67$ | $30/50=0.60$ | $15/20=0.75$ |

The macro averages are $P_{\text{macro}}\approx0.656$ and $R_{\text{macro}}\approx0.672$. Pooling gives $TP=65$ and $TP+FP=100$, so $P_{\text{micro}}=0.65$, which equals the accuracy $65/100$ and the micro recall.

:::

A classifier often outputs a score, and the label comes from comparing it with a threshold $\tau$: predict positive when the score is at least $\tau$. Moving $\tau$ moves the classifier along a trade-off between the two kinds of error, so one confusion matrix describes only one operating point.

::: {#def-roc-curve .definition name="ROC curve, area under the curve"}

For a scored classifier on a test set, each threshold $\tau$ gives a point $(\mathrm{FPR}(\tau),\mathrm{TPR}(\tau))$, where $\mathrm{TPR}=R$ is the recall. The *receiver operating characteristic (ROC) curve* is the set of these points as $\tau$ goes from $+\infty$ (point $(0,0)$) to $-\infty$ (point $(1,1)$). The *area under the curve* (AUC) is the area between the curve and the horizontal axis.

:::

A classifier that guesses at random lies on the diagonal, with AUC $\tfrac12$. A perfect one passes through $(0,1)$, with AUC $1$. Of two curves, the one closer to the upper left corner is better at every false positive rate. The cost of the two errors fixes which point of the curve to use: with a loss $L_{01}$ for a false positive and $L_{10}$ for a false negative, the Bayes rule predicts positive when the probability of the positive class is at least $L_{01}/(L_{01}+L_{10})$, which is a threshold.

::: {#fig-evaluation-metrics-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\path[shade] (0,0) -- (0,2) -- (1,2) -- (1,3) -- (2,3) -- (2,4) -- (4,4) -- (4,0) -- cycle;
\draw[->] (0,0) -- (4.6,0) node[lab, right] {FPR};
\draw[->] (0,0) -- (0,4.6) node[lab, above] {TPR};
\draw[faint] (0,0) -- (4,4);
\draw[emph] (0,0) -- (0,1) -- (0,2) -- (1,2) -- (1,3) -- (2,3) -- (2,4) -- (3,4) -- (4,4);
\foreach \p in {(0,0),(0,1),(0,2),(1,2),(1,3),(2,3),(2,4),(3,4),(4,4)} \fill[dot] \p circle[pt];
\node[tick, below] at (0,0) {$0$};
\node[tick, below] at (4,0) {$1$};
\node[tick, left] at (0,4) {$1$};
\node[tick] at (3.0,1.4) {AUC $=13/16$};
\end{tikzpicture}
\end{center}
```

The ROC curve of the eight scored items of @exm-roc-auc. Each positive item raises the curve by $1/4$ and each negative item moves it right by $1/4$; the shaded area is the AUC, and the dashed diagonal is random guessing

:::

::: {#exm-roc-auc .example name="A curve from eight scores"}

Four positive and four negative items have the scores $0.9^+,0.8^+,0.7^-,0.55^+,0.5^-,0.4^+,0.35^-,0.2^-$, where the sign is the gold label. Sorting by decreasing score and lowering the threshold past one item at a time, the curve moves up by $1/4$ at a positive item and right by $1/4$ at a negative item (@fig-evaluation-metrics-1). Its area is $13/16$: the four positives have $4,4,3,2$ negatives below them, and $(4+4+3+2)/16=13/16$.

:::

::: {#prp-auc-rank .proposition name="AUC as a ranking probability"}

Let the test set have $n_+$ positive and $n_-$ negative items with scores $s$. Then
$$
\begin{aligned}
\mathrm{AUC}={}&\frac{1}{n_+n_-}\sum_{i:\,+}\ \sum_{j:\,-}\\
&\Bigl(\mathbf 1\{s_i>s_j\}\\
&\quad+\tfrac12\mathbf 1\{s_i=s_j\}\Bigr),
\end{aligned}
$$
the probability that a randomly chosen positive item scores higher than a randomly chosen negative one (ties count one half).

:::

::: {.proof}

1. Lowering the threshold past a group of items with equal score moves the curve in a straight segment, by $m_+/n_+$ upwards and $m_-/n_-$ to the right, where $m_\pm$ is the number of positive and negative items in the group. With no ties each segment is vertical (a positive item, rise $1/n_+$) or horizontal (a negative item).

2. The area under the curve is $\int y\,dx$. Split it by the rises: a rise of height $h$ at horizontal position $x$ adds the area $h\,(1-x)$ between $x$ and $1$ above the old level of the curve.

3. For a positive item $i$ with no ties, the rise is $1/n_+$ and $x$ is the fraction of negatives scored above $s_i$. So $1-x$ is the fraction of negatives scored below $s_i$, and the area is $\frac1{n_+}\sum_{i:+}\frac{\#\{j:-,\ s_j<s_i\}}{n_-}$.

4. A group with ties gives a diagonal segment. Its triangle of width $m_-/n_-$ and height $m_+/n_+$ has half the area of the rectangle over it, so each tied pair counts one half, and the formula follows.

:::

The area under the curve is thus the Mann–Whitney U statistic divided by $n_+n_-$, and equals $1/2$ for scores that carry no information. It summarises the ranking quality of the scores over all thresholds. The ROC curve does not change if negative items are added with the same score distribution, but precision does, so under heavy imbalance a plot of precision against recall is often the more telling one.
