::: {.problem #prob-camii-sms-2-q4 origin="external" source="camii-sms-2-q4"}
Show that the AIC in a normal linear model is
$$n\{1+\log(2\pi\hat\sigma^2_{\mathrm{MLE}})\}+2(p+1),$$
where $\hat\sigma^2_{\mathrm{MLE}}=\|(I-H)Y\|^2/n$ is the maximum likelihood estimator of $\sigma^2$. When the noise variance $\sigma^2$ is known, re-derive the AIC and show that it is equivalent to Mallow's $C_p$.

*Note (these notes):* Here $H$ is the hat matrix, called $P$ in the notation of the sheet. Sheet notation: $X$ is an $n\times p$ design matrix of full column rank, $P$ the orthogonal projection onto its column space, $X_0$ the first $p_0<p$ columns of $X$ and $P_0$ the orthogonal projection onto the column space of $X_0$; $Y\in\mathbb R^n$, $\hat\beta=(X^{\mathsf T}X)^{-1}X^{\mathsf T}Y$, $\hat\beta_0=(X_0^{\mathsf T}X_0)^{-1}X_0^{\mathsf T}Y$, $\hat\sigma^2=\|(I-P)Y\|^2/(n-p)$. The normal linear model is $Y=X\beta+\varepsilon$, $\varepsilon\mid X\sim N_n(0,\sigma^2I)$.
:::

::: {.problem #prob-cmu36705hw-13-q4 origin="external" source="cmu36705hw-13-q4"}
We saw that AIC adds a correction because the log-likelihood is a biased estimate of how well the log-likelihood approximates the KL distance. Another way to say this is that the likelihood of the observed data is a biased estimate of the likelihood of a future observation. We'll take a closer look at that problem in this question. Suppose that $X_1,\dots,X_n\sim N(\theta,I)$ where $\theta\in\mathbb R^d$. Let $\ell_n(\theta)=\sum_i\ell(\theta;X_i)$ denote the log-likelihood and $\ell(\theta;X_i)=\log p_\theta(X_i)$. Let $\hat\theta$ be the mle. We want to show that $\ell_n(\hat\theta)$ is a biased estimate of $\ell(\hat\theta;X)=\log p_{\hat\theta}(X)$, where $X$ is a new observation. The negative of the training log-likelihood (up to constants) is: $$\ell_n(\hat\theta)=\frac1{2n}\sum_{i=1}^n\|X_i-\hat\theta\|_2^2.$$ The MLE is $\hat\theta=\frac1n\sum_{i=1}^nX_i$.

(a) Show that, $$E[\ell_n(\hat\theta)]=\frac d2-\frac d{2n}.$$

(b) For a new observation $X$, the negative of the true log-likelihood of that point is $$\ell(\hat\theta;X)=\frac12\|X-\hat\theta\|_2^2.$$ Show that this has mean $$\frac d2+\frac d{2n}.$$

(c) This shows that the training log-likelihood has an upward bias (or the training loss on average appears lower than it really is) and that this bias depends on the complexity of the parameter we are estimating (in this case, we are estimating a $d$-dimensional mean). Use this to justify the AIC correction to the training log-likelihood in this setting.
:::
