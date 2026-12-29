---
title: "Independent Components Analysis"
sources: [cs229-13]
requires: [ai/linear-models/logistic-regression, math/linear-algebra/matrix-methods/matrix-derivatives, math/probability/estimation/jointly-gaussian]
status: draft
---

<!-- Added 2026-11-21 from Stanford CS229 lecture notes (version of 23 August 2026), Chapter 13 (the cocktail party problem, ambiguities of ICA, densities under linear transformations, the maximum likelihood ICA algorithm with a logistic source model), in our own wording. The proofs and the gradient derivation are written out in steps. -->

Two microphones in a room record two people talking at once; each recording is a different mixture of the two voices. *Independent components analysis* (ICA) recovers the voices from the recordings alone, using only the assumption that the speakers are independent.

::: {#def-ica .definition name="The ICA model"}

A *source* vector $\mathbf{s}\in\mathbb{R}^d$ has independent coordinates $s_1,\dots,s_d$. We observe $\mathbf{x}=A\mathbf{s}$ for an unknown invertible *mixing matrix* $A$, for many independent draws $\mathbf{x}^{(i)}=A\mathbf{s}^{(i)}$. The goal is the *unmixing matrix* $W=A^{-1}$, which recovers $\mathbf{s}^{(i)}=W\mathbf{x}^{(i)}$. Write $\mathbf{w}_j^{\mathsf T}$ for the $j$th row of $W$, so that $s_j=\mathbf{w}_j^{\mathsf T}\mathbf{x}$.

:::

::: {#prp-ica-ambiguities .proposition name="What ICA cannot recover"}

1. If $P$ is a permutation matrix and $D$ an invertible diagonal matrix, the sources $PD\mathbf{s}$ are independent and the mixing matrix $A(PD)^{-1}$ produces the same observations. So the order, the scale and the sign of the sources cannot be recovered.
2. If the sources are $N(\mathbf{0},I)$, then for every orthogonal $R$ the mixing matrices $A$ and $AR$ give observations with the same distribution. So Gaussian sources cannot be unmixed beyond a rotation.

:::

::: {.proof}

1. The coordinates of $PD\mathbf{s}$ are the $s_j$ scaled and reordered, still independent, and $A(PD)^{-1}(PD\mathbf{s})=A\mathbf{s}$.

2. With $\mathbf{s}\sim N(\mathbf{0},I)$, $A\mathbf{s}\sim N(\mathbf{0},AA^{\mathsf T})$ and $AR\mathbf{s}\sim N(\mathbf{0},ARR^{\mathsf T}A^{\mathsf T})=N(\mathbf{0},AA^{\mathsf T})$ (@thm-jointly-gaussian-properties). A Gaussian vector's distribution is determined by its mean and covariance, so the two observation distributions coincide.

:::

So ICA needs non-Gaussian sources. The converse also holds (it is not shown here): if at most one source is Gaussian, the sources are determined up to order, scale and sign. For audio these hardly matter.

::: {#prp-density-linear-map .proposition name="Density under an invertible linear map"}

If $\mathbf{s}$ has density $p_{\mathbf{s}}$ and $\mathbf{x}=A\mathbf{s}$ with $A$ invertible, then with $W=A^{-1}$,

$$
p_{\mathbf{x}}(\mathbf{x})=p_{\mathbf{s}}(W\mathbf{x})\,\lvert\det W\rvert.
$$

:::

::: {.proof}

1. For a region $B$, $P(\mathbf{x}\in B)=P(\mathbf{s}\in WB)=\int_{WB}p_{\mathbf{s}}(\mathbf{u})\,d\mathbf{u}$.

2. Substitute $\mathbf{u}=W\mathbf{x}$. A linear map multiplies every volume by $\lvert\det W\rvert$, so $d\mathbf u=\lvert\det W\rvert\,d\mathbf x$ (@thm-change-of-variables is the case of two dimensions), and the integral becomes $\int_Bp_{\mathbf{s}}(W\mathbf{x})\,\lvert\det W\rvert\,d\mathbf{x}$.

3. Since this holds for every $B$, the integrand is the density of $\mathbf{x}$.

:::

The factor $\lvert\det W\rvert$ is not optional: for $s$ uniform on $[0,1]$ and $x=2s$, the density of $x$ is $\tfrac12$ on $[0,2]$, not $1$.

::: {#def-ica-algorithm .definition name="Maximum likelihood ICA"}

Model each source with the density $g'$ of the logistic distribution, where $g(u)=1/(1+e^{-u})$ is the sigmoid. The density $g'$ is symmetric about $0$ and has heavier tails than a Gaussian, as speech does. By @prp-density-linear-map the log-likelihood of $W$ is

$$
\ell(W)=\sum_{i=1}^N\Bigl(\sum_{j=1}^d\log g'\bigl(\mathbf{w}_j^{\mathsf T}\mathbf{x}^{(i)}\bigr)+\log\lvert\det W\rvert\Bigr).
$$

*ICA by stochastic gradient ascent* updates, for one example $\mathbf{x}$ at a time,

$$
W\leftarrow W+\alpha\Bigl(\bigl(\mathbf 1-2g(W\mathbf{x})\bigr)\mathbf{x}^{\mathsf T}+(W^{\mathsf T})^{-1}\Bigr),
$$

where $g$ is applied entrywise and $\mathbf 1$ is the vector of ones. The recovered sources are $W\mathbf{x}^{(i)}$.

:::

::: {#thm-ica-gradient .theorem name="Gradient of the ICA log-likelihood"}

The term of $\ell$ for one example has gradient $\bigl(\mathbf 1-2g(W\mathbf{x})\bigr)\mathbf{x}^{\mathsf T}+(W^{\mathsf T})^{-1}$ with respect to $W$, so @def-ica-algorithm is stochastic gradient ascent on $\ell$.

:::

::: {.proof}

1. Since $g'=g(1-g)$ (@prp-logistic-function), $\log g'(u)=\log g(u)+\log(1-g(u))$, and its derivative is $\dfrac{g'}{g}-\dfrac{g'}{1-g}=(1-g)-g=1-2g(u)$.

2. The term $\log g'(\mathbf{w}_j^{\mathsf T}\mathbf{x})$ depends only on row $j$ of $W$, with gradient $\bigl(1-2g(\mathbf{w}_j^{\mathsf T}\mathbf{x})\bigr)\mathbf{x}^{\mathsf T}$ in that row. Stacking the rows gives $\bigl(\mathbf 1-2g(W\mathbf{x})\bigr)\mathbf{x}^{\mathsf T}$.

3. For $\log\lvert\det W\rvert$, the gradient is $(W^{-1})^{\mathsf T}=(W^{\mathsf T})^{-1}$ by @cor-log-det-differential.

:::

## Writing the program

```{=latex}
\begin{algorithm}
\caption{ICA by stochastic gradient ascent}
\begin{algorithmic}
\INPUT Observations $\mathbf x^{(1)},\dots,\mathbf x^{(N)}$, batch size $B$, first step size $\alpha_0$, number of passes $T$
\STATE subtract the mean of the $\mathbf x^{(i)}$ from each of them
\STATE $W\gets I$
\FOR{$t=1,\dots,T$}
    \STATE $\alpha\gets\alpha_0/t$; put the observations in a random order
    \FOR{each batch $X_B$ of $B$ observations, one per column}
        \STATE $W\gets W+\alpha\Bigl(\frac1B\bigl(\mathbf 1-2g(WX_B)\bigr)X_B^{\mathsf T}+(W^{\mathsf T})^{-1}\Bigr)$
    \ENDFOR
\ENDFOR
\RETURN $W$
\end{algorithmic}
\end{algorithm}
```

- The data are centred because the logistic density is symmetric about $0$.
- $1-2g(u)=-\tanh(u/2)$, which does not overflow.
- Every step inverts $W$. A batch of $100$ observations needs one inversion instead of $100$.
- With a constant step the iterates keep jumping, so the step shrinks. For the experiment of @exm-ica-experiment $B=1$, $\alpha_0=0.01$ and $20$ passes are enough. The gradient is a mean over the batch, so a larger $B$ makes fewer steps of the same size and needs a larger $\alpha_0$ and more passes: $B=100$, $\alpha_0=0.3$ and $100$ passes give a similar result there.
- Neighbouring samples of a recording are not independent. The random order removes this dependence from the batches.

The model density matters. With the logistic density, sources with heavy tails are recovered, but sources with light tails, for example uniform ones, are not: the likelihood then prefers a wrong rotation. @exm-ica-experiment shows both.

PCA (@def-pca-procedure) finds orthogonal directions of large variance, and for a Gaussian there is nothing more to find. ICA uses more than the covariance and finds independent directions, which need not be orthogonal.
