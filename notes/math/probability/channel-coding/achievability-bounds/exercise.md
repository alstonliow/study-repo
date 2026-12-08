::: {.problem #prob-mit6441ps-7-q1 origin="external" source="mit6441ps-7-q1"}
Consider a random transformation where $\mathcal A=\mathcal B=\{1,\dots,L\}$ and
$$P_{Y\mid X}(x\mid x)=P_{Y\mid X}([x+1]\mid x)=1/2$$
with $[\ell]$ denoting modulo $L$, i.e. $[\ell]=\ell$ for $\ell\in\{1,\dots,L\}$ and $[L+1]=1$.

1. Give the best upper bound you can find on the cardinality of a code with average error probability $\epsilon=0.1$.
2. Let $L=1024$. How many bits can be conveyed with zero error probability?
3. Compute the DT achievability bound with uniform $P_X$.
4. Let $L=1024$. How many bits can be conveyed if we allow bit error rate equal to $0.1$?
:::

::: {.problem #prob-mit6441ps-7-q2 origin="external" source="mit6441ps-7-q2"}
Consider a memoryless binary erasure channel with erasure probability $0.1$ and blocklength equal to $10$ (formally: $\mathcal X=\{0,1\}^{10}$, $\mathcal Y=\{0,1,e\}^{10}$ and $P_{Y\mid X}$ acts on $X$ by erasing each bit independently with probability $0.1$).

1. Find a lower bound on the bit error rate achievable by a code with rate $1/2$ (i.e. a code with $32$ codewords).
2. Find the smallest $\epsilon$ for which you can guarantee that a $(32,\epsilon)_{\rm avg}$-code exists.
:::

::: {.problem #prob-mit6441ps-7-q3 origin="external" source="mit6441ps-7-q3"}
**Bounds for the binary erasure channel (BEC).** Consider a code with $M=2^k$ operating over the blocklength $n$ BEC with erasure probability $\delta\in[0,1)$.

1. Show that regardless of the encoder-decoder pair:
$$\mathbb P[\text{error}\mid\#\text{erasures}=z]\ge\bigl(1-2^{\,n-z-k}\bigr)^+.$$
2. Conclude by averaging over the distribution of $z$ that the probability of error $\epsilon$ must satisfy
$$\epsilon\ge\sum_{\ell=n-k+1}^n\binom n\ell\delta^\ell(1-\delta)^{n-\ell}\bigl(1-2^{\,n-\ell-k}\bigr).\tag{1}$$
3. By applying the DT bound with uniform $P_X$ show that there exist codes with
$$\epsilon\le\sum_{t=0}^n\binom nt\delta^t(1-\delta)^{n-t}\,2^{-|n-t-k+1|^+}.\tag{2}$$
4. Fix $n=500$, $\delta=1/2$. Compute the smallest $k$ for which the right-hand side of (1) is greater than $10^{-3}$.
5. Fix $n=500$, $\delta=1/2$. Find the largest $k$ for which the right-hand side of (2) is smaller than $10^{-3}$.
6. Express your results in terms of lower and upper bounds on $\log M^*(500,10^{-3})$.
:::

::: {.problem #prob-mit6441ps-7-q4 origin="external" source="mit6441ps-7-q4"}
Recall that in the proof of the DT bound we used the decoder that outputs (for a given channel output $y$) the first $c_m$ that satisfies
$$\{i(c_m;y)>\log\beta\}.\tag{3}$$
One may consider the following generalization. Fix $E\subset\mathcal X\times\mathcal Y$ and let the decoder output the first $c_m$ which satisfies $(c_m,y)\in E$. By repeating the random coding and the steps in lectures show that the average probability of error satisfies
$$\mathbb E[P_e]\le\mathbb P[(X,Y)\notin E]+\frac{M-1}2\,\mathbb P[(\bar X,Y)\in E],$$
where $P_{XY\bar X}(a,b,\bar a)=P_X(a)P_{Y\mid X}(b\mid a)P_X(\bar a)$. Conclude that the optimal $E$ is given by (3) with $\beta=\frac{M-1}2$.
:::

::: {.problem #prob-mit6441ps-8-q1 origin="external" source="mit6441ps-8-q1"}
(Information density and types.) Let $P_{Y\mid X}\colon\mathcal A\to\mathcal B$ be a DMC and let $P_X$ be some input distribution. Take $P_{X^nY^n}=P_{XY}^n$ and define $i(a^n;b^n)$ with respect to this $P_{X^nY^n}$.

1. Show that $i(x^n;y^n)$ is a function of only the "joint-type" $\hat P_{XY}$ of $(x^n,y^n)$, which is a distribution on $\mathcal A\times\mathcal B$ defined as
$$\hat P_{XY}(a,b)=\frac1n\#\{i:x_i=a,\,y_i=b\},$$
where $a\in\mathcal A$ and $b\in\mathcal B$. Therefore $\{\frac1ni(x^n;y^n)\ge\gamma\}$ can be interpreted as a constraint on the joint type of $(x^n,y^n)$.
2. Assume also that the input $x^n$ is such that $\hat P_X=P_X$. Show that
$$\frac1ni(x^n;y^n)\le I(\hat P_X,\hat P_{Y\mid X}).$$
The quantity $I(\hat P_X,\hat P_{Y\mid X})$, sometimes written as $I(x^n\wedge y^n)$, is an empirical mutual information. Hint:
$$\mathbb E_{Q_{XY}}\Bigl[\log\frac{P_{Y\mid X}(Y\mid X)}{P_Y(Y)}\Bigr]=D(Q_{Y\mid X}\|Q_Y\mid Q_X)+D(Q_Y\|P_Y)-D(Q_{Y\mid X}\|P_{Y\mid X}\mid Q_X).\tag{1}$$

*Note (these notes):* the empirical mutual information was invented by V. Goppa for his maximal mutual information (MMI) decoder $\hat W=\arg\max_{i=1,\dots,M}I(c_i\wedge y^n)$.
:::
