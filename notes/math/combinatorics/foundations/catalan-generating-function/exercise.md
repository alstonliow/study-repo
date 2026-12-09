::: {.problem #prob-mit18212ps-1-q2 origin="external" source="mit18212ps-1-q2"}
Consider the random walk of a man on the integer line $\mathbb Z$ such that, at each step, the probability to go from position $i$ to position $i+1$ is $p$, and the probability to go from $i$ to $i-1$ is $1-p$. The man "falls off the cliff" if he reaches the position $0$.

Suppose that the man starts at the initial position $i_0\ge1$. Find the probability that he falls off the cliff.
:::

::: {.problem #prob-mit18212ps-1-q3 origin="external" source="mit18212ps-1-q3"}
The same setup as in the previous problem. Find the probability that the man starting at position $i_0$ falls off the cliff after exactly $m$ steps. (Hint: Use the reflection principle.)
:::

::: {.problem #prob-clrs3e-12-q4 origin="external" source="clrs3e-12-q4"}
**Number of different binary trees**

Let $b_n$ denote the number of different binary trees with $n$ nodes. In this problem, you will find a formula for $b_n$, as well as an asymptotic estimate.

**a.** Show that $b_0=1$ and that, for $n\ge1$,
$$b_n=\sum_{k=0}^{n-1}b_kb_{n-1-k}\,.$$

**b.** Referring to Problem 4-4 for the definition of a generating function, let $B(x)$ be the generating function
$$B(x)=\sum_{n=0}^{\infty}b_nx^n\,.$$
Show that $B(x)=xB(x)^2+1$, and hence one way to express $B(x)$ in closed form is
$$B(x)=\frac1{2x}\left(1-\sqrt{1-4x}\right).$$

The *Taylor expansion* of $f(x)$ around the point $x=a$ is given by
$$f(x)=\sum_{k=0}^{\infty}\frac{f^{(k)}(a)}{k!}(x-a)^k\,,$$
where $f^{(k)}(x)$ is the $k$th derivative of $f$ evaluated at $x$.

**c.** Show that
$$b_n=\frac1{n+1}\binom{2n}n$$
(the $n$th *Catalan number*) by using the Taylor expansion of $\sqrt{1-4x}$ around $x=0$. (If you wish, instead of using the Taylor expansion, you may use the generalization of the binomial expansion (C.4) to nonintegral exponents $n$, where for any real number $n$ and for any integer $k$, we interpret $\binom nk$ to be $n(n-1)\cdots(n-k+1)/k!$ if $k\ge0$, and $0$ otherwise.)

**d.** Show that
$$b_n=\frac{4^n}{\sqrt\pi\,n^{3/2}}\left(1+O(1/n)\right).$$
:::
