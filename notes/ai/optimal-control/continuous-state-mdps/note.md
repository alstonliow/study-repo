---
title: "Continuous State MDPs and Fitted Value Iteration"
sources: [cs229-19]
requires: [ai/reinforcement-learning/function-approximation]
aliases: [ai/reinforcement-learning/continuous-state-mdps]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-21 from Stanford CS229 lecture notes (version of 23 August 2026), Chapter 19.3-19.4 (learning a model, simulators, discretization and the curse of dimensionality, value function approximation, fitted value iteration), in our own wording. The cell count example is our own. -->
<!-- 2026-12-30: remarks turned into prose; terminal states, the normal equations of the fit and a limit on the rounds added (our own). -->

A car, a helicopter or an inverted pendulum has a state made of real numbers (positions, angles, velocities). Value iteration (@def-value-iteration) needs a table with one entry per state, but these states cannot be listed. How can the values still be computed?

Two answers follow: cut the state space into cells, or approximate $V$ by a function with a few parameters.

::: {#def-discretization .definition name="Discretization"}

To *discretize* a continuous state space $S\subseteq\mathbb{R}^d$, cover it by a grid of cells, treat each cell as one state of a finite MDP (estimating its transition probabilities and rewards by running the system from points in the cell), solve that MDP by value or policy iteration, and act in a continuous state $s$ by the policy of the cell that contains $s$.

:::

Discretization makes the value function constant on each cell. This is crude unless the cells are small, and the number of cells grows exponentially with the dimension: $k$ cells per coordinate give $k^d$ states. This is the *curse of dimensionality*.

With $k=100$, a $2$-dimensional state needs $10^4$ cells, but the $12$-dimensional state of a helicopter (position, orientation and their velocities) would need $10^{24}$. Discretization works well for $d\le2$ or $3$, and with care up to about $6$.

::: {#def-mdp-simulator .definition name="Simulator, learned model"}

A *model* or *simulator* of an MDP is a procedure that takes a state $s_t$ and an action $a_t$ and returns a next state $s_{t+1}$ drawn from (an approximation of) the true transition distribution $T(s_t,a_t,\cdot)$. It may come from physics, from off-the-shelf simulation software, or be *learned* from logged trajectories: for example, fit a linear model

$$
s_{t+1}=As_t+Ba_t+\varepsilon_t
$$

by choosing $A,B$ to minimize $\sum_t\lVert s_{t+1}-(As_t+Ba_t)\rVert^2$ over the recorded transitions (least squares, @sec-ai-linear-models-linear-regression), and model $\varepsilon_t$ as Gaussian noise with the covariance of the residuals. Setting $\varepsilon_t=0$ gives a *deterministic* model. Non-linear features $\phi(s_t,a_t)$ can replace $(s_t,a_t)$.

:::

The second answer keeps value iteration but changes where it works. Each round computes the Bellman update only at a few sampled states. A regression then spreads these new values to all other states.

::: {#def-fitted-value-iteration .definition name="Fitted value iteration"}

Choose a feature map $\phi(s)$ and approximate $V(s)\approx\boldsymbol\theta^{\mathsf T}\phi(s)$. Sample states $s^{(1)},\dots,s^{(m)}$, set $\boldsymbol\theta=\mathbf{0}$, and repeat:

1. For each $i$ and each action $a$, draw $k$ next states $s'_1,\dots,s'_k$ from the simulator at $(s^{(i)},a)$ and estimate
   $$
   \begin{aligned}
   q(a)=\frac1k\sum_{l=1}^k\Bigl[&\text{Reward}(s^{(i)},a,s'_l)\\
   &{}+\gamma\,\boldsymbol\theta^{\mathsf T}\phi(s'_l)\Bigr],
   \end{aligned}
   $$
   where $\boldsymbol\theta^{\mathsf T}\phi(s'_l)$ is replaced by $0$ if $s'_l$ is a terminal state (no reward follows it).
2. Set the targets $y^{(i)}=\max_aq(a)$, an estimate of the value-iteration update at $s^{(i)}$.
3. Fit $\boldsymbol\theta$ to the targets by least squares, that is, minimize $\sum_i\bigl(\boldsymbol\theta^{\mathsf T}\phi(s^{(i)})-y^{(i)}\bigr)^2$. Any other regression method works too.

For least squares, let the rows of $\Phi$ be $\phi(s^{(i)})^{\mathsf T}$. If its columns are linearly independent, then $\boldsymbol\theta=(\Phi^{\mathsf T}\Phi)^{-1}\Phi^{\mathsf T}\mathbf y$.

Act with the greedy policy: take the action with the largest $q(a)$, computed as in step 1 at the current state.

:::

```{=latex}
\begin{algorithm}
\caption{Fitted value iteration}
\begin{algorithmic}
\INPUT States $s^{(i)}$, simulator, $\phi$, $k$, tolerance, $R$
\STATE $\boldsymbol\theta\gets\mathbf{0}$
\REPEAT
    \FOR{$i=1,\dots,m$}
        \FOR{each action $a$}
            \STATE draw $s'_1,\dots,s'_k$ from $(s^{(i)},a)$
            \STATE $v_l\gets\boldsymbol\theta^{\mathsf T}\phi(s'_l)$, or $0$ if $s'_l$ is terminal
            \STATE $q(a)\gets\frac1k\sum_l\bigl[\text{Reward}(s^{(i)},a,s'_l)+\gamma v_l\bigr]$
        \ENDFOR
        \STATE $y^{(i)}\gets\max_aq(a)$
    \ENDFOR
    \STATE $\boldsymbol\theta\gets$ least-squares fit of $y^{(i)}$ on $\phi(s^{(i)})$
\UNTIL{$\boldsymbol\theta$ moved less than the tolerance, or $R$ rounds}
\RETURN $\boldsymbol\theta$
\end{algorithmic}
\end{algorithm}
```

With a deterministic simulator all $k$ samples are equal, so $k=1$ is enough. @exm-continuous-state-mdps-run does three rounds by hand.

Why the limit $R$ on the rounds? Exact value iteration converges because its update is a contraction (@thm-value-iteration). The update followed by a regression step need not be one. So fitted value iteration has no general convergence guarantee, although it often works well in practice.

Q-learning with function approximation (@def-q-function-approximation) is the model-free relative: it replaces the simulator by observed transitions.
