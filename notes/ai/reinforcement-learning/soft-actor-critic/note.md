---
title: "Soft Actor-Critic"
sources: [res-spinningup-sac, res-cs285-homework-q-learning-and-actor-critic]
requires: [ai/reinforcement-learning/ddpg-and-td3]
status: draft
---

<!-- Added 2026-12-08 from Spinning Up (the SAC page) and UC Berkeley CS285 (Fall 2023) Homework 3 (entropy bonus, REINFORCE and REPARAMETRIZE actor updates), in our own wording. The two propositions and their proofs are our own. -->
<!-- 2026-12-30: log-density of the squashed Gaussian, temperature loss, algorithm block and settings after the Spinning Up SAC page and the standard change of variables, in our own words; the settings are usual values of programs. -->

DDPG explores by adding noise to a deterministic policy (@def-ddpg). Can the agent learn by itself how random to be? Soft actor-critic (SAC) keeps the policy stochastic and rewards its entropy, so that exploration is part of the objective. It combines this with the twin critics of TD3 (@def-td3).

::: {#def-max-entropy-rl .definition name="Entropy-regularized objective"}

With temperature $\alpha>0$ the agent maximizes
$$
\begin{aligned}
&\mathbb{E}_{\tau\sim\pi}\Bigl[\sum_{t\ge0}\gamma^t\bigl(r_t+\alpha\,\mathcal{H}(\pi(\cdot\mid s_t))\bigr)\Bigr],\\
&\mathcal{H}(\pi(\cdot\mid s))=\mathbb{E}_{a\sim\pi}[-\log\pi(a\mid s)].
\end{aligned}
$$
The soft value $V^\pi$ includes the entropy bonus at every step, the soft $Q^\pi(s,a)$ at every step after the first.

:::

With these definitions $V^\pi(s)=\mathbb{E}_{a\sim\pi}\bigl[Q^\pi(s,a)-\alpha\log\pi(a\mid s)\bigr]$ and the Bellman equation reads $Q^\pi(s,a)=\mathbb{E}_{s'}\bigl[r+\gamma V^\pi(s')\bigr]$. A sample $\tilde a'\sim\pi(\cdot\mid s')$ therefore gives the one-sample target used by SAC.

::: {#def-sac .definition name="Soft actor-critic (SAC)"}

SAC trains a stochastic policy $\pi_\theta$ and two critics $Q_{\phi_1},Q_{\phi_2}$ from a replay buffer $\mathcal{D}$. The flag $d$ is $1$ only if $s'$ is terminal (@sec-ai-reinforcement-learning-deep-q-networks).

1. *Critics* regress onto the shared target, with a fresh action from the current policy and Polyak-averaged target critics (@def-target-network),
$$
\begin{aligned}
\tilde a'&\sim\pi_\theta(\cdot\mid s'),\\
y&=r+\gamma(1-d)\Bigl(\min_{j=1,2}Q_{\phi_j'}(s',\tilde a')\\
&\qquad{}-\alpha\log\pi_\theta(\tilde a'\mid s')\Bigr).
\end{aligned}
$$
2. *Actor* maximizes $\mathbb{E}_{s\sim\mathcal{D}}\,\mathbb{E}_{a\sim\pi_\theta}\bigl[\min_jQ_{\phi_j}(s,a)-\alpha\log\pi_\theta(a\mid s)\bigr]$.
3. *Temperature* $\alpha$ is fixed, or adjusted so that the entropy stays near a target, usually $\bar H=-\dim\mathcal{A}$, where $\dim\mathcal{A}$ is the number of action coordinates. To adjust it, take gradient steps in $\log\alpha$ that lower $J(\alpha)$, with $\log\pi_\theta$ held constant:
$$
J(\alpha)=\mathbb{E}\bigl[-\alpha\,(\log\pi_\theta(a\mid s)+\bar H)\bigr].
$$
So $\alpha$ rises when the entropy is below $\bar H$.

:::

Actions must stay in a box, so the policy draws a Gaussian number $u$ and squashes it with $\tanh$, coordinate by coordinate:

$$
\begin{aligned}
u&=\mu_\theta(s)+\sigma_\theta(s)\odot\xi,\quad\xi\sim\mathcal{N}(0,I),\\
a&=\tanh u\in(-1,1)^m.
\end{aligned}
$$

The network returns $\mu_\theta(s)$ and $\log\sigma_\theta(s)$; programs usually clip $\log\sigma$ to $[-20,2]$. The loss needs $\log\pi_\theta(a\mid s)$. The density of $a$ is the density of $u$ divided by $da/du=1-\tanh^2u$. So, summing over the coordinates $i$,

$$
\begin{aligned}
\log\pi_\theta(a\mid s)=\sum_i\Bigl[&-\tfrac12\xi_i^2-\log\sigma_i-\tfrac12\log2\pi\\
&-\log(1-\tanh^2u_i)\Bigr].
\end{aligned}
$$

Near $a=\pm1$ the last logarithm breaks down in floating point. Compute it instead as $2\bigl(\log2-u-\operatorname{softplus}(-2u)\bigr)$, with the library's $\operatorname{softplus}(x)=\log(1+e^x)$, which does not overflow. Without this last term the policy is wrong, and actions tend to stick at $\pm1$.

The expectation over $a\sim\pi_\theta$ in the actor loss depends on $\theta$ through the sampling distribution. Two unbiased gradient estimators exist, both written for a function $f$ of the action held fixed.

::: {#prp-reinforce-vs-reparametrize .proposition name="Score-function and reparametrized gradients"}

1. (REINFORCE) $\nabla_\theta\mathbb{E}_{a\sim\pi_\theta}[f(a)]=\mathbb{E}_{a\sim\pi_\theta}[f(a)\nabla_\theta\log\pi_\theta(a\mid s)]$.
2. (Reparametrization) If $a=g_\theta(s,\xi)$ with $\xi\sim\mathcal{N}(0,I)$ independent of $\theta$, for example $g_\theta=\tanh(\mu_\theta(s)+\sigma_\theta(s)\odot\xi)$, then $\nabla_\theta\mathbb{E}[f(a)]=\mathbb{E}_\xi\bigl[\nabla_af(a)|_{a=g_\theta(s,\xi)}\,\nabla_\theta g_\theta(s,\xi)\bigr]$.

:::

::: {.proof}

1. Write the expectation as $\int\pi_\theta(a\mid s)f(a)\,da$ and differentiate under the integral using $\nabla_\theta\pi_\theta=\pi_\theta\nabla_\theta\log\pi_\theta$.

2. The expectation equals $\mathbb{E}_\xi[f(g_\theta(s,\xi))]$ with a distribution free of $\theta$, so the gradient moves inside, and the chain rule gives the formula. $\square$

:::

The reparametrized estimator uses the derivative of the critic in the action and typically has much lower variance, while REINFORCE needs only values of $f$ and also works for discrete actions. Both can average over several action samples per state, say one to ten, since new actions cost no environment steps.

In the actor loss $f=Q-\alpha\log\pi_\theta$ also depends on $\theta$ through $\log\pi_\theta$. That extra derivative has mean zero, since $\mathbb{E}_{a\sim\pi_\theta}[\nabla_\theta\log\pi_\theta(a\mid s)]=\int\nabla_\theta\pi_\theta\,da=0$. Programs differentiate through both all the same; only the noise of the gradient changes. For the squashed Gaussian, with $u$ written through $\mu,\sigma,\xi$, the derivatives are, per coordinate,

$$
\begin{aligned}
\frac{\partial\log\pi}{\partial\mu}&=2a,&\frac{\partial\log\pi}{\partial\log\sigma}&=-1+2a\sigma\xi,\\
\frac{\partial a}{\partial\mu}&=1-a^2,&\frac{\partial a}{\partial\log\sigma}&=(1-a^2)\,\sigma\xi.
\end{aligned}
$$

Use them to check the gradient that your program computes.

```{=latex}
\begin{algorithm}
\caption{Soft actor-critic}
\begin{algorithmic}
\INPUT Environment, $T$, $B$, $n_0$, $n_1$, $\rho$, $\gamma$, $\bar H$
\STATE initialize $\theta,\phi_1,\phi_2$; $\phi_j'\gets\phi_j$; $\alpha$
\STATE $D\gets$ empty; $s\gets$ reset the environment
\FOR{$t=1,\dots,T$}
    \IF{$t\le n_0$}
        \STATE $a\gets$ uniform in $[-1,1]^m$
    \ELSE
        \STATE draw $a\sim\pi_\theta(\cdot\mid s)$
    \ENDIF
    \STATE take $a$; store $(s,a,r,s',d)$, $d=$ terminated
    \STATE $s\gets s'$; reset if terminated or truncated
    \IF{$t\ge n_1$}
        \STATE sample $B$ transitions from $D$
        \STATE draw $\tilde a'\sim\pi_\theta(\cdot\mid s')$
        \STATE $\ell'\gets\log\pi_\theta(\tilde a'\mid s')$
        \STATE $y\gets r+\gamma(1-d)(\min_jQ_{\phi_j'}(s',\tilde a')-\alpha\ell')$
        \STATE descend on the mean of $(Q_{\phi_j}(s,a)-y)^2$, $j=1,2$
        \STATE draw new $\tilde a=\tanh(\mu_\theta(s)+\sigma_\theta(s)\odot\xi)$
        \STATE $f\gets\alpha\log\pi_\theta(\tilde a\mid s)-\min_jQ_{\phi_j}(s,\tilde a)$
        \STATE descend in $\theta$ on the mean of $f$
        \STATE if $\alpha$ is learned: descend on $J(\alpha)$
        \STATE $\phi_j'\gets\rho\phi_j'+(1-\rho)\phi_j$, $j=1,2$
    \ENDIF
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

Here $y$ is a constant for the critics, $n_0$ counts the random first steps and $n_1\ge B$ is the step at which updates begin. There is no target policy. To test the agent, use the action $\tanh\mu_\theta(s)$. @exm-soft-actor-critic-run does one update by hand.

Usual settings are $\rho=0.995$, step size $3\cdot10^{-4}$ to $10^{-3}$, $B=256$, a buffer of $10^6$, $n_0=10^4$, and $\alpha=0.2$ fixed or adjusted. Failure signs: $Q$ keeps growing (check $d$ and that $y$ has no gradient), $\alpha$ runs to $0$ or to infinity (check the sign of its loss), or actions stick at $\pm1$ (check the $\tanh$ term). Compare several seeds, as for DQN.
