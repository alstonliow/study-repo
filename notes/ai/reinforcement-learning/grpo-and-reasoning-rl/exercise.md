::: {.problem #prob-cs336a-5-q2 origin="external" source="cs336a-5-q2"}
Let $\pi_\theta$ define a policy over the binary action space $\mathcal A=\{0,1\}$ with $\pi_\theta(A=1)=p=\sigma(\theta)$, where $\sigma$ represents the sigmoid function $\sigma(\theta)=\frac1{1+e^{-\theta}}$. Our binary reward function will assign reward $1$ to action $A=1$ and reward $0$ otherwise, or $r(A)=\mathbb 1\{A=1\}$.

(a) Let the policy gradient estimator be given by
$$\frac1n\sum_{i=1}^{n}r(A_i)\nabla_\theta\log\pi_\theta(A_i)$$
given $n$ samples $A_i\overset{\text{iid}}{\sim}\pi_\theta$. What is the variance of this estimator?

*Deliverable:* An expression in terms of $n$ and $p$, accompanied by a derivation.

(b) Let the baseline-adjusted policy gradient estimator be given by
$$\frac1n\sum_{i=1}^{n}\bigl(r(A_i)-b\bigr)\nabla_\theta\log\pi_\theta(A_i)$$
given $n$ samples $A_i\overset{\text{iid}}{\sim}\pi_\theta$. What is the variance of this estimator?

*Deliverable:* An expression in terms of $n$, $b$, and $p$, accompanied by a derivation and some discussion.

(c) What is the resulting variance if we substitute the "population mean" baseline $b=p$? Compare this variance to that of the unadjusted policy gradient estimator: is it always lower, always higher, or sometimes higher or lower depending on $p$?
:::

::: {.problem #prob-cs336a-5-q13 origin="external" source="cs336a-5-q13"}
Before running any experiments, think about the difference between normalizing each sequence by sequence length, versus normalizing all sequences by the same constant. What are the pros and cons of each approach? Are there specific settings or examples where one approach seems better?

*Deliverable:* A few sentences of discussion.
:::

::: {#prob-group-advantages-code .problem .coding origin="adapted" source="res-cs336-assignments-ps5" packages="numpy"}
Implement the group-relative advantages of @def-grpo in NumPy as `group_advantages(rewards, group_size, eps=1e-6)`.

- `rewards` is a one-dimensional array of length $B\cdot G$ with $G=$ `group_size`; the responses of prompt $i$ occupy the consecutive entries $iG,\dots,iG+G-1$.
- For each group compute the mean $\mu$ and the population standard deviation $\sigma$ (divide by $G$), and return, in the same order, $(r-\mu)/(\sigma+\varepsilon)$.

```{.python .starter}
import numpy as np


def group_advantages(rewards, group_size, eps=1e-6):
    """(r - mean) / (std + eps) within each consecutive group of size group_size."""
    ...
```

```{.python .tests}
import numpy as np


def test_binary_rewards_give_plus_minus_one():
    a = group_advantages(np.array([1.0, 0.0, 0.0, 1.0]), 4)
    assert np.allclose(a, [1, -1, -1, 1], atol=1e-5)


def test_rare_success_gets_a_large_advantage():
    a = group_advantages(np.array([1.0, 0.0, 0.0, 0.0]), 4)
    assert np.allclose(a, [1.7320508, -0.5773503, -0.5773503, -0.5773503], atol=1e-5)


def test_constant_groups_give_zero_and_groups_are_independent():
    a = group_advantages(np.array([1.0, 1.0, 1.0, 1.0, 3.0, 1.0, 0.0, 2.0]), 4)
    assert np.allclose(a[:4], 0.0)
    assert np.allclose(a[4:].mean(), 0.0, atol=1e-6)
    assert a.shape == (8,)
```
:::

::: {#prob-clipped-policy-loss-code .problem .coding origin="adapted" source="res-cs336-assignments-ps5" packages="numpy"}
Implement the clipped token-level policy-gradient loss of @def-ppo for responses of equal length in NumPy as `clipped_pg_loss(logp, logp_old, adv, eps)`.

- `logp` and `logp_old` have shape `(B, T)`: the log-probabilities of the sampled tokens under the current and the old policy; `adv` has shape `(B,)`, one advantage per response.
- With $w=\exp(\text{logp}-\text{logp\_old})$, the objective of response $b$ is $\frac1T\sum_t\min\bigl(A_bw_{bt},\ A_b\operatorname{clip}(w_{bt},1-\varepsilon,1+\varepsilon)\bigr)$. Return the *loss*, the negative of the mean objective over the $B$ responses.

```{.python .starter}
import numpy as np


def clipped_pg_loss(logp, logp_old, adv, eps):
    """Negative mean over responses of the average clipped token objective."""
    ...
```

```{.python .tests}
import numpy as np


def test_on_policy_loss_is_minus_mean_advantage():
    lp = np.log(np.full((2, 3), 0.3))
    assert np.isclose(clipped_pg_loss(lp, lp, np.array([1.0, -3.0]), 0.2), 1.0)


def test_positive_advantage_is_capped_above():
    old = np.zeros((1, 1))
    new = np.log(np.full((1, 1), 1.5))       # ratio 1.5
    assert np.isclose(clipped_pg_loss(new, old, np.array([2.0]), 0.2), -2.0 * 1.2)


def test_negative_advantage_is_capped_below():
    old = np.zeros((1, 1))
    new = np.log(np.full((1, 1), 0.5))       # ratio 0.5
    assert np.isclose(clipped_pg_loss(new, old, np.array([-1.0]), 0.2), 0.8)


def test_inside_the_clip_range_nothing_is_clipped():
    old = np.zeros((1, 2))
    new = np.log(np.array([[1.1, 0.9]]))
    assert np.isclose(clipped_pg_loss(new, old, np.array([1.0]), 0.2), -1.0)
    assert np.isclose(clipped_pg_loss(new, old, np.array([-2.0]), 0.2), 2.0)
```
:::
