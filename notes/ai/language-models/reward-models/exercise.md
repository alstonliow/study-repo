<!-- Added 2026-12-30 from Stanford CS234 (Winter 2026) Assignment 3, problem 2 (the introduction and the questions a, b and f). Point values dropped. No solution: the course does not allow solutions to be published. -->

::: {.problem #prob-cs234hw-3-q2 origin="external" source="cs234hw-3-q2"}
In this section, we will see how we can use human preferences on two roll-outs to learn a reward function. We will follow the framework proposed by Christiano et al. A reward function $r:\mathcal O\times\mathcal A\to\mathbb R$ defines a preference relation $\succ$ if for all trajectories $\sigma^i=(o_t^i,a_t^i)_{t=0,\ldots,T}$ we have that
$$
\bigl((o_0^1,a_0^1),\ldots,(o_T^1,a_T^1)\bigr)\succ\bigl((o_0^2,a_0^2),\ldots,(o_T^2,a_T^2)\bigr)
$$
whenever
$$
r(o_0^1,a_0^1)+\cdots+r(o_T^1,a_T^1)>r(o_0^2,a_0^2)+\cdots+r(o_T^2,a_T^2).
$$
Following the Bradley-Terry preference model, we can calculate the probability of one trajectory $\sigma^1$ being preferred over $\sigma^2$ as follows:
$$
\hat P\bigl[\sigma^1\succ\sigma^2\bigr]=\frac{\exp\sum\hat r(o_t^1,a_t^1)}{\exp\sum\hat r(o_t^1,a_t^1)+\exp\sum\hat r(o_t^2,a_t^2)},
$$
where $\hat r$ is an estimate of the reward for a state-action pair. This is similar to a classification problem, and we can fit a function approximator to $\hat r$ by minimizing the cross-entropy loss between the values predicted with the above formula and ground truth human preference labels $\mu$.
$$
\begin{aligned}
L(\hat r)=-\sum_{(\sigma^1,\sigma^2,\mu)\in\mathcal D}\Bigl(&\mu\log\hat P\bigl[\sigma^1\succ\sigma^2\bigr]\\
&{}+(1-\mu)\log\bigl(1-\hat P\bigl[\sigma^1\succ\sigma^2\bigr]\bigr)\Bigr).
\end{aligned}
$$
Once we have learned the reward function, we can apply any policy optimization algorithm (such as PPO) to maximize the returns of a model under it.

We parameterize $\hat r(o,a)$ with a neural network $\theta$, i.e. $\hat r_\theta(o,a)$. Now we want to derive $\nabla_\theta L(\hat r)$, the gradient of the loss w.r.t. $\theta$.

(a) First write $\nabla_\theta\log\hat P[\sigma^1\succ\sigma^2]$ as a function of $\nabla_\theta\hat r_\theta(o_i^j,a_i^j)$ where $i=0,\ldots,T$ and $j=1,2$. You may find it useful to rewrite $\hat P$ as $\sigma(z_\theta)$ where $\sigma$ is sigmoid and $z_\theta$ is some function of $\theta$.

(b) Then write $\nabla_\theta L(\hat r)$ as a function of $\nabla_\theta\hat r_\theta(o_i^j,a_i^j)$ where $i=0,\ldots,T$ and $j=1,2$.

(f) Given enough preference pairs sampled under the Bradley-Terry model, can we recover the original reward function they were derived from?

*Note (these notes):* Only the written parts of this handout problem are given here; its programming parts are left out (SPEC §17.13.1, item 4).
:::
