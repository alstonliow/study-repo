<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs234hw-3-q4" status="draft"}
**(a)** For each arm $a$, inequality (1) with $n=n_e$ says that the event $E_a=\{\lvert\hat r_a-\bar r_a\rvert>\sqrt{\log(2/\delta)/(2n_e)}\}$ has probability below $\delta$. By the union bound,
$$\Pr\Big(\bigcup_{a\in\mathcal A}E_a\Big)\le\sum_{a\in\mathcal A}\Pr(E_a)<\lvert\mathcal A\rvert\,\delta.$$
(The arms are sampled independently, so also the slightly smaller $1-(1-\delta)^{\lvert\mathcal A\rvert}$ is a bound.)

**(b)** It is enough to know every arm to within $\epsilon/2$.

1. Suppose $\lvert\hat r_a-\bar r_a\rvert\le\epsilon/2$ for all $a$. Then
$$\bar r_{a^\dagger}\ge\hat r_{a^\dagger}-\frac\epsilon2\ge\hat r_{a^\star}-\frac\epsilon2\ge\bar r_{a^\star}-\epsilon .$$

2. By (a) with $\delta=\delta'/\lvert\mathcal A\rvert$, this holds with probability at least $1-\delta'$ if
$$\sqrt{\frac{\log(2\lvert\mathcal A\rvert/\delta')}{2n_e}}\le\frac\epsilon2,\quad\text{that is}\quad n_e\ge\frac{2}{\epsilon^2}\log\frac{2\lvert\mathcal A\rvert}{\delta'}.$$

3. In total
$$\lvert\mathcal A\rvert\,\Big\lceil\frac{2}{\epsilon^2}\log\frac{2\lvert\mathcal A\rvert}{\delta'}\Big\rceil$$
pulls suffice.

**(c)** With two arms treat $D=\hat r_{b}-\hat r_{a^\star}$ as normal, where $b$ is the other arm and $\Delta=\bar r_{a^\star}-\bar r_b$.

1. $D$ has mean $-\Delta$ and variance $(\sigma_1^2+\sigma_2^2)/n_e\le1/(2n_e)$, since a variable in $[0,1]$ has variance at most $\frac14$.

2. A wrong answer matters only if $\Delta>\epsilon$, and then $\Pr(D>0)\le\Phi(-\epsilon\sqrt{2n_e})$, with $\Phi$ the standard normal distribution function.

3. So $n_e\ge z^2/(2\epsilon^2)$ suffices, where $\Phi(z)=1-\delta'$: in total $z^2/\epsilon^2$ pulls, against $4\log(4/\delta')/\epsilon^2$ from (b). For $\delta'=0.05$ this is $2.7/\epsilon^2$ against $17.5/\epsilon^2$, about $6.5$ times fewer.

4. The saving is real, but the normal law is only a limit: at moderate $n_e$, above all for rare successes, the true tail can be heavier, and then the promised $1-\delta'$ does not hold. Where a wrong choice is costly, as with drugs, I would keep the guaranteed bound, or use a sharper valid one or an adaptive design to save samples.
:::
