<!-- Added 2026-12-24: our own run on 4-queens; every number computed by a short Python script. -->

::: {#exm-local-search-annealing .example name="Simulated annealing on 4-queens" level="easy"}

*Problem:* Run simulated annealing (@def-simulated-annealing) on @exm-n-queens-csp with $N=4$, where $\alpha=(Q_1,\dots,Q_4)$ lists the rows and $E$ is minus the number of attacking pairs. Start at $(1,2,3,4)$ with $T_0=2$, $c=0.8$ and $T_{\min}=0.1$. The random choices are given: the moves are $Q_1\to2$, $Q_4\to2$, $Q_2\to4$, $Q_3\to1$, $Q_2\to2$, $Q_4\to3$, and a uniform number $u$ is drawn only when $\Delta<0$, giving $0.31$ and then $0.52$.

*Solution:*

1. At the start all six pairs attack along the diagonal, so $E=-6$, and the best assignment is $\beta=\alpha$.

2. Each step computes $\Delta=E(\alpha')-E(\alpha)$ for the candidate $\alpha'$, accepts it if $\Delta\ge0$ or $u<e^{\Delta/T}$, updates $\beta$ and multiplies $T$ by $0.8$.

| step | $T$ | move | $\Delta$ | $e^{\Delta/T}$ and $u$ | $\alpha$ after | $E(\alpha)$ | $\beta$ |
|-----|--------|----------|-----|------------------|-----------|-------|-----------|
| 1 | 2 | $Q_1\to2$ | $+2$ | accept | (2,2,3,4) | $-4$ | (2,2,3,4) |
| 2 | 1.6 | $Q_4\to2$ | $-1$ | $0.5353>0.31$: accept | (2,2,3,2) | $-5$ | (2,2,3,4) |
| 3 | 1.28 | $Q_2\to4$ | $+1$ | accept | (2,4,3,2) | $-4$ | (2,2,3,4) |
| 4 | 1.024 | $Q_3\to1$ | $+1$ | accept | (2,4,1,2) | $-3$ | (2,4,1,2) |
| 5 | 0.8192 | $Q_2\to2$ | $-2$ | $0.08704<0.52$: reject | (2,4,1,2) | $-3$ | (2,4,1,2) |
| 6 | 0.6554 | $Q_4\to3$ | $+3$ | accept | (2,4,1,3) | $0$ | (2,4,1,3) |

3. Now $\alpha$ is a solution, so the loop stops and returns $(2,4,1,3)$.

4. Step 2 took a move that made things worse: the state went from $-4$ to $-5$, while $\beta$ kept the better one. At $T=0.8192$ a move with $\Delta=-2$ is accepted only with probability about $0.09$.

5. A program with its own random numbers follows another path.

:::
