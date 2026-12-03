::: {.problem #prob-camii-sms-2-q5 origin="external" source="camii-sms-2-q5"}
In the normal linear model, show that $\operatorname{Var}(Y_i-X_i^{\mathsf T}\hat\beta\mid X)=\sigma^2(1-P_{ii})$. Hint: Write the residual $Y_i-X_i^{\mathsf T}\hat\beta$ as a linear transformation of $Y$.

*Note (these notes):* Sheet notation: $X$ is an $n\times p$ design matrix of full column rank, $P$ the orthogonal projection onto its column space, $X_0$ the first $p_0<p$ columns of $X$ and $P_0$ the orthogonal projection onto the column space of $X_0$; $Y\in\mathbb R^n$, $\hat\beta=(X^{\mathsf T}X)^{-1}X^{\mathsf T}Y$, $\hat\beta_0=(X_0^{\mathsf T}X_0)^{-1}X_0^{\mathsf T}Y$, $\hat\sigma^2=\|(I-P)Y\|^2/(n-p)$. The normal linear model is $Y=X\beta+\varepsilon$, $\varepsilon\mid X\sim N_n(0,\sigma^2I)$.
:::

::: {.problem #prob-camii-sms-2-q6 origin="external" source="camii-sms-2-q6"}
Suppose the design matrix $X$ consists of just a single variable and a column of 1's representing an intercept term (as the first column). Show that the leverage, $P_{ii}$, of the $i$th observation satisfies
$$P_{ii}=\frac1n+\frac{(X_{i2}-\bar X_2)^2}{\sum_{k=1}^n(X_{k2}-\bar X_2)^2},$$
where $\bar X_2:=\frac1n\sum_{k=1}^nX_{k2}$. Describe what kind of observations may have a large leverage. Hint: Why can we assume that the $i$th component of the second column is $X_{i2}-\bar X_2$ rather than $X_{i2}$?

*Note (these notes):* Sheet notation: $X$ is an $n\times p$ design matrix of full column rank, $P$ the orthogonal projection onto its column space, $X_0$ the first $p_0<p$ columns of $X$ and $P_0$ the orthogonal projection onto the column space of $X_0$; $Y\in\mathbb R^n$, $\hat\beta=(X^{\mathsf T}X)^{-1}X^{\mathsf T}Y$, $\hat\beta_0=(X_0^{\mathsf T}X_0)^{-1}X_0^{\mathsf T}Y$, $\hat\sigma^2=\|(I-P)Y\|^2/(n-p)$. The normal linear model is $Y=X\beta+\varepsilon$, $\varepsilon\mid X\sim N_n(0,\sigma^2I)$.
:::

::: {.problem #prob-camii-sms-2-q11 origin="external" source="camii-sms-2-q11"}
(a) Let $A$ be a $p\times p$ non-singular matrix and let $b\in\mathbb R^p$. Prove that if $v^{\mathsf T}A^{-1}u\neq-1$, then $A+uv^{\mathsf T}$ is invertible with inverse given by the Sherman–Morrison formula
$$(A+uv^{\mathsf T})^{-1}=A^{-1}-\frac{A^{-1}uv^{\mathsf T}A^{-1}}{1+v^{\mathsf T}A^{-1}u}.$$

(b) Consider the normal linear model $Y=X\beta+\varepsilon$. Let $X_i^{\mathsf T}$ denote the $i$th row of $X$. Further, let $X_{(-i)}$ denote the $(n-1)\times p$ matrix obtained by deleting the $i$th row of $X$, and suppose that this matrix has full column rank and that the leverage score of the $i$th observation, $P_{ii}$, is less than 1. Let $\hat\beta_{(-i)}$ be the OLS estimator of $\beta$ when the $i$th observation has been removed. Prove that the difference
$$\operatorname{Var}(\hat\beta_{(-i)})-\operatorname{Var}(\hat\beta)$$
is positive semi-definite. Hint: Use $X^{\mathsf T}X=\sum_{i=1}^nX_iX_i^{\mathsf T}$ and $P_{ii}=X_i^{\mathsf T}(X^{\mathsf T}X)^{-1}X_i$.

(c) Show that
$$\hat\beta-\hat\beta_{(-i)}=\frac1{1-P_{ii}}(X^{\mathsf T}X)^{-1}X_i(Y_i-X_i^{\mathsf T}\hat\beta),\tag{1}$$
and use this to deduce the identity
$$\hat\mu_i=P_{ii}Y_i+(1-P_{ii})\hat\mu_{(-i)},\tag{2}$$
where $\hat\mu_i=X_i^{\mathsf T}\hat\beta$ and $\hat\mu_{(-i)}=X_i^{\mathsf T}\hat\beta_{(-i)}$.

(d) Show that Cook's distance $D_i$ of the observation $(Y_i,X_i)$ can be expressed as
$$D_i:=\frac{\|X(\hat\beta-\hat\beta_{(-i)})\|^2}{p\hat\sigma^2}=\frac1p\frac{P_{ii}}{1-P_{ii}}\hat\eta_i^2,$$
where $\hat\eta_i=(Y_i-X_i^{\mathsf T}\hat\beta)/(\hat\sigma\sqrt{1-P_{ii}})$ is the $i$th studentised fitted residual.

*Note (these notes):* Sheet notation: $X$ is an $n\times p$ design matrix of full column rank, $P$ the orthogonal projection onto its column space, $X_0$ the first $p_0<p$ columns of $X$ and $P_0$ the orthogonal projection onto the column space of $X_0$; $Y\in\mathbb R^n$, $\hat\beta=(X^{\mathsf T}X)^{-1}X^{\mathsf T}Y$, $\hat\beta_0=(X_0^{\mathsf T}X_0)^{-1}X_0^{\mathsf T}Y$, $\hat\sigma^2=\|(I-P)Y\|^2/(n-p)$. The normal linear model is $Y=X\beta+\varepsilon$, $\varepsilon\mid X\sim N_n(0,\sigma^2I)$.
:::

::: {.problem #prob-camii-sms-2-q12 origin="external" source="camii-sms-2-q12"}
(a) (Continuation) The externally studentised residual of the $i$th observation may be defined as
$$\tilde\eta_i:=\frac{\hat\varepsilon_i}{\hat\sigma_{(-i)}\sqrt{1-P_{ii}}},$$
where $\hat\sigma_{(-i)}$ is the equivalent of $\hat\sigma$ but calculated omitting the $i$th observation, so
$$\hat\sigma^2_{(-i)}=\frac1{n-p-1}\|Y_{(-i)}-X_{(-i)}\hat\beta_{(-i)}\|^2,$$
where $Y_{(-i)}$ is the response $Y$ without the $i$th component. Show that $\tilde\eta_i\sim t_{n-p-1}$ in the normal linear model, that is, if $\varepsilon\mid X\sim N(0,\sigma^2I)$. Hint: Use (2). How can we construct a hypothesis test based on $\tilde\eta_i$ to test whether the $i$th observation is an outlier?

*Note (these notes):* Part (b) of the sheet question, which applies this test to the `mammals` data in R, is omitted. Equation (2) is the identity $\hat\mu_i=P_{ii}Y_i+(1-P_{ii})\hat\mu_{(-i)}$ of question 11; $\hat\varepsilon_i=Y_i-\hat\mu_i$. Sheet notation: $X$ is an $n\times p$ design matrix of full column rank, $P$ the orthogonal projection onto its column space, $X_0$ the first $p_0<p$ columns of $X$ and $P_0$ the orthogonal projection onto the column space of $X_0$; $Y\in\mathbb R^n$, $\hat\beta=(X^{\mathsf T}X)^{-1}X^{\mathsf T}Y$, $\hat\beta_0=(X_0^{\mathsf T}X_0)^{-1}X_0^{\mathsf T}Y$, $\hat\sigma^2=\|(I-P)Y\|^2/(n-p)$. The normal linear model is $Y=X\beta+\varepsilon$, $\varepsilon\mid X\sim N_n(0,\sigma^2I)$.
:::

::: {.problem #prob-mit18s096finps-3-q1 origin="external" source="mit18s096finps-3-q1"}
**The Projection ('Hat') Matrix and Case Influence/Leverage.** Recall the setup for a linear regression model
$$y=X\beta+\epsilon$$
where $y$ and $\epsilon$ are $n$-vectors, $X$ is an $n\times p$ matrix (of full rank $p\le n$) and $\beta$ is the $p$-vector regression parameter.

The Ordinary-Least-Squares (OLS) estimate of the regression parameter is:
$$\hat\beta=(X^TX)^{-1}X^Ty$$
The vector of fitted values of the dependent variable is given by:
$$\hat y=X\hat\beta=X(X^TX)^{-1}X^Ty=Hy,$$
where $H=X(X^TX)^{-1}X^T$ is the $n\times n$ "Hat Matrix" and the vector of residuals is given by:
$$\hat\epsilon=(I_n-H)y,$$

1 (a) Prove that $H$ is a projection matrix, i.e., $H$ has the following properties:

- Symmetric: $H^T=H$
- Idempotent: $H\times H=H$

1 (b) The $i$th diagonal element of $H$, $H_{i,i}$ is called the leverage of case $i$. Show that
$$\frac{d\hat y_i}{dy_i}=H_{i,i}$$

1 (c) If $X$ has full column rank $p$,
$$\text{Average}(H_{i,i})=\frac pn$$
Hint: Use the property: $\mathrm{tr}(AB)=\mathrm{tr}(BA)$ for conformal matrices $A$ and $B$.

1 (d) Prove that the Hat matrix $H$ is unchanged if we replace the $(n\times p)$ matrix $X$ by $X'=XG$ for any non-singular $(p\times p)$ matrix $G$.

1 (e) Consider the case where $X$ is $n\times(p+1)$ with a constant term and $p$ independent variables defining the regression model, i.e.,
$$X=\begin{pmatrix}1&x_{1,1}&x_{1,2}&\cdots&x_{1,p}\\1&x_{2,1}&x_{2,2}&\cdots&x_{2,p}\\\vdots&\vdots&\vdots&\ddots&\vdots\\1&x_{n,1}&x_{n,2}&\cdots&x_{p,n}\end{pmatrix}$$
Define $G$ as follows:
$$G=\begin{pmatrix}1&-\bar x_1&-\bar x_2&\cdots&-\bar x_p\\0&1&0&\cdots&0\\0&0&1&\cdots&0\\\vdots&\vdots&&\ddots&0\\0&0&\cdots&&1\end{pmatrix}$$
where $\bar x_j=\sum_{i=1}^nx_{i,j}/n$, for $j=1,2,\dots,p$.

By (d), the regression model with $X'=XG$ is equivalent to the original regression model in terms of having the same fitted values $\hat y$ and residuals $\hat\epsilon$

- If $\beta=(\beta_0,\beta_1,\dots,\beta_p)^T$ is the regression parameter for $X$, show that $\beta'=G^{-1}\beta$ is the regression parameter for $X'$. Solve for $G^{-1}$ and provide explicit formulas for the elements of $\beta'$.
- Show that:
$$[X'^TX']=\begin{pmatrix}n&0_p^T\\0_p&\mathcal X^T\mathcal X\end{pmatrix}$$
where
$$\mathcal X=\begin{pmatrix}x_{1,1}-\bar x_1&x_{1,2}-\bar x_2&\cdots&x_{1,p}-\bar x_p\\x_{2,1}-\bar x_1&x_{2,2}-\bar x_2&\cdots&x_{2,p}-\bar x_p\\\vdots&\vdots&\ddots&\vdots\\x_{n,1}-\bar x_1&x_{n,2}-\bar x_2&\cdots&x_{p,n}-\bar x_p\end{pmatrix}.$$
- Prove the following formula for elements of the projection/hat matrix:
$$H_{i,j}=\frac1n+(x_i-\bar x)^T[\mathcal X^T\mathcal X]^{-1}(x_j-\bar x)$$
where $x_i=(x_{i,1},x_{i,2},\dots x_{i,p})^T$ is the vector of independent variable values for case $i$, and $\bar x=(\bar x_1,\bar x_2,\dots,\bar x_p)^T$. The leverage of case $i$, $H_{i,i}$, increases with the second term, the squared *Mahalanobis distance* between $x_i$ and the mean vector $\bar x$.
:::

::: {.problem #prob-mit18s096finps-3-q2 origin="external" source="mit18s096finps-3-q2"}
**Case Deletion Influence Measures** (setup as in the previous problem.)

2 (a) Sherman-Morrison-Woodbury (S-M-W) Theorem: Suppose that $A$ is a $p\times p$ symmetric matrix of rank $p$, and $a$ and $b$ are each $q\times p$ matrices of rank $q<p$. Then provided inverses exist
$$(A+a^Tb)^{-1}=A^{-1}-A^{-1}a^T(I_q+bA^{-1}a^T)^{-1}bA^{-1}.$$
Prove the theorem.

2 (b) Case deletion impact on $\hat\beta$: Apply the S-M-W Theorem to show that the least squares estimate of $\beta$ when the $i$th case is deleted from the data is
$$\hat\beta_{(i)}=\hat\beta-\frac{(X^TX)^{-1}x_i\hat\epsilon_i}{1-H_{i,i}},$$
where $x_i^T$ is the $i$th row of $X$ and $\hat\epsilon_i=y_i-\hat y_i=y_i-x_i^T\hat\beta$.

2 (c) A popular influence measure for a case $i$ is the $i$th Cook's distance
$$CD_i=\frac1{p\hat\sigma^2}|\hat y-\hat y_{(i)}|^2$$
where $\hat y_{(i)}=X\hat\beta_{(i)}$. Show that
$$CD_i=\frac{\hat\epsilon_i^2}{p\hat\sigma^2}\cdot\frac{H_{i,i}}{(1-H_{i,i})^2}$$

2 (d) Case deletion impact on $\hat\sigma^2$: Let $\hat\sigma^2_{(i)}$ be the unbiased estimate of the residual variance $\sigma^2$ when case $i$ is deleted from the data. Show that:
$$\hat\sigma^2_{(i)}=\hat\sigma^2+\frac1{n-p-1}\left[\hat\sigma^2-\frac{\hat\epsilon_i^2}{1-H_{i,i}}\right]$$
:::
