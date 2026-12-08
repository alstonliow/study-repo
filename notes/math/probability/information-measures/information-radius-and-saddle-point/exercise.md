::: {.problem #prob-mit6441ps-2-q1 origin="external" source="mit6441ps-2-q1"}
Consider the following Z-channel given by $P_{Y\mid X}[1\mid1]=1$ and $P_{Y\mid X}[1\mid0]=P_{Y\mid X}[0\mid0]=1/2$.

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[lab] (x0) at (0,0.8) {$0$}; \node[lab] (x1) at (0,-0.8) {$1$};
\node[lab] (y0) at (3,0.8) {$0$}; \node[lab] (y1) at (3,-0.8) {$1$};
\draw[->] (x0)--node[lab,tick,above]{$1/2$}(y0);
\draw[->] (x0)--node[lab,tick,pos=0.25,above]{$1/2$}(y1);
\draw[->] (x1)--node[lab,tick,below]{$1$}(y1);
\end{tikzpicture}
\end{center}
```

1. Find the capacity $C=\max_XI(X;Y)$.
2. Find $D(P_{Y\mid X=0}\,\|\,P_Y^*)$ and $D(P_{Y\mid X=1}\,\|\,P_Y^*)$ where $P_Y^*$ is the capacity-achieving output distribution, or caod, i.e., the distribution of $Y$ induced by the maximizer of $I(X;Y)$.
:::

::: {.problem #prob-mit6441ps-2-q2 origin="external" source="mit6441ps-2-q2"}
Consider the following multiple-access channel $Y=X_1+X_2$, where $X_i\in\{0,1\}$ and $Y\in\{0,1,2\}$ (addition over $\mathbb Z$). Compute $\max_{X_1,X_2}I(X_1,X_2;Y)$ over:

a) all distributions $P_{X_1,X_2}$;

b) all product distributions $P_{X_1,X_2}=P_{X_1}P_{X_2}$.

Let $(X_1^*,X_2^*,Y^*)$ be the random variables achieving the maximum for case b (thus $X_1^*\perp\!\!\!\perp X_2^*$). Is it true that
$$D\bigl(P_{Y\mid X_1=a,X_2=b}\,\|\,P_Y^*\bigr)\le I(X_1^*,X_2^*;Y^*)$$
for all $a,b\in\{0,1\}$? Does this violate the capacity saddle point theorem?
:::

::: {.problem #prob-mit6441ps-2-q3 origin="external" source="mit6441ps-2-q3"}
For any Gaussian random variable $X_G$ and any random variable $Y$ with finite variance, show that
$$I(X_G;Y_G)\le I(X_G;Y)$$
where $Y_G$ is jointly Gaussian with $X_G$ with the same mean and variance as $Y$ and $E[X_GY_G]=E[X_GY]$. Does the claim also hold if $Y_G$ is Gaussian but not jointly Gaussian with $X_G$?
:::

::: {.problem #prob-mit6441ps-4-q1 origin="external" source="mit6441ps-4-q1"}
Consider the conditional distribution $P_{Y^m\mid X}\colon[0,1]\to\{0,1\}^m$, where given $x\in[0,1]$, $Y^m$ is i.i.d. $\mathrm{Bern}(x)$. Define the capacity: $C(m)\triangleq\max_{P_X}I(X;Y^m)$. Our goal is to show that $C(m)=\frac12\log m+O(1)$.

1. Let $S=\sum_{i=1}^mY_i$. Prove that $C(m)=\max_{P_X}I(X;S)$.
2. Show that
$$C(m)=\min_{Q_S}\sup_{0\le x\le1}D(\mathrm{Binom}(m,x)\,\|\,Q_S),$$
where $Q_S$ is a distribution on $\{0,\dots,m\}$. Hint: Capacity saddle point, be sure to check conditions!
3. Choosing uniform $Q_S$ show $C(m)\le\frac12\log m+O(1)$ as $m\to\infty$.
4. Choosing uniform $P_X$ show $C(m)\ge\frac12\log m+O(1)$ as $m\to\infty$. Hint: Show $H(\mathrm{Binom}(n,p))=\frac12\log(np(1-p))+O(1)$ with $O(1)$ uniform in $p\in[0,1]$.
:::
