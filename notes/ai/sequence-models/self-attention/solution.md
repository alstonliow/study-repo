<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs224na-3-q1" status="draft"}
**(a)** i. $\boldsymbol\alpha$ puts almost all its weight on $\alpha_j$ when the dot product $\mathbf k_j^\top\mathbf q$ is much larger than $\mathbf k_i^\top\mathbf q$ for every $i\ne j$.

ii. Then $\alpha_j\approx1$ and the other weights are near $0$, so $\mathbf c\approx\mathbf v_j$: attention copies the value $\mathbf v_j$ to the output.

**(b)** Take
$$\mathbf q=\beta\,(\mathbf k_a+\mathbf k_b),\qquad\beta\gg0 .$$

1. The keys are orthonormal, so $\mathbf k_a^\top\mathbf q=\mathbf k_b^\top\mathbf q=\beta$ and $\mathbf k_i^\top\mathbf q=0$ for every other $i$.

2. The weights are therefore
$$\alpha_a=\alpha_b=\frac{e^\beta}{2e^\beta+n-2},\qquad\alpha_i=\frac{1}{2e^\beta+n-2}\quad(i\ne a,b).$$

3. As $\beta$ grows, $\alpha_a=\alpha_b\to\frac12$ and the others $\to0$, so $\mathbf c\approx\frac12(\mathbf v_a+\mathbf v_b)$.
:::

::: {.solution for="prob-cs224na-3-q2" status="draft"}
i. Take $\mathbf q=\beta\,(\boldsymbol\mu_a+\boldsymbol\mu_b)$ with $\beta\gg0$. The variance is vanishingly small, so $\mathbf k_i\approx\boldsymbol\mu_i$. The means are orthonormal, so the scores are about $\beta$ for $a$ and $b$ and about $0$ for the rest, and as in the previous problem $\mathbf c\approx\frac12(\mathbf v_a+\mathbf v_b)$.

ii.

1. Now $\mathbf k_a\approx\gamma\,\boldsymbol\mu_a$ with a random length $\gamma\sim\mathcal N(1,\tfrac12)$, since the variance along $\boldsymbol\mu_a$ is $\tfrac12$. The other keys are still about their means.

2. The scores are $\mathbf k_a^\top\mathbf q\approx\beta\gamma$ and $\mathbf k_b^\top\mathbf q\approx\beta$, so
$$\frac{\alpha_a}{\alpha_b}\approx e^{\beta(\gamma-1)} .$$

3. With $\beta$ large, a small deviation of $\gamma$ from $1$ moves almost all the weight to one side: $\mathbf c\approx\mathbf v_a$ when $\gamma>1$ and $\mathbf c\approx\mathbf v_b$ when $\gamma<1$.

4. So across samples $\mathbf c$ jumps between about $\mathbf v_a$ and about $\mathbf v_b$, and is rarely their average: its variance is large, whereas in part i it was almost $0$.
:::

::: {.solution for="prob-cs224na-3-q3" status="draft"}
**(a)** Take, with $\beta\gg0$,
$$\mathbf q_1=\beta\,\boldsymbol\mu_a,\qquad\mathbf q_2=\beta\,\boldsymbol\mu_b .$$
For $\mathbf q_1$ the key $\mathbf k_a$ scores about $\beta$ and all others about $0$, so $\mathbf c_1\approx\mathbf v_a$; in the same way $\mathbf c_2\approx\mathbf v_b$. Hence $\mathbf c=\frac12(\mathbf c_1+\mathbf c_2)\approx\frac12(\mathbf v_a+\mathbf v_b)$. (Exchanging $\mathbf q_1$ and $\mathbf q_2$ works too.)

**(b)**

1. Again $\mathbf k_a\approx\gamma\,\boldsymbol\mu_a$ with $\gamma\sim\mathcal N(1,\tfrac12)$.

2. In the first head, $\mathbf k_a^\top\mathbf q_1\approx\beta\gamma$ competes with scores of about $0$. For $\gamma>0$ and large $\beta$ it still wins, so $\mathbf c_1\approx\mathbf v_a$ whatever the length of $\mathbf k_a$.

3. In the second head, $\mathbf k_a^\top\mathbf q_2\approx\beta\gamma\,\boldsymbol\mu_a^\top\boldsymbol\mu_b=0$, so $\mathbf c_2\approx\mathbf v_b$ and does not depend on $\gamma$ at all.

4. Therefore $\mathbf c\approx\frac12(\mathbf v_a+\mathbf v_b)$ in nearly every sample: both $\mathbf c_1$ and $\mathbf c_2$, and so $\mathbf c$, have small variance.

**(c)** One head had to hold two large scores in exact balance, and a small change in the length of one key upset it. With two heads each head only has to pick out its own key against scores near $0$, a choice that is insensitive to the key's length, and the average of the two heads then combines the values stably.
:::
