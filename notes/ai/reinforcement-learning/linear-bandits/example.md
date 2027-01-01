<!-- Added 2027-01-01: own example, every number computed by script. -->

::: {#exm-linear-bandits-run .example name="Four rounds of LinUCB"}

*Problem:* Run LinUCB (@def-linucb) with $d=2$, $\lambda=1$ and the arms $a_1=(1,0)$, $a_2=(0,1)$, $a_3=(0.6,0.8)$ in every round. To keep the numbers simple, use the bonus factor $\beta=1$ in place of $\beta_{t-1}$ (this is not the value of the theorem). The rewards received in rounds $1$ to $4$ are $1,0,1,1$. Ties go to the smaller arm number.

*Solution:*

1. Start with $V=I$, $c=(0,0)$.

2. In each round $\hat\theta=V^{-1}c$, and the index of arm $a$ is $\hat\theta^{\mathsf T}a+\sqrt{a^{\mathsf T}V^{-1}a}$.

3. The table shows the values before each choice. $W_{11},W_{12},W_{22}$ are the entries of the symmetric matrix $W=V^{-1}$.

| $t$ | $W_{11},W_{12},W_{22}$ | $\hat\theta$ |
|--|--|--|
| 1 | 1, 0, 1 | 0, 0 |
| 2 | 0.5, 0, 1 | 0.5, 0 |
| 3 | 0.3333, 0, 1 | 0.3333, 0 |
| 4 | 0.3106, $-0.09091$, 0.6364 | 0.4242, 0.3636 |

| $t$ | indices of $a_1,a_2,a_3$ | arm | reward |
|--|--|--|--|
| 1 | 1, 1, 1 | 1 | 1 |
| 2 | 1.207, 1, 1.206 | 1 | 0 |
| 3 | 0.9107, 1, 1.072 | 3 | 1 |
| 4 | 0.9816, 1.161, 1.203 | 3 | 1 |

4. After round $4$: $V$ has the entries $V_{11}=3.72$, $V_{12}=0.96$, $V_{22}=2.28$, and $c=(2.2,1.6)$. So $\hat\theta=(0.4603,0.5079)$ and $\det V=7.56$.

5. In round $2$ arm $1$ beats arm $3$ by less than $0.002$, so compare with enough digits.

6. The index of arm $2$ is $1$ in rounds $1$ to $3$: no pull has had a component along $a_2=(0,1)$ until arm $3$ is played.

:::
