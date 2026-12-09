---
title: "Optimal Variable-Length Codes and the Kraft Inequality"
sources: [mit6441-6, clrs3e-16]
requires: [math/probability/information-measures/entropy]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 6, in our own wording; proofs written out in steps. Overlap proposal: Huffman codes stay in source-coding; no merge done. -->

Real sources emit a very restricted set of sequences, so a good code gives short names to likely symbols. Here a single discrete random variable $X$ is encoded into binary strings of any length, with no error allowed; the best possible compressor exists in closed form, and its mean length sits within a logarithm of the entropy.

::: {#def-lossless-compressor .definition name="Lossless compressor, optimal compressor"}

A *lossless compressor* for a discrete $X$ is an injective map $f\colon\mathcal X\to\{0,1\}^*$; $\ell(f(x))$ is the length of the codeword. Relabel $\mathcal X=\{1,2,\dots\}$ so that $P_X(1)\ge P_X(2)\ge\cdots$. The *optimal compressor* $f^*$ sends $1,2,3,4,\dots$ to the strings $\varnothing,0,1,00,01,10,11,000,\dots$ in order of length, so that
$$\ell(f^*(i))=\lfloor\log_2 i\rfloor .$$

:::

::: {#thm-optimal-compressor .theorem name="$f^*$ is stochastically shortest"}

For every lossless $f$ and every $k$,
$$\Pr[\ell(f(X))\le k]\le\Pr[\ell(f^*(X))\le k].$$
Hence $f^*$ minimises the mean, the median and the maximum length simultaneously.

:::

::: {.proof}

1. At most $2^0+2^1+\dots+2^k=2^{k+1}-1$ binary strings have length at most $k$. Since $f$ is injective, the set $A_k=\{x:\ell(f(x))\le k\}$ has at most $2^{k+1}-1$ elements.

2. The set $A_k^*=\{x:\ell(f^*(x))\le k\}$ consists of exactly the $2^{k+1}-1$ most likely symbols.

3. So $\Pr[X\in A_k]\le\Pr[X\in A_k^*]$, which is the claim. A pointwise comparison of the two distribution functions passes to every functional that is monotone under stochastic dominance. $\square$

:::

::: {#thm-optimal-length-entropy .theorem name="Optimal mean length versus entropy"}

$$H(X)-\log_2\bigl[e\,(H(X)+1)\bigr]\ \le\ \mathbb E\,\ell(f^*(X))\ \le\ H(X)\quad\text{bits}.$$

:::

::: {.proof}

Write $L=\ell(f^*(X))$.

1. *Upper bound.* The ordering gives $i\,P_X(i)\le\sum_{j\le i}P_X(j)\le1$, so $P_X(i)\le1/i$ and $L(i)\le\log_2 i\le\log_2\frac1{P_X(i)}$. Taking expectations, $\mathbb E L\le H(X)$.

2. *Lower bound, first step.* Because $f^*$ is injective, $H(X)=H(X,L)=H(L)+H(X\mid L)$. Given $L=k$, $X$ takes at most $2^k$ values, so $H(X\mid L)\le\mathbb E L$.

3. *Entropy of a mean-constrained integer.* For a positive integer $Z$ with $\mathbb E Z<\infty$, the maximum entropy is attained by the geometric law, which gives $H(Z)\le \mathbb E Z\; h\!\bigl(\tfrac1{\mathbb E Z}\bigr)$ with $h$ the binary entropy. Apply it to $Z=1+L$:
$$H(L)\le(1+\mathbb E L)\,h\!\Bigl(\frac1{1+\mathbb E L}\Bigr)=\log_2(1+\mathbb E L)+\mathbb E L\,\log_2\Bigl(1+\frac1{\mathbb E L}\Bigr).$$

4. Use $x\log_2(1+1/x)\le\log_2 e$ for $x>0$ to get $H(X)\le\mathbb E L+\log_2(1+\mathbb E L)+\log_2e$.

5. By step 1, $1+\mathbb E L\le1+H(X)$, so $H(X)\le\mathbb E L+\log_2\bigl[e(1+H(X))\bigr]$. $\square$

:::

For $n$ i.i.d. symbols the gap to $nH(S)$ is of order $\log n$; the exact value is $nH(S)-\tfrac12\log n+O(1)$ unless the source is uniform. The next result compares the whole distribution of the length with that of $\log\frac1{P_X(X)}$.

::: {#thm-code-length-distribution .theorem name="Distribution of the optimal length"}

For every $\tau>0$ and integer $k$,
$$\Pr\Bigl[\log_2\tfrac1{P_X(X)}\le k\Bigr]\le\Pr[\ell(f^*(X))\le k]\le\Pr\Bigl[\log_2\tfrac1{P_X(X)}\le k+\tau\Bigr]+2^{1-\tau}.$$

:::

::: {.proof}

1. The left inequality is $L\le\log_2\frac1{P_X(X)}$ from step 1 of the previous proof.

2. For the right one split on the event $\log_2\frac1{P_X(X)}\le k+\tau$. On its complement, $P_X(x)<2^{-k-\tau}$, and at most $2^{k+1}-1$ symbols have $\ell(f^*(x))\le k$.

3. So the complement contributes at most $(2^{k+1}-1)\,2^{-k-\tau}\le2^{1-\tau}$. $\square$

:::

For an i.i.d. source the law of large numbers and the central limit theorem for $\sum_i\log\frac1{P_S(S_i)}$ pass through this sandwich: $\frac1n\ell(f^*(S^n))\to H(S)$ in probability, and $\ell(f^*(S^n))$ is approximately $nH(S)+\sqrt{nV(S)}\,N(0,1)$ with the varentropy $V(S)=\operatorname{Var}\log\frac1{P_S(S)}$.

A compressor is useful in practice if the decoder can read a stream of concatenated codewords.

::: {#def-prefix-code .definition name="Uniquely decodable and prefix codes"}

A code $f\colon\mathcal A\to\{0,1\}^*$ is *uniquely decodable* if its extension $f(a_1,\dots,a_n)=f(a_1)\cdots f(a_n)$ is injective on non-empty strings. It is a *prefix code* if no codeword is a prefix of another. Prefix codes are uniquely decodable, and correspond to binary trees whose leaves are the codewords.

:::

::: {#thm-kraft-mcmillan .theorem name="Kraft–McMillan"}

1. A uniquely decodable code with lengths $\ell_a$ satisfies $\sum_{a}2^{-\ell_a}\le1$.
2. Conversely, lengths with $\sum_a2^{-\ell_a}\le1$ are the lengths of some prefix code.

:::

::: {.proof}

1. *Uniquely decodable $\Rightarrow$ Kraft.* Let $\mathcal A$ be finite, $L=\max_a\ell_a$ and $G(z)=\sum_az^{\ell_a}=\sum_{l\le L}A_lz^l$, where $A_l$ counts codewords of length $l$. For the $k$-fold extension $G_k(z)=G(z)^k$. Unique decodability makes the $k$-fold extension injective, so the number of its codewords of length $l$ is at most $2^l$.

2. Therefore $G(\tfrac12)^k=G_k(\tfrac12)\le\sum_{l\le kL}2^l2^{-l}=kL$, and $G(\tfrac12)\le(kL)^{1/k}\to1$. A countable alphabet follows by applying this to every finite subset.

3. *Kraft $\Rightarrow$ prefix code.* Order $\ell_1\le\ell_2\le\cdots$ and set $a_i=\sum_{j<i}2^{-\ell_j}<1$. Let the $i$-th codeword be the first $\ell_i$ binary digits of $a_i$.

4. If $f(i)$ were a prefix of $f(j)$ for $j>i$, then $a_j-a_i<2^{-\ell_i}$. But $a_j-a_i\ge2^{-\ell_i}$, a contradiction. $\square$

:::

A six-letter prefix code, with its Kraft sum and mean length, is worked in @exm-prefix-code-six-letters.

So nothing is lost by restricting to prefix codes. Every prefix code defines a distribution $Q(a)=2^{-\ell_a}$, and every distribution $Q$ gives the prefix code with lengths $\lceil\log_2\frac1{Q(a)}\rceil$, whose mean length under $P$ lies within $1$ bit of $H(P)+D(P\Vert Q)$ (see @prob-mit6441ps-4-q4). The best prefix code is the Huffman code of @thm-huffman-optimal.
