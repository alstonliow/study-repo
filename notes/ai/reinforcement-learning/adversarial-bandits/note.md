---
title: "Adversarial Bandits and Exp3"
sources: [lattimore-11, lattimore-14, lattimore-15]
requires: [ai/reinforcement-learning/multi-armed-bandits, cs/agt/dynamics/multiplicative-weights, math/statistics/point-estimation/kl-divergence-and-likelihood]
status: draft
---

<!-- Added 2027-01-01 from Lattimore and Szepesvári, Bandit Algorithms (2020): Exp3 (chapter 11), the Bretagnolle-Huber inequality (chapter 14), the divergence decomposition and the two-environment lower bound (chapter 15), in our own wording and steps. The book proves the lower bound with Gaussian rewards and the constant 1/27; the Bernoulli version with the condition n >= 6(k-1) and the constant 1/72 is our own. The remark on random loss tables and the run are our own. -->

What if the rewards follow no fixed distribution, but may be any numbers, chosen to make the player look bad? And how small can regret be at all? The first question is answered by playing multiplicative weights (@def-multiplicative-weights) on *estimates* of what was not seen. The second is answered by two bandits that no player can tell apart quickly enough.

::: {#def-adversarial-bandit .definition name="Adversarial bandit"}

There are $k\ge2$ arms and $n$ rounds. Losses $y_{ti}\in[0,1]$ are fixed before the game (a loss is $1$ minus a reward). In round $t$ the player draws an arm $A_t$ from a distribution $P_t$ that depends only on what it has seen, and then sees the single number $y_{tA_t}$. Its *regret* against the best fixed arm is

$$
R_n=E\Bigl[\sum_{t=1}^ny_{tA_t}\Bigr]-\min_i\sum_{t=1}^ny_{ti},
$$

the expectation being over the player's own random draws.

:::

::: {#prp-deterministic-linear-regret .proposition name="A deterministic player has linear regret"}

For every deterministic policy there is a loss table with $R_n\ge n(1-1/k)$.

:::

::: {.proof}

1. Set $y_{ti}=1$ for the arm the policy picks in round $t$ and $0$ for the others. The table can be written down in advance: the player always sees loss $1$, so its choices can be computed beforehand.

2. The player loses $n$. Some arm is picked at most $n/k$ times, so its total loss is at most $n/k$.

:::

Randomness is the player's only protection. Multiplicative weights needs the losses of *all* arms, and here only one is seen. The way out is to divide the seen loss by the probability of having seen it.

::: {#def-importance-loss-estimate .definition name="Importance-weighted loss estimate"}

If $P_{ti}>0$, the estimate of $y_{ti}$ is

$$
\hat y_{ti}=\frac{\mathbf 1[A_t=i]\,y_{ti}}{P_{ti}} .
$$

:::

Write $E_{t-1}$ for the expectation given the first $t-1$ rounds. The estimate is unbiased: then $A_t=i$ has probability $P_{ti}$, so $E_{t-1}\hat y_{ti}=y_{ti}$. Its variance $y_{ti}^2(1-P_{ti})/P_{ti}$ is large for an arm that is rarely drawn.

::: {#def-exp3 .definition name="Exp3"}

*Exp3* with learning rate $\eta>0$ keeps the estimated total losses $L_i$ and draws arm $i$ with probability proportional to $e^{-\eta L_i}$.

:::

```{=latex}
\begin{algorithm}
\caption{Exp3}
\begin{algorithmic}
\INPUT $k$ arms, horizon $n$, rate $\eta$
\STATE $L_i\gets0$ for all $i$
\FOR{$t=1,\dots,n$}
    \STATE $m\gets\min_jL_j$
    \STATE $P_i\propto e^{-\eta(L_i-m)}$, with $\sum_iP_i=1$
    \STATE draw $u$ uniformly from $[0,1)$
    \STATE $A\gets$ first $i$ with $u<P_1+\dots+P_i$, else $k$
    \STATE play $A$, see the loss $y$
    \STATE $L_A\gets L_A+y/P_A$
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

Subtracting $m$ changes no probability and keeps the exponentials from all becoming $0$. Four rounds with every number are in @exm-adversarial-bandits-run.

::: {#thm-exp3-regret .theorem name="Regret of Exp3"}

With $\eta=\sqrt{2\ln k/(nk)}$, for every loss table

$$
R_n\le\sqrt{2nk\ln k}.
$$

:::

::: {.proof}

The idea is to follow the total weight $W_t=\sum_ie^{-\eta L_{ti}}$, where $L_{ti}=\sum_{s\le t}\hat y_{si}$.

1. $W_0=k$ and $P_{ti}=e^{-\eta L_{t-1,i}}/W_{t-1}$, so $W_t/W_{t-1}=\sum_iP_{ti}e^{-\eta\hat y_{ti}}$.

2. Use $e^{-x}\le1-x+x^2/2$ for $x\ge0$, then $1+x\le e^x$:
$$
\begin{aligned} \frac{W_t}{W_{t-1}}\le\exp\Bigl(&-\eta\sum_iP_{ti}\hat y_{ti}\\ &+\frac{\eta^2}2\sum_iP_{ti}\hat y_{ti}^2\Bigr). \end{aligned}
$$

3. Multiply over $t$. For any fixed arm $i$ also $W_n\ge e^{-\eta L_{ni}}$. Taking logarithms and dividing by $\eta$,
$$
\sum_{t,j}P_{tj}\hat y_{tj}-L_{ni}\le\frac{\ln k}\eta+\frac\eta2\sum_{t,j}P_{tj}\hat y_{tj}^2 .
$$

4. On the left, $\sum_jP_{tj}\hat y_{tj}=y_{tA_t}$, and $E[L_{ni}]=\sum_ty_{ti}$.

5. On the right, $\hat y_{tj}$ is $y_{tj}/P_{tj}$ with probability $P_{tj}$ and $0$ otherwise, so
$$
\begin{aligned} E_{t-1}\sum_jP_{tj}\hat y_{tj}^2 &=\sum_jP_{tj}\cdot P_{tj}\frac{y_{tj}^2}{P_{tj}^2}\\ &=\sum_jy_{tj}^2\le k . \end{aligned}
$$

6. Take expectations in step 3 with $i$ the best arm: $R_n\le\frac{\ln k}\eta+\frac{\eta nk}2$. Insert $\eta$.

:::

Can any player do much better? The plan for a lower bound: build two bandits that give nearly the same observations but have different best arms. Two facts measure "nearly the same", with the divergence of @def-kl-divergence (natural logarithm).

::: {#lem-bretagnolle-huber .lemma name="Bretagnolle–Huber inequality"}

For distributions $\Pr,\mathrm Q$ on a finite set and any event $E$,

$$
\Pr(E)+\mathrm Q(E^c)\ge\tfrac12e^{-\operatorname{KL}(\Pr,\mathrm Q)}.
$$

:::

::: {.proof}

Let $p,q$ be the mass functions. There is nothing to prove if the divergence is infinite.

1. The left side is at least $\sum_x\min(p(x),q(x))$.

2. Since $pq=\min(p,q)\max(p,q)$ and $\sum\max(p,q)\le2$, Cauchy–Schwarz gives $\bigl(\sum\sqrt{pq}\bigr)^2\le2\sum\min(p,q)$.

3. Sum over $p>0$ only. By Jensen's inequality (@thm-jensen-inequality) for $\ln$,
$$
\ln\Bigl(\sum\sqrt{pq}\Bigr)^2=2\ln\sum p\sqrt{q/p}\ge\sum p\ln\frac qp=-\operatorname{KL}(\Pr,\mathrm Q).
$$

:::

::: {#lem-divergence-decomposition .lemma name="Divergence decomposition"}

Run one policy for $n$ rounds on two Bernoulli bandits with means $\mu_i$ and $\mu_i'$ in $(0,1)$, and let $\Pr,\Pr'$ be the laws of the history $(A_1,X_1,\dots,A_n,X_n)$. Then

$$
\begin{aligned} \operatorname{KL}(\Pr,\Pr')&=\sum_{i=1}^kE[T_i(n)]\,D_i,\\ D_i&=\operatorname{KL}\bigl(\operatorname{Ber}(\mu_i),\operatorname{Ber}(\mu_i')\bigr), \end{aligned}
$$

with the expectation under $\Pr$.

:::

::: {.proof}

1. A history has probability $\prod_t\pi(a_t\mid\text{past})\,p_{a_t}(x_t)$, where $\pi$ is the policy and $p_i$ is the law of arm $i$.

2. In the ratio of the two probabilities the factors of $\pi$ cancel, leaving $\prod_tp_{a_t}(x_t)/p'_{a_t}(x_t)$.

3. Take logarithms and then $E$. A round with $A_t=i$ contributes $D_i$ on average; arm $i$ has $T_i(n)$ such rounds.

:::

::: {#thm-bandit-lower-bound .theorem name="Minimax lower bound"}

Let $k\ge2$ and $n\ge6(k-1)$. For every policy there is a Bernoulli bandit on which the regret (@def-bandit-regret) is

$$
R_n\ge\frac{\sqrt{(k-1)n}}{72}.
$$

:::

::: {.proof}

Idea: hide a slightly better arm where the policy looks least.

1. Let $\Delta=\sqrt{3(k-1)/(32n)}$, which is at most $1/8$. In bandit $\nu$ arm $1$ has mean $\frac12+\Delta$ and all others $\frac12$.

2. Under $\nu$ some arm $i>1$ has $E[T_i(n)]\le n/(k-1)$. Bandit $\nu'$ is $\nu$ with the mean of arm $i$ raised to $\frac12+2\Delta$.

3. Let $E=\{T_1(n)\le n/2\}$. On $E$ the bandit $\nu$ loses at least $\Delta n/2$; on $E^c$ the bandit $\nu'$ does. So the two regrets $R,R'$ satisfy $R+R'\ge\frac{n\Delta}2\bigl(\Pr(E)+\Pr'(E^c)\bigr)$.

4. With $x=16\Delta^2\le\frac14$, and $-\ln(1-x)\le x/(1-x)\le4x/3$,
$$
\begin{aligned} \operatorname{KL}\bigl(\operatorname{Ber}(\tfrac12),\operatorname{Ber}(\tfrac12+2\Delta)\bigr) &=-\tfrac12\ln(1-x)\\ &\le\tfrac{32}3\Delta^2 . \end{aligned}
$$

5. The bandits differ only in arm $i$, so by @lem-divergence-decomposition $\operatorname{KL}(\Pr,\Pr')\le\frac n{k-1}\cdot\frac{32}3\Delta^2=1$.

6. By @lem-bretagnolle-huber, $R+R'\ge\frac{n\Delta}{4e}$. So one of them is at least $\frac{n\Delta}{8e}=\frac{\sqrt{3/32}}{8e}\sqrt{(k-1)n}\ge\frac{\sqrt{(k-1)n}}{72}$.

:::

Random loss tables are a special case of the adversarial game. Draw every loss $y_{ti}$ in advance as $1$ minus a Bernoulli reward of the bandit above. The average of a minimum is at most the minimum of the averages, so the adversarial regret, averaged over tables, is at least the bandit regret. Hence for every player some fixed table forces $R_n\ge\sqrt{(k-1)n}/72$. Exp3 is therefore within a factor of order $\sqrt{\ln k}$ of the best possible worst-case regret.
