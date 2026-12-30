<!-- Added 2026-12-30 from Stanford CS234 (Winter 2026) Assignment 2, problem 2 (sections 2.1, 2.4 and the writeup questions a to c) and problem 3. Point values dropped. No solutions: the course does not allow solutions to be published. -->

::: {.problem #prob-cs234hw-2-q2 origin="external" source="cs234hw-2-q2"}
REINFORCE is a Monte Carlo policy gradient algorithm, so we will be using the sampled returns $G_t$ as unbiased estimates of $Q^{\pi_\theta}(s,a)$. The REINFORCE estimator can be expressed as the gradient of the following objective function:
$$
J(\theta)=\frac1{\sum T_i}\sum_{i=1}^{|D|}\sum_{t=1}^{T_i}\log\bigl(\pi_\theta(a_t^i|s_t^i)\bigr)G_t^i
$$
where $D$ is the set of all trajectories collected by policy $\pi_\theta$, and $\tau^i=(s_0^i,a_0^i,r_0^i,s_1^i,\ldots,s_{T_i}^i,a_{T_i}^i,r_{T_i}^i)$ is trajectory $i$.

Consider the following ratio $z_\theta$, which measures the probability ratio between a current policy $\pi_\theta$ (the "actor") and an old policy $\pi_{\theta_{\text{old}}}$:
$$
z_\theta(s_t^i,a_t^i)=\frac{\pi_\theta(a_t^i\mid s_t^i)}{\pi_{\theta_{\text{old}}}(a_t^i\mid s_t^i)}
$$
To do so, we introduce the clipped PPO loss function, shown below, where $\text{clip}(x,a,b)$ outputs $x$ if $a\le x\le b$, $a$ if $x<a$, and $b$ if $x>b$:
$$
\begin{aligned}
J_{\text{clip}}(\theta)=\frac1{\sum T_i}\sum_{i=1}^{|D|}\sum_{t=1}^{T_i}\min\bigl(&z_\theta(s_t^i,a_t^i)\hat A_t^i,\\
&\text{clip}(z_\theta(s_t^i,a_t^i),1-\epsilon,1+\epsilon)\hat A_t^i\bigr)
\end{aligned}
$$
where $\hat A_t^i=G_t^i-V_\phi(s_t^i)$. Note that in this context, we will refer to $V_\phi(s_t^i)$ as a "critic"; we will train this like the baseline network described above.

To train the policy, we collect data in the environment using $\pi_{\theta_{\text{old}}}$ and apply gradient ascent on $J_{\text{clip}}(\theta)$ for each update. After every $K$ updates to parameters $[\pi,\phi]$, we update the old policy $\pi_{\theta_{\text{old}}}$ to equal $\pi_\theta$.

(b) Consider the cases where the gradient of the clipped PPO loss function equals $0$. Express these cases mathematically and explain why PPO behaves in this manner.

(c) Notice that the method which samples actions from the policy also returns the log-probability with which the sampled action was taken. Why does REINFORCE not need to cache this information while PPO does? Suppose this log-probability information had not been collected during the rollout. How would that affect the implementation (that is, change the code you would write) of the PPO update?

*Note (these notes):* Only the written parts of this handout problem are given here, with the definitions they use; its programming parts are left out (SPEC §17.13.1, item 4), and part (a), on computing the returns in linear time, because the notes themselves treat it.
:::

::: {.problem #prob-cs234hw-2-q3 origin="external" source="cs234hw-2-q3"}
Suppose we have a single MDP and two policies for that MDP, $\pi$ and $\pi'$. Naturally, we are often interested in the performance of policies obtained in the MDP, quantified by $V^\pi$ and $V^{\pi'}$, respectively. If the reward function and transition dynamics of the underlying MDP are known to us, we can use standard methods for policy evaluation. There are many scenarios, however, where the underlying MDP model is not known and we must try to infer something about the performance of policy $\pi'$ solely based on data obtained through executing policy $\pi$ within the environment. In this problem, we will explore a classic result for quantifying the gap in performance between two policies that only requires access to data sampled from one of the policies.

Consider an infinite-horizon MDP $\mathcal M=\langle\mathcal S,\mathcal A,\mathcal R,\mathcal P,\gamma\rangle$ and stochastic policies of the form $\pi:\mathcal S\to\Delta(\mathcal A)$ (for a finite set $\mathcal X$, $\Delta(\mathcal X)$ refers to the set of categorical distributions with support on $\mathcal X$ or, equivalently, the $\Delta^{|\mathcal X|-1}$ probability simplex). Specifically, $\pi(a|s)$ refers to the probability of taking action $a$ in state $s$, and $\sum_a\pi(a|s)=1$, $\forall s$. For simplicity, we'll assume that this decision process has a single, fixed starting state $s_0\in\mathcal S$.

(a) Consider a fixed stochastic policy and imagine running several rollouts of this policy within the environment. Naturally, depending on the stochasticity of the MDP $\mathcal M$ and the policy itself, some trajectories are more likely than others. Write down an expression for $\rho^\pi(\tau)$, the probability of sampling a trajectory $\tau=(s_0,a_0,s_1,a_1,\ldots)$ from running $\pi$ in $\mathcal M$. To put this distribution in context, recall that $V^\pi(s_0)=\mathbb E_{\tau\sim\rho^\pi}\bigl[\sum_{t=0}^\infty\gamma^t\mathcal R(s_t,a_t)\mid s_0\bigr]$.

(b) Let $p^\pi(s_t=s)$ be the probability of being in state $s$ at timestep $t$ while following policy $\pi$. Write an expression for $p^\pi(s_t=s)$ using $\rho^\pi$.

(c) Just as $\rho^\pi$ captures the distribution over trajectories induced by $\pi$, we can also examine the distribution over states induced by $\pi$. In particular, define the *discounted, stationary state distribution* of a policy $\pi$ as
$$
d^\pi(s)=(1-\gamma)\sum_{t=0}^\infty\gamma^tp^\pi(s_t=s),
$$
where $p^\pi(s_t=s)$ denotes the probability of being in state $s$ at timestep $t$ while following policy $\pi$; your answer to the previous part should help you reason about how you might compute this value.

The value function of a policy $\pi$ can be expressed using this distribution $d^\pi(s,a)=d^\pi(s)\pi(a\mid s)$ over states and actions, which will shortly be quite useful.

Consider an arbitrary function $f:\mathcal S\times\mathcal A\to\mathbb R$. Prove the following identity:
$$
\mathbb E_{\tau\sim\rho^\pi}\Bigl[\sum_{t=0}^\infty\gamma^tf(s_t,a_t)\Bigr]=\frac1{(1-\gamma)}\mathbb E_{s\sim d^\pi}\bigl[\mathbb E_{a\sim\pi(s)}[f(s,a)]\bigr].
$$
*Hint: You may find it helpful to first consider how things work out if $f(s,a)=1$ for a particular state and action tuple $(s,a)$, and $f=0$ anywhere else. This would represent the discounted expected state-and-action visitation count under a policy $\pi$.*

(d) For any policy $\pi$, we define the following function
$$
A^\pi(s,a)=Q^\pi(s,a)-V^\pi(s).
$$
$A^\pi(s,a)$ is known as the advantage function and shows up in a lot of policy gradient based RL algorithms, which we shall see later in the class. Intuitively, it is the additional benefit one gets from first following action $a$ and then following $\pi$, instead of always following $\pi$. Prove that the following statement holds for all policies $\pi,\pi'$:
$$
V^\pi(s_0)-V^{\pi'}(s_0)=\frac1{(1-\gamma)}\mathbb E_{s\sim d^\pi}\Bigl[\mathbb E_{a\sim\pi(s)}\bigl[A^{\pi'}(s,a)\bigr]\Bigr].
$$
*Hint 1: Try adding and subtracting a term that will let you bring $A^{\pi'}(s,a)$ into the equation. What happens when adding and subtracting $\sum_{t=0}^\infty\gamma^{t+1}V^{\pi'}(s_{t+1})$ on the LHS?*

*Hint 2: Recall the tower property of expectation which says that $\mathbb E[X]=\mathbb E[\mathbb E[X\mid Y]]$.*

*Hint 3: It may be useful to define $\tau_t=(s_0,a_0,s_1,a_1,..,s_t,a_t)$ as the partial trajectory until timestep $t$.*

*Hint 4: Result from (c) may be useful.*

After proving this result, you might already begin to appreciate why this represents a useful theoretical contribution. We are often interested in being able to control the gap between two value functions and this result provides a new mechanism for doing exactly that, when the value functions in question belong to two particular policies of the MDP.

Additionally, to see how this result is of practical importance as well, suppose the data-generating policy in the above identity $\pi$ is some current policy we have in hand and $\pi'$ represents some next policy we would like to optimize for; concretely, this scenario happens quite often when $\pi$ is a neural network and $\pi'$ denotes the same network with updated parameters. As is often the case with function approximation, there are sources of instability and, sometimes, even small parameter updates can lead to drastic changes in policy performance, potentially degrading (instead of improving) the performance of the current policy $\pi$. These realities of deep learning motivate a desire to occasionally be conservative in our updates and attempt to reach a new policy $\pi'$ that provides only a modest improvement over $\pi$. Practical approaches can leverage the above identity to strike the right balance between making progress and maintaining stability.
:::
