<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18s096finps-3-q1" status="draft"}
Write $M=(X^{\mathsf T}X)^{-1}$, which is symmetric.

(a) $H^{\mathsf T}=XM^{\mathsf T}X^{\mathsf T}=H$, and $H^2=XM(X^{\mathsf T}X)MX^{\mathsf T}=XMX^{\mathsf T}=H$.

(b) $\hat y_i=\sum_jH_{i,j}y_j$ is linear in $y$ with coefficients not depending on $y$, so $\partial\hat y_i/\partial y_i=H_{i,i}$.

(c) $\sum_iH_{i,i}=\mathrm{tr}(XMX^{\mathsf T})=\mathrm{tr}(MX^{\mathsf T}X)=\mathrm{tr}(I_p)=p$, so the average is $p/n$.

(d) $X'(X'^{\mathsf T}X')^{-1}X'^{\mathsf T}=XG\,G^{-1}(X^{\mathsf T}X)^{-1}(G^{\mathsf T})^{-1}G^{\mathsf T}X^{\mathsf T}=H$.

(e) 1. $X'\beta'=XGG^{-1}\beta=X\beta$, so $\beta'=G^{-1}\beta$ gives the same mean vector, and the OLS estimates correspond in the same way ($\hat\beta'=G^{-1}\hat\beta$). $G$ adds $-\bar x_j$ times column $1$ to column $j+1$; its inverse adds $+\bar x_j$ times: $G^{-1}$ has first row $(1,\bar x_1,\dots,\bar x_p)$ and is the identity elsewhere. Hence
$$\beta'_0=\beta_0+\sum_{j=1}^p\bar x_j\beta_j,\qquad\beta'_j=\beta_j\ (j\ge1):$$
the intercept becomes the mean response at $\bar x$, and the slopes are unchanged.

2. $X'=XG=(\mathbf 1\ \ \mathcal X)$: the first column is $\mathbf 1$ and the others are centred. So $X'^{\mathsf T}X'=\begin{pmatrix}\mathbf 1^{\mathsf T}\mathbf 1&\mathbf 1^{\mathsf T}\mathcal X\\\mathcal X^{\mathsf T}\mathbf 1&\mathcal X^{\mathsf T}\mathcal X\end{pmatrix}$ with $\mathbf 1^{\mathsf T}\mathbf 1=n$ and $\mathbf 1^{\mathsf T}\mathcal X=0$ because each centred column sums to zero.

3. By (d), $H=X'(X'^{\mathsf T}X')^{-1}X'^{\mathsf T}$. Row $i$ of $X'$ is $(1,(x_i-\bar x)^{\mathsf T})$, and the block-diagonal inverse is $\operatorname{diag}(1/n,(\mathcal X^{\mathsf T}\mathcal X)^{-1})$. Multiplying out gives $H_{i,j}=\frac1n+(x_i-\bar x)^{\mathsf T}(\mathcal X^{\mathsf T}\mathcal X)^{-1}(x_j-\bar x)$.
:::

::: {.solution for="prob-mit18s096finps-3-q2" status="draft"}
(a) Let $C=I_q+bA^{-1}a^{\mathsf T}$ and $B=A^{-1}-A^{-1}a^{\mathsf T}C^{-1}bA^{-1}$. Then
$$(A+a^{\mathsf T}b)B=I+a^{\mathsf T}bA^{-1}-a^{\mathsf T}\big(I_q+bA^{-1}a^{\mathsf T}\big)C^{-1}bA^{-1}=I+a^{\mathsf T}bA^{-1}-a^{\mathsf T}bA^{-1}=I.$$
A square matrix with a right inverse is invertible with that inverse.

(b) Let $M=(X^{\mathsf T}X)^{-1}$ and $h=H_{i,i}=x_i^{\mathsf T}Mx_i$. Deleting case $i$ gives $X_{(i)}^{\mathsf T}X_{(i)}=X^{\mathsf T}X-x_ix_i^{\mathsf T}$ and $X_{(i)}^{\mathsf T}y_{(i)}=X^{\mathsf T}y-x_iy_i$. By (a) with $q=1$, $a=-x_i^{\mathsf T}$, $b=x_i^{\mathsf T}$:
$$(X^{\mathsf T}X-x_ix_i^{\mathsf T})^{-1}=M+\frac{Mx_ix_i^{\mathsf T}M}{1-h}.$$
Multiplying by $X^{\mathsf T}y-x_iy_i$ and using $MX^{\mathsf T}y=\hat\beta$, $x_i^{\mathsf T}\hat\beta=\hat y_i$:
$$\hat\beta_{(i)}=\hat\beta-Mx_iy_i+\frac{Mx_i(\hat y_i-hy_i)}{1-h}=\hat\beta-\frac{Mx_i\big(y_i(1-h)-\hat y_i+hy_i\big)}{1-h}=\hat\beta-\frac{Mx_i\hat\epsilon_i}{1-h}.$$

(c) By (b), $\hat y-\hat y_{(i)}=XMx_i\,\hat\epsilon_i/(1-h)$, so
$$|\hat y-\hat y_{(i)}|^2=\frac{\hat\epsilon_i^2}{(1-h)^2}x_i^{\mathsf T}MX^{\mathsf T}XMx_i=\frac{\hat\epsilon_i^2\,h}{(1-h)^2}.$$
Dividing by $p\hat\sigma^2$ gives the formula.

(d) 1. For every case $j$ (deleted or not), by (b), $y_j-x_j^{\mathsf T}\hat\beta_{(i)}=\hat\epsilon_j+H_{j,i}c$ with $c=\hat\epsilon_i/(1-h)$.

2. Sum the squares over all $j$: $\sum_j(\hat\epsilon_j+H_{j,i}c)^2=\mathrm{SSE}+2c(H\hat\epsilon)_i+c^2(H^2)_{i,i}=\mathrm{SSE}+c^2h$, since $H\hat\epsilon=0$ and $H^2=H$.

3. The deleted case contributes $(\hat\epsilon_i+hc)^2=c^2$. So the residual sum of squares without case $i$ is $\mathrm{SSE}_{(i)}=\mathrm{SSE}-c^2(1-h)=\mathrm{SSE}-\hat\epsilon_i^2/(1-h)$.

4. With $\mathrm{SSE}=(n-p)\hat\sigma^2$ and $\hat\sigma^2_{(i)}=\mathrm{SSE}_{(i)}/(n-p-1)$,
$$\hat\sigma^2_{(i)}=\frac{(n-p-1)\hat\sigma^2+\hat\sigma^2-\hat\epsilon_i^2/(1-h)}{n-p-1},$$
which is the formula.
:::
