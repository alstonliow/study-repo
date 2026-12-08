::: {.problem #prob-mit6441ps-4-q5 origin="external" source="mit6441ps-4-q5"}
**Krichevsky–Trofimov codes.** From Kraft's inequality we know that any probability distribution $Q_{X^n}$ on $\{0,1\}^n$ gives rise to a prefix code $f$ such that $\ell(f(x^n))=\bigl\lceil\log_2\frac1{Q_{X^n}(x^n)}\bigr\rceil$ for all $x^n$. Consider the following $Q_{X^n}$ defined by the factorization $Q_{X^n}=Q_{X_1}Q_{X_2\mid X_1}\cdots Q_{X_n\mid X^{n-1}}$,
$$Q_{X_1}(1)=\frac12,\qquad Q_{X_{t+1}\mid X^t}(1\mid x^t)=\frac{n_1(x^t)+\frac12}{t+1},\tag{2}$$
where $n_1(x^t)$ denotes the number of ones in $x^t$. Denote the prefix code corresponding to this $Q_{X^n}$ by $f_{\rm KT}\colon\{0,1\}^n\to\{0,1\}^*$.

1. Prove that for any $n$ and any $x^n\in\{0,1\}^n$,
$$Q_{X^n}(x^n)\ge\frac1{2\sqrt{n_0+n_1}}\Bigl(\frac{n_0}{n_0+n_1}\Bigr)^{n_0}\Bigl(\frac{n_1}{n_0+n_1}\Bigr)^{n_1},$$
where $n_0=n_0(x^n)$ and $n_1=n_1(x^n)$ denote the number of zeros and ones in $x^n$. Hint: Use induction on $n$.
2. Conclude that the K-T code length satisfies:
$$\ell(f_{\rm KT}(x^n))\le nh\Bigl(\frac{n_1}n\Bigr)+\frac12\log n+1,\qquad\forall x^n\in\{0,1\}^n.$$
3. Conclude that for K-T codes:
$$\sup_{0\le\theta\le1}\bigl\{\mathbb E[\ell(f_{\rm KT}(S_\theta^n))]-nh(\theta)\bigr\}\le\frac12\log n+O(1).$$
This value is known as the redundancy of a universal code. It turns out that $\frac12\log n+O(1)$ is optimal for the class of all Bernoulli sources (see lectures).

Comments:

1. The probability assignment (2) is known as the "add-$\frac12$" estimator: Upon observing $x^t$ which contains $n_1$ number of ones, a natural probability assignment to $x_{t+1}=1$ is the empirical average $\frac{n_1}t$. Instead, K-T codes assign probability $\frac{n_1+\frac12}{t+1}$, or equivalently, adding $\frac12$ to both $n_0$ and $n_1$. This is a crucial modification to Laplace's "add-one estimator".
2. By construction, the probability assignment $Q_{X^n}$ can be sequentially computed, which allows us implement sequential encoding and encode a stream of bits on the fly. This is a highly desirable feature of the K-T codes. Of course, we need to resort to construction other than the one in Kraft's inequality construction, e.g., arithmetic coding.
:::

::: {.problem #prob-mit6441ps-5-q3 origin="external" source="mit6441ps-5-q3"}
**Enumerative Codes.** Consider the following simple universal compressor for binary sequences: Given $x^n\in\{0,1\}^n$, denote by $n_1=\sum_{i=1}^nx_i$ and $n_0=n-n_1$ the number of ones and zeros in $x^n$. First encode $n_1\in\{0,1,\dots,n\}$ using $\lceil\log_2(n+1)\rceil$ bits, then encode the index of $x^n$ in the set of all strings with $n_1$ number of ones using $\bigl\lceil\log_2\binom n{n_1}\bigr\rceil$ bits. Concatenating two binary strings, we obtain the codeword of $x^n$. This defines a lossless compressor $f\colon\{0,1\}^n\to\{0,1\}^*$.

1. Verify that $f$ is a prefix code.
2. Let $S_\theta^n\overset{\text{i.i.d.}}\sim\mathrm{Bern}(\theta)$. Show that for any $\theta\in[0,1]$,
$$\mathbb E[\ell(f(S_\theta^n))]\le nh(\theta)+\log n+O(1),$$
where $h(\cdot)$ is the binary entropy function. Conclude that the average code length $\frac1n\mathbb E[\ell(f(S_\theta^n))]$ achieves the entropy simultaneously for all $\theta$, as $n\to\infty$.
3. Show that
$$\sup_{0\le\theta\le1}\bigl\{\mathbb E[\ell(f(S_\theta^n))]-nh(\theta)\bigr\}\ge\log n+O(1).$$
Compare with the performance of the optimal universal codes. [Optional: Explain why enumerative coding fails to achieve the optimal redundancy.]

Hint: The following non-asymptotic version of Stirling approximation might be useful:
$$1\le\frac{n!}{\sqrt{2\pi n}\,(n/e)^n}\le\frac e{\sqrt{2\pi}},\qquad\forall n\in\mathbb N.$$
:::
