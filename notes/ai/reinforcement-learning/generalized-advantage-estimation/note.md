---
title: "Generalized Advantage Estimation"
sources: [res-spinningup-policy-optimization-intro, res-cs285-homework-policy-gradients]
requires: [ai/reinforcement-learning/improving-policy-gradient, ai/reinforcement-learning/td-learning]
status: draft
---

<!-- Added 2026-12-08 from Spinning Up (policy optimization introduction, the choices of weights in the gradient) and UC Berkeley CS285 (Fall 2023) Homework 2 (the GAE part), in our own wording. The GAE definition is the one of Schulman et al. (2015) as the sources use it; that paper is not in raw/ (TODO: add a source). The propositions and proofs are our own. 2026-12-30: the handling of time limits, the backward program, the n-step form and reward shaping are our own additions. -->

How should one estimate the advantage of an action from rollouts and an imperfect value function $\hat V$? The estimate $\hat A_t=u_t-\hat V(s_t)$ built from the whole rollout is unbiased but noisy; the bootstrapped $\hat A_t=r_t+\gamma\hat V(s_{t+1})-\hat V(s_t)$ (@def-actor-critic) has low variance but inherits the error of $\hat V$. *Generalized advantage estimation* (GAE) interpolates between the two with one parameter $\lambda\in[0,1]$.

::: {#def-gae .definition name="Generalized advantage estimation"}

Let $\hat V$ be a value estimate with $\hat V=0$ at terminal states. The *TD residual* is $\delta_t=r_t+\gamma\hat V(s_{t+1})-\hat V(s_t)$, and the GAE advantage with parameters $\gamma,\lambda$ is
$$
\hat A_t^{\mathrm{GAE}(\gamma,\lambda)}=\sum_{l=0}^{T-t-1}(\gamma\lambda)^l\,\delta_{t+l},
$$
where step $T-1$ is the last step of the rollout. Computed backwards, $\hat A_t=\delta_t+\gamma\lambda\hat A_{t+1}$ with $\hat A_T=0$.

:::

::: {#prp-gae-extremes .proposition name="The two extremes"}

Let the episode terminate at time $T$. For $\lambda=0$, $\hat A_t=\delta_t$, the one-step bootstrapped estimate. For $\lambda=1$, $\hat A_t=\sum_{l\ge0}\gamma^l r_{t+l}-\hat V(s_t)$, the Monte Carlo estimate with baseline $\hat V$.

:::

::: {.proof}

1. For $\lambda=0$ only the term $l=0$ survives.

2. For $\lambda=1$ expand $\sum_l\gamma^l\delta_{t+l}=\sum_l\gamma^lr_{t+l}+\sum_l\bigl(\gamma^{l+1}\hat V(s_{t+l+1})-\gamma^l\hat V(s_{t+l})\bigr)$.

3. The second sum telescopes to $\gamma^{T-t}\hat V(s_T)-\hat V(s_t)=-\hat V(s_t)$ because $\hat V(s_T)=0$. $\square$

:::

If a time limit cuts the episode at $T$ instead, $\hat V(s_T)$ is not $0$. The same expansion with $\lambda=1$ then gives
$$
\begin{aligned}
\hat A_t={}&\sum_{l<T-t}\gamma^lr_{t+l}\\
&+\gamma^{T-t}\hat V(s_T)-\hat V(s_t).
\end{aligned}
$$
The critic stands in for the rewards that were never seen.

::: {#prp-gae-unbiased .proposition name="GAE with the exact value function"}

If $\hat V=V^\pi$, then $\mathbb{E}[\delta_t\mid s_t,a_t]=A^\pi(s_t,a_t)$ and $\mathbb{E}[\delta_t\mid s_t]=0$, so $\mathbb{E}[\hat A_t\mid s_t,a_t]=A^\pi(s_t,a_t)$ for every $\lambda$.

:::

::: {.proof}

1. $\mathbb{E}[r_t+\gamma V^\pi(s_{t+1})\mid s_t,a_t]=Q^\pi(s_t,a_t)$, so $\mathbb{E}[\delta_t\mid s_t,a_t]=Q^\pi(s_t,a_t)-V^\pi(s_t)=A^\pi(s_t,a_t)$.

2. Averaging over $a_t\sim\pi$ gives $\mathbb{E}[A^\pi(s_t,a_t)\mid s_t]=0$.

3. For $l\ge1$, condition on $s_{t+l}$ first: $\mathbb{E}[\delta_{t+l}\mid s_t,a_t]=\mathbb{E}\bigl[\mathbb{E}[\delta_{t+l}\mid s_{t+l}]\mid s_t,a_t\bigr]=0$. Only the $l=0$ term of the sum remains. $\square$

:::

With an imperfect $\hat V$ the choice of $\lambda$ trades bias for variance. A small $\lambda$ trusts $\hat V$: the estimate takes on its errors but depends on few random rewards. With $\lambda=1$, $\hat V$ is only a baseline, so there is no bias in an episode that terminates, but the noise of the whole rollout is summed.

In between, GAE is an average of n-step estimates. With $\hat A_t^{(n)}=\sum_{l<n}\gamma^l\delta_{t+l}$, the estimate that looks $n$ steps ahead, and $\lambda<1$:
$$
(1-\lambda)\sum_{n\ge1}\lambda^{n-1}\hat A_t^{(n)}=\sum_{l\ge0}(\gamma\lambda)^l\delta_{t+l}.
$$
The reason is that $\delta_{t+l}$ appears for every $n>l$, with total weight $(1-\lambda)\sum_{n>l}\lambda^{n-1}=\lambda^l$.

## In a program

A batch of $N$ steps holds several episodes, one after another. Two flags describe how step $t$ ends:

- $d_t=1$ if the episode *terminates*: the task itself is over, so there is no next value;
- $e_t=1$ if the episode ends at $t$ for either reason, termination or a time limit.

So $d_t$ removes the next value, and $e_t$ stops the sum from running into the next episode. Here $s_{t+1}$ is the state that step $t$ reached, before any reset.

```{=latex}
\begin{algorithm}
\caption{Advantages and critic targets of a batch}
\begin{algorithmic}
\INPUT $r_t,d_t,e_t,\hat V(s_t),\hat V(s_{t+1})$ for $t<N$; $\gamma,\lambda$
\OUTPUT Advantages $\hat A_t$, critic targets $G_t$
\STATE $\hat A_N\gets0$
\FOR{$t=N-1$ \textbf{downto} $0$}
    \STATE $\delta_t\gets r_t+\gamma(1-d_t)\hat V(s_{t+1})-\hat V(s_t)$
    \STATE $\hat A_t\gets\delta_t+\gamma\lambda(1-e_t)\hat A_{t+1}$
    \STATE $G_t\gets\hat A_t+\hat V(s_t)$
\ENDFOR
\RETURN $\hat A,G$
\end{algorithmic}
\end{algorithm}
```

A batch that stops in the middle of an episode needs nothing extra: the last $\delta$ uses $\hat V$ of the state reached, and $\hat A_N=0$.

The critic is regressed on $G_t$, computed once with the old $\hat V$ and then held fixed. The policy step (@def-advantage) uses $\hat A_t$, usually normalised over the batch; normalise only after $G_t$ is computed. The batch of @exm-generalized-advantage-estimation-run has both kinds of ending.

## Reward shaping

The residual also shows a way to change rewards safely. Replace $r$ by $r+\gamma\Phi(s')-\Phi(s)$, where $\Phi$ is any bounded function of the state that is $0$ at terminal states, and let $\gamma<1$ or all episodes terminate. Along a rollout the added terms telescope, so $Q_\pi(s,a)$ drops by exactly $\Phi(s)$ for every policy $\pi$. The best policies stay the same. With $\Phi=\hat V$, the shaped reward is the TD residual $\delta_t$.
