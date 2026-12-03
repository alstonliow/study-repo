<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18s096finps-5-q1" status="draft"}
The displayed estimators are the MLEs of the per-step mean $m=\mu h$ and variance $s^2=\sigma^2h$; the MLEs of $\mu$ and $\sigma^2$ themselves are $\hat\mu/h$ and $\hat\sigma^2/h$ (MLEs are invariant under reparametrisation). We use both.

(a) The log-likelihood of i.i.d. $N(m,s^2)$ data is $\ell=-\frac n2\log(2\pi s^2)-\frac1{2s^2}\sum_i(y_i-m)^2$. $\partial\ell/\partial m=0$ gives $\hat m=\bar y$; then $\partial\ell/\partial s^2=-\frac n{2s^2}+\frac1{2s^4}\sum(y_i-\hat m)^2=0$ gives $\hat s^2=\frac1n\sum(y_i-\bar y)^2$. The second-derivative matrix at this point is negative definite, and $\ell\to-\infty$ at the boundary, so this is the maximum.

(b) $\hat\mu=\bar Y\sim N(\mu h,\sigma^2h/n)$: $E\hat\mu=\mu h$, $\operatorname{Var}\hat\mu=\sigma^2h/n$. Rescaled, $\hat\mu/h=\log(X_T/X_0)/T\sim N(\mu,\sigma^2/T)$.

(c) By the independence of $\bar Y$ and the sample variance for normal data, $n\hat\sigma^2/(\sigma^2h)\sim\chi^2_{n-1}$. So $\hat\sigma^2\sim\frac{\sigma^2h}{n}\chi^2_{n-1}$, with $E\hat\sigma^2=\frac{n-1}n\sigma^2h$ and $\operatorname{Var}\hat\sigma^2=\frac{2(n-1)}{n^2}\sigma^4h^2$.

(d) For the estimators of $\mu$ and $\sigma^2$: $\hat\mu_n/h=\log(X_T/X_0)/T\sim N(\mu,\sigma^2/T)$ for every $n$, so its limit is the same normal distribution. $\hat\sigma_n^2/h\sim\frac{\sigma^2}n\chi^2_{n-1}$ has mean $\frac{n-1}n\sigma^2\to\sigma^2$ and variance $\frac{2(n-1)}{n^2}\sigma^4\to0$, so it converges to the point mass at $\sigma^2$; more precisely $\sqrt n(\hat\sigma_n^2/h-\sigma^2)\Rightarrow N(0,2\sigma^4)$ by the central limit theorem.

(e) (Read the definition as $\lim_nPr(|\hat\theta_n-\theta|>\varepsilon)=0$ for every $\varepsilon>0$.) The drift estimator is not consistent: its distribution $N(\mu,\sigma^2/T)$ does not concentrate as $n$ grows; only a longer period $T$ helps. The volatility estimator is consistent, by Chebyshev's inequality and (d): its mean square error tends to $0$.
:::

::: {.solution for="prob-mit18s096finps-5-q2" status="draft"}
The $Y_i$ are independent (not identically distributed) with $Y_i\sim N(\mu h_i,\sigma^2h_i)$.

(a) 1. $\ell(\mu,\sigma^2)=-\sum_i\Big[\frac12\log(2\pi\sigma^2h_i)+\frac{(Y_i-\mu h_i)^2}{2\sigma^2h_i}\Big]$.

2. $\partial\ell/\partial\mu=\frac1{\sigma^2}\sum_i(Y_i-\mu h_i)=0$ gives
$$\hat\mu=\frac{\sum_iY_i}{\sum_ih_i}=\frac{\log(X_T/X_0)}T\sim N\Big(\mu,\frac{\sigma^2}T\Big),$$
since $\sum_iY_i\sim N(\mu T,\sigma^2T)$.

(b) 1. $\partial\ell/\partial\sigma^2=0$ at $\hat\mu$ gives $\hat\sigma^2=\frac1n\sum_i\frac{(Y_i-\hat\mu h_i)^2}{h_i}$.

2. Let $U_i=(Y_i-\mu h_i)/(\sigma\sqrt{h_i})$, i.i.d. $N(0,1)$, and $w=(\sqrt{h_1},\dots,\sqrt{h_n})/\sqrt T$, a unit vector. Then $\hat\mu-\mu=\frac\sigma{\sqrt T}w^{\mathsf T}U$ and
$$\frac{Y_i-\hat\mu h_i}{\sigma\sqrt{h_i}}=U_i-\sqrt{h_i}\,\frac{w^{\mathsf T}U}{\sqrt T}=\big((I-ww^{\mathsf T})U\big)_i.$$

3. $I-ww^{\mathsf T}$ is the orthogonal projection onto an $(n-1)$-dimensional subspace, so $\|(I-ww^{\mathsf T})U\|^2\sim\chi^2_{n-1}$. Hence
$$\hat\sigma^2\sim\frac{\sigma^2}n\chi^2_{n-1},$$
independent of $\hat\mu$ (a function of $w^{\mathsf T}U$).

(c) The formula for $\hat\sigma^2$ in (b) weights each squared deviation by $1/h_i$, so the estimator depends on the spacing, but its distribution $\frac{\sigma^2}n\chi^2_{n-1}$, hence its variance $\frac{2(n-1)}{n^2}\sigma^4$, does not. The estimator $\hat\mu=\log(X_T/X_0)/T$ uses only the endpoints, so it is the same statistic for every spacing, with variance $\sigma^2/T$.
:::

::: {.solution for="prob-mit18s096finps-5-q4" status="draft"}
(a) For i.i.d. normal data, $\bar y$ and the vector of deviations $(y_i-\bar y)$ are independent, and $\sum_i(y_i-\bar y)^2/\sigma^2\sim\chi^2_{n-1}$: write $y=\mu\mathbf 1+\sigma U$ with $U\sim N(0,I_n)$; then $\sum(y_i-\bar y)^2=\sigma^2\|(I-\frac1n\mathbf 1\mathbf 1^{\mathsf T})U\|^2$, the squared length of the projection of a standard normal vector onto an $(n-1)$-dimensional subspace. Dividing by $n-1$ gives the claim.

(b) For 2008, $n=253$, $df=252$: the interval for $\sigma^2$ is
$$[0.8460245,\ 1.200442]\times6.6771\times10^{-4}=[5.649\times10^{-4},\ 8.015\times10^{-4}].$$
In annualised volatility $\sqrt{253}\,\sigma$ this is $[0.378,\ 0.450]$. The sample volatilities of the other years ($0.10$ to $0.27$) all lie well below it, so none falls in the 2008 interval.

(c) 1. 2008 vs 2007: $S_0=6.6771\times10^{-4}/1.018599\times10^{-4}\approx6.56$, far above $1.2815$: reject. The two-sided $P$-value is $2\Pr(F_{252,250}>6.56)\approx3\times10^{-44}$.

2. 2008 vs 2006: $S_0=6.6771\times10^{-4}/3.981351\times10^{-5}\approx16.8$, with two-sided $P$-value $\approx4\times10^{-86}$.

3. Under the model, the year-to-year differences are overwhelmingly significant: volatility is not constant across years. (The test assumes independent normal returns with constant variance within each year; volatility clustering within a year makes the effective sample size smaller, so the true $P$-values are larger, but the conclusion is the same.)
:::
