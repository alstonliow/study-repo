---
title: "Improving Policy Gradient"
sources: [cs221-12]
requires: [ai/reinforcement-learning/policy-gradient]
status: draft
---

<!-- Added 2026-11-18 from Stanford CS221 (lecture code, commit 3ac2452), Lecture 12 (credit assignment, future utility, baselines, actor-critic), in our own wording. The unbiasedness proof for the future-utility estimator is our own; proofs written out in steps. The training runs in the second figure are our own (NumPy code in code.md). 2026-12-30: PPO moved to the note proximal-policy-optimization, GRPO to grpo-and-reasoning-rl; the training of the baseline in a program and the usual settings are our own wording. -->

REINFORCE is unbiased, but its gradient estimates are very noisy. How can we lower the noise without changing what is estimated on average? Rewards may come long after the actions that earned them (a robot drops the potato only at the end; a maths solution is marked only at the final answer), and REINFORCE gives every action of a rollout the same credit $u(\tau)$. Finding which actions deserve the credit is the *credit assignment problem*. The improvements below keep the estimate (nearly) unbiased and lower its variance: an estimate $f-g$ has the same mean as $f$ whenever $E[g]=0$, and much smaller variance when $g$ tracks $f$.

::: {#def-future-utility-estimator .definition name="Future utility"}

The *future-utility* (reward-to-go) estimator of the policy gradient replaces $u(\tau)$ for step $t$ by the utility from step $t$ on, $u_t=\sum_{j\ge t}\gamma^{j-t}r_j$:

$$
\sum_t\gamma^t\,u_t\,\nabla_\theta\log\pi_\theta(a_t\mid s_t).
$$

:::

::: {#lem-baseline .lemma name="Baselines have zero mean"}

For every state $s$ and every number $b$ not depending on the action,

$$
E_{a\sim\pi_\theta(\cdot\mid s)}\bigl[\nabla_\theta\log\pi_\theta(a\mid s)\;b\bigr]=0 .
$$

:::

::: {.proof}

1. $E_{a}\bigl[\nabla_\theta\log\pi_\theta(a\mid s)\bigr]=\sum_a\pi_\theta(a\mid s)\dfrac{\nabla_\theta\pi_\theta(a\mid s)}{\pi_\theta(a\mid s)}=\sum_a\nabla_\theta\pi_\theta(a\mid s)$.

2. This is $\nabla_\theta\sum_a\pi_\theta(a\mid s)=\nabla_\theta1=0$.

3. Multiplying by the constant $b$ keeps it $0$.

:::

::: {#thm-future-utility-unbiased .theorem name="Future utility and baselines are unbiased"}

Let $b$ be any function of the state. Under the hypothesis of @thm-policy-gradient,

$$
\nabla_\theta V(\theta)=E_{\tau\sim p_\theta}\Bigl[\sum_t\gamma^t\bigl(u_t-b(s_t)\bigr)\nabla_\theta\log\pi_\theta(a_t\mid s_t)\Bigr].
$$

:::

::: {.proof}

1. Write $g_t=\nabla_\theta\log\pi_\theta(a_t\mid s_t)$. By @thm-policy-gradient, $\nabla_\theta V=E\bigl[\sum_t\sum_j\gamma^jr_j\,g_t\bigr]$.

2. Fix $t$ and $j<t$. Condition on the history $h_t=(s_0,a_0,r_0,\dots,s_t)$, which determines $r_j$. Given $h_t$, the action $a_t$ is drawn from $\pi_\theta(\cdot\mid s_t)$, so by @lem-baseline (with $b=\gamma^jr_j$) $E[\gamma^jr_j\,g_t\mid h_t]=0$, hence $E[\gamma^jr_jg_t]=0$: an action earns no credit for earlier rewards.

3. Dropping these terms leaves $E\bigl[\sum_t\sum_{j\ge t}\gamma^jr_jg_t\bigr]=E\bigl[\sum_t\gamma^tu_tg_t\bigr]$.

4. In the same way $E[\gamma^tb(s_t)g_t\mid h_t]=0$ by @lem-baseline, since $b(s_t)$ is fixed by $h_t$; subtracting these terms does not change the expectation.

:::

::: {#def-advantage .definition name="Advantage, baseline"}

The *advantage* of action $a$ in state $s$ under a policy is $A(s,a)=Q(s,a)-V(s)$: how much better $a$ is than the policy's average action. A *baseline* $b(s)$, usually an estimate $\hat V(s)$ of the policy's value, gives the Monte Carlo advantage estimate $\hat A_t=u_t-b(s_t)$, and the policy gradient with baseline uses $\sum_t\gamma^t\hat A_t\,\nabla_\theta\log\pi_\theta(a_t\mid s_t)$.

:::

In a program the baseline is a second network $V_w$, fitted to the returns by squared error while the policy learns. The policy step must not send a gradient into $w$: compute $\hat A_t=u_t-V_w(s_t)$ first and treat it as a constant.

An episode cut by a time limit still has a future. Its return then starts from $V_w(s_L)$, the estimate at the last state, and from $0$ only if $s_L$ is terminal.

```{=latex}
\begin{algorithm}
\caption{REINFORCE with a learned baseline}
\begin{algorithmic}
\INPUT Environment, policy $\pi_\theta$, value network $V_w$, rates $\eta,\beta$
\OUTPUT Parameters $\theta,w$
\FOR{iteration $=1$ \TO $K$}
    \STATE run $\pi_\theta$ for whole episodes, $N$ steps in all
    \FOR{each episode, of length $L$}
        \STATE $u_L\gets0$ if $s_L$ is terminal, else $V_w(s_L)$
        \STATE \textbf{for} $t=L-1$ \textbf{down to} $0$: $u_t\gets r_t+\gamma u_{t+1}$
    \ENDFOR
    \STATE $\hat A_t\gets u_t-V_w(s_t)$ for all $N$ steps, no gradient
    \STATE (optional) normalise $\hat A$ over the $N$ steps
    \STATE $\ell_\pi\gets-\frac1N\sum\hat A_t\log\pi_\theta(a_t\mid s_t)$
    \STATE $\ell_V\gets\frac1N\sum\bigl(V_w(s_t)-u_t\bigr)^2$
    \STATE gradient step on $\theta$ (rate $\eta$) and $w$ (rate $\beta$)
\ENDFOR
\RETURN $\theta,w$
\end{algorithmic}
\end{algorithm}
```

To *normalise* is to subtract the mean of the batch and divide by its standard deviation. Up to a small bias, this is another constant baseline and another step size.

The theorem weights step $t$ by $\gamma^t$. Most programs, like the one above, drop this factor and use $\gamma<1$ only inside $u_t$. The update is then no longer the exact gradient of the discounted value, but late steps are not ignored.

Usual settings for small control tasks are Adam, learning rates between $10^{-3}$ and $10^{-2}$, and a few thousand steps per batch. If the return stays flat, look for a wrong sign in $\ell_\pi$, returns that run on into the next episode, or log-probabilities summed over the wrong axis. A step with numbers is in @exm-improving-policy-gradient-run.

::: {#exm-improving-policy-gradient-1 .example name="Two game shows"}

Both shows take $\gamma=1$.

1. *First show.* Step 1: door left ($10$ points) or right ($1$); step 2: left ($2$) or right ($1$). The policy is $\pi_\theta(\text{left}\mid s)=\sigma(\theta_s)$ for $s\in\{S,A\}$ (step 1, step 2), starting at $\theta=0$. In the rollout left, right, REINFORCE gives step 2's choice `right` credit $11$, mostly for the $10$ earned before it; future utility gives it credit $1$. Once step 1 reliably picks left, every rollout has utility $11$ or $12$ and REINFORCE pushes up whichever door step 2 happens to choose, so it can lock onto `right`. In $10$ runs of $100$ episodes with $\eta=0.1$, REINFORCE ended with probability of `left` in step 2 below $0.1$ in $6$ runs; with future utility every run ended between $0.81$ and $0.93$ (@fig-improving-policy-gradient-2).

2. *Second show.* Step 1: room A (left) or room B (right), $0$ points; in room A, left pays $11$ and right $10$; in room B, left pays $2$ and right $1$. Left is better by $1$ everywhere. Under the uniform policy $V(A)=10.5$, $V(B)=1.5$, $V(S)=6$, and at $\theta=0$, $\partial\log\pi/\partial\theta_s=\tfrac12$ for left and $-\tfrac12$ for right. Future utility pushes up whatever is sampled (all rewards are positive); a constant baseline $6$ helps in room A but hurts in room B; the state baseline $V(s_t)$ pushes `left` up in every state in every rollout (@fig-improving-policy-gradient-1).

:::

::: {#fig-improving-policy-gradient-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.45cm,y=0.5cm]
\node[lab] at (0,0) {rollout};
\node[lab] at (1.5,0.6) {future utility};
\node[lab] at (3.5,0.6) {baseline $6$};
\node[lab] at (5.5,0.6) {baseline $V(s_t)$};
\foreach \c in {1,3,5} { \node[lab] at (\c,0) {$\theta_S$}; \node[lab] at ({\c+1},0) {room}; }
\foreach \r/\name/\a/\b/\c/\d/\e/\f in {1/{L, L (11)}/5.5/5.5/2.5/2.5/2.5/0.25, 2/{L, R (10)}/5/-5/2/-2/2/0.25, 3/{R, L (2)}/-1/1/2/-2/2/0.25, 4/{R, R (1)}/-0.5/-0.5/2.5/2.5/2.5/0.25} {
  \node[lab] at (0,-\r) {\name};
  \node[lab] at (1,-\r) {$\a$}; \node[lab] at (2,-\r) {$\b$};
  \node[lab] at (3,-\r) {$\c$}; \node[lab] at (4,-\r) {$\d$};
  \node[lab] at (5,-\r) {$\e$}; \node[lab] at (6,-\r) {$\f$};
}
\begin{scope}[on background layer]\draw[hl box] (4.6,-4.5) rectangle (6.4,-0.5);\end{scope}
\end{tikzpicture}
\end{center}
```

The second game show of @exm-improving-policy-gradient-1: for each of the four rollouts (doors and utility), the estimated gradient with respect to $\theta_S$ and to $\theta$ of the room visited, at $\theta=0$. Positive means `left` is pushed up. Only the state-dependent baseline (boxed) pushes `left` up everywhere.

:::

::: {#fig-improving-policy-gradient-2}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=5cm,y=0.6cm]
\draw[->] (0,0) -- (1.08,0) node[lab,anchor=north east] {$\pi_\theta(\text{left}\mid A)$ after training};
\foreach \x in {0,0.5,1} { \node[lab,tick] at (\x,-0.4) {\x}; }
\node[lab,anchor=east] at (-0.03,1) {REINFORCE};
\node[lab,anchor=east] at (-0.03,2) {future utility};
\foreach \p in {0.89,0.97,0.08,0.99,0.01,0.02,0.04,0.01,0.01,0.98} { \node[dot] at (\p,1) {}; }
\foreach \p in {0.81,0.89,0.89,0.86,0.9,0.86,0.84,0.88,0.93,0.81} { \node[hl dot] at (\p,2) {}; }
\end{tikzpicture}
\end{center}
```

Ten training runs on the first game show of @exm-improving-policy-gradient-1 ($100$ episodes, $\eta=0.1$): final probability of the better door in step 2. REINFORCE locks onto the wrong door in most runs; the future-utility estimator does not.

:::

::: {#def-actor-critic .definition name="Actor-critic"}

An *actor-critic* method learns two things at once: the *actor*, the policy $\pi_\theta$, and the *critic*, value estimates $\hat V$ (and $\hat Q$), for example by TD learning (@sec-ai-reinforcement-learning-td-learning). The actor is updated with the critic's advantage estimates in place of $u_t-b(s_t)$, such as $\hat A_t=\hat Q(s_t,a_t)-\hat V(s_t)$ or the bootstrapped $\hat A_t=r_t+\gamma\hat V(s_{t+1})-\hat V(s_t)$, so it can update after every step rather than at the end of a rollout.

:::

```{=latex}
\begin{algorithm}
\caption{One-step actor-critic}
\begin{algorithmic}
\INPUT Environment, policy $\pi_\theta$, value function $\hat V_w$, learning rates $\eta,\beta$, number of episodes $m$
\OUTPUT Parameters $\theta,w$
\FOR{$i=1$ \TO $m$}
    \STATE $s\gets s_{\text{start}}$
    \WHILE{not $\text{IsEnd}(s)$}
        \STATE sample $a\sim\pi_\theta(\cdot\mid s)$; take it; observe $r,s'$
        \STATE $\delta\gets r+\gamma\hat V_w(s')-\hat V_w(s)$ \COMMENT{$\hat V_w(s')=0$ if $s'$ is terminal}
        \STATE $w\gets w+\beta\,\delta\,\nabla_w\hat V_w(s)$ \COMMENT{critic: TD learning}
        \STATE $\theta\gets\theta+\eta\,\delta\,\nabla_\theta\log\pi_\theta(a\mid s)$ \COMMENT{actor}
        \STATE $s\gets s'$
    \ENDWHILE
\ENDFOR
\RETURN $\theta,w$
\end{algorithmic}
\end{algorithm}
```

The critic removes the luck of later random events from the credit (in a game show with a door followed by a spin of a wheel, the door is judged by its average outcome over spins, not by the spin that happened), at the cost of bias while $\hat V$ and $\hat Q$ are inaccurate.

At a state where only a time limit stops the episode, the target keeps $\hat V_w(s')$: the task itself has not ended.

Here each step of experience is used once. PPO (@def-ppo) takes several gradient steps on one batch. When there is no critic but the same state can be sampled several times, the group of samples serves as the baseline (@def-grpo).
