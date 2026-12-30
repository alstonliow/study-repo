<!-- Added 2026-12-30: our own numbers, computed by script. -->

::: {#exm-imitation-learning-run .example name="Cloning and DAgger on a road" level="easy"}

*Problem:* A car is on the road or off it, and earns reward $1$ for each step on the road. It starts on the road at $t=1$. On the road, the expert's action keeps it there and any other action leads off. Off the road, the expert's action (*return*) brings it back and any other action keeps it off. The cloned policy is wrong on the road with probability $\varepsilon=0.1$. The expert is never off the road, so cloning has no data there and, in this example, never returns. DAgger labels the off-road states too; assume its policy is then wrong with probability $0.1$ everywhere. Compare the two over $T=10$ steps.

*Solution:*

1. Cloning is on the road at step $t$ only if all $t-1$ earlier actions were right: $P_t=0.9^{t-1}$.

2. DAgger chooses the right action with probability $0.9$ in either place, so $P_1=1$ and $P_t=0.9$ for $t\ge2$.

3. The expert is on the road with probability $1$. So the distance in @thm-bc-compounding-error is $(1-P_t)+(1-P_t)=2(1-P_t)$, and the bound is $2(t-1)\varepsilon$.

4. The table gives the values for cloning, the bound, and $P_t$ for DAgger.

| $t$ | $P_t$ clone | distance | bound | $P_t$ DAgger |
|---|---|---|---|---|
| 1 | 1 | 0 | 0 | 1 |
| 2 | 0.9 | 0.2 | 0.2 | 0.9 |
| 3 | 0.81 | 0.38 | 0.4 | 0.9 |
| 4 | 0.729 | 0.542 | 0.6 | 0.9 |
| 5 | 0.6561 | 0.6878 | 0.8 | 0.9 |
| 6 | 0.5905 | 0.819 | 1 | 0.9 |
| 7 | 0.5314 | 0.9371 | 1.2 | 0.9 |
| 8 | 0.4783 | 1.043 | 1.4 | 0.9 |
| 9 | 0.4305 | 1.139 | 1.6 | 0.9 |
| 10 | 0.3874 | 1.225 | 1.8 | 0.9 |

5. The expected return is $\sum_{t\le T}P_t$. For $T=10$ it is $10$ for the expert, $(1-0.9^{10})/0.1\approx6.513$ for cloning and $1+9\cdot0.9=9.1$ for DAgger. The gaps to the expert are $3.487$ and $0.9$. The theorem allows cloning a gap of $R_{\max}T(T-1)\varepsilon=9$.

6. For $T=20$ the returns are about $8.784$ and $18.1$, so the gaps are $11.22$ and $1.9$. Doubling the horizon more than triples the gap of cloning and about doubles that of DAgger.

:::
