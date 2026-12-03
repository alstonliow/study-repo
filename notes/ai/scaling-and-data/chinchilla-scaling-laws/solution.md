<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-isoflops-fit-code" status="draft"}
```{.python}
import numpy as np


def isoflops_fit(runs):
    best = {}
    for C, N, L in runs:
        if C not in best or L < best[C][1]:
            best[C] = (N, L)
    Cs = np.array(sorted(best))
    Ns = np.array([best[C][0] for C in Cs])
    a, log_c = np.polyfit(np.log(Cs), np.log(Ns), 1)
    return float(a), float(np.exp(log_c))
```
:::
