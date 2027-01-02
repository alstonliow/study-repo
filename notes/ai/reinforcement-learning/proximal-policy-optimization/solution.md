<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs234hw-2-q2" status="draft"}
**(b)** Write $z$ and $\hat A$ for one step. Its term contributes no gradient in these cases:

1. $\hat A=0$.

2. $\hat A>0$ and $z>1+\epsilon$: the minimum is $(1+\epsilon)\hat A$, a constant.

3. $\hat A<0$ and $z<1-\epsilon$: since $\hat A<0$, $(1-\epsilon)\hat A<z\hat A$, so the minimum is the constant $(1-\epsilon)\hat A$.

(The gradient of a term also vanishes where $\nabla_\theta z=0$, and the gradient of the whole sum can vanish by cancellation.) In all other cases the term has gradient $\hat A\,\nabla_\theta z$, also outside the interval when the change went the wrong way: $\hat A>0$ with $z<1-\epsilon$, or $\hat A<0$ with $z>1+\epsilon$.

So once a good action has become more probable by the factor $1+\epsilon$, or a bad one less probable by $1-\epsilon$, that sample stops pushing further. This keeps one batch from moving $\pi_\theta$ far from $\pi_{\theta_{\text{old}}}$, where its estimates are no longer reliable, while mistakes are still corrected.

**(c)**

1. REINFORCE evaluates $\log\pi_\theta(a_t\mid s_t)$ at the parameters that sampled the action, and updates once per batch, so it can compute the value when it forms the loss.

2. PPO needs $\log\pi_{\theta_{\text{old}}}(a_t\mid s_t)$ in the ratio while $\theta$ changes over $K$ updates. After the first update the current network can no longer produce it.

3. Without the stored values one computes them after collecting the data and before the first update, when $\theta=\theta_{\text{old}}$, without gradient:

    ```{.python}
    with torch.no_grad():
        old_logp = policy(obs).log_prob(actions)
    for _ in range(K):
        logp = policy(obs).log_prob(actions)
        z = torch.exp(logp - old_logp)
        ...
    ```

    The other way is to keep a frozen copy of the old network and evaluate it in every update, which costs an extra forward pass each time.
:::

::: {.solution for="prob-cs234hw-2-q3" status="draft"}
**(a)** With the start state $s_0$ fixed, a trajectory up to time $t$, $\tau_t=(s_0,a_0,\dots,s_t,a_t)$, has probability
$$\rho^\pi(\tau_t)=\prod_{i=0}^{t}\pi(a_i\mid s_i)\,\prod_{i=0}^{t-1}\mathcal P(s_{i+1}\mid s_i,a_i),$$
and $\rho^\pi(\tau)$ is the same product over all $t$.

**(b)**
$$p^\pi(s_t=s)=\sum_{\tau_t:\,s_t=s}\rho^\pi(\tau_t)=\mathbb E_{\tau\sim\rho^\pi}\big[1\{s_t=s\}\big].$$

**(c)** $f$ is bounded, as there are finitely many pairs, and $\gamma<1$, so sum and expectation may be exchanged:
$$\begin{aligned}
\mathbb E_{\tau\sim\rho^\pi}\Big[\sum_{t\ge0}\gamma^tf(s_t,a_t)\Big]
&=\sum_{t\ge0}\gamma^t\sum_sp^\pi(s_t=s)\sum_a\pi(a\mid s)\,f(s,a)\\
&=\sum_s\Big(\sum_{t\ge0}\gamma^tp^\pi(s_t=s)\Big)\mathbb E_{a\sim\pi(s)}\big[f(s,a)\big]\\
&=\frac1{1-\gamma}\,\mathbb E_{s\sim d^\pi}\Big[\mathbb E_{a\sim\pi(s)}\big[f(s,a)\big]\Big].
\end{aligned}$$

**(d)** Here $\mathcal R(s,a)$ is the expected reward, and all expectations are over $\tau\sim\rho^\pi$.

1. $V^\pi(s_0)=\mathbb E\big[\sum_t\gamma^t\mathcal R(s_t,a_t)\big]$.

2. Since $V^{\pi'}$ is bounded, the sum telescopes:
$$V^{\pi'}(s_0)=\sum_{t\ge0}\big(\gamma^tV^{\pi'}(s_t)-\gamma^{t+1}V^{\pi'}(s_{t+1})\big).$$

3. Subtracting,
$$V^\pi(s_0)-V^{\pi'}(s_0)=\mathbb E\Big[\sum_{t\ge0}\gamma^t\big(\mathcal R(s_t,a_t)+\gamma V^{\pi'}(s_{t+1})-V^{\pi'}(s_t)\big)\Big].$$

4. Condition on the history up to $(s_t,a_t)$ (tower property). The next state is drawn from $\mathcal P(\cdot\mid s_t,a_t)$, and $\mathcal R(s_t,a_t)+\gamma\,\mathbb E[V^{\pi'}(s_{t+1})]=Q^{\pi'}(s_t,a_t)$. So each bracket may be replaced by $Q^{\pi'}(s_t,a_t)-V^{\pi'}(s_t)=A^{\pi'}(s_t,a_t)$.

5. Apply (c) with $f=A^{\pi'}$:
$$V^\pi(s_0)-V^{\pi'}(s_0)=\frac1{1-\gamma}\,\mathbb E_{s\sim d^\pi}\Big[\mathbb E_{a\sim\pi(s)}\big[A^{\pi'}(s,a)\big]\Big].$$
:::
