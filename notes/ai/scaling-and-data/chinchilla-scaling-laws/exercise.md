::: {#prob-isoflops-fit-code .problem .coding origin="adapted" source="res-cs336-assignments-ps3" packages="numpy"}
Implement the IsoFLOPs fit of @def-isoflops in NumPy as `isoflops_fit(runs)`.

- `runs` is a list of `(compute, params, loss)` triples. For every distinct compute budget take the run with the lowest loss; this gives pairs $(C_i,N_{\mathrm{opt}}(C_i))$.
- Fit $\log N_{\mathrm{opt}}=a\log C+\log c$ by least squares over these pairs and return `(a, c)`, so that $N_{\mathrm{opt}}\approx c\,C^{a}$.

```{.python .starter}
import numpy as np


def isoflops_fit(runs):
    """Return (a, c) with N_opt = c * C**a."""
    ...
```

```{.python .tests}
import numpy as np


def make_runs(a, c, budgets):
    runs = []
    for C in budgets:
        n_opt = c * C ** a
        for f in (0.25, 0.5, 1.0, 2.0, 4.0):
            N = n_opt * f
            runs.append((C, N, 2.0 + 0.3 * np.log(f) ** 2 + 0.01 * np.log10(C)))
    return runs


def test_recovers_exponent_and_constant():
    runs = make_runs(0.5, 0.1, [1e18, 1e19, 1e20, 1e21])
    a, c = isoflops_fit(runs)
    assert abs(a - 0.5) < 1e-9 and abs(c - 0.1) < 1e-6 * 0.1


def test_extrapolates_to_a_larger_budget():
    a, c = isoflops_fit(make_runs(0.46, 0.35, [1e17, 1e18, 1e19]))
    assert abs(c * (1e23) ** a / (0.35 * 1e23 ** 0.46) - 1) < 1e-6


def test_order_of_runs_does_not_matter():
    runs = make_runs(0.5, 0.1, [1e18, 1e19, 1e20])
    shuffled = runs[::-1]
    assert np.allclose(isoflops_fit(runs), isoflops_fit(shuffled))
```
:::
