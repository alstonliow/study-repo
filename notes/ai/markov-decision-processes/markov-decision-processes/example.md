<!-- Added 2026-12-24: our own gridworld; values and best actions computed by value iteration in a short Python script. -->

::: {#exm-markov-decision-processes-gridworld .example name="Discount, noise and living reward" level="easy"}

*Problem:* A gridworld has two rows of three squares:

| | column 1 | column 2 | column 3 |
|---|---|---|---|
| top | $A$ | $B$ | exit $+10$ |
| bottom | exit $+1$ | $S$ | exit $-10$ |

There are no inner walls. Find the best action in $A$, $B$ and $S$ for several values of the discount $\gamma$, the noise and the living reward $r$.

*Solution:*

1. The values of the best policy are computed by value iteration (@sec-ai-markov-decision-processes-value-iteration). The first row of the table is the case to compare with.

| $\gamma$ | noise | $r$ | best in $A$, $B$, $S$ | $V(A)$ | $V(B)$ | $V(S)$ |
|------|-------|------|--------------------|----------|----------|----------|
| 0.9 | 0 | 0 | right, right, up | 8.1 | 9 | 8.1 |
| 0.05 | 0 | 0 | down, right, left | 0.05 | 0.5 | 0.05 |
| 0.9 | 0.2 | 0 | right, right, up | 6.771 | 8.432 | 5.261 |
| 0.9 | 0.4 | 0 | right, right, left | 4.876 | 7.071 | 2.211 |
| 0.9 | 0.2 | $-6$ | down, right, left | $-5.728$ | 0.7522 | $-5.728$ |
| 0.9 | 0.2 | $+2$ | up, left, up | 19.63 | 19.21 | 15.02 |

2. *Small discount* ($\gamma=0.05$). The $+10$ is two moves from $A$ and is worth $0.05^2\cdot10=0.025$ there, less than $0.05\cdot1$ for the near $+1$. So $A$ and $S$ take the $+1$.

3. *Noise.* Going up from $S$ can slip sideways into the $-10$ exit, with probability noise$/2$. At noise $0.2$ the $+10$ is still worth that risk. At noise $0.4$ it is not: $S$ goes left, for the $+1$.

4. *Costly steps* ($r=-6$). Every move costs more than the difference between the exits is worth from $A$ and $S$, so both leave through the nearest good exit.

5. *Positive living reward* ($r=+2$). Staying in the game pays: $A$ moves up and $B$ moves left, and neither move can end in an exit, even with noise. Without noise the value would be $r/(1-\gamma)=20$ everywhere.

:::
