---
title: "Offline Reinforcement Learning: CQL, AWAC and IQL"
sources: [res-cs285-homework-exploration-and-offline-rl]
requires: [ai/reinforcement-learning/deep-q-networks, ai/reinforcement-learning/imitation-learning, ai/reinforcement-learning/improving-policy-gradient, ai/graphical-models/importance-sampling]
status: draft
---

<!-- Added 2026-12-08 from UC Berkeley CS285 (Fall 2023) Homework 5 (descriptions of CQL, AWAC and IQL), in our own wording. The propositions and their proofs are our own. -->

<!-- Added 2026-12-30: algorithm blocks, usual settings and off-policy evaluation in our own wording; the proof of prp-ope-importance and the run in example.md are our own. -->

Can an agent learn a good policy from recorded data alone? In *offline* reinforcement learning it learns from a fixed dataset $\mathcal{D}$ collected by a behavior policy $\pi_\beta$ and never acts in the environment. The difficulty is that the Q-learning target $r+\gamma\mathbb{E}_{a'\sim\pi}Q(s',a')$ evaluates $Q$ at actions $a'$ that the data may never contain. There is no new experience to reveal that a high value there is wrong, so the policy that maximizes $Q$ walks toward exactly these overestimated *out-of-distribution* (OOD) actions. The three methods below each keep the learned policy or critic close to the data.

::: {#def-cql .definition name="Conservative Q-learning (CQL)"}

For discrete actions, CQL adds to the TD error a regularizer weighted by $\alpha>0$,
$$
\alpha\,\frac1N\sum_{i=1}^N\Bigl(\log\sum_{a}\exp Q(s_i,a)-Q(s_i,a_i)\Bigr),
$$
over dataset pairs $(s_i,a_i)$. Minimizing it lowers the soft maximum of $Q$ over all actions and raises $Q$ on the action in the data. This is meant to give a conservative critic (the lower bound proved in the CQL paper is not shown here).

:::

Each summand of the regularizer can be rewritten as

$$
\log\Bigl(1+\sum_{a\ne a_i}e^{Q(s_i,a)-Q(s_i,a_i)}\Bigr),
$$

so it is positive when there are at least two actions. Its derivative in $Q(s_i,a)$ is $p(a)-\mathbb{1}\{a=a_i\}$ with $p=\operatorname{softmax}Q(s_i,\cdot)$. So a gradient step lowers every other value, the large ones most strongly, and raises the logged one.

The whole loss adds a TD error with a target network $Q_{\theta^-}$ (@def-target-network). Here $d_i=1$ if $s'_i$ is terminal and $0$ otherwise:

$$
\begin{aligned}
y_i&=r_i+\gamma(1-d_i)\max_{a'}Q_{\theta^-}(s'_i,a'),\\
L(\theta)&=\frac1N\sum_{i=1}^N\bigl(Q_\theta(s_i,a_i)-y_i\bigr)^2\\
&\quad+\frac{\alpha}{N}\sum_{i=1}^N\Bigl(\log\sum_ae^{Q_\theta(s_i,a)}-Q_\theta(s_i,a_i)\Bigr).
\end{aligned}
$$

With $\alpha=0$ this is DQN on fixed data.

```{=latex}
\begin{algorithm}
\caption{CQL for discrete actions}
\begin{algorithmic}
\INPUT Dataset $\mathcal D$, weight $\alpha$, discount $\gamma$, period $C$
\OUTPUT A greedy policy
\STATE initialise $\theta$; $\theta^-\gets\theta$
\FOR{$k=1$ \TO $K$}
    \STATE sample $N$ tuples $(s_i,a_i,r_i,s'_i,d_i)$ from $\mathcal D$
    \STATE compute the targets $y_i$ with $Q_{\theta^-}$
    \STATE gradient step in $\theta$ on $L(\theta)$
    \STATE every $C$ steps: $\theta^-\gets\theta$
\ENDFOR
\RETURN $\pi(s)=\arg\max_aQ_\theta(s,a)$
\end{algorithmic}
\end{algorithm}
```

In code, compute $\log\sum_ae^{Q}$ with a `logsumexp` function, which does not overflow.

::: {#prp-kl-advantage-policy .proposition name="Advantage-weighted policy"}

For a state $s$, advantages $A(s,a)$, a behavior policy $\pi_\beta$ and $\lambda>0$, the policy maximizing $\mathbb{E}_{a\sim\pi}[A(s,a)]-\lambda D_{KL}(\pi\|\pi_\beta)$ is $\pi^*(a)=\pi_\beta(a)\exp(A(s,a)/\lambda)/Z$ with $Z=\sum_a\pi_\beta(a)\exp(A(s,a)/\lambda)$.

:::

::: {.proof}

1. Expand $D_{KL}(\pi\|\pi^*)=\sum_a\pi\log\frac{\pi}{\pi_\beta}-\frac1\lambda\sum_a\pi A+\log Z$.

2. Multiply by $-\lambda$ and rearrange: $\mathbb{E}_\pi[A]-\lambda D_{KL}(\pi\|\pi_\beta)=\lambda\log Z-\lambda D_{KL}(\pi\|\pi^*)$.

3. $D_{KL}\ge0$ with equality only for $\pi=\pi^*$ (@thm-gibbs-inequality), so $\pi^*$ is the unique maximizer. $\square$

:::

::: {#def-awac .definition name="Advantage-weighted actor-critic (AWAC)"}

AWAC does not represent $\pi^*$ of @prp-kl-advantage-policy but fits $\pi_\theta$ to it by minimizing $D_{KL}(\pi^*\|\pi_\theta)$. Dropping terms free of $\theta$ and writing the expectation under $\pi_\beta$ as an average over the dataset, this is the weighted maximum likelihood
$$
\begin{aligned}
\max_\theta\ \mathbb{E}_{(s,a)\sim\mathcal{D}}\Bigl[&\log\pi_\theta(a\mid s)\\
&\cdot\exp\bigl(\tfrac1\lambda A^{\pi_k}(s,a)\bigr)\Bigr],
\end{aligned}
$$
where $\pi_k$ is the current policy. A critic $Q_\phi$ is trained by TD learning. Its target is $r+\gamma(1-d)\,Q_{\phi^-}(s',a')$, with $Q_{\phi^-}$ a target network, and $a'$ drawn from the current $\pi_\theta$. The advantage is
$$
A^{\pi_k}(s,a)=Q_\phi(s,a)-\sum_{b}\pi_\theta(b\mid s)\,Q_\phi(s,b).
$$
For a constant critic it is behavior cloning (@def-behavior-cloning).

:::

Here the normalizer $Z$ is treated as constant; the next actions come from $\pi_\theta$, which stays close to the data, so the critic is queried little off the dataset.

::: {#def-iql .definition name="Implicit Q-learning (IQL)"}

For $\tau\in(0,1)$ the *expectile loss* is $L_2^\tau(u)=|\tau-\mathbb{1}\{u\le0\}|\,u^2$. IQL trains a state value $V_\psi$ and a critic $Q_\theta$. A slowly updated copy $Q_{\theta^-}$ (a target network) is what usual programs put into the first loss; the homework writes $Q_\theta$ there. The losses are
$$
\begin{aligned}
L_V(\psi)&=\mathbb{E}_{\mathcal{D}}\bigl[L_2^\tau\bigl(Q_{\theta^-}(s,a)-V_\psi(s)\bigr)\bigr],\\
L_Q(\theta)&=\mathbb{E}_{\mathcal{D}}\Bigl[\bigl(r+\gamma(1-d)V_\psi(s')-Q_\theta(s,a)\bigr)^2\Bigr].
\end{aligned}
$$
The policy $\pi_\omega$ is extracted with the AWAC objective of @def-awac, with the advantage $A(s,a)=Q_{\theta^-}(s,a)-V_\psi(s)$.

:::

```{=latex}
\begin{algorithm}
\caption{Implicit Q-learning}
\begin{algorithmic}
\INPUT Dataset $\mathcal D$, $\tau$, $\lambda$, $\gamma$, $\rho$
\OUTPUT A policy $\pi_\omega$
\STATE initialise $\psi,\theta,\omega$; $\theta^-\gets\theta$
\FOR{$k=1$ \TO $K$}
    \STATE sample a batch $(s,a,r,s',d)$ from $\mathcal D$
    \STATE step in $\psi$ on mean $L_2^\tau(Q_{\theta^-}(s,a)-V_\psi(s))$
    \STATE $y\gets r+\gamma(1-d)V_\psi(s')$, held constant
    \STATE step in $\theta$ on mean $(Q_\theta(s,a)-y)^2$
    \STATE $\theta^-\gets\rho\,\theta^-+(1-\rho)\,\theta$
    \STATE $w\gets\exp\bigl((Q_{\theta^-}(s,a)-V_\psi(s))/\lambda\bigr)$
    \STATE clip $w$ at 100 and hold it constant
    \STATE step in $\omega$ on $-$mean $w\log\pi_\omega(a\mid s)$
\ENDFOR
\RETURN $\pi_\omega$
\end{algorithmic}
\end{algorithm}
```

::: {#prp-expectile .proposition name="The expectile"}

The minimizer $m$ of $\mathbb{E}[L_2^\tau(x-m)]$ over $m$ satisfies $\tau\,\mathbb{E}[(x-m)_+]=(1-\tau)\,\mathbb{E}[(m-x)_+]$. For $\tau=\tfrac12$ it is $\mathbb{E}[x]$.

:::

::: {.proof}

1. The weight is $\tau$ for $u=x-m>0$ and $1-\tau$ for $u\le0$, so $L_2^\tau(x-m)=\tau(x-m)_+^2+(1-\tau)(m-x)_+^2$.

2. Differentiating in $m$ gives $-2\tau\,\mathbb{E}(x-m)_++2(1-\tau)\,\mathbb{E}(m-x)_+$, and setting it to zero is the stated condition.

3. For $\tau=\tfrac12$ it reads $\mathbb{E}(x-m)_+=\mathbb{E}(m-x)_+$, that is $\mathbb{E}[x-m]=0$. $\square$

:::

For $\tau$ near $1$ positive errors are weighted heavily, so $V_\psi(s)$ is pushed toward the largest value of $Q_{\theta^-}(s,a)$ among the actions the dataset contains in $s$: a soft maximum over in-distribution actions only. Therefore the backup $r+\gamma V_\psi(s')$ never evaluates an OOD action, and the critic can be trained completely before the actor. @exm-offline-rl-expectile-cql computes these quantities for one state, including an action that the data never contain.

Usual settings are $\gamma=0.99$, $\rho=0.995$, $\tau$ between $0.7$ and $0.9$, $\lambda$ between $0.1$ and $1$, and $\alpha$ near $1$; try several values of $\alpha$. If rewards are at most $r_{\max}$ in size, no true value exceeds $r_{\max}/(1-\gamma)$. A predicted value above that shows overestimation: raise $\alpha$ in CQL or lower $\tau$ in IQL.

Before a learned policy $\pi$ is used, one wants to know its value from the same data. This is *off-policy evaluation*. The data come from $\pi_\beta$, so each trajectory is reweighted by how much more or less likely $\pi$ is to produce it, which is importance sampling (@def-importance-sampling).

::: {#prp-ope-importance .proposition name="Off-policy evaluation by importance weights"}

Take episodes of $H$ steps with finitely many states and actions, $r_t=r(s_t,a_t)$ and return $G(\tau)=\sum_{t<H}\gamma^tr_t$. Assume $\pi_\beta(a\mid s)>0$ wherever $\pi(a\mid s)>0$, and put $\rho_t=\pi(a_t\mid s_t)/\pi_\beta(a_t\mid s_t)$. Then
$$
\mathbb{E}_{\tau\sim\pi_\beta}\Bigl[G(\tau)\prod_{t<H}\rho_t\Bigr]=\mathbb{E}_{\tau\sim\pi}\bigl[G(\tau)\bigr].
$$

:::

::: {.proof}

1. Under a policy $\pi$, a trajectory has probability $p_\pi(\tau)=p(s_0)\prod_{t<H}\pi(a_t\mid s_t)\,p(s_{t+1}\mid s_t,a_t)$.

2. In the ratio $p_\pi(\tau)/p_{\pi_\beta}(\tau)$ the start and transition factors cancel, which leaves $\prod_t\rho_t$. Every $\tau$ with $p_\pi(\tau)>0$ has $p_{\pi_\beta}(\tau)>0$.

3. Summing over the $\tau$ that $\pi_\beta$ can produce,
$$
\begin{aligned}
&\sum_\tau p_{\pi_\beta}(\tau)\,G(\tau)\frac{p_\pi(\tau)}{p_{\pi_\beta}(\tau)}\\
&\qquad=\sum_\tau p_\pi(\tau)\,G(\tau).
\end{aligned}
$$

:::

So the average of $G\prod_t\rho_t$ over logged trajectories is an unbiased estimate of the value of $\pi$, and the transition probabilities are not needed. It does need $\pi_\beta(a\mid s)$; a fitted estimate of it loses the exactness.

The price is variance, which can grow exponentially in $H$. Take one state and two actions, $\pi_\beta$ uniform and $\pi$ always choosing the first. The weight $\prod_t\rho_t$ is $2^H$ with probability $2^{-H}$ and $0$ otherwise. Its mean is $1$ and its variance $2^H-1$. The *per-decision* estimate $\sum_t\gamma^tr_t\prod_{k\le t}\rho_k$ is also unbiased (not proved here) and weights an early reward by fewer factors.
