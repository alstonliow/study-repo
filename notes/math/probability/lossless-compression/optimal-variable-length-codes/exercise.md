::: {.problem #prob-mit6441ps-4-q4 origin="external" source="mit6441ps-4-q4"}
**Mismatched compression.** Let $P,Q$ be distributions on some discrete alphabet $\mathcal A$.

1. Let $f_P^*\colon\mathcal A\to\{0,1\}^*$ denote the optimal variable-length lossless compressor for $X\sim P$. Show that under $Q$,
$$\mathbb E_Q[\ell(f_P^*(X))]\le H(Q)+D(Q\,\|\,P).$$
Hint: For any positive random variable $U$, $\mathbb E[U]=\int_0^\infty\mathbb P[U\ge u]\,du$.
2. The Shannon code for $X\sim P$ is a prefix code $f_P$ with the code length $\ell(f_P(a))=\lceil\log_2\frac1{P(a)}\rceil$, $a\in\mathcal A$. Show that if $X$ is distributed according to $Q$ instead, then
$$H(Q)+D(Q\,\|\,P)\le\mathbb E_Q[\ell(f_P(X))]\le H(Q)+D(Q\,\|\,P)+1\ \text{bit}.$$
:::
