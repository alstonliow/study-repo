---
title: "Thompson Sampling"
sources: [res-lattimore-bandits-thompson-sampling]
requires: [ai/reinforcement-learning/upper-confidence-bound, math/statistics/bayesian/conjugate-priors]
status: draft
---

<!-- Added 2026-12-30 from Lattimore and Szepesvári, Bandit Algorithms (2020), chapter 36 (the algorithm, Theorem 36.1 on the Bayesian regret, and the bibliographic remarks) and Theorem 10.6 (the constant for Bernoulli arms), in our own words. The proof is written in our own steps with the confidence bounds of the UCB note; its constants are ours. -->

Can a bandit player (@def-stochastic-bandit) explore without computing any bonus? *Thompson sampling* keeps a posterior distribution over the unknown means. In each round it draws one possible set of means from the posterior and pulls the arm that is best for the draw. An arm is therefore pulled with the posterior probability that it is the best one.

::: {#def-thompson-sampling .definition name="Thompson sampling"}

Choose a prior distribution for the means $\mu=(\mu_1,\dots,\mu_k)$. In each round $t$, *Thompson sampling* draws $\theta(t)$ from the posterior distribution of $\mu$ given the arms and rewards so far, and pulls $A_t=\operatorname{arg\,max}_i\theta_i(t)$, with a fixed rule for ties. The draw is new in every round.

:::

The usual case has $0/1$ rewards (Bernoulli arms) and independent uniform priors, $\mu_i\sim\operatorname{Beta}(1,1)$ (@def-beta-distribution). Then the posterior of each arm is again a beta distribution. A reward $X\in\{0,1\}$ of arm $i$ turns $\operatorname{Beta}(\alpha_i,\beta_i)$ into $\operatorname{Beta}(\alpha_i+X,\ \beta_i+1-X)$ (@thm-beta-binomial-update with one trial), and the other arms do not change. It does not matter that the data chose which arm was pulled: the choice depends on the past and on fresh random numbers, not on $\mu$, so it adds no factor in $\mu$ to the likelihood.

```{=latex}
\begin{algorithm}
\caption{Thompson sampling, Bernoulli arms}
\begin{algorithmic}
\INPUT $k$ arms, horizon $n$
\STATE $\alpha_i\gets1$, $\beta_i\gets1$ for $i=1,\dots,k$
\FOR{$t=1,\dots,n$}
    \STATE draw $\theta_i\sim\mathrm{Beta}(\alpha_i,\beta_i)$ for all $i$
    \STATE $a\gets$ smallest $i$ with maximal $\theta_i$
    \STATE pull arm $a$, receive $x\in\{0,1\}$
    \STATE $\alpha_a\gets\alpha_a+x$, $\beta_a\gets\beta_a+1-x$
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

To draw from $\operatorname{Beta}(\alpha,\beta)$, NumPy has `rng.beta(a, b)`. C++ has no beta generator: draw $U\sim\operatorname{Gamma}(\alpha,1)$ and $V\sim\operatorname{Gamma}(\beta,1)$ independently with `std::gamma_distribution` and return $U/(U+V)$ (a standard fact, not proved here). Eight rounds with all the numbers are in @exm-thompson-sampling-run.

Few data give a wide posterior, so the draws vary a lot and the arm is still tried. Many data give a narrow one, so the draw is close to the mean. Two mistakes remove the exploration: keeping one draw for all rounds, and using the posterior means in place of draws, which is greedy play.

To analyse the algorithm we first average the regret over the prior.

::: {#def-bayesian-regret .definition name="Bayesian regret"}

Let the means $\mu$ be drawn from the prior before round $1$, and let $A^*=\operatorname{arg\,max}_i\mu_i$, with the same tie rule as the algorithm. The *Bayesian regret* after $n$ rounds is
$$
\mathrm{BR}_n=E\Bigl[\sum_{t=1}^n\bigl(\mu_{A^*}-\mu_{A_t}\bigr)\Bigr],
$$
where the expectation is over the means, the rewards and the draws.

:::

It is the average of $R_n$ (@def-bandit-regret) over the problems that the prior produces.

::: {#thm-thompson-bayesian-regret .theorem name="Bayesian regret of Thompson sampling"}

Let every mean lie in $[0,1]$. Let the reward distribution of each arm be fixed by its mean, with rewards in an interval of length $2$ (Bernoulli rewards qualify). For any prior, Thompson sampling with that prior has
$$
\mathrm{BR}_n\le8\sqrt{nk\ln n}+5k.
$$

:::

The idea: before round $t$, the unknown best arm $A^*$ and the arm $A_t$ that is about to be pulled have the same distribution. So an upper confidence bound can be slipped in, as in the analysis of UCB, although the algorithm never computes it.

::: {.proof}

Write $H$ for the arms and rewards before round $t$, and $T_i$, $\hat\mu_i$ for the number of pulls and the mean reward of arm $i$ in $H$. For a number $\delta\in(0,1)$ put
$$
U_t(i)=\hat\mu_i+\sqrt{\frac{2\ln(1/\delta)}{T_i}},
$$
cut off to the interval $[0,1]$, and $U_t(i)=1$ if $T_i=0$. It is used only in the proof.

1. Given $H$, the vector $\mu$ has the posterior distribution, and so does the draw $\theta(t)$. The same rule, $\operatorname{arg\,max}$, gives $A^*$ from $\mu$ and $A_t$ from $\theta(t)$. So $\Pr(A^*=i\mid H)=\Pr(A_t=i\mid H)$.

2. $H$ fixes the numbers $U_t(i)$. Hence step 1 gives $E[U_t(A^*)\mid H]=E[U_t(A_t)\mid H]$.

3. So we may add $U_t(A_t)$ and subtract $U_t(A^*)$ inside $\mathrm{BR}_n$ without changing it: $\mathrm{BR}_n=E[D]$ with

   $$
   \begin{aligned}
   D=\sum_{t=1}^n\Bigl(&\bigl[\mu_{A^*}-U_t(A^*)\bigr]\\
   {}+{}&\bigl[U_t(A_t)-\mu_{A_t}\bigr]\Bigr).
   \end{aligned}
   $$

4. Let $G$ be the event that for every arm $i$ and every $s\le n$, the mean of its first $s$ rewards differs from $\mu_i$ by less than $\sqrt{2\ln(1/\delta)/s}$. For one $i$ and $s$ this fails with probability at most $2\delta$ (the two tail bounds before @def-ucb), so $\Pr(G\text{ fails})\le2nk\delta$.

5. On $G$, $U_t(i)\ge\mu_i$ for all $t$ and $i$. So every first bracket is $\le0$.

6. On $G$, a second bracket with $A_t=i$ is at most $1$ at the first pull of $i$. When $i$ has $s\ge1$ earlier pulls, it is at most $2\sqrt{2\ln(1/\delta)/s}$.

7. Since $\sum_{s=1}^{m}1/\sqrt s\le2\sqrt m$, arm $i$ contributes in all at most $1+\sqrt{32\,T_i(n)\ln(1/\delta)}$.

8. By the Cauchy–Schwarz inequality, $\sum_i\sqrt{T_i(n)}\le\sqrt{k\sum_iT_i(n)}=\sqrt{kn}$. So on $G$

   $$
   D\le k+\sqrt{32\,nk\ln(1/\delta)}.
   $$

9. When $G$ fails, each bracket is at most $1$, so $D\le2n$.

10. Together, $\mathrm{BR}_n\le k+\sqrt{32\,nk\ln(1/\delta)}+4n^2k\delta$. Take $\delta=1/n^2$: the square root becomes $8\sqrt{nk\ln n}$ and the last term $4k$.

:::

The theorem averages over problems. For one fixed Bernoulli problem and uniform priors, a stronger statement holds (not proved here): with $\mu^*$ the best mean,
$$
\limsup_{n\to\infty}\frac{R_n}{\ln n}\le\sum_{\Delta_i>0}\frac{\Delta_i}{\mathrm{kl}(\mu_i,\mu^*)},
$$
where
$$
\mathrm{kl}(p,q)=p\ln\frac pq+(1-p)\ln\frac{1-p}{1-q}.
$$
No algorithm that does well on every bandit can have a smaller constant (not proved here).
