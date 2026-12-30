<!-- Added 2026-12-08 from UC Berkeley CS285 (Fall 2023) Homework 3, section 1 (Multistep Q-Learning); the problem is stated as one problem with the shared setup first, the point values dropped. The coding sections of the homework are not included. -->

::: {.problem #prob-cs285hw-3-q1 origin="external" source="cs285hw-3-q1"}
Consider the $N$-step variant of Q-learning described in lecture. We learn $Q_{\phi_{k+1}}$ with the following updates:
$$
y_{j,t}\leftarrow\Bigl(\sum_{t'=t}^{t+N-1}\gamma^{t'-t}r_{j,t'}\Bigr)+\gamma^N\max_{\mathbf a_{j,t+N}}Q_{\phi_k}(\mathbf s_{j,t+N},\mathbf a_{j,t+N}),
$$
$$
\phi_{k+1}\leftarrow\operatorname*{arg\,min}_{\phi\in\Phi}\sum_{j,t}\bigl(y_{j,t}-Q_\phi(\mathbf s_{j,t},\mathbf a_{j,t})\bigr)^2 .
$$
In these equations, $j$ indicates an index in the replay buffer of trajectories $\mathcal{D}_k$. We first roll out a batch of $B$ trajectories to update $\mathcal{D}_k$ and compute the target values in the first equation. We then fit $Q_{\phi_{k+1}}$ to these target values with the second. After estimating $Q_{\phi_{k+1}}$, we can then update the policy through an argmax:
$$
\pi_{k+1}(\mathbf a_t\mid\mathbf s_t)\leftarrow\begin{cases}1&\text{if }\mathbf a_t=\arg\max_{\mathbf a_t}Q_{\phi_{k+1}}(\mathbf s_t,\mathbf a_t)\\0&\text{otherwise.}\end{cases}
$$
We repeat these three steps $K$ times to improve the policy. In this question, you will analyze some properties of this algorithm: initialize a random policy $\pi_0$ and $\phi_0\sim\Phi$; for $k=0,\dots,K-1$ update $\mathcal{D}_{k+1}$ with $B$ new rollouts from $\pi_k$, compute the targets, update $Q_{\phi_{k+1}}$, and update $\pi_{k+1}$; return $\pi_K$.

**TD-learning bias.** We say an estimator $f_{\mathcal{D}}$ of $f$ constructed using data $\mathcal{D}$ sampled from process $P$ is *unbiased* when $\mathbb{E}_{\mathcal{D}\sim P}[f_{\mathcal{D}}(x)-f(x)]=0$ at each $x$. Assume $\hat Q$ is a noisy (but unbiased) estimate for $Q$. Is the Bellman backup $\mathcal{B}\hat Q=r(s,a)+\gamma\max_{a'}\hat Q(s',a')$ an unbiased estimate of $\mathcal{B}Q$? (Yes / No)

**Tabular learning.** Consider the following statements:

- I. $Q_{\phi_{k+1}}$ is an unbiased estimate of the $Q$ function of the last policy, $Q^{\pi_k}$.
- II. As $k\to\infty$ for some fixed $B$, $Q_{\phi_k}$ is an unbiased estimate of $Q^*$, i.e., $\lim_{k\to\infty}\mathbb{E}[Q_{\phi_k}(s,a)-Q^*(s,a)]=0$.
- III. In the limit of infinite iterations and data we recover the optimal $Q^*$, i.e., $\lim_{k,B\to\infty}\mathbb{E}\,[\|Q_{\phi_k}-Q^*\|_\infty]=0$.

Assume: the state and action spaces are finite; every batch contains at least one experience for each action taken in each state; in the tabular setting, $Q_\phi$ can express any function, i.e., $\{Q_\phi:\phi\in\Phi\}=\mathbb{R}^{S\times A}$. When learning *on-policy*, $\mathcal{D}_k$ is set to contain only the set of $B$ new rollouts of $\pi$ (so $|\mathcal{D}_k|=B$); thus we only train on rollouts from the current policy. When learning *off-policy*, we use a fixed dataset $\mathcal{D}_k=\mathcal{D}$ of $B$ trajectories from another policy $\pi'$. Indicate which of the statements I–III always hold in the following cases. No justification is required. For each of on-policy and off-policy learning in the tabular setting: (i) $N=1$; (ii) $N>1$; (iii) in the limit as $N\to\infty$ (no bootstrapping).

**Variance of $Q$ estimate.** Which of the three cases ($N=1$, $N>1$, $N\to\infty$) would you expect to have the highest-variance estimate of $Q$ for fixed dataset size $B$ in the limit of infinite iterations $k$? Lowest-variance?

**Function approximation.** Now say we want to represent $Q$ via function approximation rather than with a tabular representation. Assume that for any deterministic policy $\pi$ (including the optimal policy $\pi^*$), function approximation can represent the true $Q^\pi$ exactly. Which of the following statements are true?

- When $N=1$, $Q_{\phi_{k+1}}$ is an unbiased estimate of the $Q$-function of the last policy $Q^{\pi_k}$.
- When $N=1$ and in the limit as $B\to\infty$, $k\to\infty$, $Q_{\phi_k}$ converges to $Q^*$.
- When $N>1$ (but finite) and in the limit as $B\to\infty$, $k\to\infty$, $Q_{\phi_k}$ converges to $Q^*$.
- When $N\to\infty$ and in the limit as $B\to\infty$, $k\to\infty$, $Q_{\phi_k}$ converges to $Q^*$.

**Multistep importance sampling.** We can use importance sampling to make the $N$-step update work off-policy with trajectories drawn from an arbitrary policy. Rewrite the least-squares update of $\phi_{k+1}$ to correctly approximate a $Q_{\phi_k}$ that improves upon $\pi$ when it is trained on data $\mathcal{D}$ consisting of $B$ rollouts of some other policy $\pi'(\mathbf a_t\mid\mathbf s_t)$. Do we need to change it when $N=1$? What about as $N\to\infty$? You may assume that $\pi'$ always assigns positive mass to each action. [Hint: re-weight each term in the sum using a ratio of likelihoods from the policies $\pi$ and $\pi'$.]
:::

<!-- Added 2026-12-30 from Stanford CS234 (Winter 2026) Assignment 2, problem 1; the pseudocode it refers to is set as in these notes, line numbers kept. Point values dropped. No solution: the course does not allow solutions to be published. -->

::: {.problem #prob-cs234hw-2-q1 origin="external" source="cs234hw-2-q1"}
All questions in the section pertain to DQN. The pseudocode for DQN is provided below.

1. Initialize replay buffer $D$
2. Initialize action-value function $Q$ with random weights $\theta$
3. Initialize target action-value function $\hat Q$ with weights $\theta^-=\theta$
4. **for** episode $=1,M$ **do**
5.    Receive initial state $s_1$
6.    **for** $t=1,T$ **do**
7.       With probability $\epsilon$ select a random action $a_t$
8.       otherwise select $a_t=\operatorname{arg\,max}_aQ(s_t,a;\theta)$
9.       Execute action $a_t$ and observe reward $r_t$ and state $s_{t+1}$
10.       Store transition $(s_t,a_t,r_t,s_{t+1})$ in $D$
11.       Sample random minibatch $B$ of transitions from $D$
12.       **for** each transition $(s_j,a_j,r_j,s_{j+1})$ in $B$ **do**
13.          **if** $s_{j+1}$ is terminal **then**
14.             Set $y_j=r_j$
15.          **else**
16.             Set $y_j=r_j+\gamma\max_{a'}\hat Q(s_{j+1},a';\theta^-)$
17.          **end if**
18.          Perform gradient descent step on $(y_j-Q(s_j,a_j;\theta))^2$ with respect to network parameters $\theta$
19.       **end for**
20.       Every $C$ steps reset $\hat Q=Q$ by setting $\theta^-=\theta$
21.    **end for**
22. **end for**

In this pseudocode:

- $D$ is the replay buffer which stores transitions.
- $\theta$ are the weights of the Q-network, which are adjusted during training.
- $\theta^-$ are the weights of the target network, which are periodically updated to match $\theta$.
- $M$ is the number of episodes over which the training occurs.
- $T$ is the maximum number of steps in each episode.
- $\epsilon$ is the exploration rate, which is typically decayed over time.
- $\gamma$ is the discount factor, used to weigh future rewards.
- $C$ is the frequency with which to update the target network's weights.

(a) What lines in the DQN pseudocode have to be changed to recover the tabular Q-learning algorithm and what would you change them to?

(b) In lecture 2, we introduced a Mars rover problem. What changes to the Mars Rover example may be made such that the tabular Q-learning algorithm will perform extremely poorly? (and then, for example, one might need to use a different algorithm such as DQN)

*Note (these notes):* Part (c) of the handout, on the use of the replay buffer, is left out: the note itself treats it. The Mars rover of the lecture lives on a line of $7$ states, moves left or right, and is rewarded only in the two outermost states.
:::
