::: {.problem #prob-mit18s096finps-6-q3 origin="external" source="mit18s096finps-6-q3"}
Consider a single-period analysis of 2 risky assets with

Returns:
$$R=\begin{pmatrix}R_1\\R_2\end{pmatrix}$$
Mean and Covariance of Returns:
$$E[R]=\begin{pmatrix}\alpha_1\\\alpha_2\end{pmatrix},\ \text{and}\ Cov[R]=\Sigma=\begin{pmatrix}\Sigma_{1,1}&\Sigma_{1,2}\\\Sigma_{1,2}&\Sigma_{2,2}\end{pmatrix}=\begin{pmatrix}\sigma_1^2&\rho\sigma_1\sigma_2\\\rho\sigma_1\sigma_2&\sigma_2^2\end{pmatrix}$$
where $\sigma_1=\sqrt{\Sigma_{1,1}}$, $\sigma_2=\sqrt{\Sigma_{2,2}}$ and $\rho$ is the correlation between $R_1$ and $R_2$.

A portfolio $w=(w_1,w_2)^T$ identified by its investment weights in the assets, has return:
$$R_w=w_1R_1+w_2R_2=w^TR.$$
Assume that $w$ is fully invested ($w_1+w_2=1$) and that no short sales are allowed ($w_1\ge0$ and $w_2\ge0$).

(3a) Prove that $Var(R_w)\le\max(\sigma_1^2,\sigma_2^2)$ for all portfolios $w$.

(3b) Suppose $\sigma_1=\sigma_2$, and $\rho=0$.

- Solve for $w^*$, the portfolio with minimum return variance.
- Compute $Var(R_{w^*})$.

(3c) Suppose $\sigma_1=\sigma_2$ (no assumptions about $\rho$)

- Solve for $w^*$, the portfolio with minimum return variance.
- Compute $Var(R_{w^*})$.
- Graph the variance of the mininum-variance portfolio as a function of $\rho:-1\le\rho\le1$.
:::

::: {.problem #prob-mit18s096finps-6-q4 origin="external" source="mit18s096finps-6-q4"}
Consider a single-period analysis of $m>2$ risky assets with

Returns:
$$R=\begin{pmatrix}R_1\\\vdots\\R_m\end{pmatrix}\ \text{with mean}\ E[R]=\begin{pmatrix}\alpha_1\\\vdots\\\alpha_m\end{pmatrix},$$
and covariance
$$Cov[R]=\Sigma=\begin{pmatrix}\Sigma_{1,1}&\cdots&\Sigma_{1,m}\\\vdots&\ddots&\vdots\\\Sigma_{m,1}&\cdots&\Sigma_{m,m}\end{pmatrix}=\begin{pmatrix}\sigma_1^2&\rho_{1,2}\sigma_1\sigma_2&\cdots&\rho_{1,m}\sigma_1\sigma_m\\\rho_{2,1}\sigma_1\sigma_2&\sigma_2^2&\cdots&\rho_{2,m}\sigma_2\sigma_m\\\vdots&\vdots&\ddots&\vdots\\\rho_{m,1}\sigma_m\sigma_2&\rho_{m,2}\sigma_m\sigma_2&\cdots&\sigma_m^2\end{pmatrix}$$
where $\sigma_j=\sqrt{\Sigma_{j,j}}$, $j=1,\dots,m$, is the standard deviation of asset $j$'s return, $j=1,\dots,m$ and $\rho_{i,j}=\Sigma_{i,j}/\sqrt{\Sigma_{i,i}\Sigma_{j,j}}$ is the return correlation between assets $i$ and $j$, for $1\le i,j\le m$.

A portfolio $w=(w_1,w_2,\dots,w_m)^T$ identified by its investment weights in the assets, has return:
$$R_w=\sum_{j=1}^mw_jR_j=w^TR.$$
Assume that $w$ is fully invested ($\sum_{j=1}^mw_j=1$) and that no short sales are allowed ($w_j\ge0$, for all $j$).

4(a) Prove that $Var(R_w)\le\max(\sigma_1^2,\sigma_2^2,\dots,\sigma_m^2)$ for all portfolios $w$.

4(b) Suppose $\sigma_1=\sigma_2=\cdots=\sigma_m$, and $\rho=0$.

- Solve for $w^*$, the portfolio with minimum return variance.
- Compute $Var(R_{w^*})$ and express it as a function of $m$, the number of assets.
- What is the limit of $Var(R_{w^*})$ as $m\to\infty$.

4(c) Suppose $\sigma_1=\sigma_2=\cdots=\sigma_m$ and $\rho_{i,j}\equiv\rho$ for all $i\ne j$. The correlation matrix of the $m$-vector of returns is said to be an equicorrelation matrix because all assets have the same pairwise correlations.

- For the case of $m=2$, there is no constraint on $\rho$ except the usual one: $-1\le\rho\le1$. Prove generally that $\rho\ge-\frac1{m-1}$. Hint: $1_m=(1,\dots,1)^T$ is an eigen-vector of the matrix $\Sigma$: confirm, compute the eigen-value, and apply constraints for $\Sigma$ to be positive semi-definite.
- Solve for $w^*$, the portfolio with minimum return variance.
- Compute $Var(R_{w^*})$.
- Graph the variance of the mininum-variance portfolio as a function of $\rho:-\frac1{m-1}\le\rho\le1$.
- What is the limit of $Var(R_{w^*})$ as $m\to\infty$?
- Compare this limit with that in (b) and comment on the ability to diversify away portfolio variability by adding additional (equi-correlated) assets to a portfolio.
:::

::: {.problem #prob-mit18s096finps-6-q5 origin="external" source="mit18s096finps-6-q5"}
Consider a single-period analysis of $m$ risk assets as in problems 3 and 4.

5(a) Suppose $m=2$, $\sigma_1\ne\sigma_2$, and $\rho=\Sigma_{1,2}/\sqrt{\Sigma_{1,1}\Sigma_{2,2}}=0$.

- Solve for $w^*$, the portfolio with minimum return variance.
- Compute $Var(R_{w^*})$.

5(b) Suppose $m>2$, and $\Sigma=diag(\sigma_1^2,\dots,\sigma_m^2)$, a diagonal matrix with no constraints on the asset variances ($\sigma_j^2$) and zero correlations between assets ($\rho_{i,j}=\Sigma_{i,j}/\sqrt{\Sigma_{i,j}\Sigma_{i,j}}\equiv0$).

- Solve for $w^*$, the portfolio with minimum return variance.
- Compute $Var(R_{w^*})$.
- Express $Var(R_{w^*})$ as a function of $m$ and $\tilde\sigma^2=\dfrac1{\frac1m\sum_{j=1}^m\sigma_j^{-2}}$

5(c) Suppose $m>2$, and no constraints on the positive definite matrix $\Sigma$.

- Solve for $w^*$, the portfolio with minimum return variance.
- Compute $Var(R_{w^*})$.
:::
