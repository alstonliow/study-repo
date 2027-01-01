---
title: "Nonlinear Control: Linearization and Differential Dynamic Programming"
sources: [cs229-20]
requires: [ai/optimal-control/linear-quadratic-regulation]
aliases: [ai/reinforcement-learning/differential-dynamic-programming]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-21 from Stanford CS229 lecture notes (version of 23 August 2026), Chapter 20.3 (linearization of dynamics around a point and along a trajectory, differential dynamic programming), in our own wording. The time-varying LQR proposition and the pendulum-style example are our own; proof written out in steps. -->
<!-- 2027-01-01: the backward pass with linear and mixed terms, the step-size search and the run are our own derivation and numbers. -->

Real dynamics are rarely linear. How can LQR still be used? Near a trajectory, the dynamics are close to their first-order Taylor approximation and the cost to a quadratic. So one solves this local problem for a correction of the actions, applies it, and repeats around the new trajectory.

::: {#def-linearized-dynamics .definition name="Linearized dynamics"}

Let $s_{t+1}=f(s_t,a_t)$ with $f$ differentiable. Around a reference state and action $(\bar s,\bar a)$,

$$
s_{t+1}\approx f(\bar s,\bar a)+\nabla_sf(\bar s,\bar a)\,(s_t-\bar s)+\nabla_af(\bar s,\bar a)\,(a_t-\bar a),
$$

where $\nabla_sf$ and $\nabla_af$ are the Jacobian matrices (@def-jacobian). Along a reference *trajectory* $(\bar s_t,\bar a_t)_{t=0}^{T}$ with $\bar s_{t+1}=f(\bar s_t,\bar a_t)$, the deviations $\delta s_t=s_t-\bar s_t$ and $\delta a_t=a_t-\bar a_t$ approximately satisfy the time-varying linear dynamics

$$
\delta s_{t+1}=A_t\,\delta s_t+B_t\,\delta a_t,\qquad A_t=\nabla_sf(\bar s_t,\bar a_t),\quad B_t=\nabla_af(\bar s_t,\bar a_t).
$$

:::

::: {#exm-linearized-pendulum .example name="Linearizing a swinging system"}

Let $s_{t+1}=s_t+0.1\sin s_t+a_t$ (one-dimensional, a crude pendulum-like system). Around $\bar s=0$ the linearization is $s_{t+1}\approx1.1\,s_t+a_t$: an unstable linear system that LQR can stabilize. Around $\bar s=\pi$ it is $s_{t+1}\approx\pi+0.9\,(s_t-\pi)+a_t$, stable on its own. The same non-linear system gives very different local models, so a controller designed at one point is trustworthy only near it.

:::

::: {#prp-time-varying-lqr .proposition name="Time-varying LQR"}

If the matrices of @def-lqr depend on time, $s_{t+1}=A_ts_t+B_ta_t+w_t$ with stage costs $s_t^{\mathsf T}U_ts_t+a_t^{\mathsf T}W_ta_t$, then the recursion of @thm-lqr-riccati with $A,B,U,W$ replaced by $A_t,B_t,U_t,W_t$ (using $P_{t+1}$ at step $t$) gives the optimal cost-to-go and the optimal policy $a_t^\star=-K_ts_t$.

:::

::: {.proof}

1. The proof of @thm-lqr-riccati treats each step $t$ separately: it uses only the dynamics and cost at step $t$ and the form of $J_{t+1}$.

2. Repeating its steps 2–6 with $A_t,B_t,U_t,W_t$ in place of $A,B,U,W$ gives the claim.

:::

A Taylor expansion of a general cost $c(s,a)$ also has linear terms, and may have terms that mix $\delta s$ and $\delta a$, which @prp-time-varying-lqr does not have. The same backward induction handles them.

## The backward pass

Let $c(s,a)$ be the stage cost and $c_T(s)$ the final cost. Suppose the best cost from the next state, up to a constant, is modelled by $v^{\mathsf T}\delta s'+\frac12\delta s'^{\mathsf T}V\delta s'$. At the end, $v=\nabla c_T(\bar s_T)$ and $V=\nabla^2c_T(\bar s_T)$.

Insert $\delta s'=A_t\delta s+B_t\delta a$ and add the expansion of the stage cost. Up to a constant, the cost from time $t$ is

$$
\begin{aligned}
&q_a^{\mathsf T}\delta a+q_s^{\mathsf T}\delta s+\tfrac12\delta a^{\mathsf T}Q_{aa}\delta a\\
&\quad+\delta a^{\mathsf T}Q_{as}\delta s+\tfrac12\delta s^{\mathsf T}Q_{ss}\delta s,
\end{aligned}
$$

where, with the derivatives of $c$ taken at $(\bar s_t,\bar a_t)$,

$$
\begin{aligned}
q_s&=c_s+A_t^{\mathsf T}v,\qquad q_a=c_a+B_t^{\mathsf T}v,\\
Q_{ss}&=c_{ss}+A_t^{\mathsf T}VA_t,\\
Q_{aa}&=c_{aa}+B_t^{\mathsf T}VB_t,\\
Q_{as}&=c_{as}+B_t^{\mathsf T}VA_t.
\end{aligned}
$$

Let $Q_{aa}$ be positive definite. Setting the gradient in $\delta a$ to zero gives

$$
\begin{aligned}
\delta a&=-k_t-K_t\,\delta s,\\
k_t&=Q_{aa}^{-1}q_a,\qquad K_t=Q_{aa}^{-1}Q_{as}.
\end{aligned}
$$

Substituting this $\delta a$ back gives the model one step earlier, as in the completion of the square of @thm-lqr-riccati:

$$
v\gets q_s-Q_{as}^{\mathsf T}k_t,\qquad V\gets Q_{ss}-Q_{as}^{\mathsf T}K_t.
$$

Here $V$ is the Hessian of the cost-to-go: for the costs of @def-lqr it equals $2P_t$.

::: {#def-ddp .definition name="Differential dynamic programming"}

*Differential dynamic programming* (DDP) improves a control sequence for non-linear dynamics $f$ and a smooth cost by repeating:

1. Roll out the nominal actions $\bar a_t$ from $s_0$, which gives the states $\bar s_t$.
2. Linearize the dynamics (@def-linearized-dynamics) and expand the cost to second order along this trajectory.
3. Run the backward pass above, from $t=T-1$ down to $0$, for the offsets $k_t$ and gains $K_t$.
4. Run $a_t=\bar a_t-\beta k_t-K_t(s_t-\bar s_t)$ on the true dynamics $f$, with a step size $\beta\le1$. The result is the new nominal trajectory.

:::

This version keeps only first derivatives of $f$ and is usually called *iterative LQR* (iLQR); DDP proper adds second derivatives of $f$ to the $Q$ matrices.

```{=latex}
\begin{algorithm}
\caption{Iterative LQR}
\begin{algorithmic}
\INPUT $f,c,c_T$, $s_0$, actions $\bar a_{0:T-1}$, tolerance
\STATE roll out $\bar s_{0:T}$ from $s_0$; $J\gets$ its cost
\REPEAT
    \STATE $v\gets\nabla c_T(\bar s_T)$; $V\gets\nabla^2c_T(\bar s_T)$
    \FOR{$t=T-1$ \textbf{down to} $0$}
        \STATE $A\gets\nabla_sf$, $B\gets\nabla_af$ at $(\bar s_t,\bar a_t)$
        \STATE form $q_s,q_a,Q_{ss},Q_{aa},Q_{as}$
        \STATE $k_t\gets Q_{aa}^{-1}q_a$; $K_t\gets Q_{aa}^{-1}Q_{as}$
        \STATE $v\gets q_s-Q_{as}^{\mathsf T}k_t$; $V\gets Q_{ss}-Q_{as}^{\mathsf T}K_t$
    \ENDFOR
    \STATE $\beta\gets1$
    \REPEAT
        \STATE $s_0'\gets s_0$
        \FOR{$t=0$ \textbf{to} $T-1$}
            \STATE $a_t'\gets\bar a_t-\beta k_t-K_t(s_t'-\bar s_t)$
            \STATE $s_{t+1}'\gets f(s_t',a_t')$
        \ENDFOR
        \STATE $J'\gets$ cost of $(s',a')$; $\beta\gets\beta/2$
    \UNTIL{$J'<J$ or $\beta<10^{-6}$}
    \IF{$J'<J$}
        \STATE $\bar s,\bar a,J\gets s',a',J'$
    \ENDIF
\UNTIL{$\max_t\lVert k_t\rVert<$ tol or no $\beta$ worked}
\RETURN $\bar a_t$, $\bar s_t$, $K_t$
\end{algorithmic}
\end{algorithm}
```

The returned policy is $a_t=\bar a_t-K_t(s_t-\bar s_t)$. If some $Q_{aa}$ is not positive definite, replace it by $Q_{aa}+\mu I$ with $\mu>0$ large enough.

Each iteration is cheap and exact for its local model, and close to a good trajectory the method converges quickly (it is closely related to Newton's method on the sequence of actions). Far from one, the linearization can mislead, which is why $\beta$ is halved until the true cost falls. Three iterations on the system of @exm-linearized-pendulum are in @exm-differential-dynamic-programming-ilqr.
