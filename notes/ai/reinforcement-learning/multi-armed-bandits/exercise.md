<!-- Added 2026-12-30 from Stanford CS234 (Winter 2026) Assignment 3, problem 4. Point values dropped. No solution: the course does not allow solutions to be published. -->

::: {.problem #prob-cs234hw-3-q4 origin="external" source="cs234hw-3-q4"}
In many experimental settings we are interested in quickly identifying the "best" of a set of potential interventions, such as finding the best of a set of experimental drugs at treating cancer, or the website design that maximizes user subscriptions. Here we may be interested in efficient pure exploration, seeking to quickly identify the best arm for future use.

In this problem, we bound how many samples may be needed to find the best or near-optimal intervention. We frame this as a multi-armed bandit with rewards bounded in $[0,1]$. Recall a bandit problem can be considered as a finite-horizon MDP with just one state ($|\mathcal S|=1$) and horizon $1$: each episode consists of taking a single action and observing a reward. In the bandit setting -- unlike in standard RL -- the action (or "arm") taken does not affect the distribution of future states. We assume a simple multi-armed bandit, meaning that $1<|\mathcal A|<\infty$. Since there is only one state, a policy is simply a distribution over actions. There are exactly $|\mathcal A|$ different deterministic policies. Your goal is to design a simple algorithm to identify a near-optimal arm with high probability.

We recall Hoeffding's inequality: if $X_1,\ldots,X_n$ are i.i.d. random variables satisfying $0\le X_i\le1$ with probability $1$ for all $i$, $\overline X=\mathbb E[X_1]=\cdots=\mathbb E[X_n]$ is the expected value of the random variables, and $\widehat X=\frac1n\sum_{i=1}^nX_i$ is the sample mean, then for any $\delta>0$ we have
$$
\Pr\Bigl(|\widehat X-\overline X|>\sqrt{\frac{\log(2/\delta)}{2n}}\Bigr)<\delta.\qquad(1)
$$
Assuming that the rewards are bounded in $[0,1]$, we propose this simple strategy: pull each arm $n_e$ times, and return the action with the highest average payout $\hat r_a$. The purpose of this exercise is to study the number of samples required to output an arm that is at least $\epsilon$-optimal with high probability. Intuitively, as $n_e$ increases the empirical average of the payout $\hat r_a$ converges to its expected value $\overline r_a$ for every action $a$, and so choosing the arm with the highest empirical payout $\hat r_a$ corresponds to approximately choosing the arm with the highest expected payout $\overline r_a$.

(a) We start by bounding the probability of the "bad event" in which the empirical mean of some arm differs significantly from its expected return. Starting from Hoeffding's inequality with $n_e$ samples allocated to every action, show that:
$$
\Pr\Bigl(\exists a\in\mathcal A\ \text{s.t.}\ |\hat r_a-\overline r_a|>\sqrt{\frac{\log(2/\delta)}{2n_e}}\Bigr)<|\mathcal A|\delta.\qquad(2)
$$
Note that, depending on your derivation, you may come up with a tighter upper bound than $|\mathcal A|\delta$. This is also acceptable (as long as you argue that your bound is tighter), but showing the inequality above is sufficient.

(b) After pulling each arm (action) $n_e$ times our algorithm returns the arm with the highest empirical mean:
$$
a^\dagger=\operatorname*{arg\,max}_a\hat r_a\qquad(3)
$$
Notice that $a^\dagger$ is a random variable. Let $a^\star=\operatorname{arg\,max}_a\overline r_a$ be the true optimal arm. Suppose that we want our algorithm to return at least an $\epsilon$-optimal arm with probability at least $1-\delta'$, as follows:
$$
\Pr\Bigl(\overline r_{a^\dagger}\ge\overline r_{a^\star}-\epsilon\Bigr)\ge1-\delta'.\qquad(4)
$$
How accurately do we need to estimate each arm in order to pick an arm that is $\epsilon$-optimal? Then derive how many total samples we need total (across all arms) to return an $\epsilon$-optimal arm with prob at least $1-\delta'$ (that satisfies Equation 4). Express your result as a function of the number of actions, the required precision $\epsilon$ and the failure probability $\delta'$.

(c) (Optional challenge, will not be graded) The above derivation only assumed the outcomes were bounded between $0$ and $1$. In practice people often assume outcomes are drawn from a parametric distribution, and under mild assumptions, one can use the central limit theorem to assume the average outcomes for an arm will follow a normal distribution. Repeat the above analysis under this assumption, for a multi-armed bandit with two arms. Is the resulting number of samples significantly smaller under these assumptions? In real settings it is often very expensive to run experiments. Do you think the method and bound derived in (a-b) would be preferable to making a normal assumption and why or why not?
:::
