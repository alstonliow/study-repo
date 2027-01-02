<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs285hw-3-q1" status="draft"}
**TD-learning bias: No.** The backup takes a maximum over noisy estimates, and $\mathbb E\max_{a'}\hat Q(s',a')\ge\max_{a'}Q(s',a')$, in general strictly (@prp-max-overestimation).

**Tabular learning.** I read the assumption as: every batch contains every pair $(s,a)$. The table entry $Q_{\phi_{k+1}}(s,a)$ is then the average of the targets of that pair.

| data | $N$ | I | II | III |
|---|---|---|---|---|
| on-policy | $1$ | no | no | yes |
| on-policy | $>1$ | no | no | yes |
| on-policy | $\to\infty$ | yes | no | yes |
| off-policy | $1$ | no | no | yes |
| off-policy | $>1$ | no | no | no |
| off-policy | $\to\infty$ | no | no | no |

1. I holds only for Monte Carlo returns of $\pi_k$ itself. With bootstrapping the target depends on $Q_{\phi_k}$, and off-policy returns estimate the values of $\pi'$.

2. II never holds: with fixed $B$ the noise of the targets stays, and the maximum or the greedy choice turns it into bias.

3. III for $N=1$ is value iteration, as the target involves no action of the data policy. On-policy with $N>1$, the expected target follows $\pi_k$ (greedy for $Q_{\phi_k}$) for $N$ backups, which is modified policy iteration and still converges to $Q^\star$ (not proved here). Off-policy with $N>1$, the intermediate rewards come from $\pi'$, and the fixed point is not $Q^\star$ in general.

**Variance.** Highest for $N\to\infty$, where the target sums all future random rewards; lowest for $N=1$, with a single one.

**Function approximation.** Only the last statement is true.

1. $N=1$, unbiased for $Q^{\pi_k}$: no, the target is a bootstrapped $\mathcal BQ_{\phi_k}$.

2. $N=1$, converges to $Q^\star$: no. The class contains every $Q^\pi$ but not necessarily $\mathcal BQ_\phi$, and fitting followed by backup need not be a contraction.

3. Finite $N>1$: no, for the same reason.

4. $N\to\infty$: yes. The targets are returns of $\pi_k$, so with infinite on-policy data covering all pairs the fit recovers $Q^{\pi_k}$, which the class can represent, and this is exact policy iteration.

**Multistep importance sampling.** Weight each term by the likelihood ratio of the actions after the first one:
$$\phi_{k+1}\leftarrow\arg\min_{\phi\in\Phi}\sum_{j,t}w_{j,t}\,\big(y_{j,t}-Q_\phi(\mathbf s_{j,t},\mathbf a_{j,t})\big)^2,\qquad w_{j,t}=\prod_{t'=t+1}^{t+N-1}\frac{\pi(\mathbf a_{j,t'}\mid\mathbf s_{j,t'})}{\pi'(\mathbf a_{j,t'}\mid\mathbf s_{j,t'})}.$$

1. The action $\mathbf a_{j,t}$ needs no ratio, since $Q$ is conditioned on it, and the action at $t+N$ is not taken from the data.

2. The weighted fit at $(\mathbf s,\mathbf a)$ is $\mathbb E_{\pi'}[wy]/\mathbb E_{\pi'}[w]$, where $\mathbb E_{\pi'}[w]=1$ and $\mathbb E_{\pi'}[wy]=\mathbb E_\pi[y]$.

3. $N=1$: the product is empty, $w=1$, nothing changes.

4. $N\to\infty$: the formula stays correct and the bootstrap term disappears, but $w$ is a product over the whole rest of the trajectory. For the greedy $\pi$ it is $0$ as soon as one action differs, so few samples count and the variance is huge.
:::

::: {.solution for="prob-cs234hw-2-q1" status="draft"}
**(a)** Tabular Q-learning keeps one number per pair and learns from each transition as it comes.

1. Line 1: remove the replay buffer, and with it line 10.

2. Line 2: initialise a table $Q(s,a)$, for example with zeros. Remove line 3.

3. Line 8: $a_t=\arg\max_aQ(s_t,a)$, read from the table.

4. Lines 11, 12 and 19: remove the minibatch and its loop; use the transition $(s_t,a_t,r_t,s_{t+1})$ just observed.

5. Lines 13 to 17: $y_t=r_t$ if $s_{t+1}$ is terminal, else $y_t=r_t+\gamma\max_{a'}Q(s_{t+1},a')$, with $Q$ itself.

6. Line 18: $Q(s_t,a_t)\leftarrow Q(s_t,a_t)+\alpha\big(y_t-Q(s_t,a_t)\big)$ with a learning rate $\alpha$.

7. Line 20: remove it.

**(b)** Make the state space huge: for example let the rover's position be continuous, or let the state be the picture of its camera. Then almost no state is visited twice, most table entries are never updated, and nothing learned in one state carries over to similar ones. A network that computes $Q$ from the state generalises between them. (A very long line with rewards only at the ends already slows the table badly, since the reward travels back one state per update.)
:::
