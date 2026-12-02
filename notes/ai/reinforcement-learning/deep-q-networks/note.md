---
title: "Deep Q-Networks and Experience Replay"
sources: [res-mnih-2013-dqn-background, res-mnih-2013-dqn-deep-q-learning, res-mnih-2013-dqn-architecture, res-mnih-2013-dqn-experiments]
requires: [ai/reinforcement-learning/function-approximation, ai/convolutional-networks/convolutional-layers]
status: draft
---

<!-- Added 2026-12-03 from Mnih et al., Playing Atari with Deep Reinforcement Learning (arXiv 1312.5602, 2013), sections 2, 4, 4.1 and 5, in our own wording. The variance proposition and its proof, and the size computations in the example, are our own. The paper has no target network; that idea comes from later work whose source is not in raw/, so it is mentioned in the last remark without a citation (TODO: add a source when the paper is downloaded). -->

Q-learning with function approximation (@def-q-function-approximation) works with any parametrized $Q_\theta$. A *deep Q-network* takes $Q_\theta$ to be a deep neural network, so that the agent can learn from raw inputs such as the pixels of a game screen, without hand-designed features. Two things make this hard. Neural networks are trained on (nearly) independent samples from a fixed distribution, while the successive states of an agent are strongly correlated, and the distribution changes as the agent's policy changes. And the Q-learning target depends on the weights being learned, so the problem is not a supervised one with fixed labels.

::: {#def-q-network .definition name="Q-network"}

A *Q-network* is a neural network $Q(s;\theta)\in\mathbb{R}^{K}$ that takes a state (or an encoding of the history) and returns one output per action, the estimates $Q(s,a;\theta)$ for $a=1,\dots,K$. One forward pass gives the values of all actions, which is what the greedy choice $\operatorname{arg\,max}_aQ(s,a;\theta)$ and the target $\max_{a'}Q(s',a';\theta)$ need.

:::

The alternative, a network that takes the pair $(s,a)$ as input, needs one forward pass per action. For a transition $(s,a,r,s')$ the squared loss to minimise is, with the target $y$ held constant,

$$
L(\theta)=\bigl(y-Q(s,a;\theta)\bigr)^2,\qquad y=\begin{cases}r&s'\text{ is terminal,}\\ r+\gamma\max_{a'}Q(s',a';\theta)&\text{otherwise.}\end{cases}
$$

A gradient step on it, averaged over transitions, is the update of @def-q-function-approximation. The network aims at the optimal Q-values and learns them off-policy: the data come from an $\epsilon$-greedy behaviour policy (@def-epsilon-greedy) while the update aims at the greedy one.

::: {#def-experience-replay .definition name="Experience replay"}

*Experience replay* stores every transition $e_t=(s_t,a_t,r_t,s_{t+1})$ in a *replay memory* $D$ that keeps the most recent $N$ of them. Each learning step does not use the latest transition alone, but a *minibatch* of transitions drawn uniformly at random from $D$, and takes one gradient step on the average loss over the minibatch.

:::

Replay has three advantages over updating on each transition as it arrives. Every transition can be used in many updates, which saves experience. Random minibatches mix transitions from many moments, so consecutive updates are far less correlated. And the training distribution is an average over many past behaviours, not the current one, which prevents feedback loops: if the best action is now to move left, an on-line learner receives only samples from the left, and when its policy flips to the right the data flip with it. Because the samples were produced by older parameters, learning from replay must be off-policy, which is why Q-learning fits.

::: {#prp-replay-variance .proposition name="Correlation inflates the variance of a minibatch"}

Let $Z_1,\dots,Z_m$ have the same variance $\sigma^2$ and pairwise correlation $\rho$, for instance the gradients of $m$ transitions. Then their mean has variance

$$
\operatorname{Var}\Bigl(\frac1m\sum_{j=1}^mZ_j\Bigr)=\frac{\sigma^2}{m}\bigl(1+(m-1)\rho\bigr).
$$

:::

::: {.proof}

1. The variance of a sum is the sum of all entries of the covariance matrix: $m$ diagonal terms $\sigma^2$ and $m(m-1)$ off-diagonal terms $\rho\sigma^2$.

2. So $\operatorname{Var}(\sum_jZ_j)=m\sigma^2\bigl(1+(m-1)\rho\bigr)$; divide by $m^2$.

:::

For independent samples ($\rho=0$) the variance is $\sigma^2/m$ and falls with the batch size. For $\rho>0$ it tends to $\sigma^2\rho$ as $m\to\infty$: a larger batch of consecutive, similar transitions does not help beyond a point. Sampling from a large memory brings $\rho$ close to $0$.

```{=latex}
\begin{algorithm}
\caption{Deep Q-learning with experience replay}
\begin{algorithmic}
\INPUT Environment, Q-network $Q(\cdot;\theta)$, memory capacity $N$, minibatch size $B$, exploration rate $\epsilon$, number of episodes $M$
\OUTPUT Parameters $\theta$
\STATE Initialize the replay memory $D$ (empty, capacity $N$) and $\theta$ at random
\FOR{episode $=1$ \TO $M$}
    \STATE $s\gets s_{\text{start}}$
    \WHILE{not $\text{IsEnd}(s)$}
        \STATE $a\gets$ random action with probability $\epsilon$, else $\operatorname{arg\,max}_{a'}Q(s,a';\theta)$
        \STATE take $a$; observe $r$ and $s'$; store $(s,a,r,s')$ in $D$
        \STATE sample $B$ transitions $(s_j,a_j,r_j,s_j')$ uniformly from $D$
        \STATE $y_j\gets r_j$ \textbf{if} $s_j'$ is terminal \textbf{else} $r_j+\gamma\max_{a'}Q(s_j',a';\theta)$
        \STATE take a gradient step on $\frac1B\sum_j\bigl(y_j-Q(s_j,a_j;\theta)\bigr)^2$ with $y_j$ held constant
        \STATE $s\gets s'$
    \ENDWHILE
\ENDFOR
\RETURN $\theta$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-deep-q-networks-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (e) at (0,0) {environment};
\node[hl box] (d) at (4.2,0) {replay\\memory $D$};
\node[box] (q) at (8.4,0) {Q-network\\$Q(\cdot;\theta)$};
\draw[map] (e) -- node[lab,above] {$(s,a,r,s')$} (d);
\draw[map] (d) -- node[lab,above] {minibatch} (q);
\draw[map] (q.south) -- ++(0,-1) -| node[lab,pos=0.25,below] {$\epsilon$-greedy action $a$} (e.south);
\end{tikzpicture}
\end{center}
```

The loop of deep Q-learning. The agent acts on the current network; the transitions go into the memory, and the network learns from random samples of the memory, not from the latest step.

:::

::: {#exm-dqn-atari .example name="The Atari network"}

Mnih et al. train one network and one set of hyperparameters on seven Atari 2600 games, with the screen pixels, the score and the legal actions as the only inputs. A screen of $210\times160$ pixels is converted to grey, scaled to $110\times84$ and cropped to $84\times84$; the last four frames are stacked, so the state is an $84\times84\times4$ array. The network (@def-q-network with $K$ between $4$ and $18$ outputs) has two convolutional layers and a fully connected layer: $16$ filters of size $8\times8$ with stride $4$, $32$ filters of size $4\times4$ with stride $2$, and $256$ units, all with rectifier nonlinearities, followed by a linear output layer.

Without padding the feature maps have sizes $20\times20\times16$ and $9\times9\times32=2592$. The weights and biases then number $4112+8224+663{,}808=676{,}144$, plus $257K$ in the output layer: $677{,}172$ for $K=4$ (our computation).

The training uses RMSProp on minibatches of $32$, a replay memory of the last million frames, $\epsilon$ decreasing linearly from $1$ to $0.1$ over the first million frames, and rewards clipped to $\{-1,0,1\}$ so that one learning rate suits all games. The agent sees every fourth frame only, repeating its action on the skipped frames. It beat the previous methods on six of the seven games and a human expert on three of them.

:::

The score of an episode is a noisy measure of progress, since small changes of the weights change which states are visited. A steadier one is the average, over a fixed set of states collected before training, of the largest predicted $Q$ value; the paper reports that it rose smoothly and that the training did not diverge, although nothing guarantees convergence when Q-learning is combined with a nonlinear function approximator and off-policy data.

::: {#rmk-deep-q-networks-1 .remark name="Limits and later improvements"}

Uniform sampling treats all transitions as equally useful, and the finite memory overwrites old ones by recent ones; sampling transitions from which the network can learn most is a natural refinement. Later versions of deep Q-learning also compute the target $y$ from a separate copy of the network whose weights are updated only occasionally, so that the target does not move with every step. The 2013 algorithm above does not do this. <!-- TODO: add the source for the target network when the paper is in raw/. -->

:::
