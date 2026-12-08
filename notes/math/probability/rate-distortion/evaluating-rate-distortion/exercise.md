::: {.problem #prob-mit6441ps-11-q1 origin="external" source="mit6441ps-11-q1"}
Consider a standard Gaussian vector $S^n$. Answer the following question when $n$ is large.

1. Let $S_{\max}=\max_{1\le i\le n}S_i$. Show that $\mathbb E[(S_{\max}-\sqrt{2\log n})^2]\to0$ when $n\to\infty$.
2. Suppose you are given a budget of $\log n$ bits. Consider the following scheme: Let $i^*$ denote the index of the largest coordinate. The compressor stores the index $i^*$ which costs $\log n$ bits and the decompressor outputs $\hat S^n$ where $\hat S_i=\sqrt{2\log n}$ for $i=i^*$ and $\hat S_i=0$ otherwise. Show that distortion in terms of mean-square error satisfies $\mathbb E[\|\hat S^n-S^n\|_2^2]=n-2\log n+o(1)$ when $n\to\infty$.
3. Using the rate-distortion function, show that the above scheme is asymptotically optimal.
:::

::: {.problem #prob-mit6441ps-11-q5 origin="external" source="mit6441ps-11-q5"}
Consider Bernoulli$(1/2)$ source $S\in\{0,1\}$, reproduction alphabet $\hat{\mathcal A}=\{0,e,1\}$ and distortion metric
$$d(a,\hat a)=\begin{cases}0,&a=\hat a,\\1,&\hat a=e,\\\infty,&a\ne\hat a,\ \hat a\ne e.\end{cases}$$
Find rate-distortion function $R(D)$. (Note: since $D_p=D_{\max}=\infty$ you cannot blindly use achievability results from lectures).
:::

::: {.problem #prob-mit6441ps-11-q6 origin="external" source="mit6441ps-11-q6"}
Consider transmitting a stationary memoryless Gaussian source $S^k\overset{\text{i.i.d.}}{\sim}\mathcal N(0,1)$ over $n$ uses of the stationary memoryless AWGN channel with additive noise $Z^n\overset{\text{i.i.d.}}{\sim}\mathcal N(0,\sigma^2)$ and average transmission power $P$. Consider the asymptotic regime of $n\to\infty$ and rate $R=\frac kn$.

1. Fix $R>0$. What is the smallest achievable distortion for reconstructing the source in terms of the mean-square error?
2. Now consider the special case of $R=1$. Find an explicit scheme to achieve the optimal distortion. What is the blocklength of your scheme? (Hint: linear processing).
:::
