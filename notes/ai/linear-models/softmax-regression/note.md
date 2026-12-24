---
title: "Softmax and Cross Entropy"
sources: [cs221-3]
requires: [ai/linear-models/logistic-regression, math/probability/information-measures/entropy]
aliases: [ai/machine-learning/softmax-regression]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-18 from Stanford CS221 (lecture code, commit 3ac2452), Lecture 3 (multiclass classification, softmax, cross entropy), in our own wording. Gibbs' inequality, the gradient formula and the two-class reduction are our own additions; proofs written out in steps. -->

How can a linear model choose among $K$ classes $y\in\{0,\dots,K-1\}$ and say how sure it is? It computes one logit per class and turns the logits into a probability distribution.

::: {#def-softmax .definition name="Softmax"}

The *softmax* of a vector of logits $\mathbf{z}=(z_0,\dots,z_{K-1})\in\mathbb{R}^K$ is the probability vector

$$
\begin{gathered}
\operatorname{softmax}(\mathbf{z})_k=\frac{e^{z_k}}{\sum_{j=0}^{K-1}e^{z_j}}, \\
k=0,\dots,K-1.
\end{gathered}
$$

The *multiclass linear model* has a weight vector $\mathbf{w}_k$ and bias $b_k$ for each class, that is, a matrix $W$ with rows $\mathbf{w}_k^{\mathsf T}$ and a vector $\mathbf{b}$, and sets $p_\theta(k\mid\mathbf{x})=\operatorname{softmax}(W\mathbf{x}+\mathbf{b})_k$. It predicts the class of largest logit.

:::

::: {#fig-softmax-regression-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw (0,0) -- (3.2,0);
\path[bar] (0.20,0) rectangle (0.60,1.40);
\node[tick, above] at (0.40,1.40) {$2.0$};
\path[bar] (0.95,0) rectangle (1.35,0.70);
\node[tick, above] at (1.15,0.70) {$1.0$};
\path[bar] (1.70,0) rectangle (2.10,0.07);
\node[tick, above] at (1.90,0.07) {$0.1$};
\path[bar] (2.45,0) rectangle (2.85,-0.70);
\node[tick, below] at (2.65,-0.70) {$-1.0$};
\node[tick] at (1.6,-1.3) {logits $\mathbf z$};
\draw[map] (3.4,0.5) -- node[tick, above] {softmax} (4.8,0.5);
\begin{scope}[xshift=5.0cm]
\draw (0,0) -- (3.2,0);
\path[hl cell] (0.20,0) rectangle (0.60,1.53);
\node[tick, above] at (0.40,1.53) {$0.64$};
\path[hl cell] (0.95,0) rectangle (1.35,0.56);
\node[tick, above] at (1.15,0.56) {$0.23$};
\path[hl cell] (1.70,0) rectangle (2.10,0.23);
\node[tick, above] at (1.90,0.23) {$0.10$};
\path[hl cell] (2.45,0) rectangle (2.85,0.08);
\node[tick, above] at (2.65,0.08) {$0.03$};
\node[tick] at (1.6,-1.3) {probabilities};
\end{scope}
\end{tikzpicture}
\end{center}
```

Softmax turns logits $\mathbf z=(2,1,0.1,-1)$ into probabilities: it keeps the order, makes every entry positive and normalizes the sum to $1$

:::

::: {#prp-softmax-shift .proposition name="Softmax ignores a common shift"}

For every $c\in\mathbb{R}$, $\operatorname{softmax}(\mathbf{z}+c\mathbf{1})=\operatorname{softmax}(\mathbf{z})$. With $K=2$, $\operatorname{softmax}(z_0,z_1)_1=\sigma(z_1-z_0)$, the logistic function of the difference of logits.

:::

::: {.proof}

1. Each term $e^{z_k+c}=e^c e^{z_k}$, so numerator and denominator are both multiplied by $e^c$.

2. For $K=2$, divide numerator and denominator by $e^{z_1}$: $\dfrac{e^{z_1}}{e^{z_0}+e^{z_1}}=\dfrac{1}{1+e^{-(z_1-z_0)}}=\sigma(z_1-z_0)$.

:::

So binary logistic regression is the case $K=2$ with a single logit $z_1-z_0$. In code the shift is used with $c=-\max_k z_k$, which keeps the exponentials from overflowing.

The *cross entropy* of a prediction $q$ against a target distribution $p$ is $H(p,q)=-\sum_kp_k\log q_k$ (@def-cross-entropy). It is smallest when $q=p$ (@thm-gibbs-inequality).

::: {#def-cross-entropy-loss .definition name="Cross entropy loss"}

For the multiclass linear model and an example $(\mathbf{x},y)$, take the target to be the one-hot distribution on $y$. Its cross entropy with the prediction is the *cross entropy loss*

$$
\begin{aligned}
&\text{Loss}(\mathbf{x},y,\theta)\\
&\quad=-\log\operatorname{softmax}(W\mathbf{x}+\mathbf{b})_y ,
\end{aligned}
$$

the negative log probability of the correct class. For $K=2$ it is the logistic loss.

:::

::: {#fig-softmax-regression-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (4.6,0) node[lab, right] {$p_y$};
\draw[->] (0,0) -- (0,2.8) node[lab, above] {loss};
\draw[emph, domain=0.12:4, samples=80, smooth, variable=\x] plot ({\x}, {-0.6*ln(\x/4)});
\draw (4,0) -- (4,-0.08) node[tick, below] {$1$};
\draw (2,0) -- (2,-0.08) node[tick, below] {$\tfrac12$};
\end{tikzpicture}
\end{center}
```

The cross entropy loss $-\log p_y$ as a function of the probability $p_y$ given to the correct class: $0$ when $p_y=1$ and unbounded as $p_y\to0$

:::

::: {#thm-cross-entropy-gradient .theorem name="Gradient of the cross entropy loss"}

Let $\mathbf{z}=W\mathbf{x}+\mathbf{b}$, $\mathbf{q}=\operatorname{softmax}(\mathbf{z})$ and $\mathbf{e}_y$ the one-hot vector of $y$. Then

$$
\begin{gathered}
\nabla_{\mathbf{z}}\text{Loss}=\mathbf{q}-\mathbf{e}_y, \\
\nabla_{W}\text{Loss}=(\mathbf{q}-\mathbf{e}_y)\,\mathbf{x}^{\mathsf T}, \\
\nabla_{\mathbf{b}}\text{Loss}=\mathbf{q}-\mathbf{e}_y.
\end{gathered}
$$

:::

::: {.proof}

1. $\text{Loss}=-z_y+\log\sum_j e^{z_j}$.

2. Differentiating in $z_k$: $\dfrac{\partial\,\text{Loss}}{\partial z_k}=-\mathbf{1}[k=y]+\dfrac{e^{z_k}}{\sum_j e^{z_j}}=q_k-\mathbf{1}[k=y]$.

3. Since $z_k=\mathbf{w}_k\cdot\mathbf{x}+b_k$, we have $\partial z_k/\partial W_{kj}=x_j$, $\partial z_k/\partial b_k=1$, and $z_k$ does not depend on the other rows. The chain rule gives $\partial\,\text{Loss}/\partial W_{kj}=(q_k-\mathbf{1}[k=y])\,x_j$ and $\partial\,\text{Loss}/\partial b_k=q_k-\mathbf{1}[k=y]$.

:::

::: {#exm-softmax-regression-1 .example name="Three classes"}

Logits $\mathbf{z}=(1,2,3)$ give $\operatorname{softmax}(\mathbf{z})\approx(0.090,\,0.245,\,0.665)$, the same as for $(101,102,103)$. If the target is class $0$, the loss is $-\log0.090\approx2.41$, and the gradient with respect to the logits is $\mathbf{q}-\mathbf{e}_0\approx(-0.910,\,0.245,\,0.665)$: gradient descent raises the logit of the target class and lowers the others in proportion to their probabilities.

:::

**Training.** Compute the loss from the logits, without forming small probabilities first: with $M=\max_jz_j$,
$$\begin{aligned}
\text{Loss} &=\log\sum_je^{z_j}-z_y \\
&=M+\log\sum_je^{z_j-M}-z_y.
\end{aligned}$$
As for two classes, on separable data the weights grow for ever, so stop on a small gradient or a step limit, and add the penalty $\frac\lambda2\sum_{k,j}W_{kj}^2$.

```{=latex}
\begin{algorithm}
\caption{Softmax regression by gradient descent}
\begin{algorithmic}
\INPUT $(\mathbf{x}^{(i)},y^{(i)})$, $i=1,\dots,N$, learning rate $\eta$, penalty $\lambda\ge0$, step limit $T$, tolerance $\epsilon$
\STATE $W\gets0$ ($K\times d$); $\mathbf{b}\gets\mathbf{0}$
\FOR{$t=1$ \TO $T$}
    \STATE $G\gets\lambda W$; $\mathbf{g}\gets\mathbf{0}$
    \FOR{$i=1$ \TO $N$}
        \STATE $\mathbf{z}\gets W\mathbf{x}^{(i)}+\mathbf{b}$
        \STATE $\mathbf{q}\gets$ softmax of $\mathbf{z}-\max_jz_j$
        \STATE $\mathbf{r}\gets\mathbf{q}-\mathbf{e}_{y^{(i)}}$
        \STATE $G\gets G+\frac1N\,\mathbf{r}\,\mathbf{x}^{(i)\mathsf T}$
        \STATE $\mathbf{g}\gets\mathbf{g}+\frac1N\,\mathbf{r}$
    \ENDFOR
    \IF{$\lVert(G,\mathbf{g})\rVert\le\epsilon$}
        \RETURN $(W,\mathbf{b})$
    \ENDIF
    \STATE $W\gets W-\eta\,G$
    \STATE $\mathbf{b}\gets\mathbf{b}-\eta\,\mathbf{g}$
\ENDFOR
\RETURN $(W,\mathbf{b})$
\end{algorithmic}
\end{algorithm}
```
