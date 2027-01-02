<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-reinforce-code" status="draft"}
```{.python}
import numpy as np


def grad_log_pi(theta, f, a):
    """Gradient of log pi(a | s) with respect to theta, where f = phi(s)."""
    z = theta @ f
    p = np.exp(z - z.max())
    p /= p.sum()
    onehot = np.zeros(len(p))
    onehot[a] = 1.0
    return np.outer(onehot - p, f)


def reinforce_update(theta, phi, rollout, gamma, eta):
    """One REINFORCE step for a softmax policy with scores theta @ phi(s)."""
    u = sum(gamma ** t * r for t, (_, _, r) in enumerate(rollout))
    g = sum(grad_log_pi(theta, phi(s), a) for s, a, _ in rollout)
    return theta + eta * u * g
```

1. $\log\pi_\theta(a\mid s)=\boldsymbol\theta_a\cdot\boldsymbol\phi(s)-\log\sum_b\exp(\boldsymbol\theta_b\cdot\boldsymbol\phi(s))$. Differentiating with respect to row $\boldsymbol\theta_b$ gives $(\mathbf 1[b=a]-\pi_\theta(b\mid s))\,\boldsymbol\phi(s)$: the first term only for the action taken, the second from the log-sum-exp.
2. Stacking the rows, the gradient is the outer product of $\mathbf e_a-\boldsymbol\pi$ with $\boldsymbol\phi(s)$, as in `grad_log_pi`.
3. The whole rollout shares one weight, its utility $u(\tau)$; the step is gradient *ascent*, so `+`.
:::

::: {.solution for="prob-cs285hw-2-q1" status="draft"}
A trajectory takes $a_1$ exactly $k$ times and then $a_2$. It has probability $\theta^k(1-\theta)$ and return $R=k$, for $k=0,1,2,\dots$; take $0<\theta<1$.

**(a)**

1. $\nabla_\theta\log\pi_\theta(\tau)=\dfrac{k}{\theta}-\dfrac{1}{1-\theta}$.

2. By the log-derivative trick of @thm-policy-gradient (here the series may be differentiated term by term, although the length is not bounded),
$$\nabla_\theta\mathbb E[R]=\mathbb E\Big[k\Big(\frac k\theta-\frac1{1-\theta}\Big)\Big]=\frac{\mathbb E[k^2]}{\theta}-\frac{\mathbb E[k]}{1-\theta}.$$

3. By the hint, $\sum_kk\theta^{k-1}=\frac1{(1-\theta)^2}$, so $\mathbb E[k]=(1-\theta)\sum_kk\theta^k=\dfrac{\theta}{1-\theta}$.

4. Differentiating $\sum_kk\theta^k=\frac{\theta}{(1-\theta)^2}$ gives $\sum_kk^2\theta^{k-1}=\frac{1+\theta}{(1-\theta)^3}$, so $\mathbb E[k^2]=\dfrac{\theta(1+\theta)}{(1-\theta)^2}$.

5. Therefore
$$\nabla_\theta\mathbb E[R]=\frac{1+\theta}{(1-\theta)^2}-\frac{\theta}{(1-\theta)^2}=\frac{1}{(1-\theta)^2}.$$

**(b)** Directly, $\mathbb E[R]=\mathbb E[k]=\dfrac\theta{1-\theta}=\dfrac1{1-\theta}-1$, whose derivative is $\dfrac1{(1-\theta)^2}$. The two agree.
:::

::: {.solution for="prob-cs285hw-2-q2" status="draft"}
The estimator from one trajectory is $\hat g=k\big(\frac k\theta-\frac1{1-\theta}\big)$, with mean $\frac1{(1-\theta)^2}$.

1. Its square is
$$\hat g^2=\frac{k^4}{\theta^2}-\frac{2k^3}{\theta(1-\theta)}+\frac{k^2}{(1-\theta)^2}.$$

2. Applying $\theta\,\frac{d}{d\theta}$ repeatedly to $\sum_k\theta^k$, as in the hint, gives with $p=1-\theta$
$$\mathbb E[k^2]=\frac{\theta(1+\theta)}{p^2},\quad\mathbb E[k^3]=\frac{\theta(1+4\theta+\theta^2)}{p^3},\quad\mathbb E[k^4]=\frac{\theta(1+11\theta+11\theta^2+\theta^3)}{p^4}.$$

3. Inserting them,
$$\begin{aligned}
\mathbb E[\hat g^2]&=\frac{(1+11\theta+11\theta^2+\theta^3)-2\theta(1+4\theta+\theta^2)+\theta^2(1+\theta)}{\theta p^4}\\
&=\frac{1+9\theta+4\theta^2}{\theta p^4}.
\end{aligned}$$

4. Subtracting $(\mathbb E\hat g)^2=1/p^4=\theta/(\theta p^4)$,
$$\mathrm{Var}(\hat g)=\frac{1+8\theta+4\theta^2}{\theta(1-\theta)^4}.$$

5. The variance tends to infinity both as $\theta\to0$ and as $\theta\to1$, so there is no maximum. The minimum is where the derivative of its logarithm vanishes, which simplifies to $12\theta^3+36\theta^2+5\theta-1=0$, with the root $\theta\approx0.110$.
:::
