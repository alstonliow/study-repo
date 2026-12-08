<!-- Added 2026-12-08 from UC Berkeley CS285 (Fall 2023) Homework 5, section 1 (Analysis), stated as one problem. The coding sections are not included. -->

::: {.problem #prob-cs285hw-5-q1 origin="external" source="cs285hw-5-q1"}
In this question, we will analyze how reward bonuses can be used to manage distribution shift in offline RL. We consider an MDP $M=(\mathcal{S},\mathcal{A},r,p)$ with offline data $\mathcal{D}$ collected by a policy $\pi_\beta$. We denote by $p_\pi$ the distribution over states induced by $\pi$.

As a motivating example, consider the soft actor-critic (SAC) algorithm discussed in HW 3. When updating, SAC adds an adjustment of $b(\mathbf s,\mathbf a)=-\log\pi(\mathbf a\mid\mathbf s)$ to the target values $\mathbb{E}_{\pi(\mathbf a\mid\mathbf s)}[Q(\mathbf s,\mathbf a)+b(\mathbf s,\mathbf a)]$ to enforce a maximum entropy regularizer on the policy. Alternatively, we could impose a similar form of entropy regularization by adding the bonus directly to the reward. In expectation, we would optimize
$$
\mathbb{E}_{\mathbf s,\mathbf a\sim p_\pi}[r(\mathbf s,\mathbf a)+\lambda b(\mathbf s,\mathbf a)]=\tfrac1HJ(\pi)-\lambda\,\mathbb{E}_{\mathbf s\sim p_\pi}\mathbb{E}_{\pi(\mathbf a\mid\mathbf s)}\log\pi(\mathbf a\mid\mathbf s)=\tfrac1HJ(\pi)+\lambda\,\mathbb{E}_{\mathbf s\sim p_\pi}\mathcal{H}[\pi(\mathbf a\mid\mathbf s)].
$$
Thus, entropy regularization can also be implemented by adding the bonus $b(\mathbf s,\mathbf a)$ to rewards. In the following parts, you will show how a similar reward bonus can be used to constrain distribution shift in offline RL.

We wish to learn a $Q$ function and policy $\pi$ from the offline data $\mathcal{D}$ under some constraint $D(\pi,\pi_\beta)\le\varepsilon$ with the following update:
$$
Q(\mathbf s,\mathbf a)\leftarrow r(\mathbf s,\mathbf a)+\mathbb{E}_{\mathbf a'\sim\pi}[Q(\mathbf s',\mathbf a')]\quad\text{where}\quad\pi=\arg\max_\pi\mathbb{E}_{\mathbf s,\mathbf a\sim p_\pi}[Q(\mathbf s,\mathbf a)]\ \text{ s.t. }D(\pi,\pi_\beta)\le\varepsilon.
$$
Directly enforcing the constraint is challenging with the environment rewards $r(\mathbf s,\mathbf a)$, so we will implicitly enforce the constraint with a Lagrangian, modifying the reward to $\bar r(\mathbf s,\mathbf a)=r(\mathbf s,\mathbf a)+\lambda b(\mathbf s,\mathbf a)$ in the $Q$ update. The overall optimization then becomes
$$
Q(\mathbf s,\mathbf a)\leftarrow\bar r(\mathbf s,\mathbf a)+\mathbb{E}_{\mathbf a'\sim\pi}[Q(\mathbf s',\mathbf a')]\quad\text{where}\quad\pi=\arg\max_\pi\mathbb{E}_{\mathbf s,\mathbf a\sim p_\pi}[Q(\mathbf s,\mathbf a)].
$$
You may assume that $\lambda>0$ is selected appropriately to enforce the constraint as follows:
$$
\Bigl(\arg\max_\pi\mathbb{E}_{\mathbf s,\mathbf a\sim p_\pi}[Q(\mathbf s,\mathbf a)]-\lambda D(\pi,\pi_\beta)\Bigr)=\Bigl(\arg\max_\pi\mathbb{E}_{\mathbf s,\mathbf a\sim p_\pi}[Q(\mathbf s,\mathbf a)]\ \text{ s.t. }D(\pi,\pi_\beta)\le\varepsilon\Bigr).
$$
You may also assume access to the distributions $\pi(\mathbf a\mid\mathbf s)$ and $\pi_\beta(\mathbf a\mid\mathbf s)$ in your answers.

1. Suppose we wish to learn $\pi$ under a KL-divergence constraint, i.e.,
   $$
   D(\pi,\pi_\beta)=\mathbb{E}_{\mathbf s\sim p_\pi}D_{KL}[\pi(\mathbf a\mid\mathbf s)\|\pi_\beta(\mathbf a\mid\mathbf s)].
   $$
   How can we enforce this constraint by adding a bonus $b(\mathbf s,\mathbf a)$ to the reward $\bar r(\mathbf s,\mathbf a)=r(\mathbf s,\mathbf a)+\lambda b(\mathbf s,\mathbf a)$? Write your answer as an expression for $b(\mathbf s,\mathbf a)$.

2. The $f$-divergence is a generalization of the KL-divergence that can be defined for distributions $P$ and $Q$ by
   $$
   D_f[P\|Q]=\int Q(x)f\Bigl(\frac{P(x)}{Q(x)}\Bigr)\,dx
   $$
   where $f$ is a convex function with zero at $1$. We can state an $f$-divergence policy constraint as
   $$
   D(\pi,\pi_\beta)=\mathbb{E}_{\mathbf s\sim p_\pi}D_f[\pi(\mathbf a\mid\mathbf s)\|\pi_\beta(\mathbf a\mid\mathbf s)]=\mathbb{E}_{\mathbf s\sim p_\pi}\mathbb{E}_{\pi_\beta(\mathbf a\mid\mathbf s)}f\Bigl(\frac{\pi(\mathbf a\mid\mathbf s)}{\pi_\beta(\mathbf a\mid\mathbf s)}\Bigr).
   $$
   The $f$-divergence constraint allows us to specify many alternative constraints on the divergence between $\pi$ and $\pi_\beta$. For example, by taking $f(x)=\frac12|x-1|$, the $f$-divergence becomes equivalent to total variation distance (TVD), and by taking $f(x)=-(x+1)\log\bigl(\frac{x+1}{2}\bigr)+x\log x$ it reduces to the Jensen-Shannon divergence (JSD). When $f(x)=x\log x$ we recover the standard KL divergence. How can you extend your answer from part 1 to account for an arbitrary $f$-divergence? Your answer should be a more general alternate expression for $b(\mathbf s,\mathbf a)$ in terms of $f$.

3. Suppose $M$ has a finite horizon $H$ and we want to constrain divergence in the distribution of *trajectories of states* under $\pi$ and $\pi_\beta$. We can express the KL divergence between the (state) trajectory distributions for $\tau=(\mathbf s_1,\mathbf s_2,\dots,\mathbf s_H)$ as follows:
   $$
   D(\pi,\pi_\beta)=D_{KL}[p_\pi(\tau)\|p_{\pi_\beta}(\tau)].
   $$
   What expression for $b(\mathbf s,\mathbf a)$ enforces this constraint? You may assume access to the dynamics $p(\mathbf s'\mid\mathbf s,\mathbf a)$. [Hint: marginalize over actions to get a bonus $b(\mathbf s,\mathbf a,\mathbf s')$ that depends on $\mathbf s'$. How can this be converted to a bonus $b(\mathbf s,\mathbf a)$ that can be used with $r(\mathbf s,\mathbf a)$?]
:::
