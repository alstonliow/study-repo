::: {.problem #prob-cs231na-1-q12 origin="external" source="cs231na-1-q12"}
AdaGrad, like Adam, is a per-parameter optimization method that uses the following update rule:

```
cache += dw**2
w += - learning_rate * dw / (np.sqrt(cache) + eps)
```

John notices that when he was training a network with AdaGrad that the updates became very small, and that his network was learning slowly. Using your knowledge of the AdaGrad update rule, why do you think the updates would become very small? Would Adam have the same issue?
:::

::: {#prob-adam-update-code .problem .coding origin="adapted" source="res-stanford-cs231n-assignments-ps1" packages="numpy"}
Write `adam_update(w, g, m, v, t, lr=1e-3, beta1=0.9, beta2=0.999, eps=1e-8)`, one step of Adam (@def-adam) at step number `t` (starting at $1$). The arrays `w`, `g` (the gradient), `m` and `v` have the same shape; return the new `(w, m, v)` without changing the arguments in place.

```{.python .starter}
import numpy as np


def adam_update(w, g, m, v, t, lr=1e-3, beta1=0.9, beta2=0.999, eps=1e-8):
    """One Adam step; returns the new (w, m, v)."""
    ...
```

```{.python .tests}
import numpy as np


def test_constant_gradient_moves_by_lr():
    w, m, v = np.array([1.0, -2.0]), np.zeros(2), np.zeros(2)
    g = np.array([0.5, -3.0])
    for t in range(1, 4):
        w_new, m, v = adam_update(w, g, m, v, t, lr=0.1, eps=0.0)
        assert np.allclose(w_new - w, [-0.1, 0.1])
        w = w_new
    assert np.allclose(m, (1 - 0.9**3) * g)


def test_first_step_by_hand():
    w, m, v = adam_update(np.array([0.0]), np.array([2.0]), np.zeros(1), np.zeros(1), 1, lr=1.0)
    assert np.allclose(m, [0.2]) and np.allclose(v, [0.004])
    assert np.allclose(w, [-2.0 / (2.0 + 1e-8)])


def test_inputs_unchanged():
    w, g, m, v = np.ones(3), np.ones(3), np.zeros(3), np.zeros(3)
    adam_update(w, g, m, v, 1)
    assert np.all(w == 1) and np.all(m == 0) and np.all(v == 0)
```
:::

::: {.problem #prob-cs224na-2-q4 origin="external" source="cs224na-2-q4"}
Recall the standard Stochastic Gradient Descent update rule:
$$\boldsymbol\theta_{t+1}\leftarrow\boldsymbol\theta_t-\alpha\nabla_{\boldsymbol\theta_t}J_{\text{minibatch}}(\boldsymbol\theta_t),$$
where $t+1$ is the current timestep, $\boldsymbol\theta$ is a vector containing all of the model parameters, ($\boldsymbol\theta_t$ is the model parameter at time step $t$, and $\boldsymbol\theta_{t+1}$ is the model parameter at time step $t+1$), $J$ is the loss function, $\nabla_{\boldsymbol\theta}J_{\text{minibatch}}(\boldsymbol\theta)$ is the gradient of the loss function with respect to the parameters on a minibatch of data, and $\alpha$ is the learning rate. Adam Optimization uses a more sophisticated update rule with two additional steps.

i. First, Adam uses a trick called momentum by keeping track of $\mathbf{m}$, a rolling average of the gradients:
$$\mathbf{m}_{t+1}\leftarrow\beta_1\mathbf{m}_t+(1-\beta_1)\nabla_{\boldsymbol\theta_t}J_{\text{minibatch}}(\boldsymbol\theta_t),\qquad\boldsymbol\theta_{t+1}\leftarrow\boldsymbol\theta_t-\alpha\mathbf{m}_{t+1},$$
where $\beta_1$ is a hyperparameter between $0$ and $1$ (often set to $0.9$). Briefly explain in 2–4 sentences (you don't need to prove mathematically, just give an intuition) how using $\mathbf{m}$ stops the updates from varying as much and why this low variance may be helpful to learning, overall.

ii. Adam extends the idea of momentum with the trick of adaptive learning rates by keeping track of $\mathbf{v}$, a rolling average of the magnitudes of the gradients:
$$\mathbf{m}_{t+1}\leftarrow\beta_1\mathbf{m}_t+(1-\beta_1)\nabla_{\boldsymbol\theta_t}J_{\text{minibatch}}(\boldsymbol\theta_t),$$
$$\mathbf{v}_{t+1}\leftarrow\beta_2\mathbf{v}_t+(1-\beta_2)\bigl(\nabla_{\boldsymbol\theta_t}J_{\text{minibatch}}(\boldsymbol\theta_t)\odot\nabla_{\boldsymbol\theta_t}J_{\text{minibatch}}(\boldsymbol\theta_t)\bigr),$$
$$\boldsymbol\theta_{t+1}\leftarrow\boldsymbol\theta_t-\alpha\,\mathbf{m}_{t+1}/\sqrt{\mathbf{v}_{t+1}},$$
where $\odot$ and $/$ denote elementwise multiplication and division (so $\mathbf{z}\odot\mathbf{z}$ is elementwise squaring) and $\beta_2$ is a hyperparameter between $0$ and $1$ (often set to $0.99$). Since Adam divides the update by $\sqrt{\mathbf{v}}$, which of the model parameters will get larger updates? Why might this help with learning? Briefly explain in 2–4 sentences.
:::

::: {#prob-adamw-step-code .problem .coding origin="adapted" source="res-cs336-assignments-ps1" packages="numpy"}
Implement one step of AdamW (@def-adamw) in NumPy as `adamw_step(theta, g, m, v, t, lr, beta1, beta2, eps, wd)`.

- `t` is the step number starting at $1$; `m` and `v` are the moment estimates before the step.
- Update `m` and `v`, apply the bias corrections, and return `(theta_new, m_new, v_new)` with $\theta\leftarrow\theta-\eta\bigl(\hat m/(\sqrt{\hat v}+\varepsilon)+\lambda\theta\bigr)$.
- Do not modify the arguments in place.

```{.python .starter}
import numpy as np


def adamw_step(theta, g, m, v, t, lr, beta1, beta2, eps, wd):
    """One AdamW step with decoupled weight decay; returns (theta, m, v)."""
    ...
```

```{.python .tests}
import numpy as np


def test_weight_decay_alone_shrinks_parameters():
    theta = np.array([2.0, -4.0])
    new, m, v = adamw_step(theta, np.zeros(2), np.zeros(2), np.zeros(2), 1, 0.1, 0.9, 0.999, 1e-8, 0.5)
    assert np.allclose(new, theta * (1 - 0.1 * 0.5))
    assert np.allclose(m, 0) and np.allclose(v, 0)


def test_first_step_moves_by_lr_in_the_gradient_direction():
    theta = np.array([1.0, 1.0])
    g = np.array([3.0, -0.2])
    new, m, v = adamw_step(theta, g, np.zeros(2), np.zeros(2), 1, 0.01, 0.9, 0.999, 1e-12, 0.0)
    assert np.allclose(new, theta - 0.01 * np.sign(g), atol=1e-6)
    assert np.allclose(m, 0.1 * g) and np.allclose(v, 0.001 * g ** 2)


def test_second_step_and_no_in_place_update():
    theta = np.array([0.5])
    m0, v0 = np.array([0.2]), np.array([0.04])
    g = np.array([0.1])
    new, m, v = adamw_step(theta, g, m0, v0, 2, 0.1, 0.9, 0.99, 1e-8, 0.01)
    mm = 0.9 * 0.2 + 0.1 * 0.1
    vv = 0.99 * 0.04 + 0.01 * 0.01
    expected = 0.5 - 0.1 * ((mm / (1 - 0.9 ** 2)) / (np.sqrt(vv / (1 - 0.99 ** 2)) + 1e-8) + 0.01 * 0.5)
    assert np.allclose(new, expected)
    assert m0[0] == 0.2 and v0[0] == 0.04 and theta[0] == 0.5
```
:::

::: {#prob-cosine-schedule-code .problem .coding origin="adapted" source="res-cs336-assignments-ps1"}
Write `cosine_lr(t, lr_max, lr_min, warmup, total)`, the learning rate at iteration $t$ of a cosine schedule with linear warm-up.

- For $t<$ `warmup` the rate is `lr_max * t / warmup`.
- For `warmup` $\le t\le$ `total` it is $\alpha_{\min}+\tfrac12\bigl(1+\cos(\pi\,\tfrac{t-\text{warmup}}{\text{total}-\text{warmup}})\bigr)(\alpha_{\max}-\alpha_{\min})$.
- For $t>$ `total` it is `lr_min`.

```{.python .starter}
import math


def cosine_lr(t, lr_max, lr_min, warmup, total):
    ...
```

```{.python .tests}
import math


def test_warmup_is_linear():
    assert cosine_lr(0, 1.0, 0.1, 10, 100) == 0.0
    assert math.isclose(cosine_lr(5, 1.0, 0.1, 10, 100), 0.5)


def test_peak_and_end_of_cosine():
    assert math.isclose(cosine_lr(10, 1.0, 0.1, 10, 100), 1.0)
    assert math.isclose(cosine_lr(100, 1.0, 0.1, 10, 100), 0.1)


def test_midpoint_and_after():
    assert math.isclose(cosine_lr(55, 1.0, 0.1, 10, 100), 0.55)
    assert cosine_lr(500, 1.0, 0.1, 10, 100) == 0.1


def test_monotone_decay_after_warmup():
    vals = [cosine_lr(t, 2.0, 0.2, 5, 50) for t in range(5, 51)]
    assert all(a >= b for a, b in zip(vals, vals[1:]))
```
:::
