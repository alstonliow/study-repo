::: {.problem #prob-mit18s096finps-8-q1 origin="external" source="mit18s096finps-8-q1"}
Identify Martingales.

(a) Simple random walk

(b) The process $X_t=|S_t|$, where $S_t$ is a simple random walk.

(c) $X_0=0$ and $X_{t+1}=X_t+(Y_t-\frac1\lambda)$ for $t\ge0$, where $Y_t$ are i.i.d. random variables with exponential distribution of parameter $\lambda$.

(d) $X_0=0$ and $X_{t+1}=X_t+Z_tZ_{t-1}\cdot Z_0$ for $t\ge0$, where $Z_t$ are i.i.d. random variables with log-normal distribution.

(e) $X_t=B_t^{(1)}B_t^{(2)}$ where $B_t^{(1)}$ and $B_t^{(2)}$ are independent Brownian motions.
:::

::: {.problem #prob-mit18s096finps-8-q3 origin="external" source="mit18s096finps-8-q3"}
Let $X_t$ be a given stochastic process. Identify processes adapted to $X_t$ among the following stochastic processes $Y_t$.

(a) $Y_t=X_{T-t}$ for $t\le T$, for some fixed $T$.

(b) $Y_t=\max_{0\le x\le2t}X_s$.

(c) $Y_t=|\{i\in[0,t]:X_i\ge0\}|$.
:::

::: {.problem #prob-mit18s096fin-5-q2 origin="external" source="mit18s096fin-5-q2"}
In the coin toss game, consider the following strategy. The gambler stops playing the first time at which the balance becomes \$100. Note that by definition, we have $E[X_\tau]=100$. Does this contradict the optional stopping theorem?

*Note (these notes):* In the coin toss game the balance $X_n$ changes by $\pm1$ with equal probability at each toss, starting from $X_0=0$.
:::

::: {.problem #prob-mit18s096fin-5-q3 origin="external" source="mit18s096fin-5-q3"}
For two positive integers $a$ and $b$, consider the following strategy for the coin toss game. A player stops at the first time the balance equals either to $a$ or to $-b$. Let this time be $\tau$. What is the probability distribution of $X_\tau$? (i.e., what are the probabilities that $X_\tau=a$ and $X_\tau=b$?)
:::
