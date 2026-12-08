::: {#prob-reinforce-code .problem .coding origin="adapted" source="res-stanford-cs221-hw-mountaincar" packages="numpy"}
Implement the REINFORCE update (@def-reinforce) for a softmax policy with linear scores (@def-stochastic-policy):
$$\pi_\theta(a\mid s)=\frac{\exp(\boldsymbol\theta_a\cdot\boldsymbol\phi(s))}{\sum_{b}\exp(\boldsymbol\theta_b\cdot\boldsymbol\phi(s))},$$
where $\boldsymbol\theta_a$ is row $a$ of the parameter matrix $\theta$ of shape `(A, d)` and `phi(s)` returns $\boldsymbol\phi(s)$ of shape `(d,)`.

Write `reinforce_update(theta, phi, rollout, gamma, eta)`. `rollout` is a list of triples `(s, a, r)`: in state `s` the policy took action `a` and received reward `r`. With the utility $u(\tau)=\sum_t\gamma^t r_t$, return the parameters after one REINFORCE step of size `eta`. Do not change `theta`.

```{.python .starter}
import numpy as np


def reinforce_update(theta, phi, rollout, gamma, eta):
    """One REINFORCE step for a softmax policy with scores theta @ phi(s)."""
    ...
```

```{.python .tests}
import numpy as np

phi = lambda s: np.array([1.0, s])


def log_lik(theta, rollout):
    total = 0.0
    for s, a, _ in rollout:
        z = theta @ phi(s)
        total += z[a] - np.log(np.sum(np.exp(z)))
    return total


def num_grad(f, x, h=1e-6):
    g = np.zeros_like(x)
    for i in np.ndindex(x.shape):
        e = np.zeros_like(x)
        e[i] = h
        g[i] = (f(x + e) - f(x - e)) / (2 * h)
    return g


def test_matches_gradient_of_log_likelihood():
    rng = np.random.default_rng(7)
    theta = rng.normal(size=(3, 2))
    rollout = [(0.5, 2, 1.0), (-1.0, 0, 0.0), (2.0, 1, 3.0)]
    gamma, eta = 0.9, 0.1
    u = 1.0 + 0.9 * 0.0 + 0.81 * 3.0
    new = reinforce_update(theta, phi, rollout, gamma, eta)
    assert new.shape == theta.shape
    expected = theta + eta * u * num_grad(lambda th: log_lik(th, rollout), theta)
    assert np.allclose(new, expected, atol=1e-6)


def test_hand_step():
    theta = np.zeros((2, 2))
    # pi = (1/2, 1/2); grad log pi(1 | s) has rows -phi/2 and +phi/2
    new = reinforce_update(theta, phi, [(1.0, 1, 4.0)], 1.0, 0.5)
    assert np.allclose(new, [[-1.0, -1.0], [1.0, 1.0]])
    assert not theta.any(), "theta was modified"


def test_zero_utility_changes_nothing():
    theta = np.ones((2, 2))
    assert np.allclose(reinforce_update(theta, phi, [(0.3, 0, 0.0), (0.1, 1, 0.0)], 0.9, 1.0), theta)


def test_rewarded_action_becomes_likelier():
    theta = np.zeros((2, 2))
    new = reinforce_update(theta, phi, [(0.0, 1, 1.0)], 1.0, 0.1)
    z = new @ phi(0.0)
    assert z[1] > z[0]
```
:::

<!-- Added 2026-12-08 from UC Berkeley CS285 (Fall 2023) Homework 2, analysis. The MDP of the first two questions is drawn in the handout; the text below describes it completely. The fourth analysis question (importance sampling on a chain MDP) is not included, since its MDP exists only as a figure. -->

::: {.problem #prob-cs285hw-2-q1 origin="external" source="cs285hw-2-q1"}
Consider the following infinite-horizon MDP with two states, $s_1$ and a terminal state $s_F$. At each step, the agent stays in state $s_1$ and receives reward $1$ if it takes action $a_1$, and receives reward $0$ and terminates the episode (moving to $s_F$) otherwise. Parametrize the policy as stationary (not dependent on time) with a single parameter:
$$
\pi_\theta(a_1\mid s_1)=\theta,\qquad\pi_\theta(a_2\mid s_1)=1-\theta.
$$
Applying policy gradients.

(a) Use policy gradients to compute the gradient of the expected return $R(\tau)$ with respect to the parameter $\theta$. Do not use discounting.

Hint: to compute $\sum_{k=1}^\infty k\alpha^{k-1}$, you can write
$$
\sum_{k=1}^\infty k\alpha^{k-1}=\sum_{k=1}^\infty\frac{d}{d\alpha}\alpha^k=\frac{d}{d\alpha}\sum_{k=1}^\infty\alpha^k.
$$
(b) Compute the expected return of the policy $\mathbb{E}_{\tau\sim\pi_\theta}R(\tau)$ directly. Compute the gradient of this expression with respect to $\theta$ and verify that this matches the policy gradient.
:::

::: {.problem #prob-cs285hw-2-q2 origin="external" source="cs285hw-2-q2"}
In the MDP and with the policy $\pi_\theta$ of the previous problem, compute the variance of the policy gradient in closed form and describe the properties of the variance with respect to $\theta$. For what value(s) of $\theta$ is variance minimal? Maximal? (Once you have an exact expression for the variance you can eyeball the min/max).

Hint: Once you have it expressed as a sum of terms $P(\theta)/Q(\theta)$ where $P$ and $Q$ are polynomials, you can use a symbolic computing program (Mathematica, SymPy, etc) to simplify to a single rational expression.
:::
