<!-- Added 2026-12-30: the run is our own, computed by script. The Atari example was moved here from note.md (source comment there). -->

::: {#exm-deep-q-networks-run .example name="One DQN update on three transitions" level="easy"}

*Problem:* A linear network has $Q(s,a;\theta)=w_as+b_a$ for the actions $a=0,1$. The trained weights are $w=(1,-0.5)$ and $b=(0,1)$. The target weights are $w^-=(0.5,0)$ and $b^-=(0.5,0.5)$. Take $\gamma=0.9$, step size $\eta=0.1$, and the mean squared loss of the batch below. The third episode was cut by a time limit, so its $d$ is $0$.

*Solution:*

1. The batch, with the current value $q=Q(s,a;\theta)$ and the two pairs of values at $s'$ (action $0$, action $1$):

| $j$ | $s$ | $a$ | $r$ | $s'$ | $d$ | $q$ |
|---|---|---|---|---|---|---|
| 1 | 1 | 0 | 1 | 2 | 0 | 1 |
| 2 | 2 | 1 | 0 | 3 | 1 | 0 |
| 3 | -1 | 0 | 2 | 0.5 | 0 | -1 |

| $j$ | target net at $s'$ | trained net at $s'$ |
|---|---|---|
| 1 | (1.5, 0.5) | (2, 0) |
| 2 | (2, 0.5) | (3, -0.5) |
| 3 | (0.75, 0.5) | (0.5, 0.75) |

2. Targets $y=r+\gamma(1-d)\max_{a'}Q(s',a';\theta^-)$:

| $j$ | $y$ | $q-y$ |
|---|---|---|
| 1 | 2.35 | -1.35 |
| 2 | 0 | 0 |
| 3 | 2.675 | -3.675 |

The loss is $(1.35^2+0+3.675^2)/3=5.109$.

3. The gradient of the mean is $\frac23\sum(q-y)\,s$ for $w_a$ and $\frac23\sum(q-y)$ for $b_a$, both summed over the transitions with action $a$.

| weight | gradient | new value |
|---|---|---|
| $w_0$ | 1.55 | 0.845 |
| $w_1$ | 0 | -0.5 |
| $b_0$ | -3.35 | 0.335 |
| $b_1$ | 0 | 1 |

4. With the new weights $q=(1.18,\,0,\,-0.51)$, and the loss against the same targets is $3.838$.

5. Double DQN (@def-double-dqn) picks the action with the trained net of step 1 and reads its value in the target net. Its targets are $2.35$, $0$ and $2.45$. Only the third differs: the trained net prefers action $1$ there, worth $0.5$ in the target net.

6. A soft update with $\rho=0.9$ (@def-target-network), used instead of a copy, gives $w^-=(0.5345,\,-0.05)$ and $b^-=(0.4835,\,0.55)$ from the new weights.

:::

::: {#exm-dqn-atari .example name="The Atari network"}

Mnih et al. train one network and one set of hyperparameters on seven Atari 2600 games, with the screen pixels, the score and the legal actions as the only inputs. A screen of $210\times160$ pixels is converted to grey, scaled to $110\times84$ and cropped to $84\times84$; the last four frames are stacked, so the state is an $84\times84\times4$ array. The network (@def-q-network with $K$ between $4$ and $18$ outputs) has two convolutional layers and a fully connected layer: $16$ filters of size $8\times8$ with stride $4$, $32$ filters of size $4\times4$ with stride $2$, and $256$ units, all with rectifier nonlinearities, followed by a linear output layer.

Without padding the feature maps have sizes $20\times20\times16$ and $9\times9\times32=2592$. The weights and biases then number $4112+8224+663{,}808=676{,}144$, plus $257K$ in the output layer: $677{,}172$ for $K=4$ (our computation).

The training uses RMSProp on minibatches of $32$, a replay memory of the last million frames, $\epsilon$ decreasing linearly from $1$ to $0.1$ over the first million frames, and rewards clipped to $\{-1,0,1\}$ so that one learning rate suits all games. The agent sees every fourth frame only, repeating its action on the skipped frames. It beat the previous methods on six of the seven games and a human expert on three of them.

:::
