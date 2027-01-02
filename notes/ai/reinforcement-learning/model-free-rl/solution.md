<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs188hw-5-q2" status="draft"}
Values were checked by value iteration in Python.

1. **$V^*(A)=6.25$, $V^*(B)=12.5$, $V^*(C)=25$, $V^*(D)=50$.** A move succeeds with probability $\frac12$; failure ends in a $0$ exit. So each value is half the value of the better neighbour: $V^*(D)=\max\bigl(\frac12\cdot100,\frac12V^*(C)\bigr)=50$, then $V^*(C)=\frac12\max(V^*(B),V^*(D))=25$, $V^*(B)=\frac12\max(V^*(A),25)=12.5$, $V^*(A)=\frac12\max(1,12.5)=6.25$. The optimal policy goes Right everywhere.
2. **Yes, $r=51$.** Each step from $A,\dots,D$ earns $r$. If $r$ is large it pays to stay in the middle row as long as possible, moving back and forth; then every middle value $V$ satisfies $V=r+\frac12V$, so $V=2r$. At $D$, Left is worth $r+\frac12V^*(C)$ and Right $r+\frac12\cdot100$, so Left is strictly better exactly when $V^*(C)>100$. With $r=50$ all middle values are $100$ and Left and Right tie at $D$; with $r=51$ they are $102$, and Left ($102$) beats Right ($101$). For $r\le49$, $V^*(C)<100$ and Right is better. (If the Exit step also earns $r$, all values shift but the threshold is the same: tie at $r=50$, Left only from $r=51$.)
3. **$(B,\text{Left})=1$, $(B,\text{Right})=100$, $(C,\text{Left})=0$, $(C,\text{Right})=100$.** Q-learning (@def-q-learning) on replayed data converges to the optimal Q-values of the MDP the data describes, here deterministic: $Q(\text{X1},\text{Exit})=1$, $Q(A,\text{Left})=1$, $Q(B,\text{Left})=\max_aQ(A,a)=1$ (the untried $Q(A,\text{Right})$ stays $0$); along the other episode every Q-value becomes $100$. $(C,\text{Left})$ never occurs in the data, so it keeps its initial value $0$.
4. **False.** With features $f(s)$ that ignore the action, $Q(s,a)=\mathbf w\cdot f(s)$ is the same for every action in a state (@def-q-function-approximation). But the optimal Q-values differ between actions, for instance $Q^*(D,\text{Right})=50$ and $Q^*(D,\text{Left})=\frac12V^*(C)=12.5$ in part 1, so no such weights represent them.
:::

::: {.solution for="prob-tabular-q-learning-code" status="draft"}
```{.python}
import numpy as np


class QLearning:
    def __init__(self, S, A, gamma, eta):
        self.Q = np.zeros((S, A))
        self.A, self.gamma, self.eta = A, gamma, eta

    def act(self, s, epsilon, rng):
        """Epsilon-greedy action in state s."""
        if rng.random() < epsilon:
            return rng.randrange(self.A)
        return int(np.argmax(self.Q[s]))

    def update(self, s, a, r, t, end):
        """Move Q[s, a] towards r + gamma * max_a' Q[t, a'] (just r if t is an end state)."""
        target = r if end else r + self.gamma * self.Q[t].max()
        self.Q[s, a] += self.eta * (target - self.Q[s, a])
```

1. `act` first decides whether to explore, so a random action is taken with probability $\epsilon$ and the greedy one otherwise. The random action may also be the greedy one, which is why in the frequency test the greedy action has probability $0.6+0.4/4=0.7$.
2. `np.argmax` returns the first maximal index, the smallest tied action.
3. `update` is $\hat Q(s,a)\gets(1-\eta)\hat Q(s,a)+\eta\,\text{target}$. The target uses the greedy value of $t$, not the action the policy will take there; this is what makes Q-learning off-policy.
4. In the chain test the updates converge to $Q_{\text{opt}}$: moving right from state $s$ is worth $\gamma^{2-s}$, staying is worth $\gamma$ times the value of $s$.
:::

::: {.solution for="prob-cs229hw-4-q5" status="draft"}
The simulator and the parameters of the starter files ($\alpha=0.05$, $\gamma=0.99$, $100$ states, actions $-1$ and $1$, $Q=0$ at the start) in Python. The target is $0$ when the car reaches the top, as the episode ends there.

```{.python}
import math


def mountain_car(pos, vel, a):
    vel = vel + 0.001 * a - 0.0025 * math.cos(3 * pos)
    pos = pos + vel
    if pos < -1.2:
        vel = 0.0
    absorb = pos > 0.5
    pos = max(min(pos, 0.5), -1.2)
    vel = max(min(vel, 0.07), -0.07)
    s = 10 * math.floor(10 * (pos + 1.2) / (1.7 + 1e-10))
    s += math.floor(10 * (vel + 0.07) / (0.14 + 1e-10))
    return pos, vel, s, absorb


def qlearning(episodes, alpha=0.05, gamma=0.99):
    q = [[0.0, 0.0] for _ in range(100)]
    steps_per_episode = []
    for _ in range(episodes):
        pos, vel, s, absorb = mountain_car(0.0, -math.pi / 6, 0)  # as in the starter
        steps = 0
        while not absorb:
            a = 0 if q[s][0] >= q[s][1] else 1                    # greedy
            pos, vel, s2, absorb = mountain_car(pos, vel, (-1, 1)[a])
            target = 0.0 if absorb else -1.0 + gamma * max(q[s2])
            q[s][a] += alpha * (target - q[s][a])
            s = s2
            steps += 1
        steps_per_episode.append(steps)
    return q, steps_per_episode
```

To plot the curve, average the steps over blocks of episodes. Over $10000$ episodes:

| episodes | mean steps to the top |
|---|---|
| 1 | 15444 |
| 1 to 100 | 511 |
| 101 to 500 | 104 |
| 501 to 1000 | 54.2 |
| 1001 to 2000 | 54.3 |
| 2001 to 10000 | 54.0 |

1. The first episode is a long random-looking search; within a few hundred episodes the number of steps falls to about $54$ and stays there.

2. No $\varepsilon$-greedy exploration is needed here: every true value is negative, so the initial $Q=0$ is optimistic, an untried action looks best and gets tried.

3. The dynamics and the greedy choice are deterministic, so repeating the experiment gives the same curve; averaging several runs, as `plot_learning_curves.m` does, changes nothing.
:::
