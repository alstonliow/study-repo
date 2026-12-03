::: {.problem #prob-mit18s096finps-5-q1 origin="external" source="mit18s096finps-5-q1"}
**Sample Estimators of Diffusion Process Volatility and Drift.** Let $\{X_t\}$ be the price of a financial security that follows a geometric Brownian motion process:
$$\frac{dX(t)}{X(t)}=\mu^*dt+\sigma dW(t),$$
where

- $\sigma>0$, is the volatility parameter
- $\mu^*\in(-\infty,\infty)$, is the drift parameter
- $dX(t)$ is the infinitesimal increment in price.
- $dW(t)$ is the increment of a standard Wiener Process, i.e, infinitesimal increments $W(t+dt)-W(t)$ are i.i.d. Normal random variables with zero mean and variance equal to '$dt$'.

Consider sampling values of the price process over a fixed time period $t\in[0,T]$, at equal time increments $h=T/n$. Define
$$\begin{aligned}t_i&=i\times h,\quad i=0,1,\dots,n\\X_i&=X(t_i),\quad i=0,1,\dots,n\\Y_i&=\log(X_i/X_{i-1}),\quad i=1,2,\dots,n\end{aligned}$$
Accept as given that:
$$Y_i\text{ are i.i.d. }N(\mu\cdot h,\sigma^2\cdot h)\text{ random variables},$$
(this is proven with the theory of diffusion processes/stochastic differential equations, with $\mu=\mu^*-\frac12\sigma^2$).

1(a) Prove that the Maximum-Likelihood Estimates: $\hat\mu$ and $\hat\sigma$ for a sample: $y_1,y_2,\dots,y_n$, are given by
$$\hat\mu=\frac1n\sum_{i=1}^nY_i\qquad\hat\sigma^2=\frac1n\sum_{i=1}^n(Y_i-\hat\mu)^2$$

1(b) Derive the distribution of $\hat\mu$; give specific formulas for the expectation and variance of $\hat\mu$.

1(c) Derive the distribution of $\hat\sigma^2$; give specific formulas for the expectation and variance of $\hat\sigma^2$.

1(d) Consider increasing the number of increments $n$ on the fixed time period $[0,T]$, and let $\hat\mu_n$ and $\hat\sigma_n^2$ be the corresponding MLEs of the parameters. Determine the limiting distributions of $\hat\mu_n$ and $\hat\sigma_n^2$.

1(e) A sequence of estimators $\hat\theta_n$ for a parameter $\theta$, is weakly consistent if
$$\lim_{n\to\infty}Pr(|\hat\theta_n-\theta|)=0.$$
For each of $\hat\mu_n$ and $\hat\sigma_n^2$, determine whether the sequence of estimators is weakly consistent.
:::

::: {.problem #prob-mit18s096finps-5-q2 origin="external" source="mit18s096finps-5-q2"}
Consider the same process as in problem 1, but now, for fixed values of $\mu$ and $\sigma$, consider sampling $n$ values of the price process over a fixed time period $t\in[0,T]$, at variable increments $h_i>0$, $i=1,2,\dots,n$, such that $\sum_{i=1}^nh_i=T$. Define
$$\begin{aligned}t_i&=\textstyle\sum_{j=1}^ih_j,\quad i=0,1,\dots,n\\X_i&=X(t_i),\quad i=0,1,\dots,n\\Y_i&=\log(X_i/X_{i-1}),\quad i=1,2,\dots,n\end{aligned}$$
Accept as given that:
$$Y_i\text{ are i.i.d. }N(\mu\cdot h_i,\sigma^2\cdot h_i)\text{ random variables},$$
(this is proven with the theory of diffusion processes/stochastic differential equations).

2(a) Derive the MLE for $\mu$ and its distribution for a fixed set of sampling increments $\{h_i\}:\sum_{i=1}^nh_i=T$.

2(b) Derive the MLE for $\sigma^2$ and its distribution for a fixed set of sampling increments $\{h_i\}:\sum_{i=1}^nh_i=T$.

2(c) If limited to sampling $n+1$ price points of $\{X_t\}$, (including $X_0$ and $X_T$) prove that

- For estimating $\sigma^2$, sampling, the ML estimators vary with the increment spacing, but the variance of these estimators are all equal, regardless of the increment spacing.
- For estimating $\mu$, all ML estimators are the same and have the same variance, regardless of the increment spacing.
:::

::: {.problem #prob-mit18s096finps-5-q4 origin="external" source="mit18s096finps-5-q4"}
Using Daily Open/High/Low/Close Data on the S&P500 Index from 2006-20012, annual sample variances were computed of changes in the log index value of the daily Close.

The following table gives the annual sample variances, day counts, and annualized volatilities

Annual Sample Variances of Logarithmic Returns:

|      | daily.variance | days | volatility |
|------|---|---|---|
| 2006 | 3.981351e-05 | 251 | 0.09996595 |
| 2007 | 1.018599e-04 | 251 | 0.15989632 |
| 2008 | 6.677100e-04 | 253 | 0.41101171 |
| 2009 | 2.950132e-04 | 252 | 0.27265972 |
| 2010 | 1.294545e-04 | 252 | 0.18061706 |
| 2011 | 2.164385e-04 | 252 | 0.23354335 |
| 2012 | 6.459046e-05 | 250 | 0.12707327 |

The differences in the sample variances and volatilities appears quite large for some years. Are the year-by-year differences significant?

To address this question, consider modeling the returns for any given year as a simple random sample from a Gaussian distribution:
$$\{y_1,y_2,\dots,y_n\}:\ y_i\text{ i.i.d. }N(\mu,\sigma^2).$$
The table gives values of $\hat\sigma^2$, $n$, and $\sqrt n\hat\sigma$, where
$$\hat\sigma^2=\frac1{n-1}\sum_{i=1}^n(y_i-\hat\mu)^2,$$
with
$$\hat\mu=\frac1n\sum_{i=1}^ny_i.$$

4(a) Under the Gaussian model, given $n,\mu,\sigma^2$, prove that the distribution of $\hat\sigma^2$ is
$$\hat\sigma^2\sim\frac{\sigma^2}{n-1}\times\chi^2_{n-1}.$$
that is, a scaled Chi-square distribution with degrees of freedom equal to $(n-1)$, and scale factor equal to $\frac{\sigma^2}{n-1}$

4(b) Statistical methodology defines confidence intervals for unknown parameters by computing a likely interval for the parameter estimate given the unknown parameter, and then inverting the interval to correspond to the parameter instead of the estimate. For a 95% confidence interval (two-sided), the development is as follows:

- With 95% probability, the $\chi^2_{n-1}$ random variable will fall within the interval from the 0.025 percentile, to the 0.975 percentile, i.e.,
$$Pr(q_{0.025}<\chi^2_{n-1}\le q_{0.975})=0.975-0.025=0.95$$
where
$$Pr(\chi^2_{n-1}\le q_{0.025})=0.025\qquad Pr(\chi^2_{n-1}\le q_{0.975})=0.975$$
- Replacing the random variable $\chi^2_{n-1}$ with $(\frac{n-1}{\sigma^2})\hat\sigma^2$ gives:
$$Pr\Big(q_{0.025}<\Big(\frac{n-1}{\sigma^2}\Big)\hat\sigma^2\le q_{0.975}\Big)=0.95$$
which can be inverted to
$$Pr\Big(\hat\sigma^2\frac{(n-1)}{q_{0.975}}\le\sigma^2\le\hat\sigma^2\frac{(n-1)}{q_{0.025}}\Big)=0.95$$

The following table gives the percentiles of the Chi-square distributions for degrees of freedom ranging from 249 to 252 (one less than the annual day counts).

| df | q0.025 | q0.975 | ll.factor | ul.factor |
|---|---|---|---|---|
| 249 | 207.1856 | 294.6008 | 0.8452115 | 1.201821 |
| 250 | 208.0978 | 295.6886 | 0.8454840 | 1.201358 |
| 251 | 209.0102 | 296.7763 | 0.8457550 | 1.200898 |
| 252 | 209.9227 | 297.8637 | 0.8460245 | 1.200442 |

The last two columns are
$$ll.factor=\frac{n-1}{q_{0.975}}\quad\text{and}\quad ul.factor=\frac{n-1}{q_{0.025}}$$
which when multiplied by the unbiased sample estimate $\hat\sigma^2$, define the confidence interval for $\sigma^2$.

- Using data for 2008, compute the two-sided 95% confidence interval for $\sigma^2$, based on daily log returns.
- Express the interval in terms of the annualized volatility ($\sqrt{253}\sigma$). Does the sample annual volatility for any other year fall in the confidence interval for 2008?

4(c) The return variance / volatility varies considerably from year to year. To evaluate the statistical significance of the difference in values for any two years, we can use the $F$-Distribution. Consider 2007 and 2008.

Under the assumption (i.e., a null hypothesis $H_0$) of Gaussian/normal daily returns and that the variances of the returns are constant/ the same for all days in the two years it follows from 4(a) that:
$$X=\Big(\frac{n_{2007}-1}{\sigma^2}\Big)\hat\sigma^2_{2007}\sim\chi^2_{df_1},\quad\text{where }df_X=(n_{2007}-1)$$
$$Y=\Big(\frac{n_{2008}-1}{\sigma^2}\Big)\hat\sigma^2_{2008}\sim\chi^2_{df_2},\quad\text{where }df_Y=(n_{2008}-1)$$
and $X$ and $Y$ are independent random variables. The statistic
$$S=\frac{Y/df_Y}{X/df_X}=\Big(\frac{\hat\sigma^2_{2008}}{\hat\sigma^2_{2007}}\Big)$$
has the $F$-Distribution with degrees of freedom $df_Y$ for the numerator and $df_X$ for the denominator. (Verify by looking up the definition of the $F$-distribution.)

Under the null hypothesis, the numerator and denominator of $S$ are estimates of the same return variance. Their ratio varies about 1 due to the independent variation in the numerator and denominator of scaled Chi-squared random variables.

The methodology of hypothesis testing in statistics uses the fact that the test statistic has a known distribution under the null hypothesis. The null hypothesis is accepted / rejected so long as the test statistic is not extreme. We choose a test $\alpha$-level, the probability of (falsely) rejecting the null hypothesis if true, say $\alpha=0.05$. From this, extreme ranges of the test statistic are defined that occur with probability $\alpha$ when the null hypothesis is true. For $\alpha=0.05$, a two-sided alternative is considered using $q_{0.025}$ and $q_{0.975}$, the percentiles of the $F$ distribution given by:
$$Pr(F_{df_Y,df_X}<q_{0.025})=0.025\qquad Pr(F_{df_Y,df_X}<q_{0.975})=0.975$$
The null hypothesis is accepted if
$$q_{0.025}<S<q_{0.975}$$
From the package R, we provide the percentiles of the $F$-distribution when $df_1=n_{2008}-1$, and $df_2=n_{2007}-1$:

```
> qf(0.025, df1=252, df2=250)
[1] 0.7804173
> qf(0.975, df1=252, df2=250)
[1] 1.281525
```

so the null hypothesis is accepted if
$$q_{0.025}=0.7804<S<1.2815=q_{0.975}$$

- Compute the test statistic $S=S_0$ for testing the daily return variance for 2008 is equal to the daily return variance for 2007.
- Given the value of the test statistic $S_0$, determine the $\alpha$-level at which the null hypothesis is on the boundary of being just accepted/rejected. (This level is called the $P$-value of the test statistic. Reporting a test statistic's $P$-value provides evidence concerning for/against the test null hypothesis which can be provided without having to specify an $\alpha$-level.)
- Repeat the previous two questions, for testing the equality of the return variance for 2008 to that for 2006. (Note: the degrees of freedom for 2006 are the same as those for 2007 so the same $F$ distribution is applicable)
:::
