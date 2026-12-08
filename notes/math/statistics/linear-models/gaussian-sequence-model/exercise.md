::: {.problem #prob-cmu36705hw-12-q1 origin="external" source="cmu36705hw-12-q1"}
Consider the infinite Gaussian sequence model $$Y_i=\theta_i+\frac\sigma{\sqrt n}\epsilon_i,\qquad i=1,2,\dots$$ where $\epsilon_1,\epsilon_2,\dots\sim N(0,1)$.

(a) Let $\hat\theta=(Y_1,Y_2,\dots)$ be the maximum likelihood estimator. Show that this estimator is not consistent i.e. $P(\|\hat\theta-\theta\|<\delta)$ does not tend to 1 for every $\delta$.

(b) Let $\hat\theta=(\hat\theta_1,\hat\theta_2,\dots)$ where $$\hat\theta_i=\begin{cases}Y_i&i\le k_n\\0&i>k_n.\end{cases}$$ Show that if $k_n\to\infty$ as $n\to\infty$ and $k_n=o(n)$ then $\sum_{i=1}^\infty(\hat\theta_i-\theta_i)^2\xrightarrow{P}0$.
:::

::: {.problem #prob-cmu36705hw-12-q2 origin="external" source="cmu36705hw-12-q2"}
We showed that the hard-thresholding algorithm for the Gaussian sequence model satisfies $$R(\hat\theta,\theta^*)\le CR\sigma\sqrt{\frac{\log d}n},$$ for estimating a vector $\theta^*$ that is $\ell_1$-sparse, i.e. satisfies $\sum_{i=1}^d|\theta_i|\le R$ (where $C>0$ is some constant). Suppose that $\theta^*$ is instead $\ell_q$ sparse for some $q\in(0,1]$, i.e. $$\sum_{i=1}^d|\theta_i|^q\le R^q.$$ Then show that for some constant $C>0$ the hard-thresholding estimator has risk: $$R(\hat\theta,\theta^*)\le CR^q\left(\frac{\sigma^2\log d}n\right)^{1-q/2}.$$ Notice that once again the estimator can have risk $\to0$ even when $d\gg n$. Furthermore, notice that the same hard-thresholding estimator works for a variety of different notions of sparsity.
:::
