---
title: "Planning with Learned Dynamics"
sources: [res-cs285-projects-learned-dynamics]
requires: [ai/reinforcement-learning/soft-actor-critic]
status: draft
---

<!-- 2027-01-01: after the learned-dynamics homework (homework 4) of UC Berkeley CS285 (Fall 2023): the normalised change model, the ensemble, random shooting and CEM planning, the data loop and short model rollouts for SAC; in our own words. The handout is not in raw/. The error bound, its proof and the run are our own. -->
<!-- TODO: add sources for Chua et al. (2018, ensembles and planning), Janner et al. (2019, MBPO) and Sutton and Barto, chapter 8 (Dyna), which are not in raw/ or not checked. -->

With finitely many states, model-based RL counts transitions (@def-model-based-rl). With continuous states no state is seen twice, so there is nothing to count. How can the dynamics be learned, and how can they be used to act?

The idea is to fit a network to the observed transitions $(s,a,s')$ by regression, and then to try actions in the network instead of in the world. Say the model claims that the action $a$ moves a position by about $a$. To reach $1.5$ in two steps, try many pairs of actions in the model, and keep the one that ends best. Here the environment is deterministic, $s'=f(s,a)$.

::: {#fig-model-based-deep-rl-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (data) at (0,0) {buffer of\\transitions};
\node[box] (model) at (4.4,0) {ensemble of\\models};
\node[hl box] (plan) at (4.4,-2) {planner or\\policy};
\node[box] (env) at (0,-2) {environment};
\draw[map] (data) -- node[edge label] {fit} (model);
\draw[map] (model) -- node[edge label] {predict} (plan);
\draw[map] (plan) -- node[edge label] {action} (env);
\draw[map] (env) -- node[edge label] {$(s,a,s')$} (data);
\end{tikzpicture}
\end{center}
```

The loop of model-based deep RL: data train the models, the models are used to choose actions, and the actions produce new data.

:::

## The model

Over one short time step the state usually changes little, and its coordinates have very different scales. So the network predicts the change, normalised.

::: {#def-learned-dynamics .definition name="Learned dynamics model"}

Over the buffer, let $\mu_{\text{in}},\sigma_{\text{in}}$ be the mean and standard deviation of $(s,a)$ and $\mu_\Delta,\sigma_\Delta$ those of $s'-s$, coordinate by coordinate. With a small $\epsilon>0$ set

$$
\begin{aligned}
x&=\frac{(s,a)-\mu_{\text{in}}}{\sigma_{\text{in}}+\epsilon},\\
z&=\frac{s'-s-\mu_\Delta}{\sigma_\Delta+\epsilon}.
\end{aligned}
$$

A network $f_\theta$ is trained to minimise the mean of $\|f_\theta(x)-z\|^2$. It predicts the next state as

$$
\hat s'=s+\mu_\Delta+(\sigma_\Delta+\epsilon)\odot f_\theta(x).
$$

:::

One network can be badly wrong where there are few data, and a planner will find exactly those places if the error looks profitable.

::: {#def-dynamics-ensemble .definition name="Dynamics ensemble"}

A *dynamics ensemble* is $E$ such networks, each with its own initialisation and its own random batches. The reward function $r(s,a,s')$ is assumed known. The *value* of an action sequence from $s$ is the mean over the members of the summed reward along that member's own predicted rollout.

:::

Where the members disagree, the data are probably too few. This is a useful heuristic, not a guarantee.

A rollout feeds each prediction back into the model, so errors add up.

::: {#prp-model-error-growth .proposition name="Growth of the model error"}

Fix a sequence of actions. Suppose $\|f(s,a)-\hat f(s,a)\|\le\varepsilon$ for all $s,a$, and $f$ is $L$-Lipschitz in $s$. Then after $h$ steps from the same start, the states of $f$ and of $\hat f$ differ by at most

$$
\varepsilon\,\bigl(1+L+\dots+L^{h-1}\bigr).
$$

:::

::: {.proof}

1. Let $e_h=\|s_h-\hat s_h\|$. Then $e_0=0$.

2. Add and subtract $f(\hat s_h,a_h)$:
$$
\begin{aligned}
e_{h+1}&=\|f(s_h,a_h)-\hat f(\hat s_h,a_h)\|\\
&\le\|f(s_h,a_h)-f(\hat s_h,a_h)\|\\
&\quad+\|f(\hat s_h,a_h)-\hat f(\hat s_h,a_h)\|\\
&\le L\,e_h+\varepsilon.
\end{aligned}
$$

3. Induction on $h$ gives the bound. $\square$

:::

For $L>1$ the bound grows exponentially in $h$. So a model is trusted only for a few steps. The bound also assumes a small error everywhere, which a learned model does not have far from its data.

## Planning

::: {#def-mpc .definition name="Model predictive control"}

*Model predictive control* (MPC) chooses, in the current state, actions $a_1,\dots,a_H$ that maximise the predicted reward over the *horizon* $H$. It executes only $a_1$, observes the true next state and plans again.

:::

Planning again corrects the errors of the model before they add up.

::: {#def-random-shooting .definition name="Random shooting"}

*Random shooting* draws $K$ action sequences uniformly from the allowed box of actions, computes their values and takes the best one.

:::

Random sequences rarely come close to the best when $H$ or the action dimension is large. The next method draws again, near the good ones.

::: {#def-cem-mpc .definition name="Cross-entropy method for MPC"}

The *cross-entropy method* (CEM) repeats $M$ times: draw $K$ sequences, keep the $J$ best (the *elites*), and fit a normal distribution to them, coordinate by coordinate, from which the next $K$ are drawn. The new mean is $\alpha$ times the elite mean plus $1-\alpha$ times the old mean, and likewise for the standard deviation. In the first round there is no old value: the elite mean and standard deviation are used as they are. The action executed is the first one of the final mean.

:::

```{=latex}
\begin{algorithm}
\caption{CEM planning for one step}
\begin{algorithmic}
\INPUT state $s$, ensemble, $r$, $H,K,J,M,\alpha$
\FOR{$m=1$ \textbf{to} $M$}
    \IF{$m=1$}
        \STATE draw $A^1,\dots,A^K$ uniformly in the box
    \ELSE
        \STATE draw $A^k\sim N(\mu,\operatorname{diag}(\sigma^2))$; clip to box
    \ENDIF
    \STATE compute the value of every $A^k$ from $s$
    \STATE $E\gets$ the $J$ best (ties: smaller index)
    \IF{$m=1$}
        \STATE $\mu,\sigma\gets$ mean, std of $E$
    \ELSE
        \STATE $\mu\gets\alpha\,\text{mean}(E)+(1-\alpha)\mu$
        \STATE $\sigma\gets\alpha\,\text{std}(E)+(1-\alpha)\sigma$
    \ENDIF
\ENDFOR
\RETURN the first action of $\mu$
\end{algorithmic}
\end{algorithm}
```

Each $A^k$ is a sequence of $H$ actions, and std divides by $J$. With $\alpha=1$, if all elites agree in a coordinate, its $\sigma$ is $0$ and the search no longer moves there. @exm-model-based-deep-rl-cem does two rounds by hand.

## Collecting the data

A model is accurate only where there are data, and the planner soon visits other places. So data and model are improved in turns.

::: {#def-model-based-loop .definition name="Model-based loop with planning"}

1. Collect transitions with random actions.
2. Repeat: recompute $\mu$ and $\sigma$ of @def-learned-dynamics, train each member of the ensemble, act in the environment with MPC, and add the new transitions to the buffer.

:::

## Short rollouts for a model-free learner

Planning at every step is slow. Instead the model can produce extra training data for a model-free method, the idea known as *Dyna*. Here the learner is SAC (@def-sac).

::: {#def-mbpo .definition name="Model-based policy optimisation"}

*Model-based policy optimisation* (MBPO) starts short model rollouts from states that really occurred. It adds their transitions to the replay buffer of SAC.

:::

```{=latex}
\begin{algorithm}
\caption{MBPO}
\begin{algorithmic}
\INPUT environment, $r$, rollout length $k$
\REPEAT
    \STATE act with the SAC policy
    \STATE store the real data in $D$ and in the buffer
    \STATE train the ensemble on $D$
    \STATE $s\gets$ a random state of $D$
    \FOR{$i=1$ \textbf{to} $k$}
        \STATE draw $a\sim\pi_\theta(\cdot\mid s)$
        \STATE $s'\gets$ mean of the members' predictions
        \STATE add $(s,a,r(s,a,s'),s')$ to the buffer
        \STATE $s\gets s'$
        \STATE if $s$ is terminal: leave the loop
    \ENDFOR
    \STATE do SAC updates from the buffer
\UNTIL{the step budget is used up}
\end{algorithmic}
\end{algorithm}
```

The terminal flag of a model transition comes from the task's termination rule. The numbers of real steps, rollouts and SAC updates in one round are settings; usually many rollouts are started. Another choice for $s'$ is the prediction of one member picked at random. With $k=0$ this is plain SAC. With $k=1$ each rollout is one imagined step from a real state, as in Dyna. A long rollout gives more data, but by @prp-model-error-growth it may drift far from the truth.
