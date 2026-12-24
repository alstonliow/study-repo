---
title: "Word2vec: the Skip-gram Model"
sources: [cs224na-2]
requires: [ai/linear-models/softmax-regression, ai/natural-language-processing/co-occurrence-vectors]
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N (Winter 2026), Assignment 2 part 1 (the mathematics of word2vec), in our own wording; the gradient derivation and the numeric example (checked against finite differences in Python) are our own. -->
<!-- Added 2026-12-25 (learning path, AI stage 5): negative sampling, its gradients, the training loop and the sampler, after Mikolov, Sutskever, Chen, Corrado and Dean (2013), in our own wording; no course source. -->

Count vectors (@sec-ai-natural-language-processing-co-occurrence-vectors) are computed from the whole corpus at once. Word2vec instead learns vectors by *predicting* context words from a centre word, with gradient descent.

::: {#def-skip-gram .definition name="Skip-gram model"}

Let $V$ be the vocabulary. Every word $w$ gets two vectors in $\mathbb{R}^d$: a *centre vector* $\mathbf{v}_w$ and an *outside vector* $\mathbf{u}_w$. Let $U\in\mathbb{R}^{d\times|V|}$ have the $\mathbf{u}_w$ as columns. For a centre word $c$ and a word $o$ in its context window, the model assigns
$$
P(O=o\mid C=c)=\frac{\exp(\mathbf{u}_o^\top\mathbf{v}_c)}{\sum_{w\in V}\exp(\mathbf{u}_w^\top\mathbf{v}_c)},
$$
that is, $\hat{\mathbf{y}}=\operatorname{softmax}(U^\top\mathbf{v}_c)$ (@def-softmax). The *naive-softmax loss* of one pair $(c,o)$ is $J(\mathbf{v}_c,o,U)=-\log P(O=o\mid C=c)$.

:::

Training slides a window over the corpus; each centre word is paired with each of the words within $m$ positions of it, and the losses are summed. The scores $\mathbf{u}_w^\top\mathbf{v}_c$ are bilinear in the two vectors, so the model is a softmax regression (@def-softmax) whose input is a lookup of $\mathbf{v}_c$ and whose weight matrix is $U^\top$.

::: {#fig-word2vec-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \w [count=\i from 0] in {turning,into,banking,crises,as} {\node[box] (w\i) at (\i*1.8,0) {\w};}
\node[hl box] at (3.6,0) {banking};
\foreach \i in {0,1,3,4} {\draw[map] (w2.north) to[bend left=25] (w\i.north);}
\node[lab] at (3.6,1.2) {predict each outside word from the centre word};
\end{tikzpicture}
\end{center}
```

Skip-gram with window size $2$: the centre word *banking* predicts each of the four words around it

:::

::: {#prp-cross-entropy-one-hot .proposition name="Naive softmax is a cross entropy"}

Let $\mathbf{y}$ be the one-hot vector of the true outside word $o$. Then $-\sum_{w\in V}y_w\log\hat y_w=-\log\hat y_o=J(\mathbf{v}_c,o,U)$.

:::

::: {.proof}

1. All terms with $w\ne o$ have $y_w=0$ and vanish.
2. The term $w=o$ has $y_o=1$, which leaves $-\log\hat y_o$.

:::

::: {#thm-skip-gram-gradients .theorem name="Gradients of the naive-softmax loss"}

With $\hat{\mathbf{y}}=\operatorname{softmax}(U^\top\mathbf{v}_c)$ and $\mathbf{y}$ the one-hot vector of $o$,
$$
\frac{\partial J}{\partial\mathbf{v}_c}=U(\hat{\mathbf{y}}-\mathbf{y}),\qquad
\frac{\partial J}{\partial\mathbf{u}_w}=(\hat y_w-y_w)\,\mathbf{v}_c\quad\text{for every }w\in V,
$$
so $\partial J/\partial U=\mathbf{v}_c(\hat{\mathbf{y}}-\mathbf{y})^\top$. The gradient with respect to $\mathbf{v}_c$ is zero exactly when $U\hat{\mathbf{y}}=\mathbf{u}_o$.

:::

::: {.proof}

1. Write $\mathbf{z}=U^\top\mathbf{v}_c$, so $J=-z_o+\log\sum_{w}e^{z_w}$.

2. Then $\partial J/\partial z_w=-y_w+e^{z_w}/\sum_{w'}e^{z_{w'}}=\hat y_w-y_w$.

3. Since $z_w=\mathbf{u}_w^\top\mathbf{v}_c$, the chain rule gives $\partial J/\partial\mathbf{u}_w=(\hat y_w-y_w)\mathbf{v}_c$ and $\partial J/\partial\mathbf{v}_c=\sum_w(\hat y_w-y_w)\mathbf{u}_w=U(\hat{\mathbf{y}}-\mathbf{y})$.

4. Since $U\mathbf{y}=\mathbf{u}_o$, the gradient for $\mathbf{v}_c$ is $U\hat{\mathbf{y}}-\mathbf{u}_o$, which is zero exactly when the model's expected outside vector $U\hat{\mathbf{y}}=\sum_w\hat y_w\mathbf{u}_w$ equals $\mathbf{u}_o$.

:::

The gradient of $\mathbf{v}_c$ is a difference of two vectors. A gradient step subtracts it, so $\mathbf{v}_c$ moves towards the true outside vector $\mathbf{u}_o$ and away from the model's current average $U\hat{\mathbf{y}}$ of outside vectors. For $\mathbf{u}_o$ itself the factor $\hat y_o-1<0$ makes the step add a multiple of $\mathbf{v}_c$, pulling $\mathbf{u}_o$ toward the centre vector; every other $\mathbf{u}_w$ is pushed away in proportion to its predicted probability.

::: {#exm-skip-gram-1 .example name="A three-word vocabulary"}

Let $d=2$, $U=\begin{pmatrix}1&0&1\\0&1&1\end{pmatrix}$, $\mathbf{v}_c=(0.5,-0.5)^\top$ and $o=3$. The scores are $\mathbf{z}=U^\top\mathbf{v}_c=(0.5,-0.5,0)^\top$, so $\hat{\mathbf{y}}\approx(0.506,0.186,0.307)^\top$ and $J=-\log0.307\approx1.180$. Then $\hat{\mathbf{y}}-\mathbf{y}\approx(0.506,0.186,-0.693)^\top$ and $\partial J/\partial\mathbf{v}_c=U(\hat{\mathbf{y}}-\mathbf{y})\approx(-0.186,-0.506)^\top$, which agrees with central finite differences.

:::

The denominator of $P(o\mid c)$ sums over all of $V$, so the loss and gradients of a single pair cost $O(|V|d)$, for every pair in the corpus. *Negative sampling* replaces the question "which word is it?" by yes-or-no questions: is $(c,w)$ a real pair? With the logistic function $\sigma(z)=1/(1+e^{-z})$, $\sigma(\mathbf{u}_w^\top\mathbf{v}_c)$ is read as the probability of yes, and $\sigma(-z)=1-\sigma(z)$ as that of no. Each real pair comes with only $K$ random words to say no to.

::: {#def-negative-sampling .definition name="Skip-gram with negative sampling"}

The *noise distribution* raises the word counts to the power $3/4$, which gives rare words a larger share than their frequency:
$$
P_n(w)=\frac{\operatorname{count}(w)^{3/4}}{\sum_{x\in V}\operatorname{count}(x)^{3/4}}.
$$
For a pair $(c,o)$, draw $K$ *negative words* $w_1,\dots,w_K$ independently from $P_n$; our convention is to draw again whenever the word drawn is $o$. The loss of the pair is
$$
J=-\log\sigma(\mathbf{u}_o^\top\mathbf{v}_c)-\sum_{k=1}^{K}\log\sigma(-\mathbf{u}_{w_k}^\top\mathbf{v}_c).
$$

:::

::: {#prp-negative-sampling-gradients .proposition name="Gradients with negative sampling"}

Put $g_o=\sigma(\mathbf{u}_o^\top\mathbf{v}_c)-1$ and $g_k=\sigma(\mathbf{u}_{w_k}^\top\mathbf{v}_c)$. Then
$$
\begin{aligned}
\frac{\partial J}{\partial\mathbf{v}_c}&=g_o\mathbf{u}_o+\sum_{k=1}^{K}g_k\mathbf{u}_{w_k},\\
\frac{\partial J}{\partial\mathbf{u}_o}&=g_o\mathbf{v}_c,\qquad
\frac{\partial J}{\partial\mathbf{u}_{w_k}}=g_k\mathbf{v}_c.
\end{aligned}
$$
A word drawn twice gets both contributions. All other vectors have gradient zero.

:::

::: {.proof}

1. Since $\sigma'(z)=\sigma(z)(1-\sigma(z))$, the derivative of $-\log\sigma(z)$ is $\sigma(z)-1$.

2. Similarly, the derivative of $-\log\sigma(-z)=-\log(1-\sigma(z))$ is $\sigma(z)$.

3. In the first term $z=\mathbf{u}_o^\top\mathbf{v}_c$, in the others $z=\mathbf{u}_{w_k}^\top\mathbf{v}_c$. The chain rule multiplies the derivative in $z$ by the other vector of the product.

:::

Training is stochastic gradient descent, one pair at a time. Start the centre vectors small and random and the outside vectors at $\mathbf{0}$: if both start at $\mathbf{0}$, every gradient is zero and nothing ever moves.

```{=latex}
\begin{algorithm}
\caption{Skip-gram with negative sampling}
\begin{algorithmic}
\INPUT token sequences over $V$ ($|V|\ge2$), window $m$, dimension $d$, $K$, rate $\eta$, epochs $T$
\OUTPUT vectors $v_w,u_w$ for every $w\in V$
\STATE count the words; build the table of $P_n$
\STATE each entry of $v_w\gets$ uniform in $[-0.5/d,0.5/d]$; $u_w\gets0$
\FOR{epoch $=1$ \textbf{to} $T$}
    \FOR{each sequence $s_1,\dots,s_n$ and position $t$}
        \FOR{$j=\max(1,t-m)$ \textbf{to} $\min(n,t+m)$, $j\ne t$}
            \STATE $c\gets s_t$; $o\gets s_j$; $w_0\gets o$
            \STATE draw $w_1,\dots,w_K$ from $P_n$, each different from $o$
            \STATE $g_0\gets\sigma(u_o^\top v_c)-1$
            \STATE $g_k\gets\sigma(u_{w_k}^\top v_c)$ for $k=1,\dots,K$
            \STATE $G\gets\sum_{k=0}^{K}g_ku_{w_k}$
            \FOR{$k=0$ \textbf{to} $K$}
                \STATE $u_{w_k}\gets u_{w_k}-\eta g_kv_c$
            \ENDFOR
            \STATE $v_c\gets v_c-\eta G$
        \ENDFOR
    \ENDFOR
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

All of $g_0,\dots,g_K$ and $G$ are computed from the old vectors, and $v_c$ changes last. One pair costs $O((K+1)d)$. To draw from $P_n$, store the running sums $C_i$ of $\operatorname{count}(w_i)^{3/4}$ once; then take $r$ uniform in $[0,C_{|V|})$ and find by binary search the first $i$ with $C_i>r$, in $O(\log|V|)$ time. Mikolov et al. (2013) report that $K$ from $5$ to $20$ suits small corpora and $2$ to $5$ large ones, and they also drop many occurrences of very frequent words before training. One step in numbers is in @exm-word2vec-negative-step.

The two vectors per word are separate parameters so that a word is not forced to be its own likely neighbour ($\mathbf{v}_w^\top\mathbf{v}_w$ would be large). After training one uses $\mathbf{v}_w$ alone or the average of $\mathbf{v}_w$ and $\mathbf{u}_w$.
