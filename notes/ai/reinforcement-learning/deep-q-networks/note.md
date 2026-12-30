---
title: "Deep Q-Networks and Experience Replay"
sources: [res-mnih-2013-dqn-background, res-mnih-2013-dqn-deep-q-learning, res-mnih-2013-dqn-architecture, res-mnih-2013-dqn-experiments, res-spinningup-ddpg, res-cs285-homework-q-learning-and-actor-critic]
requires: [ai/reinforcement-learning/function-approximation, ai/convolutional-networks/convolutional-layers]
status: draft
---

<!-- Added 2026-12-03 from Mnih et al., Playing Atari with Deep Reinforcement Learning (arXiv 1312.5602, 2013), sections 2, 4, 4.1 and 5, in our own wording. The variance proposition and its proof, and the size computations in the example, are our own. The paper has no target network. -->
<!-- 2026-12-30: the target network and the overestimation proposition with its proof moved here from ai/reinforcement-learning/ddpg-and-td3 (Spinning Up, CS285 Homework 3, our own wording); the algorithm now has the target network, the epsilon schedule and the warm-up. Terminated against truncated after Spinning Up and the Gymnasium interface. Double DQN (van Hasselt et al. 2016), prioritized replay (Schaul et al. 2016) and the n-step target in our own words; TODO source: the two papers are not in raw/. The settings are usual values of programs. The Atari example moved to example.md. The old remark on later improvements is now prose. -->

Q-learning with function approximation (@def-q-function-approximation) works with any parametrized $Q_\theta$. How can it learn when $Q_\theta$ is a deep network that reads raw inputs, such as the pixels of a game screen?

Two things make this hard. Networks are trained on (nearly) independent samples from a fixed distribution, but successive states of an agent are strongly correlated, and their distribution changes with the policy. And the target depends on the weights being learned. A *deep Q-network* answers with two ideas: learn from a large store of old transitions, and hold the target still for a while.

::: {#def-q-network .definition name="Q-network"}

A *Q-network* is a neural network $Q(s;\theta)\in\mathbb{R}^{K}$ that takes a state (or an encoding of the history) and returns one output per action, the estimates $Q(s,a;\theta)$ for $a=1,\dots,K$. One forward pass gives the values of all actions, which is what the greedy choice $\operatorname{arg\,max}_aQ(s,a;\theta)$ and the target $\max_{a'}Q(s',a';\theta)$ need.

:::

A network that takes the pair $(s,a)$ as input would need one pass per action. For a transition $(s,a,r,s')$ let $d=1$ if $s'$ is terminal and $d=0$ otherwise. The squared loss to minimise is, with the target $y$ held constant,

$$
\begin{aligned}
L(\theta)&=\bigl(y-Q(s,a;\theta)\bigr)^2,\\
y&=r+\gamma(1-d)\max_{a'}Q(s',a';\theta).
\end{aligned}
$$

A gradient step on it is the update of @def-q-function-approximation; the factor $\tfrac12$ used there is absorbed in the step size. The learning is off-policy: the data come from an $\epsilon$-greedy behaviour policy (@def-epsilon-greedy), while the target takes the greedy action.

An episode can stop for two reasons, and programs must keep them apart. It *terminates* when the task itself ends (the pole falls). There is no next state to value, so $d=1$.

It is *truncated* when a time limit cuts it. The state $s'$ still has a future, so $d=0$ and the target keeps $\gamma\max_{a'}Q(s',a')$. Gymnasium returns the two flags as `terminated` and `truncated`. Store $d=$ `terminated`, and reset the environment when either is true.

::: {#def-experience-replay .definition name="Experience replay"}

*Experience replay* stores every transition $e_t=(s_t,a_t,r_t,s_{t+1},d_t)$ in a *replay memory* $D$ that keeps the most recent $N$ of them. Each learning step does not use the latest transition alone, but a *minibatch* of transitions drawn uniformly at random from $D$, and takes one gradient step on the average loss over the minibatch.

:::

Replay has three advantages over updating on each transition as it arrives. Every transition can be used in many updates, which saves experience. Random minibatches mix transitions from many moments, so consecutive updates are far less correlated. And the training distribution is an average over many past behaviours, not the current one, which prevents feedback loops: if the best action is now to move left, an on-line learner receives only samples from the left, and when its policy flips to the right the data flip with it. Because the samples were produced by older parameters, learning from replay must be off-policy, which is why Q-learning fits.

::: {#prp-replay-variance .proposition name="Correlation inflates the variance of a minibatch"}

Let $Z_1,\dots,Z_m$ have the same variance $\sigma^2$ and pairwise correlation $\rho$, for instance the gradients of $m$ transitions. Then their mean has variance

$$
\operatorname{Var}\Bigl(\frac1m\sum_{j=1}^mZ_j\Bigr)=\frac{\sigma^2}{m}\bigl(1+(m-1)\rho\bigr).
$$

:::

::: {.proof}

1. The variance of a sum is the sum of all entries of the covariance matrix: $m$ diagonal terms $\sigma^2$ and $m(m-1)$ off-diagonal terms $\rho\sigma^2$.

2. So $\operatorname{Var}(\sum_jZ_j)=m\sigma^2\bigl(1+(m-1)\rho\bigr)$; divide by $m^2$.

:::

For independent samples ($\rho=0$) the variance is $\sigma^2/m$ and falls with the batch size. For $\rho>0$ it tends to $\sigma^2\rho$ as $m\to\infty$: a larger batch of consecutive, similar transitions does not help beyond a point. Sampling from a large memory brings $\rho$ close to $0$.

Replay deals with the correlation. The moving target remains: a gradient step changes $Q(\cdot;\theta)$, and with it the value $y$ that the step aimed at.

::: {#def-target-network .definition name="Target network"}

A *target network* is a lagging copy $Q(\cdot;\theta^-)$ of the trained network, used only inside the target:

$$
y=r+\gamma(1-d)\max_{a'}Q(s',a';\theta^-).
$$

A *hard update* sets $\theta^-\leftarrow\theta$ every $C$ steps. A *soft (Polyak) update* sets, after every step,

$$
\theta^-\leftarrow\rho\,\theta^-+(1-\rho)\,\theta,
$$

with $\rho\in(0,1)$ close to $1$.

:::

The soft update is an exponential moving average: after $k$ steps $\theta^-_k=\rho^k\theta^-_0+(1-\rho)\sum_{j=0}^{k-1}\rho^j\theta_{k-j}$, so the target follows the weights with a delay of about $1/(1-\rho)$ steps. The DQN of 2013 had no target network; later versions use the hard update.

```{=latex}
\begin{algorithm}
\caption{Deep Q-learning with replay and a target network}
\begin{algorithmic}
\INPUT Environment, $Q$, $\gamma$, $N$, $B$, $C$, $T$, $t_0$, $t_1$, $\epsilon_{\text{end}}$
\OUTPUT Parameters $\theta$
\STATE initialize $\theta$ at random; $\theta^-\gets\theta$; $D\gets$ empty
\STATE $s\gets$ reset the environment
\FOR{$t=1,\dots,T$}
    \STATE $\epsilon\gets\max(\epsilon_{\text{end}},\,1-(1-\epsilon_{\text{end}})\,t/t_1)$
    \STATE with probability $\epsilon$: $a\gets$ random action
    \STATE otherwise: $a\gets\operatorname{arg\,max}_{a'}Q(s,a';\theta)$
    \STATE take $a$; observe $r$, $s'$ and the two flags
    \STATE store $(s,a,r,s',d)$ in $D$, with $d=$ terminated
    \STATE $s\gets s'$
    \IF{terminated or truncated}
        \STATE $s\gets$ reset the environment
    \ENDIF
    \IF{$t\ge t_0$}
        \STATE sample $B$ transitions from $D$
        \STATE $y_j\gets r_j+\gamma(1-d_j)\max_{a'}Q(s_j',a';\theta^-)$
        \STATE step in $\theta$ on the mean of $(y_j-Q(s_j,a_j;\theta))^2$
    \ENDIF
    \IF{$t$ is a multiple of $C$}
        \STATE $\theta^-\gets\theta$
    \ENDIF
\ENDFOR
\RETURN $\theta$
\end{algorithmic}
\end{algorithm}
```

The targets $y_j$ are constants in the step. Here $N$ is the size of the memory, $t_0\ge B$ the number of warm-up steps before learning, and $\epsilon$ falls linearly from $1$ to $\epsilon_{\text{end}}$ by step $t_1$. In programs the square is often replaced by the Huber loss (quadratic up to an error of $1$, linear beyond) and the gradient norm is clipped; both limit the harm of one large error. @exm-deep-q-networks-run does one update by hand.

::: {#fig-deep-q-networks-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (e) at (0,0) {environment};
\node[hl box] (d) at (4.2,0) {replay\\memory $D$};
\node[box] (q) at (8.4,0) {Q-network\\$Q(\cdot;\theta)$};
\draw[map] (e) -- node[lab,above] {$(s,a,r,s')$} (d);
\draw[map] (d) -- node[lab,above] {minibatch} (q);
\draw[map] (q.south) -- ++(0,-1) -| node[lab,pos=0.25,below] {$\epsilon$-greedy action $a$} (e.south);
\end{tikzpicture}
\end{center}
```

The loop of deep Q-learning. The agent acts on the current network; the transitions go into the memory, and the network learns from random samples of the memory, not from the latest step.

:::

@exm-dqn-atari gives the network and settings of the Atari experiments.

For a small task such as CartPole, usual starting values are $\gamma=0.99$, Adam with step size $2.5\cdot10^{-4}$ to $10^{-3}$, $B=64$ to $128$, $N=10^4$ to $10^5$, $t_0=1000$, $C=500$, and $\epsilon$ down to $0.05$ over $10^4$ steps. Failure sign: the largest $Q$ grows far above the largest possible return (here $1/(1-\gamma)=100$). Then check the $d$ flag, that no gradient flows into $y$, and the shapes: $Q(s,a)$ of shape $(B,1)$ minus $y$ of shape $(B,)$ silently gives a $B\times B$ array.

Set the seeds of the environment, its action space, NumPy and PyTorch. Results still differ much between seeds. Compare methods by the mean and spread over at least $3$ to $5$ seeds, measuring the return without exploration noise.

The score of an episode is a noisy measure of progress, since small changes of the weights change which states are visited. A steadier one is the average, over a fixed set of states collected before training, of the largest predicted $Q$ value. Mnih et al. report that it rose smoothly and that the training did not diverge, although nothing guarantees convergence when Q-learning is combined with a nonlinear function approximator and off-policy data.

The target still has a flaw: it takes a maximum over estimates that contain errors.

::: {#prp-max-overestimation .proposition name="Maximizing noisy estimates overestimates"}

If $\hat Q(a)$ are random estimates of $Q(a)$, then $\mathbb{E}\max_a\hat Q(a)\ge\max_a\mathbb{E}\hat Q(a)$, and $\mathbb{E}\min_{i}\hat Q_i(a)\le\min_i\mathbb{E}\hat Q_i(a)$ for estimates $\hat Q_1,\hat Q_2$ of the same value.

:::

::: {.proof}

1. For each $a$, $\max_{a'}\hat Q(a')\ge\hat Q(a)$ pointwise; taking expectations, $\mathbb{E}\max_{a'}\hat Q(a')\ge\mathbb{E}\hat Q(a)$ for every $a$, hence for the maximizing $a$.

2. The second claim follows in the same way from $\min_i\hat Q_i\le\hat Q_j$ for each $j$. $\square$

:::

So a maximum over noisy values is biased upwards, even when each value is unbiased.

::: {#def-double-dqn .definition name="Double DQN"}

*Double DQN* lets the trained network choose the next action and the target network evaluate it:

$$
\begin{aligned}
a^\star&=\operatorname{arg\,max}_{a'}Q(s',a';\theta),\\
y&=r+\gamma(1-d)\,Q(s',a^\star;\theta^-).
\end{aligned}
$$

:::

Separating the choice from the evaluation reduces the overestimation (an observation from experiments, not proved here).

The target can also use more real reward. The *n-step target* takes $n$ observed rewards before it bootstraps:

$$
\begin{aligned}
y_t={}&\sum_{k=0}^{n-1}\gamma^kr_{t+k}\\
&{}+\gamma^n\max_{a'}Q(s_{t+n},a';\theta^-).
\end{aligned}
$$

If the episode ends before $n$ rewards are seen, the sum stops at the last one. After termination the last term is dropped. After a time limit it stays, taken at the last state with the matching power of $\gamma$. For $n>1$ the actions $a_{t+1},\dots,a_{t+n-1}$ come from the older policy that filled the memory, so with replay this target is biased. Programs keep $n$ small and accept that.

Uniform sampling treats all transitions as equally useful. *Prioritized replay* draws transition $i$ with probability $P(i)\propto(|\delta_i|+\kappa)^\alpha$, where $\delta_i$ is its last TD error $y-Q(s,a;\theta)$, computed again each time $i$ is drawn, and $\alpha,\beta,\kappa>0$ are constants. A new transition gets the largest priority in the memory. To correct for the non-uniform draw, its loss is weighted by $w_i=(N\,P(i))^{-\beta}$, divided by the largest weight in the batch.
