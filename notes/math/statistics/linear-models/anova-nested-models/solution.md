<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18s096finps-3-q3" status="draft"}
(a) Under the constraint, $X\beta=X_I\beta_I$ where $\beta_I$ holds the first $k$ coordinates. So minimising $SS(\beta)$ subject to $H_0$ is the unconstrained least-squares problem $\min_{\beta_I}\|y-X_I\beta_I\|^2$. $X_I$ has full column rank (its columns are columns of $X$), so the unique solution is given by the normal equations, $\hat\beta_I=(X_I^{\mathsf T}X_I)^{-1}X_I^{\mathsf T}y$, and the minimiser of the constrained problem is $\hat\beta_0$.

(b) 1. Since $R$ is upper triangular, column $j\le k$ of $X$ involves only $Q_{[1]},\dots,Q_{[j]}$ and the entries $R_{1,j},\dots,R_{j,j}$, all in the first $k$ rows. So $X_I=Q_IR_I$, with $Q_I$ column-orthonormal and $R_I$ upper triangular; $R_I$ is invertible because $X_I$ has rank $k$.

2. $X_I^{\mathsf T}X_I=R_I^{\mathsf T}Q_I^{\mathsf T}Q_IR_I=R_I^{\mathsf T}R_I$, so $\hat\beta_I=R_I^{-1}R_I^{-\mathsf T}R_I^{\mathsf T}Q_I^{\mathsf T}y=R_I^{-1}Q_I^{\mathsf T}y$.

3. $\hat y_I=X_I\hat\beta_I=Q_IR_IR_I^{-1}Q_I^{\mathsf T}y=Q_IQ_I^{\mathsf T}y=H_Iy$.

(c) 1. $A$ is orthogonal, so $z^{\mathsf T}z=y^{\mathsf T}A^{\mathsf T}Ay=y^{\mathsf T}y$ (both models).

2. Unconstrained: by (b) with $k=p$, $\hat y=QQ^{\mathsf T}y=Qz_Q$, and $Q$ has orthonormal columns, so $\hat y^{\mathsf T}\hat y=z_Q^{\mathsf T}z_Q=z_1^2+\dots+z_p^2$. Since $\hat y\perp\hat\epsilon$ (as $Q^{\mathsf T}(I-QQ^{\mathsf T})=0$), Pythagoras gives $\hat\epsilon^{\mathsf T}\hat\epsilon=y^{\mathsf T}y-\hat y^{\mathsf T}\hat y=z_{p+1}^2+\dots+z_n^2$.

3. Constrained: $\hat y_I=Q_I(Q_I^{\mathsf T}y)$, and $Q_I^{\mathsf T}y=(z_1,\dots,z_k)$, so $\hat y_I^{\mathsf T}\hat y_I=z_1^2+\dots+z_k^2$. Again $\hat y_I\perp\hat\epsilon_I$, so $\hat\epsilon_I^{\mathsf T}\hat\epsilon_I=z^{\mathsf T}z-\sum_{j\le k}z_j^2=z_{k+1}^2+\dots+z_n^2$.

(d) 1. $SS_{ERROR}=z_{p+1}^2+\dots+z_n^2=z_W^{\mathsf T}z_W$ with $z_W\sim N_{n-p}(0,\sigma^2I)$: a sum of $n-p$ squared independent $N(0,\sigma^2)$ variables, i.e. $\sigma^2\chi^2_{n-p}$. This does not depend on $\beta$, so it holds with or without $H_0$.

2. By (c), $\hat y^{\mathsf T}\hat y-\hat y_I^{\mathsf T}\hat y_I=\hat\epsilon_I^{\mathsf T}\hat\epsilon_I-\hat\epsilon^{\mathsf T}\hat\epsilon=z_{k+1}^2+\dots+z_p^2$. Under $H_0$, $\beta_j=0$ for $j>k$, and $R$ is upper triangular, so $(R\beta)_j=\sum_{l\ge j}R_{j,l}\beta_l=0$ for $j>k$. Hence $z_{k+1},\dots,z_p$ are i.i.d. $N(0,\sigma^2)$ and the sum is $\sigma^2\chi^2_{p-k}$. It is a function of $z_Q$, hence independent of $SS_{ERROR}$, a function of $z_W$.

3. $\hat F$ is a ratio of two independent chi-square variables, each divided by its degrees of freedom (the factor $\sigma^2$ cancels), which is the definition of the $F_{p-k,\,n-p}$ distribution.
:::
