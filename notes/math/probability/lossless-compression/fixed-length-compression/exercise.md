::: {.problem #prob-mit6441ps-4-q2 origin="external" source="mit6441ps-4-q2"}
Consider a ternary fixed length (almost lossless) compression $X\to\{0,1,2\}^k$ with an additional requirement that the string in $w^k\in\{0,1,2\}^k$ should satisfy
$$\sum_{j=1}^kw_j\le\frac k2.\tag{1}$$
For example, $(0,0,0,0)$, $(0,0,0,2)$ and $(1,1,0,0)$ satisfy the constraint but $(0,0,1,2)$ does not.

Let $\epsilon^*(S^n,k)$ denote the minimum probability of error among all possible compressors of $S^n=\{S_j,j=1,\dots,n\}$ with i.i.d. entries of finite entropy $H(S)<\infty$. Compute
$$\lim_{n\to\infty}\epsilon^*(S^n,nR)$$
as a function of $R\ge0$.

Hint: Relate to $\mathbb P[\ell(f^*(S^n))\ge\gamma n]$ and use Stirling's formula (or Theorems 11.1.1, 11.1.3 in [1]) to find $\gamma$.

*Note (these notes):* [1] is Cover and Thomas, *Elements of Information Theory*, 2nd ed.
:::
