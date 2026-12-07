<!-- Solutions marked status="draft" were written by Claude in our own words, checked
     against the official answers; not copied. Owner to review, then remove status. -->

::: {.solution for="prob-mit6042f10-12-q4" status="draft"}
Toss the coin $n$ times and guess "biased" if the fraction $\hat p$ of heads exceeds $\frac58$, the midpoint of $\frac12$ and $\frac34$, and "fair" otherwise. We want both kinds of error to have probability at most $0.05$, whichever coin was picked.

1. *Fair coin:* $\hat p$ has mean $\frac12$ and variance $\frac1{4n}$. By Chebyshev (@thm-chebyshev-s-inequality), $\Pr(\hat p\ge\frac58)\le\Pr(|\hat p-\frac12|\ge\frac18)\le\frac{1/(4n)}{1/64}=\frac{16}n$.

2. *Biased coin:* variance $\frac{3/16}n$, so $\Pr(\hat p\le\frac58)\le\frac{(3/16)/n}{1/64}=\frac{12}n$.

3. Both are at most $0.05$ once $n\ge320$. So $320$ tosses certainly suffice.

Chebyshev is pessimistic. With the normal approximation (central limit theorem), the error for the fair coin is about $\Pr\bigl(Z\ge\frac{1/8}{1/(2\sqrt n)}\bigr)=\Pr(Z\ge\frac{\sqrt n}4)$, which is $0.05$ when $\frac{\sqrt n}4\approx1.645$, i.e. $n\approx44$; the biased coin needs slightly fewer. So in practice about $44$ tosses are enough.
:::

::: {.solution for="prob-run-of-heads-code" status="draft"}
```{.python}
import random


def mean_flips_until_run(k, trials, rng):
    """Monte Carlo estimate of the expected number of fair coin flips until
    k heads in a row first appear. rng is a random.Random; use rng.random()."""
    total = 0
    for _ in range(trials):
        flips = run = 0
        while run < k:
            flips += 1
            run = run + 1 if rng.random() < 0.5 else 0
        total += flips
    return total / trials
```

1. One trial tosses until the current run of heads reaches $k$: a head adds one to the run, a tail resets it to $0$. The number of tosses is one sample of $T$.
2. The trials are independent, so the sample mean has mean $E[T]$ and variance $\operatorname{Var}(T)/\text{trials}$ (@prp-sample-mean). For $k=3$, $\operatorname{Var}(T)=142$, so $20\,000$ trials give a standard error of about $0.08$.
3. For $k=0$ no toss is needed and the estimate is exactly $0$.
:::

::: {.solution for="prob-mit18065ps-20-q10" status="draft"}
1. Code (Python, NumPy):
```python
import numpy as np
rng = np.random.default_rng(0)
N = 10**6
A = rng.integers(0, 2, N).mean()     # 0.500418 with this seed
X = (A - 0.5) * 2 * np.sqrt(N)       # 0.836
```

2. Each sample has mean $\frac12$ and variance $\frac14$, so $A_N$ has mean $\frac12$ and standard deviation $\frac1{2\sqrt N}=0.0005$ (@prp-sample-mean). The standardised variable is $(A_N-\frac12)\big/\frac1{2\sqrt N}=(A_N-\frac12)\cdot2\sqrt N$; this run gave $0.836$. By the central limit theorem $X$ is approximately standard normal, so a value between $-2$ and $2$ is expected about $95\%$ of the time.

3. Read literally as $(A_N-\frac12)/(2\sqrt N)$ the value would be about $2\times10^{-7}$, which is not standardised; the intended divisor is the standard deviation $1/(2\sqrt N)$.
:::
