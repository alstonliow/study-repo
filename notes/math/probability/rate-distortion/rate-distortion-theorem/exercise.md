::: {.problem #prob-mit6441ps-10-q5 origin="external" source="mit6441ps-10-q5"}
Let $\mathcal S=\hat{\mathcal S}=\{0,1\}$ and let the source $X^{10}$ be fair coin flips. Denote the output of the decompressor by $\hat X^{10}$. Show that it is possible to achieve average Hamming distortion $\frac1{20}$ with $512$ codewords.
:::

::: {.problem #prob-mit6441ps-10-q6 origin="external" source="mit6441ps-10-q6"}
Assume the distortion function is separable. Show that the minimal number of codewords $M^*(n,D)$ required to represent memoryless source $X^n$ with average distortion $D$ satisfies
$$\log M^*(n_1+n_2,D)\le\log M^*(n_1,D)+\log M^*(n_2,D).$$
Conclude that
$$\lim_{n\to\infty}\tfrac1n\log M^*(n,D)=\inf_n\tfrac1n\log M^*(n,D).\tag{1}$$
(i.e. one can always achieve a better compression rate by using a longer blocklength). Neither claim holds for $\log M^*(n,\epsilon)$ in channel coding (with inf replaced by sup in (1) of course). Convince yourself you understand the reason of this different behavior.
:::

::: {.problem #prob-mit6441ps-11-q2 origin="external" source="mit6441ps-11-q2"}
Non-asymptotic $R(D)$. Our goal is to show that convergence to $R(D)$ happens much faster than convergence to capacity in channel coding. Consider binary uniform $X=\mathrm{Bern}(1/2)$ with Hamming distortion and show:

1. Show that there exists a lossy code $X^n\to W\to\hat X^n$ with $M$ codewords and
$$P[d(X^n,\hat X^n)>D]\le(1-p(nD))^M,$$
where $p(s)=2^{-n}\sum_{j=0}^{s}\binom nj$.
2. Show that there exists a lossy code with $M$ codewords and
$$\mathbb E[d(X^n,\hat X^n)]\le\frac1n\sum_{s=0}^{n-1}(1-p(s))^M.\tag{1}$$
Hint: for a non-negative integer valued random variable $A$ we have $\mathbb E[A]=\sum_{a=0}^\infty P[A>a]$.
3. Show that there exists a lossy code with $M$ codewords and
$$\mathbb E[d(X^n,\hat X^n)]\le\frac1n\sum_{s=0}^{n-1}e^{-Mp(s)}.\tag{2}$$
(Note: For $M\approx2^{nR}$, numerical evaluation of (1) for large $n$ is challenging. At the same time (2) is only slightly slacker.)
4. For $n=10,50,100$ and $200$ compute the upper bound on $\log M^*(n,0.11)$ via (2). Compare with the lower bound
$$\log M^*(n,D)\ge nR(D).\tag{3}$$
:::

::: {.problem #prob-mit6441ps-11-q3 origin="external" source="mit6441ps-11-q3"}
As in the previous problem let $X=\mathrm{Bern}(1/2)$. Using Stirling formula and (2)-(3) show
$$\log M^*(n,D)=nR(D)+O(\log n).$$
This result holds for many other memoryless sources as well.
:::
