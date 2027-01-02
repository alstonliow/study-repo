---
title: "Evaluating Generative Models"
sources: []
requires: [ai/deep-unsupervised-learning/generative-modeling-problem, math/linear-algebra/positive-definite/singular-value-decomposition]
status: draft
---

<!-- Added 2027-01-01; definitions from general knowledge of the two scores, proofs and wording our own. TODO: source. Inception score: Salimans et al. 2016; Fréchet inception distance: Heusel et al. 2017; neither paper is in raw/. 2027-01-02: the protocol, from the README of the official FID program (bioinf-jku/TTUR), the README of pytorch-fid and the code of openai/improved-gan, in our own words. -->

Two trained models give samples: which is better, and did your program reproduce a paper's number? A likelihood is a number to compare, but a GAN (@def-gan) has none. So papers report two kinds of number, one for models with a likelihood and one computed from samples alone.

::: {#def-bits-per-dimension .definition name="Bits per dimension"}

Let each example have $D$ discrete entries, for images the pixel values, and let $L$ be the model's negative log-likelihood of a test example in nats. The *bits per dimension* is

$$
\text{bpd}=\frac{L}{D\log2},
$$

averaged over the test set.

:::

It is the average number of bits per entry, so images of different sizes can be compared. A flow has a continuous density. Its number is comparable only after uniform noise has turned the integer pixel values into continuous ones (*dequantisation*), and only with the same preprocessing.

Without a likelihood, a pretrained classifier can judge the samples. A good sample should get a confident class, and the samples together should cover many classes.

::: {#def-inception-score .definition name="Inception score"}

A fixed classifier gives $p(y\mid\mathbf x)$ over $K$ classes. Draw $\mathbf x$ from the model $p_g$ and let $p(y)=\mathbb E_{\mathbf x}\,p(y\mid\mathbf x)$. Then

$$
\text{IS}=\exp\Bigl(\mathbb E_{\mathbf x}\,D_{\mathrm{KL}}\bigl(p(y\mid\mathbf x)\,\|\,p(y)\bigr)\Bigr).
$$

:::

::: {#prp-inception-score-range .proposition name="Range of the inception score"}

$1\le\text{IS}\le K$.

:::

::: {.proof}

1. Each divergence is at least $0$ (@thm-gibbs-inequality), so $\text{IS}\ge1$.
2. Write $H$ for entropy. Since $\mathbb E_{\mathbf x}\,p(y\mid\mathbf x)=p(y)$, the exponent is

   $$
   \begin{aligned}
   &\mathbb E_{\mathbf x}\sum_yp(y\mid\mathbf x)\log\frac{p(y\mid\mathbf x)}{p(y)}\\
   &\qquad=H(Y)-\mathbb E_{\mathbf x}H\bigl(p(\cdot\mid\mathbf x)\bigr).
   \end{aligned}
   $$

3. Entropies are not negative and $H(Y)\le\log K$, so the exponent is at most $\log K$.

:::

The score never looks at real data. A model that draws one perfect picture of each class, all equally often, gets the maximum $K$.

The second score compares real and generated samples. Both are mapped to feature vectors, for images by a layer of a pretrained Inception network, and each set is summarised by its mean and covariance. Here $A^{1/2}$ is the square root of a symmetric positive semidefinite matrix $A$: the same eigenvectors, with the square roots of the eigenvalues.

::: {#def-frechet-inception-distance .definition name="Fréchet inception distance"}

Let $\boldsymbol\mu_1,\Sigma_1$ be the mean and covariance of the real features, and $\boldsymbol\mu_2,\Sigma_2$ those of the generated ones (divisor $n-1$). Then

$$
\begin{aligned}
\text{FID}={}&\lVert\boldsymbol\mu_1-\boldsymbol\mu_2\rVert^2+\operatorname{tr}\Sigma_1+\operatorname{tr}\Sigma_2\\
&-2\operatorname{tr}\bigl(\Sigma_1^{1/2}\Sigma_2\Sigma_1^{1/2}\bigr)^{1/2}.
\end{aligned}
$$

:::

::: {#fig-evaluating-generative-models-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (r) at (0,0.8) {real\\samples};
\node[box] (g) at (0,-0.8) {generated\\samples};
\node[box] (f) at (2.8,0) {feature\\network};
\node[box] (a) at (5.6,0.8) {$\boldsymbol\mu_1,\Sigma_1$};
\node[box] (b) at (5.6,-0.8) {$\boldsymbol\mu_2,\Sigma_2$};
\node[hl box] (d) at (7.9,0) {FID};
\draw[->] (r) -- (f); \draw[->] (g) -- (f);
\draw[->] (f) -- (a); \draw[->] (f) -- (b);
\draw[->] (a) -- (d); \draw[->] (b) -- (d);
\end{tikzpicture}
\end{center}
```

The Fréchet inception distance compares only the means and covariances of the two sets of features.

:::

::: {#prp-fid-zero .proposition name="When the distance is zero"}

$\text{FID}\ge0$, and $\text{FID}=0$ exactly when the two means and the two covariances agree.

:::

::: {.proof}

The idea is that the covariance part is the smallest squared distance between the two square roots, over all orthogonal turns $U$. Write $R_i=\Sigma_i^{1/2}$.

1. For an orthogonal $U$, expanding the Frobenius norm gives

   $$
   \begin{aligned}
   \lVert R_1-UR_2\rVert_F^2={}&\operatorname{tr}\Sigma_1+\operatorname{tr}\Sigma_2\\
   &-2\operatorname{tr}(UR_2R_1).
   \end{aligned}
   $$

2. Let $R_2R_1=PSQ^\top$ be a singular value decomposition (@thm-svd) with singular values $s_i$. Then $\operatorname{tr}(UPSQ^\top)=\sum_i(Q^\top UP)_{ii}\,s_i\le\sum_is_i$, because no entry of an orthogonal matrix exceeds $1$. Equality holds for $U=QP^\top$.
3. The $s_i$ are the square roots of the eigenvalues of $(R_2R_1)^\top(R_2R_1)=R_1\Sigma_2R_1$, so $\sum_is_i=\operatorname{tr}(R_1\Sigma_2R_1)^{1/2}$.
4. Hence $\text{FID}=\lVert\boldsymbol\mu_1-\boldsymbol\mu_2\rVert^2+\min_U\lVert R_1-UR_2\rVert_F^2\ge0$.
5. If $\text{FID}=0$, the means agree and $R_1=UR_2$ for some $U$. Then $\Sigma_1=R_1^\top R_1=R_2U^\top UR_2=\Sigma_2$. Conversely, equal means and covariances give $0$ with $U=I$.

:::

To reproduce a number from a paper, the whole protocol must agree, not only the formula. The official program takes the features of the last average pooling layer of Inception (*pool3*, $2048$ numbers per image). It needs more than $2048$ samples, or the covariances do not have full rank, and its authors ask for at least $10000$, because the FID of a small sample comes out too large. Ports that resize the images differently give slightly different values. The inception score is usually computed on ten equal parts of the samples and reported as their mean and standard deviation. So state the program, the number of samples and the real images used.

A program needs one eigendecomposition for the square root and one more for the last trace.

```{=latex}
\begin{algorithm}
\caption{Fréchet inception distance}
\begin{algorithmic}
\INPUT real features $X$ ($n\times d$), generated $Y$ ($m\times d$)
\OUTPUT FID
\STATE $\boldsymbol\mu_1,\Sigma_1\gets$ mean and covariance of $X$
\STATE $\boldsymbol\mu_2,\Sigma_2\gets$ mean and covariance of $Y$
\STATE $(\mathbf w,V)\gets$ eigendecomposition of $\Sigma_1$
\STATE $R\gets V\,\mathrm{diag}(\sqrt{\max(\mathbf w,0)})\,V^\top$
\STATE $\mathbf e\gets$ eigenvalues of $R\,\Sigma_2R$
\STATE $t\gets\mathrm{tr}\,\Sigma_1+\mathrm{tr}\,\Sigma_2-2\sum_i\sqrt{\max(e_i,0)}$
\RETURN $\|\boldsymbol\mu_1-\boldsymbol\mu_2\|^2+t$
\end{algorithmic}
\end{algorithm}
```

The maxima with $0$ remove tiny negative eigenvalues left by rounding. @exm-evaluating-generative-models-fid computes all three scores with numbers.

Equal means and covariances do not mean equal distributions. The estimate also depends on the number of samples and on the feature network, so compare two values only when both are the same (stated without proof). Neither score shows that a model copies its training data; for that, look at the nearest training neighbours of its samples.
