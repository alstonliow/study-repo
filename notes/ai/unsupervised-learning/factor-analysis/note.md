---
title: "Factor Analysis"
sources: [res-stanford-cs229-see-notes-factor-analysis]
requires: [ai/unsupervised-learning/em-algorithm]
status: draft
---

<!-- Added 2026-12-28 from the CS229 lecture notes of the public course (Andrew Ng), handout 9 (too few points for a full covariance, the factor analysis model, its EM algorithm), in our own wording. The posterior in the form with a k by k inverse, the M-step row by row, the rotation, the change of units and the numbers are our own (computed by a script). -->

A Gaussian on $\mathbb R^d$ has a full covariance matrix, about $d^2/2$ numbers. From $N\le d$ points it cannot be estimated: the empirical covariance has rank at most $N-1$, so it has no inverse and gives no density. A diagonal covariance can be fitted, but it ignores every correlation. *Factor analysis* lies in between: a few hidden variables produce all the correlations.

::: {#def-factor-analysis .definition name="Factor analysis model"}

Let $k<d$. The latent *factors* are $\mathbf z\sim N(\mathbf 0,I_k)$, and the observation is
$$
\mathbf x=\boldsymbol\mu+\Lambda\mathbf z+\boldsymbol\varepsilon,\qquad\boldsymbol\varepsilon\sim N(\mathbf 0,\Psi)\ \text{independent of }\mathbf z,
$$
with $\boldsymbol\mu\in\mathbb R^d$, the *loading matrix* $\Lambda\in\mathbb R^{d\times k}$ and a diagonal $\Psi=\operatorname{diag}(\psi_1,\dots,\psi_d)$, $\psi_j>0$.

:::

::: {#fig-factor-analysis-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm, y=1cm]
\draw[->] (-4.4,0) -- (4.6,0) node[lab, right] {$x_1$};
\draw[->] (0,-2.4) -- (0,2.6) node[lab, above] {$x_2$};
\draw[emph] (-4.2,-2.1) -- (4.2,2.1);
\foreach \z in {-1.5,0.5,1.5} {
  \draw[faint] (2*\z,\z) ellipse [x radius=0.4, y radius=0.6];
  \fill[dot] (2*\z,\z) circle[pt];
}
\foreach \x/\y in {-3.3/-1.1,-2.7/-1.9,0.8/0.9,1.2/0.1,2.7/1.9,3.2/1.2} \draw (\x,\y) node[lab] {$\times$};
\node[lab, right] at (3.4,1.3) {$\Lambda z$};
\end{tikzpicture}
\end{center}
```

One factor in the plane, $\boldsymbol\mu=\mathbf 0$: $z$ chooses a point $\Lambda z$ on a line, and noise with a diagonal covariance (ellipses) moves the observation ($\times$) off the line

:::

::: {#prp-factor-analysis-posterior .proposition name="Distribution of the data and of the factors"}

In the model, $\mathbf x\sim N(\boldsymbol\mu,\Lambda\Lambda^{\mathsf T}+\Psi)$, and given $\mathbf x$ the factors are $N(\mathbf m,G)$ with
$$
G=(I_k+\Lambda^{\mathsf T}\Psi^{-1}\Lambda)^{-1},\qquad\mathbf m=G\Lambda^{\mathsf T}\Psi^{-1}(\mathbf x-\boldsymbol\mu).
$$

:::

::: {.proof}

1. $(\mathbf z,\mathbf x)$ is an affine function of the Gaussian vector $(\mathbf z,\boldsymbol\varepsilon)$, so it is jointly Gaussian. Its blocks are $\operatorname{Cov}(\mathbf z)=I$, $\operatorname{Cov}(\mathbf x,\mathbf z)=\Lambda$ and $C=\operatorname{Cov}(\mathbf x)=\Lambda\Lambda^{\mathsf T}+\Psi$.

2. By @thm-jointly-gaussian-conditional, $\mathbf z$ given $\mathbf x$ is Gaussian with mean $\Lambda^{\mathsf T}C^{-1}(\mathbf x-\boldsymbol\mu)$ and covariance $I-\Lambda^{\mathsf T}C^{-1}\Lambda$.

3. We have $G^{-1}\Lambda^{\mathsf T}=\Lambda^{\mathsf T}+\Lambda^{\mathsf T}\Psi^{-1}\Lambda\Lambda^{\mathsf T}=\Lambda^{\mathsf T}\Psi^{-1}(\Psi+\Lambda\Lambda^{\mathsf T})=\Lambda^{\mathsf T}\Psi^{-1}C$. Multiply by $G$ from the left and by $C^{-1}$ from the right: $\Lambda^{\mathsf T}C^{-1}=G\Lambda^{\mathsf T}\Psi^{-1}$. This is the mean.

4. The covariance is $I-G\Lambda^{\mathsf T}\Psi^{-1}\Lambda=G(G^{-1}-\Lambda^{\mathsf T}\Psi^{-1}\Lambda)=G$.

:::

This form inverts a $k\times k$ matrix and the diagonal $\Psi$, not a $d\times d$ matrix. The covariance $G$ is the same for all observations.

*What the data cannot tell.* For an orthogonal $R$, $(\Lambda R)(\Lambda R)^{\mathsf T}=\Lambda\Lambda^{\mathsf T}$. So $\Lambda$ and $\Lambda R$ describe the same distribution, and single loadings have a meaning only after a choice of rotation.

## Fitting by EM

For any covariance the likelihood of a Gaussian sample is largest at $\boldsymbol\mu=\bar{\mathbf x}$, so $\boldsymbol\mu$ is computed once. Write $\tilde{\mathbf x}^{(i)}=\mathbf x^{(i)}-\bar{\mathbf x}$ and $S=\frac1N\sum_i\tilde{\mathbf x}^{(i)}\tilde{\mathbf x}^{(i)\mathsf T}$. The E-step (@def-em-general) computes $G$ and the means $\mathbf m_i$ by @prp-factor-analysis-posterior.

::: {#thm-factor-analysis-m-step .theorem name="M-step of factor analysis"}

If the posterior of $\mathbf z^{(i)}$ is $N(\mathbf m_i,G)$, the M-step is
$$
\Lambda=\Bigl(\sum_i\tilde{\mathbf x}^{(i)}\mathbf m_i^{\mathsf T}\Bigr)\Bigl(\sum_i\mathbf m_i\mathbf m_i^{\mathsf T}+NG\Bigr)^{-1},\qquad
\Psi=\operatorname{diag}\Bigl(S-\frac1N\Lambda\sum_i\mathbf m_i\tilde{\mathbf x}^{(i)\mathsf T}\Bigr),
$$
where $\operatorname{diag}$ keeps the diagonal entries and $\Psi$ uses the new $\Lambda$.

:::

::: {.proof}

1. The distribution of $\mathbf z$ has no parameters, so the M-step maximises $\sum_iE\bigl[\log p(\mathbf x^{(i)}\mid\mathbf z)\bigr]$ with $\mathbf z\sim N(\mathbf m_i,G)$. Let $\boldsymbol\lambda_j^{\mathsf T}$ be row $j$ of $\Lambda$. Since $\Psi$ is diagonal, the objective is, up to a constant, the sum over $j$ of
$$
-\frac N2\log\psi_j-\frac{c_j}{2\psi_j},\qquad c_j=\sum_iE\bigl[(\tilde x^{(i)}_j-\boldsymbol\lambda_j^{\mathsf T}\mathbf z)^2\bigr].
$$

2. For the posterior, $E[\mathbf z]=\mathbf m_i$ and $E[\mathbf z\mathbf z^{\mathsf T}]=\mathbf m_i\mathbf m_i^{\mathsf T}+G$. With $A=\sum_i\mathbf m_i\mathbf m_i^{\mathsf T}+NG$ and $\mathbf b_j=\sum_i\tilde x_j^{(i)}\mathbf m_i$,
$$
c_j=\sum_i(\tilde x_j^{(i)})^2-2\boldsymbol\lambda_j^{\mathsf T}\mathbf b_j+\boldsymbol\lambda_j^{\mathsf T}A\boldsymbol\lambda_j .
$$

3. $A$ is positive definite because $G$ is. So $c_j$ is smallest for $A\boldsymbol\lambda_j=\mathbf b_j$, whatever $\psi_j$ is. These are normal equations; the rows together are $\Lambda A=\sum_i\tilde{\mathbf x}^{(i)}\mathbf m_i^{\mathsf T}$.

4. At this $\boldsymbol\lambda_j$, $c_j=\sum_i(\tilde x_j^{(i)})^2-\boldsymbol\lambda_j^{\mathsf T}\mathbf b_j$, which is $N$ times the $j$th diagonal entry in the theorem.

5. The derivative of $-\frac N2\log\psi_j-\frac{c_j}{2\psi_j}$ is $\frac{c_j-N\psi_j}{2\psi_j^2}$, positive below $c_j/N$ and negative above. So $\psi_j=c_j/N$.

:::

The term $NG$ is easy to lose. EM needs the uncertainty of the factors, $E[\mathbf z\mathbf z^{\mathsf T}]$ and not only $E[\mathbf z]$.

```{=latex}
\begin{algorithm}
\caption{EM for factor analysis}
\begin{algorithmic}
\INPUT Centred data $\tilde X\in\mathbb R^{N\times d}$ (one observation per row), number of factors $k$
\STATE $S\gets\tilde X^{\mathsf T}\tilde X/N$; $\Psi\gets\operatorname{diag}(S)$; $\Lambda\gets$ random entries
\REPEAT
    \STATE $G\gets(I+\Lambda^{\mathsf T}\Psi^{-1}\Lambda)^{-1}$; $M\gets\tilde X\Psi^{-1}\Lambda G$ \COMMENT{E-step, row $i$ of $M$ is $\mathbf m_i^{\mathsf T}$}
    \STATE $\Lambda\gets\tilde X^{\mathsf T}M\,(M^{\mathsf T}M+NG)^{-1}$ \COMMENT{M-step}
    \STATE $\Psi\gets\operatorname{diag}(S-\Lambda M^{\mathsf T}\tilde X/N)$
\UNTIL{the log-likelihood changes by less than a tolerance}
\RETURN $\Lambda,\Psi$
\end{algorithmic}
\end{algorithm}
```

The log-likelihood is $-\frac N2\bigl(d\log2\pi+\log\det C+\operatorname{tr}(C^{-1}S)\bigr)$ with $C=\Lambda\Lambda^{\mathsf T}+\Psi$. By @thm-em-monotone it never decreases; if it does, the program is wrong. Do not start with $\Lambda=0$, which is a fixed point, nor with equal columns, which stay equal. If some $\psi_j$ runs to $0$, keep it above a small bound. A run with one factor is @exm-factor-analysis-one-factor.

## Factor analysis and PCA

Both describe $\mathbf x$ by $k<d$ numbers. PCA (@def-pca-procedure) looks for directions of large total variance; factor analysis explains the correlations and leaves to every coordinate its own noise $\psi_j$. If the coordinates are measured in other units, $\mathbf x'=D\mathbf x$ with $D$ diagonal, every likelihood is only multiplied by the constant $\lvert\det D\rvert^{-N}$. So factor analysis finds the same factors (up to a rotation), with $D\Lambda$ and $D\Psi D$ in place of $\Lambda$ and $\Psi$. The principal directions change.

With equal noise, $\Psi=\sigma^2I$, the model is called *probabilistic PCA*. What happens as $\sigma\to0$ is @prob-cs229hw-4-q2.
