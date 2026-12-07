<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs255hw-3-q6" status="draft"}
1. $ab=7\cdot43=301$.
2. The group $\mathbb Z_{101}^*$ has order $100$, so $g^{100}=1$ by Fermat's little theorem, and exponents can be reduced modulo $100$.
3. $301\equiv1\pmod{100}$, hence $s=g^{301}=g^{1}=11$.

(Check by computing $11^{301}\bmod101$: it equals $11$.)
:::

::: {.solution for="prob-cs255hw-4-q3" status="draft"}
a. 1. As $h$ generates the prime-order group $G$, write $h=g^\theta$ with $\theta\in\mathbb Z_q^*$. Then $b=g^{x+\theta r}$.
2. For any $x'\in\mathbb Z_q$, the equation $x+\theta r=x'+\theta r'$ has the unique solution $r'=r+(x-x')\theta^{-1}$.
3. So every $x'$ is consistent with $b$, each by exactly one $r'$. Since $r$ is uniform, $\theta r+x$ is uniform in $\mathbb Z_q$ whatever $x$ is, so $b$ is uniform in $G$ and independent of $x$: it reveals nothing.

b. 1. From $g^xh^r=g^{x'}h^{r'}$ we get $g^{x-x'}=h^{r'-r}$.
2. If $r=r'$ then $g^{x-x'}=1$ and $x=x'$, a contradiction. So $r'-r\ne0$ is invertible mod $q$.
3. Hence $h=g^{(x-x')(r'-r)^{-1}}$, so $\log_gh=(x-x')(r'-r)^{-1}\bmod q$.
4. So an Alice who can open one commitment in two ways solves discrete log for $h$. If discrete log is hard for a uniform $h$, she cannot do this, and the scheme is binding.

c. 1. Let $b_x=g^xh^r$ and $b_y=g^yh^s$ be the commitments (with Alice's randomness $r,s$ unknown to Bob).
2. Bob computes $b_x^{\,a}\,b_y^{\,b}=g^{ax+by}h^{ar+bs}$.
3. This is a commitment to $z=ax+by$ with randomness $ar+bs$, which Alice can compute if she is later asked to open it.
:::
