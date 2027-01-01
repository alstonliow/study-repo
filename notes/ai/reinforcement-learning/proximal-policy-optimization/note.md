---
title: "Proximal Policy Optimization"
sources: [cs221-12, res-spinningup-trpo, res-spinningup-ppo]
requires: [ai/reinforcement-learning/generalized-advantage-estimation, ai/graphical-models/importance-sampling]
status: draft
---

<!-- Added 2026-12-30 from Stanford CS221 (lecture code, commit 3ac2452), Lecture 12 (PPO) and Spinning Up (TRPO and PPO pages: surrogate advantage, KL-constrained step, clipped objective, early stopping), in our own wording. def-ppo moved here from improving-policy-gradient. The proof of the lower bound, the run and the usual settings are our own; settings are those of common libraries. TODO: add sources for Schulman et al. (2015, TRPO; 2017, PPO) and Achiam et al. (2017, the lower bound), which are not in raw/. -->

A policy gradient step throws its batch of rollouts away, although collecting it was the expensive part. Can one batch serve many gradient steps? Not naively: after the first step the data come from a policy that is no longer the current one, and one large step can ruin a policy, which then collects bad data.

Call $\pi_{\text{old}}=\pi_{\theta_{\text{old}}}$ the policy that collected the batch. Data from it can still estimate averages under $\pi_\theta$ by *importance sampling* (@prp-importance-unbiased). If $\pi_{\text{old}}(a\mid s)>0$ for every action, then

$$
\begin{aligned}
\mathbb E_{a\sim\pi_\theta}\bigl[f(a)\bigr]
&=\mathbb E_{a\sim\pi_{\text{old}}}\bigl[\rho(a)\,f(a)\bigr],\\
\rho(a)&=\frac{\pi_\theta(a\mid s)}{\pi_{\text{old}}(a\mid s)},
\end{aligned}
$$

because $\pi_{\text{old}}$ cancels in the sum over $a$. The farther apart the two policies, the larger the variance of this estimate.

## How much better is a new policy?

Start every episode in $s_0$, and let $J(\pi)=V_\pi(s_0)$ with $\gamma<1$. The *discounted state distribution* of $\pi$ is

$$
d^\pi(s)=(1-\gamma)\sum_{t\ge0}\gamma^t\,P_\pi(s_t=s).
$$

::: {#prp-performance-difference .proposition name="Performance difference"}

For any two policies $\pi,\pi'$, with $A^\pi$ the advantage (@def-advantage) under $\pi$,

$$
\begin{aligned}
&J(\pi')-J(\pi)\\
&\quad=\frac1{1-\gamma}\,\mathbb E_{s\sim d^{\pi'},\,a\sim\pi'}\bigl[A^\pi(s,a)\bigr].
\end{aligned}
$$

:::

Its proof is an exercise (@prob-cs234hw-2-q3), so it is not given here. The right side needs states from $\pi'$, for which there are no data yet. Replacing $d^{\pi'}$ by $d^\pi$ gives the *surrogate*

$$
\begin{aligned}
&L_\pi(\pi')\\
&\quad=\frac1{1-\gamma}\,\mathbb E_{s\sim d^\pi,\,a\sim\pi}\bigl[\rho(s,a)\,A^\pi(s,a)\bigr],
\end{aligned}
$$

with $\rho=\pi'(a\mid s)/\pi(a\mid s)$. It can be estimated from the batch of $\pi$. It is a good stand-in near $\pi$:

1. $L_\pi(\pi)=0=J(\pi)-J(\pi)$, because the advantages average to $0$ under $\pi$.

2. At $\theta=\theta_{\text{old}}$, $\nabla_\theta L_\pi(\pi_\theta)=\nabla_\theta J(\pi_\theta)$. Differentiating @prp-performance-difference also gives a term with $\nabla_\theta d^{\pi_\theta}(s)$. It is multiplied by $\mathbb E_{a\sim\pi_\theta}A^{\pi_{\text{old}}}(s,a)$, which is $0$ at $\theta=\theta_{\text{old}}$.

Farther away the two can differ, but by a bounded amount. Let $\epsilon'=\max_s|\mathbb E_{a\sim\pi'}A^\pi(s,a)|$ and $D(s)=\frac12\sum_a|\pi'(a\mid s)-\pi(a\mid s)|$, the total variation distance. For finitely many states,

$$
\begin{aligned}
J(\pi')-J(\pi)\ge{}&L_\pi(\pi')\\
&-\frac{2\gamma\epsilon'}{(1-\gamma)^2}\,\mathbb E_{s\sim d^\pi}D(s).
\end{aligned}
$$

The bound has a short proof.

1. By @prp-performance-difference, $J(\pi')-J(\pi)-L_\pi(\pi')$ is at most $\frac{\epsilon'}{1-\gamma}\|d^{\pi'}-d^\pi\|_1$ in size.

2. Let the matrix $P_\pi$ move a state distribution one step under $\pi$. Then $d^\pi=(1-\gamma)\mathbf 1_{s_0}+\gamma P_\pi d^\pi$, and so
$$
\begin{aligned}
d^{\pi'}-d^\pi={}&\gamma P_{\pi'}\bigl(d^{\pi'}-d^\pi\bigr)\\
&+\gamma\bigl(P_{\pi'}-P_\pi\bigr)d^\pi.
\end{aligned}
$$

3. $P_{\pi'}$ does not increase the $\ell_1$ norm, and the second term has norm at most $2\gamma\,\mathbb E_{d^\pi}D$. Solving for the norm gives $\|d^{\pi'}-d^\pi\|_1\le\frac{2\gamma}{1-\gamma}\mathbb E_{d^\pi}D$.

So a step that raises $L$ enough and keeps the policy close is safe. The constant $2\gamma/(1-\gamma)^2$ is large, about $2\cdot10^4$ for $\gamma=0.99$, so methods do not compute a step size from this bound.

*Trust region policy optimization* (TRPO) maximises $L$ while the mean KL divergence between the old and new policy stays below a limit $\delta$, using second-order information (@def-trpo). PPO aims at the same with plain gradient steps.

::: {#def-ppo .definition name="Proximal policy optimization"}

*Proximal policy optimization* (PPO) is an actor-critic method that reuses each batch of rollouts, collected with parameters $\theta_{\text{old}}$, for several gradient steps. With $\rho_t(\theta)=\pi_\theta(a_t\mid s_t)/\pi_{\text{old}}(a_t\mid s_t)$ and advantage estimates $\hat A_t$, it maximises

$$
\sum_t\min\bigl(\rho_t\hat A_t,\ \bar\rho_t\hat A_t\bigr),
$$

where $\bar\rho_t=\operatorname{clip}(\rho_t,1-\varepsilon,1+\varepsilon)$ and $\operatorname{clip}(\rho,l,h)=\min(\max(\rho,l),h)$.

:::

The clip is there to keep one batch from pulling $\pi_\theta$ far from $\pi_{\text{old}}$. It puts no bound on the KL divergence.

## The program

The policy is a softmax network or a Gaussian policy (@def-gaussian-policy), and the critic $V_w$ is a second network. On a minibatch of $B$ steps, minimise

$$
\begin{aligned}
\ell={}&-\frac1B\sum\min\bigl(\rho\hat A,\ \bar\rho\hat A\bigr)\\
&+\frac{c_v}B\sum\bigl(V_w(s)-G\bigr)^2\\
&-\frac{c_H}B\sum H\bigl(\pi_\theta(\cdot\mid s)\bigr).
\end{aligned}
$$

$G$ is the critic target that the GAE program computes (@sec-ai-reinforcement-learning-generalized-advantage-estimation). The *entropy* $H(\pi)=-\sum_a\pi(a)\log\pi(a)$ rewards a policy that still explores. For a Gaussian policy it is $\sum_i\bigl(\xi_i+\tfrac12\log(2\pi e)\bigr)$.

```{=latex}
\begin{algorithm}
\caption{PPO with a clipped objective}
\begin{algorithmic}
\INPUT Environment, $\pi_\theta$, $V_w$; $\varepsilon,\gamma,\lambda,c_v,c_H,c_g$
\INPUT $K,T,M$, minibatch size $B$, KL limit $\kappa$
\OUTPUT Parameters $\theta,w$
\FOR{iteration $=1$ \TO $K$}
    \STATE $\theta_{\text{old}}\gets\theta$
    \STATE run $\pi_{\theta_{\text{old}}}$ for $T$ steps
    \STATE keep $s_t,a_t,r_t,s_{t+1}$ and the flags $d_t,e_t$
    \STATE evaluate $V_w(s_t)$, $V_w(s_{t+1})$, no gradient
    \STATE compute $\hat A_t,G_t$ backwards (GAE)
    \FOR{epoch $=1$ \TO $M$}
        \STATE shuffle the steps and cut into minibatches
        \FOR{each minibatch}
            \STATE normalise $\hat A$ over the minibatch
            \STATE $\rho\gets\pi_\theta(a\mid s)/\pi_{\theta_{\text{old}}}(a\mid s)$
            \STATE Adam step on $\ell$, gradient norm at most $c_g$
        \ENDFOR
        \STATE (optional) stop the epochs if the KL estimate exceeds $\kappa$
    \ENDFOR
\ENDFOR
\RETURN $\theta,w$
\end{algorithmic}
\end{algorithm}
```

Reset the environment whenever an episode ends. With several environments side by side, each collects $T$ steps and runs GAE on its own steps. Compute $\rho$ as $\exp$ of a difference of log-probabilities. To limit the gradient norm, scale the whole gradient down to length $c_g$ if it is longer. One full batch with every number is in @exm-proximal-policy-optimization-run.

## Checks and settings

- At the very first step on a batch $\theta=\theta_{\text{old}}$: every $\rho$ must be $1$.
- Watch the KL estimate, the mean of $\rho-1-\log\rho$. Its expectation is $\mathrm{KL}(\pi_{\text{old}}\,\|\,\pi_\theta)$, because $\mathbb E_{\pi_{\text{old}}}\rho=1$.
- Watch the *clip fraction*, the share of steps with $|\rho-1|>\varepsilon$.
- Watch the *explained variance* $1-\operatorname{Var}(G-V_w)/\operatorname{Var}(G)$: $1$ is a perfect critic, $0$ is no better than a constant.
- If entropy falls to $0$ early, the KL jumps or the return collapses, take smaller steps (rate, $M$) and check the advantages.

Usual settings are $\varepsilon=0.2$, $\gamma=0.99$, $\lambda=0.95$, $T=2048$, $M=10$, $B=64$, rate $3\cdot10^{-4}$, $c_v=0.5$, $c_g=0.5$, and $c_H=0$ for continuous or $0.01$ for discrete actions. The KL limit $\kappa$ is about $0.015$.
