<!-- Added 2026-12-24: our own episode; every number computed in exact fractions by a short Python script. -->

::: {#exm-model-free-rl-three-methods .example name="Three methods on one episode" level="easy"}

*Problem:* The states $A$ and $B$ have the actions $x$ and $y$. Take $\gamma=\tfrac12$, $\eta=\tfrac12$ and the current estimates $\hat Q(A,x)=1$, $\hat Q(A,y)=0$, $\hat Q(B,x)=4$, $\hat Q(B,y)=2$. The agent plays one episode with the transitions $(s,a,r,s')$

$$
\begin{gathered}
(A,x,2,B),\quad(B,y,-1,A),\\
(A,x,1,B),\quad(B,x,6,\text{end}).
\end{gathered}
$$

Update $\hat Q$ by SARSA, Q-learning and model-free Monte Carlo. For Monte Carlo, let each current estimate count as one earlier return.

*Solution:*

1. Below, $\hat Q$ is listed as $\bigl(\hat Q(A,x),\hat Q(A,y),\hat Q(B,x),\hat Q(B,y)\bigr)$. All three methods start from $(1,0,4,2)$.

2. SARSA and Q-learning update after each step with $\hat Q\gets\hat Q-\tfrac12(\hat Q-y)$. SARSA's target $y$ uses the action really taken next, Q-learning's the larger of the two estimates in $s'$.

| step | transition | SARSA $y$ | SARSA $\hat Q$ | Q-learning $y$ | Q-learning $\hat Q$ |
|-----|--------------|----------------|-------------|----------------|-------------|
| 1 | $(A,x,2,B)$ | $2+\tfrac12\cdot2=3$ | $(2,0,4,2)$ | $2+\tfrac12\cdot4=4$ | $(\tfrac52,0,4,2)$ |
| 2 | $(B,y,-1,A)$ | $-1+\tfrac12\cdot2=0$ | $(2,0,4,1)$ | $-1+\tfrac12\cdot\tfrac52=\tfrac14$ | $(\tfrac52,0,4,\tfrac98)$ |
| 3 | $(A,x,1,B)$ | $1+\tfrac12\cdot4=3$ | $(\tfrac52,0,4,1)$ | $1+\tfrac12\cdot4=3$ | $(\tfrac{11}4,0,4,\tfrac98)$ |
| 4 | $(B,x,6,\text{end})$ | $6$ | $(\tfrac52,0,5,1)$ | $6$ | $(\tfrac{11}4,0,5,\tfrac98)$ |

3. Monte Carlo changes nothing until the episode has ended. Then it walks the steps backwards with $u_t=r_t+\gamma u_{t+1}$, counts the return in $N$ and sets $\hat Q\gets\hat Q-(\hat Q-u_t)/N$.

| step | pair | $u_t$ | $N$ after | $\hat Q$ after |
|------|----------|--------------------|--------|--------------------|
| 4 | $(B,x)$ | $6$ | 2 | $(1,0,5,2)$ |
| 3 | $(A,x)$ | $1+\tfrac12\cdot6=4$ | 2 | $(\tfrac52,0,5,2)$ |
| 2 | $(B,y)$ | $-1+\tfrac12\cdot4=1$ | 2 | $(\tfrac52,0,5,\tfrac32)$ |
| 1 | $(A,x)$ | $2+\tfrac12\cdot1=\tfrac52$ | 3 | $(\tfrac52,0,5,\tfrac32)$ |

4. The three results differ: SARSA $(\tfrac52,0,5,1)$, Q-learning $(\tfrac{11}4,0,5,\tfrac98)$, Monte Carlo $(\tfrac52,0,5,\tfrac32)$. Only Monte Carlo used the final reward $6$ to judge the first three steps; the other two pass it back one step for each later episode.

:::
