---
title: "Classification and Regression Trees"
sources: [res-esl-tree-based-methods]
requires: [ai/nonparametric-methods/decision-trees]
status: draft
---

<!-- Added 2026-12-28 from Hastie, Tibshirani and Friedman, The Elements of Statistical Learning (2nd ed.), section 9.2 (binary splits, regression trees, Gini index, cost-complexity pruning), in our own wording. The relation between the Gini index and squared error, the running-sum search, the remark on splits without gain and all numbers are our own (computed by a script). -->

The greedy learner of @def-decision-tree-learning opens one branch per value of an attribute. That fails for a numeric feature, where almost every example has its own value, and it cannot predict a number. *CART* (classification and regression trees) handles both with a single kind of question, "is $x_j\le t$?". The trees inside random forests and boosting are of this kind.

::: {#def-cart .definition name="Classification and regression tree" specializes="def-decision-tree-classifier"}

Inputs are $\mathbf x\in\mathbb R^p$. A *regression tree* is a binary tree in which every internal node holds a feature $j$ and a threshold $t$, and every leaf holds a number. An input goes to the left child if $x_j\le t$ and to the right child otherwise; the output is the number in the leaf it reaches. In a *classification tree* the leaves hold classes.

:::

So the leaves cut $\mathbb R^p$ into boxes with sides parallel to the axes, and the prediction is constant on each box.

::: {#fig-decision-trees-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0,0) rectangle (4,3);
\draw[emph] (2.2,0) -- (2.2,3);
\draw[emph] (2.2,1.4) -- (4,1.4);
\draw[emph] (0,2.1) -- (2.2,2.1);
\path[shade] (2.2,1.4) rectangle (4,3);
\path[shade] (0,2.1) rectangle (2.2,3);
\draw[emph] (2.2,0) -- (2.2,3) (2.2,1.4) -- (4,1.4) (0,2.1) -- (2.2,2.1);
\node[tick, below] at (2.2,0) {$x_1=t_1$};
\node[tick, right] at (4,1.4) {$x_2=t_2$};
\node[tick, left] at (0,2.1) {$x_2=t_3$};
\node[tick] at (3.1,2.2) {$+1$};
\node[tick] at (3.1,0.7) {$-1$};
\node[tick] at (1.1,2.55) {$+1$};
\node[tick] at (1.1,1.0) {$-1$};
\end{tikzpicture}
\end{center}
```

A depth-two tree on two real features cuts the plane into axis-parallel rectangles, one per leaf, each labelled with a class (shaded: $+1$)

:::

::: {#def-gini-impurity .definition name="Cost of a node, Gini index"}

Let $S$ be the training examples that reach a node, $n=\lvert S\rvert$. The *cost* $Q(S)$ is

- for regression, the *sum of squared errors* $\operatorname{SSE}(S)=\sum_{i\in S}(y_i-\bar y_S)^2$, with $\bar y_S$ the mean of the $y_i$ in $S$;
- for classification, $n\,G(S)$ with the *Gini index* $G(S)=1-\sum_kp_k^2$, where $p_k$ is the share of class $k$ in $S$.

A split $(j,t)$ sends $S$ to $S_L$ and $S_R$. The best split is the one with the smallest $Q(S_L)+Q(S_R)$.

:::

The Gini index is the probability that two examples drawn from $S$ independently have different classes: $0$ for a pure node, $\tfrac12$ for two equally frequent classes. For two classes with $a$ and $b$ examples, $n\,G(S)=2ab/n$.

::: {#prp-cart-split .proposition name="Leaf values and splits"}

1. Among constants $c$, $\sum_{i\in S}(y_i-c)^2$ is smallest for $c=\bar y_S$, and the number of misclassified examples is smallest for the most frequent class.
2. A split into $n_L$ and $n_R$ examples never increases the cost. For regression
$$
\operatorname{SSE}(S)=\operatorname{SSE}(S_L)+\operatorname{SSE}(S_R)+\frac{n_Ln_R}{n}\,(\bar y_{S_L}-\bar y_{S_R})^2 .
$$
3. Let $\operatorname{SSE}_k(S)$ be the sum of squared errors of the targets $\mathbf 1\{y_i=k\}$. Then $n\,G(S)=\sum_k\operatorname{SSE}_k(S)$. For labels $0$ and $1$ this is $2\operatorname{SSE}(S)$.

:::

::: {.proof}

1. $\sum_{i\in S}(y_i-c)^2=\operatorname{SSE}(S)+n(\bar y_S-c)^2$, because the cross term $2(\bar y_S-c)\sum_{i\in S}(y_i-\bar y_S)$ is $0$. The second claim holds because predicting class $k$ is wrong for all examples of the other classes.

2. Apply the identity of step 1 to $S_L$ and to $S_R$ with $c=\bar y_S$ and add:
$$
\operatorname{SSE}(S)=\operatorname{SSE}(S_L)+\operatorname{SSE}(S_R)+n_L(\bar y_{S_L}-\bar y_S)^2+n_R(\bar y_{S_R}-\bar y_S)^2 .
$$

3. Since $n\bar y_S=n_L\bar y_{S_L}+n_R\bar y_{S_R}$, the two differences are $\frac{n_R}n(\bar y_{S_L}-\bar y_{S_R})$ and $\frac{n_L}n(\bar y_{S_R}-\bar y_{S_L})$. The last two terms add to $\frac{n_Ln_R^2+n_Rn_L^2}{n^2}(\bar y_{S_L}-\bar y_{S_R})^2=\frac{n_Ln_R}n(\bar y_{S_L}-\bar y_{S_R})^2$.

4. The targets $\mathbf 1\{y_i=k\}$ have mean $p_k$, and $np_k$ of them are $1$. So $\operatorname{SSE}_k(S)=np_k(1-p_k)^2+n(1-p_k)p_k^2=np_k(1-p_k)$. The sum over $k$ is $n(1-\sum_kp_k^2)=n\,G(S)$. With two classes both terms are equal, and $\operatorname{SSE}_1(S)=\operatorname{SSE}(S)$.

5. So the cost of a classification node is a sum of regression costs, and by step 3 a split does not increase it either.

:::

So one program grows both kinds of tree. For two classes, run the regression search on the labels $0$ and $1$; only the value of the leaf differs.

## Finding the best split

Between two neighbouring values of $x_j$ every threshold gives the same split, so it is enough to try the midpoint between consecutive different values. With $\operatorname{SSE}(S)=\sum_{i\in S}y_i^2-\frac1n\bigl(\sum_{i\in S}y_i\bigr)^2$, the sum of squares is the same for all splits, and the smallest cost means the largest $s_L^2/n_L+s_R^2/n_R$, where $s_L,s_R$ are the sums of the targets on the two sides. After sorting, running sums give every score in constant time.

```{=latex}
\begin{algorithm}
\caption{Best split and tree}
\begin{algorithmic}
\INPUT Examples $S$ with targets $y_i$; largest depth $D$; smallest node to split $n_{\min}\ge2$
\PROCEDURE{BestSplit}{$S$}
    \STATE $s\gets\sum_{i\in S}y_i$; $n\gets\lvert S\rvert$; best score $\gets-\infty$; best split $\gets$ none
    \FOR{$j=1,\dots,p$}
        \STATE sort $S$ by $x_j$, giving the order $i_1,\dots,i_n$; $s_L\gets0$
        \FOR{$m=1,\dots,n-1$}
            \STATE $s_L\gets s_L+y_{i_m}$
            \IF{$x_{i_m,j}<x_{i_{m+1},j}$ and $\frac{s_L^2}{m}+\frac{(s-s_L)^2}{n-m}>$ best score}
                \STATE store this score and the split $\bigl(j,\tfrac12(x_{i_m,j}+x_{i_{m+1},j})\bigr)$
            \ENDIF
        \ENDFOR
    \ENDFOR
    \RETURN best split
\ENDPROCEDURE
\PROCEDURE{Grow}{$S$, depth}
    \IF{depth $=D$, or $\lvert S\rvert<n_{\min}$, or all $y_i$ are equal, or \CALL{BestSplit}{$S$} is none}
        \RETURN leaf with the mean of the $y_i$ (or the most frequent class)
    \ENDIF
    \STATE split $S$ into $S_L,S_R$ by the best split $(j,t)$
    \RETURN node $(j,t)$ with children \CALL{Grow}{$S_L$, depth $+1$} and \CALL{Grow}{$S_R$, depth $+1$}
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

A node costs $O(pn\log n)$ for sorting. The nodes of one level share the $N$ training examples, so a tree of depth $D$ takes $O(DpN\log N)$. No split exists when all examples of a node have the same $\mathbf x$. If two classes are equally frequent in a leaf, take the first in a fixed order. Both searches are followed in numbers in @exm-cart-regression and @exm-cart-classification.

*Weighted examples.* Boosting gives example $i$ a weight $w_i$. Replace $m$ and $n$ by the sums of the weights on the left and in the node, $s_L$ and $s$ by the sums of the $w_iy_i$, the mean in a leaf by the weighted mean, and the most frequent class by the class with the largest total weight.

*Several classes.* Keep one running count per class. With $a_k$ examples of class $k$ on the left and $b_k$ on the right, the score is $\sum_ka_k^2/m+\sum_kb_k^2/(n-m)$.

::: {#fig-classification-and-regression-trees-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.95cm, y=0.55cm]
\draw[->] (0.2,0) -- (7,0) node[lab, right] {$x$};
\draw[->] (0.2,0) -- (0.2,7) node[lab, above] {$y$};
\draw[faint] (3.5,0) -- (3.5,6.8);
\draw[faint] (1.5,0) -- (1.5,3);
\draw[faint] (4.5,0) -- (4.5,6.8);
\draw[hl] (0.5,1) -- (1.5,1) (1.5,2) -- (3.5,2) (3.5,5) -- (4.5,5) (4.5,6) -- (6.5,6);
\foreach \x/\y in {1/1,2/2,3/2,4/5,5/6,6/6} \fill[dot] (\x,\y) circle[pt];
\foreach \x in {1,...,6} \node[tick, below] at (\x,0) {$\x$};
\begin{scope}[xshift=9.4cm, yshift=0.35cm]
\node[lab] (r) at (2,5.6) {$x\le3.5$};
\node[lab] (a) at (0.5,3) {$x\le1.5$};
\node[lab] (b) at (3.5,3) {$x\le4.5$};
\node[lab] (c) at (-0.2,0.4) {$1$};
\node[lab] (d) at (1.2,0.4) {$2$};
\node[lab] (e) at (2.8,0.4) {$5$};
\node[lab] (f) at (4.2,0.4) {$6$};
\draw (r) -- node[tick, left] {yes} (a);
\draw (r) -- node[tick, right] {no} (b);
\draw (a) -- (c) (a) -- (d) (b) -- (e) (b) -- (f);
\end{scope}
\end{tikzpicture}
\end{center}
```

The regression tree of depth $2$ for the data of @exm-cart-regression, as a step function and as a tree

:::

## How large a tree

A split without gain can still be needed. Let the class of $(x_1,x_2)\in\{0,1\}^2$ be $1$ exactly when $x_1\ne x_2$, with one example per point. Every first split leaves both classes equally frequent on both sides, so it gains nothing, but after it one more split per side makes all leaves pure. So do not stop because the gain is $0$; stop at a depth $D$ or at a node size $n_{\min}$.

Grown to the end, a tree repeats the training set, noise included (@def-overfitting). Choose $D$ or $n_{\min}$ by the error on held-out examples. The alternative is *cost-complexity pruning*: grow a large tree and keep the subtree that minimises the total cost of its leaves plus $\alpha$ times their number. Compute it from the leaves upwards: let $C(v)=Q(v)+\alpha$ for a leaf $v$; at an inner node $v$ with children $l,r$ compare $Q(v)+\alpha$ with $C(l)+C(r)$, let $C(v)$ be the smaller number, and cut the tree at $v$ if it is the first. The number $\alpha$ is chosen by cross-validation (@def-cross-validation).

Why grow by the Gini index and not by the number of errors? Take $6$ examples of each class. The splits into $(5,2)$ and $(1,4)$ and into $(3,6)$ and $(3,0)$ both leave $3$ errors. The second has a pure side that needs no more work, and the Gini cost sees it: $\frac{2\cdot5\cdot2}7+\frac{2\cdot1\cdot4}5\approx4.46$ against $\frac{2\cdot3\cdot6}9+0=4$.

A split depends only on the order of the values of a feature, so features need no scaling. The weak point is variance: a small change of the data can change the first split and with it the whole tree. Averaging many trees repairs this (@def-bagging, @def-random-forest).
