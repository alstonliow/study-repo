::: {.problem #prob-cs364ae-9-q72 origin="external" source="cs364ae-9-q72"}
Prove that for every $\epsilon\in(0,\frac12]$ and $x\in[0,1]$,
$$(1-\epsilon)^x\le(1-\epsilon x)$$
and
$$(1+\epsilon)^x\le(1+\epsilon x).$$
[Hint: Here's one way you could structure your proof. For fixed $\epsilon$, let $f_\epsilon(x)$ and $g_\epsilon(x)$ denote the functions on the left- and right-hand sides. Verify that $f_\epsilon(0)=g_\epsilon(0)$, $f_\epsilon(1)=g_\epsilon(1)$, $f_\epsilon'(0)<g_\epsilon'(0)$, and $f_\epsilon$ is convex.]
:::

::: {.problem #prob-cs364ae-9-q73 origin="external" source="cs364ae-9-q73"}
The multiplicative weights algorithm, as described in lecture, requires knowledge of the time horizon $T$ to set the parameter $\epsilon$. Modify the algorithm so that it doesn't need to know $T$ in advance and continues to have time-averaged external regret $O(\sqrt{\ln n}/\sqrt T)$.

[Hint: There is no need to redo the previous analysis from scratch. For example, you could consider restarting the algorithm each time you get to a day $t$ of the form $2^i$.]
:::

::: {.problem #prob-cs364ae-9-q74 origin="external" source="cs364ae-9-q74"}
Suppose we modify the multiplicative weights algorithm so that the weight update step is $w^{t+1}(a):=w^t(a)\cdot(1-\epsilon c^t(a))$ (rather than $w^{t+1}(a):=w^t(a)\cdot(1-\epsilon)^{c^t(a)}$). Show that this algorithm also has regret $O(\sqrt{\ln n}/\sqrt T)$.

[Hint: This time you should redo the analysis from class, making minor modifications as necessary.]
:::

::: {.problem #prob-cs364ae-9-q75 origin="external" source="cs364ae-9-q75"}
Modify the online decision-making setting so that every time step $t$ an adversary chooses a payoff vector $\pi^t:A\to[0,1]$ rather than a cost vector. The time-averaged external regret is now defined as $\frac1T\max_{a\in A}\sum_{t=1}^T\pi^t(a)-\frac1T\sum_{t=1}^T\pi^t(a^t)$.

Suppose we modify the multiplicative weights algorithm so that the weight update step is $w^{t+1}(a):=w^t(a)\cdot(1+\epsilon)^{\pi^t(a)}$ (rather than $w^{t+1}(a):=w^t(a)\cdot(1-\epsilon)^{c^t(a)}$). Show that this algorithm has regret $O(\sqrt{\ln n}/\sqrt T)$.

[Hint: Redo the analysis from class, making minor modifications as necessary. Use Exercise 72.]
:::

::: {.problem #prob-cs364ae-9-q76 origin="external" source="cs364ae-9-q76"}
We assumed in class that costs are bounded between $0$ and $1$. Suppose instead they are bounded between $0$ and $c_{\max}$. Explain how to make minor modifications to the multiplicative weights algorithm so that it has time-averaged regret $O(c_{\max}\cdot\sqrt{\ln n}/\sqrt T)$. (You can assume that $T$ is known.) Note this implies $O(c_{\max}^2\ln n/\epsilon^2)$ steps to achieve regret $\epsilon$.
:::

::: {.problem #prob-cs364ap-4-q29 origin="external" source="cs364ap-4-q29"}
Recall the set-up for online regret-minimization: there is a fixed set $A$ of actions; each day $t=1,\dots,T$ you pick an action $a^t\in A$ (possibly from a probability distribution) based only on information from previous days; and then a cost vector $c^t:A\to[0,1]$ is unveiled. The goal is to design a (randomized) algorithm that, for every sequence of cost vectors, has small expected average regret. [Recall that the (average, per time-step) regret is the difference between your average cost ($\frac1T\sum_{t=1}^Tc^t(a^t)$) and that of the best fixed action ($\min_{a\in A}\frac1T\sum_{t=1}^Tc^t(a)$).]

(a) Suppose that, every day, you pick the action that performed best in the past (i.e., that minimizes the cumulative cost $\sum_{s=1}^{t-1}c^s(a)$ over $a\in A$). Show that, in the worst case, the average regret of this algorithm is $\Omega(1)$ as $T\to\infty$.

(b) Let's consider the following randomized pre-processing step: independently for each action $a$, initialize the starting cumulative cost to a geometric random variable $-X_a$ with parameter $\epsilon$ (i.e., to the number of coin flips needed until you get ``heads'', assuming that the probability of ``heads'' is $\epsilon$). Then, every day, you pick the action that minimizes the perturbed cumulative cost $-X_a+\sum_{s=1}^{t-1}c^s(a)$ over $a\in A$.

First prove that, for each day $t$, with probability at least $1-\epsilon$, the smallest perturbed cumulative cost of an action prior to day $t$ is at least $1$ less than the second-smallest perturbed cumulative cost of an action prior to day $t$.

(c) As a thought experiment, consider the (unimplementable) algorithm that, every day, picks the action that minimizes the perturbed cumulative cost $-X_a+\sum_{s=1}^{t}c^s(a)$ over $a\in A$, taking into account the current day's cost vector. Prove that the average regret of this algorithm is at most $(\max_aX_a)/T$.

(d) Prove that $\mathbb E[\max_aX_a]=O(\epsilon^{-1}\log n)$, where $n$ is the number of actions.

(e) Use (c) and (d) to prove that, for a suitable choice of $\epsilon$, the algorithm in (b) has expected average regret $O\!\left(\sqrt{\frac{\log n}T}\right)$, just like the multiplicative weights algorithm covered in class. (Make any assumptions you want about how ties between actions are broken.)
:::
