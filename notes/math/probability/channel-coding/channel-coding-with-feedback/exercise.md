::: {.problem #prob-mit6441ps-10-q2 origin="external" source="mit6441ps-10-q2"}
Consider a binary symmetric channel with crossover probability $\delta\in(0,1)$:
$$Y=X+Z\mod2,\qquad Z\sim\mathrm{Bern}(\delta).$$
Suppose that in addition to $Y$ the receiver also gets to observe noise $Z$ through a binary erasure channel with erasure probability $\delta_e\in(0,1)$. Compute:

1. Capacity $C$ of the channel.
2. Zero-error capacity $C_0$ of the channel.
3. Zero-error capacity in the presence of feedback $C_{\mathrm{fb},0}$.
:::

::: {.problem #prob-mit6441ps-10-q3 origin="external" source="mit6441ps-10-q3"}
Consider the polygon channel we discussed in the lecture, where the input and output alphabet are both $\{1,\dots,L\}$, and $P_{Y|X}(a|b)>0$ if and only if $a=b$ or $a=(b\bmod L)+1$. Rigorously prove the following:

1. For all $L$, The zero-error capacity with feedback is $C_{\mathrm{fb},0}=\log\frac L2$.
2. For even $L$, the zero-error capacity $C_0=\log\frac L2$.
:::

::: {.problem #prob-mit6441ps-10-q4 origin="external" source="mit6441ps-10-q4"}
(BEC with feedback) Consider the stationary memoryless binary erasure channel with erasure probability $\delta$ and noiseless feedback. Design a fixed-blocklength coding scheme achieving the capacity, i.e., find a scheme that sends $k$ bits over $n$ channel uses with noiseless feedback, such that the rate $\frac kn$ approaches the capacity $1-\delta$ when $n\to\infty$ and the maximal probability of error vanishes. Describe the encoding and decoding operations and rigorously prove your result. (Hint: Try retransmitting each bit until received.) Variable blocklength codes are not allowed.
:::
