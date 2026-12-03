::: {.problem #prob-camib-sts-3-q7 origin="external" source="camib-sts-3-q7"}
Consider the one-way analysis of variance (ANOVA) model
$$Y_{ij}=\mu_i+\varepsilon_{ij},\qquad i=1,\dots,I,\ j=1,\dots,n_i,$$
where $(\varepsilon_{ij})\overset{\text{iid}}{\sim}N(0,\sigma^2)$. Derive from first principles explicit expressions for the MLEs $\hat\mu_1,\dots,\hat\mu_I$ and $\hat\sigma^2$. Show that we can obtain the same expressions if we regard the ANOVA model as a special case of the general linear regression model $Y=X\beta+\varepsilon$ and specialise the formulae $\hat\beta=(X^{\mathsf T}X)^{-1}X^{\mathsf T}Y$ and $\hat\sigma^2=n^{-1}\|Y-X\hat\beta\|^2$.
:::

::: {.problem #prob-camib-sts-3-q10 origin="external" source="camib-sts-3-q10"}
Consider the one-way ANOVA model of Question 7. Letting $\bar Y_i=n_i^{-1}\sum_{j=1}^{n_i}Y_{ij}$ and $\bar Y=n^{-1}\sum_{i=1}^I\sum_{j=1}^{n_i}Y_{ij}$ with $n=n_1+\dots+n_I$, show from first principles that the size $\alpha$ likelihood ratio test of equality of means rejects $H_0$ if
$$\frac{\frac1{I-1}\sum_{i=1}^In_i(\bar Y_i-\bar Y)^2}{\frac1{n-I}\sum_{i=1}^I\sum_{j=1}^{n_i}(Y_{ij}-\bar Y_i)^2}>k$$
where $F(k)=1-\alpha$ and $F$ is the distribution function of the $F_{I-1,n-I}$ distribution; i.e. if 'the ratio of the between groups sum of squares to the within groups sum of squares is large'.
:::

::: {.problem #prob-camii-sms-1-q1 origin="external" source="camii-sms-1-q1"}
Show that
$$\|(P-P_0)Y\|^2=\|(I-P_0)Y\|^2-\|(I-P)Y\|^2=\|PY\|^2-\|P_0Y\|^2.$$

*Note (these notes):* Sheet notation: $X$ is an $n\times p$ design matrix of full column rank, $P$ the orthogonal projection onto its column space, $X_0$ the first $p_0<p$ columns of $X$ and $P_0$ the orthogonal projection onto the column space of $X_0$; $Y\in\mathbb R^n$, $\hat\beta=(X^{\mathsf T}X)^{-1}X^{\mathsf T}Y$, $\hat\beta_0=(X_0^{\mathsf T}X_0)^{-1}X_0^{\mathsf T}Y$, $\hat\sigma^2=\|(I-P)Y\|^2/(n-p)$. The normal linear model is $Y=X\beta+\varepsilon$, $\varepsilon\mid X\sim N_n(0,\sigma^2I)$.
:::

::: {.problem #prob-camii-sms-1-q2 origin="external" source="camii-sms-1-q2"}
Consider a random variable $T$ that follows the $F$-distribution with $d_1$ and $d_2$ degrees of freedom.

(a) When $d_1=1$, show that the distribution of $T$ is the same as the square of a random variable that follows the $t$-distribution of $d_2$ degrees of freedom.

(b) What can you say about the distribution of $T$ when $d_2\to\infty$? Use R to verify your conclusion. You may find some of these functions useful: `df`/`pf`, `dchisq`/`pchisq`, `hist`/`ecdf`/`qqplot`.
:::

::: {.problem #prob-camii-sms-1-q4 origin="external" source="camii-sms-1-q4"}
In the normal linear model, show that the likelihood ratio statistic for testing $H_0:\beta_1=0$ versus $H_1:\beta_1\neq0$ can be written as a monotonically increasing function of $\|(I-P_0)Y\|^2/\|(I-P)Y\|^2$.

*Note (these notes):* Sheet notation: $X$ is an $n\times p$ design matrix of full column rank, $P$ the orthogonal projection onto its column space, $X_0$ the first $p_0<p$ columns of $X$ and $P_0$ the orthogonal projection onto the column space of $X_0$; $Y\in\mathbb R^n$, $\hat\beta=(X^{\mathsf T}X)^{-1}X^{\mathsf T}Y$, $\hat\beta_0=(X_0^{\mathsf T}X_0)^{-1}X_0^{\mathsf T}Y$, $\hat\sigma^2=\|(I-P)Y\|^2/(n-p)$. The normal linear model is $Y=X\beta+\varepsilon$, $\varepsilon\mid X\sim N_n(0,\sigma^2I)$. Here $\beta=(\beta_0,\beta_1)$ is partitioned like $X=(X_0\ X_1)$.
:::

::: {.problem #prob-camii-sms-1-q12 origin="external" source="camii-sms-1-q12"}
This question is about understanding what can happen to the $F$-test when the linearity assumption does not hold. Consider the model in question 8 and let us assume $\epsilon$ follows the multivariate normal distribution. Define $\beta\in\mathbb R^p$ by $X\beta=P\mu$, so $Y=X\beta+(I-P)\mu+\varepsilon$, and partition $\beta=(\beta_0^{\mathsf T},\beta_1^{\mathsf T})^{\mathsf T}$ as before. Suppose we try to test the hypothesis $H_0:\beta_1=0$ against the alternative $H_1:\beta_1\neq0$ by rejecting the null hypothesis when
$$F:=\frac{\frac1{p-p_0}\|(P-P_0)Y\|^2}{\frac1{n-p}\|(I-P)Y\|^2}>F_{p-p_0,n-p}(\alpha).$$
We will show that the size of this test (the probability of rejecting $H_0$ when it is in fact true) is at most $\alpha$.

(a) Show that the numerator and denominator of $F$ are independent (no matter which hypothesis is true).

(b) What is the distribution of $\|(P-P_0)Y\|^2$ under the null hypothesis (i.e. when $Y=X_0\beta_0+(I-P)\mu+\varepsilon$)?

(c) By considering the eigendecomposition of $I-P$, show that $\|(I-P)Y\|^2$ has the same distribution as
$$Z_1^2+\dots+Z_{n-p}^2,$$
where the $Z_i$ are independent and $Z_i\sim N(\lambda_i,\sigma^2)$ for some $\lambda_i$ such that $\sum_{i=1}^{n-p}\lambda_i^2=\|(I-P)\mu\|^2$.

(d) For any two real-valued random variables $A$ and $B$, let us write $A\preceq B$ to mean $\mathbb P(A>x)\le\mathbb P(B>x)$ for all $x\in(-\infty,\infty)$ (we say $A$ is stochastically less than $B$). Now prove that if $A_1,\dots,A_m$ and $B_1,\dots,B_m$ are all independent real-valued random variables and $A_1\preceq B_1,\dots,A_m\preceq B_m$, then $A_1+\dots+A_m\preceq B_1+\dots+B_m$. Hint: Use induction on $m$ and recall that for real-valued random variables $U_1$ and $U_2$, the tower property of conditional expectation gives us that $\mathbb P(U_1+U_2>x)=\mathbb E\{\mathbb P(U_1>x-U_2\mid U_2)\}:=\mathbb E\{\mathbb E(\mathbf 1_{\{U_1>x-U_2\}}\mid U_2)\}$.

(e) Let $Z\sim\sigma^2\chi^2_{n-p}$. Show that $Z\preceq\|(I-P)Y\|^2$. Conclude that the size of the test mentioned at the beginning of this question is at most $\alpha$.

*Note (these notes):* In this question $\mu\in\mathbb R^n$ is the non-random mean vector of question 8 of sheet 1 (so $Y=\mu+\varepsilon$ with $\mathbb E\varepsilon=0$, $\operatorname{Var}\varepsilon=\sigma^2I$); Sheet notation: $X$ is an $n\times p$ design matrix of full column rank, $P$ the orthogonal projection onto its column space, $X_0$ the first $p_0<p$ columns of $X$ and $P_0$ the orthogonal projection onto the column space of $X_0$; $Y\in\mathbb R^n$, $\hat\beta=(X^{\mathsf T}X)^{-1}X^{\mathsf T}Y$, $\hat\beta_0=(X_0^{\mathsf T}X_0)^{-1}X_0^{\mathsf T}Y$, $\hat\sigma^2=\|(I-P)Y\|^2/(n-p)$. The normal linear model is $Y=X\beta+\varepsilon$, $\varepsilon\mid X\sim N_n(0,\sigma^2I)$.
:::

::: {.problem #prob-mit18s096finps-3-q3 origin="external" source="mit18s096finps-3-q3"}
**Sequential ANOVA in Normal Linear Regression Models via the QR Decomposition.** Recall from the lecture notes that the QR-decomposition, $X=QR$ is a factorization of the $n\times p$ matrix $X$ into $Q$, an $n\times p$ column-orthonormal matrix ($Q^TQ=I_p$, the $p\times p$ identify matrix) times $R$, a $p\times p$ upper-triangular matrix.

Denoting the $j$th column of $X$ and of $Q$ by $X_{[j]}$ and $Q_{[j]}$, respectively, we can write out the QR-decomposition for $X$, column-wise:
$$\begin{aligned}X_{[1]}&=Q_{[1]}R_{1,1}\\X_{[2]}&=Q_{[1]}R_{1,2}+Q_{[2]}R_{2,2}\\X_{[3]}&=Q_{[1]}R_{1,3}+Q_{[2]}R_{2,3}+Q_{[3]}R_{3,3}\\&\ \ \vdots\\X_{[p]}&=Q_{[1]}R_{1,p}+Q_{[2]}R_{2,p}+Q_{[3]}R_{3,p}+\cdots+Q_{[p]}R_{p,p}\end{aligned}$$
A common issue arising in a regression analysis with $p$ explanatory variables is whether just the first $k\ (<p)$ explanatory variables (given by the first $k$ columns of $X$) enter in the regression model. This can be expressed as an hypothesis about the regression parameter $\beta$,
$$H_0:\beta_{k+1}=\beta_{k+2}=\cdots=\beta_p\equiv0.$$

3 (a) Consider the estimate $\hat\beta_0=\begin{pmatrix}\hat\beta_I\\0_{p-k}\end{pmatrix}$ where
$$\hat\beta_I=(X_I^TX_I)^{-1}X_I^Ty,\qquad X_I=\big[X_{[1]}\ X_{[2]}\ \cdots\ X_{[k]}\big]$$
Show that $\hat\beta_0$ is the constrained least-squares estimate of $\beta$ corresponding to the hypothesis $H_0$, i.e., $\hat\beta_0$ minimizes: $SS(\beta)=(y-X\beta)^T(y-X\beta)$ subject to $\hat\beta_j=0$, $j=k+1,k+2,\dots,p$.

3 (b) Show that the QR-decomposition of $X_I$ is $X_I=Q_IR_I$, where $Q_I$ is the matrix of the first $k$ columns of $Q$ and $R_I$ is the upper-left $k\times k$ block of $R$. Furthermore, verify that:
$$\hat\beta_I=R_I^{-1}Q_I^Ty,\ \text{and}\qquad\hat y_I=H_Iy,$$
where $H_I=Q_IQ_I^T$, the $n\times n$ projection/Hat matrix under the null hypothesis.

3 (c) From the lecture notes, recall the definition of
$$A=\begin{pmatrix}Q^T\\W^T\end{pmatrix},\ \text{where}$$

- $A$ is an $(n\times n)$ orthogonal matrix (i.e. $A^T=A^{-1}$)
- $Q$ is the column-orthonormal matrix in a Q-R decomposition of $X$

Note: $W$ can be constructed by continuing the Gram-Schmidt Orthonormalization process (which was used to construct $Q$ from $X$) with $X^*=[\,X\ \ I_n\,]$.

Then, consider
$$z=Ay=\begin{pmatrix}Q^Ty\\W^Ty\end{pmatrix}=\begin{pmatrix}z_Q\\z_W\end{pmatrix}\begin{matrix}(p\times1)\\(n-p)\times1\end{matrix}$$
Prove the following relationships for the unconstrained regression model:

- $y^Ty=y_1^2+y_2^2+\cdots+y_n^2=z_1^2+z_2^2+\cdots+z_n^2=z^Tz$
- $\hat y^T\hat y=\hat y_1^2+\hat y_2^2+\cdots+\hat y_n^2=z_1^2+z_2^2+\cdots+z_k^2+\cdots+z_p^2$
- $\hat\epsilon^T\hat\epsilon=\hat\epsilon_1^2+\hat\epsilon_2^2+\cdots+\hat\epsilon_n^2=z_{p+1}^2+z_{p+2}^2+\cdots+z_n^2$

Prove the following relationships for the constrained regression model:

- $y^Ty=y_1^2+y_2^2+\cdots+y_n^2=z_1^2+z_2^2+\cdots+z_n^2=z^Tz$
- $\hat y_I^T\hat y_I=(\hat y_I)_1^2+(\hat y_I)_2^2+\cdots+(\hat y_I)_n^2=z_1^2+z_2^2+\cdots+z_k^2$
- $\hat\epsilon_I^T\hat\epsilon_I=\hat\epsilon(I)_1^2+\hat\epsilon(I)_2^2+\cdots+\hat\epsilon(I)_n^2=z_{k+1}^2+\cdots+z_p^2+z_{p+1}^2+z_{p+2}^2+\cdots+z_n^2$

3 (d) Under the assumption of a normal linear regression model, the lecture notes detail how the distribution of $z=Ay$ is
$$z=\begin{pmatrix}z_Q\\z_W\end{pmatrix}\sim N_n\left[\begin{pmatrix}R\beta\\O_{n-p}\end{pmatrix},\sigma^2I_n\right]$$
$$\Longrightarrow\quad z_Q\sim N_p[(R\beta),\sigma^2I_p],\qquad z_W\sim N_{(n-p)}[(O_{(n-p)},\sigma^2I_{(n-p)}]$$
and $z_Q$ and $z_W$ are independent.

- For the unconstrained (and the constrained) model, deduce that:
$$SS_{ERROR}=\hat\epsilon^T\hat\epsilon\sim\sigma^2\times\chi^2_{n-p}$$
a Chi-Square r.v. with $(n-p)$ degrees of freedom scaled by $\sigma^2$.
- For the constrained model under $H_0$, deduce that:
$$SS_{REG(k+1,\dots,p\mid1,2,\dots,k)}=\hat y^T\hat y-\hat y_I^T\hat y_I=\hat\epsilon_I^T\hat\epsilon_I-\hat\epsilon^T\hat\epsilon=z_{k+1}^2+\cdots z_p^2\sim\sigma^2\times\chi^2_{p-k},$$
a $\sigma^2$ multiple of a Chi-Square r.v. with $(p-k)$ degrees of freedom which is independent of $SS_{ERROR}$.
- Under $H_0$, deduce that the statistic:
$$\hat F=\frac{SS_{REG(k+1,\dots,p\mid1,2,\dots,k)}/(p-k)}{SS_{ERROR}/(n-p)}$$
has an $F$ distribution with $(p-k)$ degrees of freedom 'for the numerator' and $(n-p)$ degrees of freedom 'for the denominator.'

It is common practice to summarize in a table the calculations of the $F$-statistics for testing the null hypothesis that the last $(p-k)$ components of the regression parameter are zero:

| Source | Sum of Squares | Degrees of Freedom | Mean Square | F-Statistic |
|---|---|---|---|---|
| Regression on '$1,2,\dots,k$' | $\hat y_I^T\hat y_I$ | $k$ | — | |
| Regression on '$k+1,\dots,p$' Adjusting for '$1,2,\dots,k$' | $\hat y^T\hat y-\hat y_I^T\hat y_I$ | $(p-k)$ | $MS_0=\frac{\hat y^T\hat y-\hat y_I^T\hat y_I}{(p-k)}$ | $\hat F=\frac{MS_0}{MS_{Error}}$ |
| Error | $\hat\epsilon^T\hat\epsilon$ | $(n-p)$ | $MS_{Error}=\frac{\hat\epsilon^T\hat\epsilon}{(n-p)}$ | |
| Total | $y^Ty$ | $n$ | | |
:::
