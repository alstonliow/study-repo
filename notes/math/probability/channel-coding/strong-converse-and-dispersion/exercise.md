::: {.problem #prob-mit6441ps-9-q3 origin="external" source="mit6441ps-9-q3"}
(Strong converse for BSC) In this exercise we give a combinatorial proof of the strong converse for the BSC. For BSC$(\delta)$ with $0<\delta<\frac12$,

1. Given any $(n,M,\epsilon)_{\max}$-code with deterministic encoder $f$ and decoder $g$, recall that the decoding regions $\{D_i=g^{-1}(i)\}_{i=1}^M$ form a partition of the output space. Prove that for all $i\in[M]$,
$$|D_i|\ \ge\ \sum_{j=0}^{L}\binom nj,$$
where $L$ is the smallest integer such that $P[\mathrm{Binomial}(n,\delta)\ge L]\ge1-\epsilon$.
2. Conclude that
$$M\le2^{n(1-h(\delta))+o(n)}.\tag{1}$$
3. Show that (1) holds for average probability of error. (Hint: how to go from maximal to average probability of error?)
4. Conclude that strong converse holds for BSC. (Hint: argue that requiring deterministic encoder/decoder does not change the asymptotics.)
:::

::: {.problem #prob-mit6441ps-9-q4 origin="external" source="mit6441ps-9-q4"}
Recall that AWGN is specified by
$$Y^n=X^n+Z^n,\qquad Z^n\sim\mathcal N(0,I_n),\qquad c(x^n)=\tfrac1n\|x^n\|^2.$$
Prove the strong converse for the AWGN via the following steps:

1. Let $c_i=f(i)$ and $D_i=g^{-1}(i)$, $i=1,\dots,M$ be the codewords and the decoding regions of an $(n,M,P,\epsilon)_{\max}$ code. Let $Q_{Y^n}=\mathcal N(0,(1+P)I_n)$. Show that there must exist a codeword $c$ and a decoding region $D$ such that
$$P_{Y^n|X^n=c}[D]\ge1-\epsilon,\tag{2}$$
$$Q_{Y^n}[D]\le\frac1M.\tag{3}$$
2. Show that then
$$\beta_{1-\epsilon}(P_{Y^n|X^n=c},Q_{Y^n})\le\frac1M.\tag{4}$$
3. Show that hypothesis testing problem $P_{Y^n|X^n=c}$ vs. $Q_{Y^n}$ is equivalent to $P_{Y^n|X^n=Uc}$ vs. $Q_{Y^n}$ where $U\in\mathbb R^{n\times n}$ is an orthogonal matrix. (Hint: use spherical symmetry of white Gaussian distributions.)
4. Choose $U$ such that $P_{Y^n|X^n=Uc}=P^n$, where $P^n$ is an iid Gaussian distribution of mean that depends on $\|c\|^2$.
5. Apply Stein's lemma to show: $\beta_{1-\epsilon}(P^n,Q_{Y^n})=\exp\{-nE+o(n)\}$.
6. Conclude via (4) that $\log M\le nE+o(n)\ \Longrightarrow\ C\le\frac12\log(1+P)$.
:::

::: {.problem #prob-mit6441ps-9-q5 origin="external" source="mit6441ps-9-q5"}
Mixtures of DMCs. Consider two DMCs $U_{Y|X}$ and $V_{Y|X}$ with a common capacity achieving input distribution and capacities $C_U<C_V$. Let $T=\{0,1\}$ be uniform and consider a channel $P_{Y^n|X^n}$ that uses $U$ if $T=0$ and $V$ if $T=1$, or more formally:
$$P_{Y^n|X^n}(y^n|x^n)=\tfrac12U_{Y|X}^n(y^n|x^n)+\tfrac12V_{Y|X}^n(y^n|x^n).\tag{5}$$
Show:

1. Is this channel $\{P_{Y^n|X^n}\}_{n\ge1}$ stationary? Memoryless?
2. Show that the Shannon capacity $C$ of this channel is not greater than $C_U$. (Hint: use strong converse. In fact the capacity equals $C_U$.)
3. The maximal mutual information is
$$\lim_{n\to\infty}\tfrac1n\sup_{X^n}I(X^n;Y^n)=\frac{C_U+C_V}{2}.$$
4. Conclude that
$$C<\lim_{n\to\infty}\tfrac1n\sup_{X^n}I(X^n;Y^n).$$
:::

::: {.problem #prob-mit6441ps-10-q1 origin="external" source="mit6441ps-10-q1"}
A packet of $k$ bits is to be delivered over an AWGN channel. To that end, a $k$-to-$n$ error correcting code is used, whose probability of error is $\epsilon$. The system employs automatic repeat request (ARQ) to resend the packet whenever an error occured. Suppose that the optimal $k$-to-$n$ codes achieving
$$k\approx nC-\sqrt{nV}\,Q^{-1}(\epsilon)+\tfrac12\log n$$
are available. The goal is to optimize $\epsilon$ to get the highest average throughput: $\epsilon$ too small requires excessive redundancy, $\epsilon$ too large leads to lots of retransmissions. Compute the optimal $\epsilon$ and optimal block length $n$ for the following four cases: SNR $=0$ dB or $20$ dB; $k=10^3$ or $10^4$ bits. (This gives an idea of what $\epsilon$ you should aim for in practice.)

(Assuming there is a way for receiver to verify whether his decoder produced the correct packet contents or not, e.g. by finding HTML tags.)
:::
