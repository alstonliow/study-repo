<!-- Adapted (own wording) from UC Berkeley CS 70, Fall 2020, Note 17, §1-3 (source keys cs70-17.1 to cs70-17.3, in note.md). -->

::: {#exm-polling .example name="How large a poll?" level="easy"}
To estimate the proportion $p$ of voters for a party to within $\varepsilon=0.1$ with confidence $95\%$ ($\delta=0.05$), @cor-coin-bias-sample-size asks for
$$n\ge\frac1{4\cdot0.01\cdot0.05}=500$$
people, chosen independently at random. The answer does not depend on the size of the population.
:::

::: {#exm-spread-and-sample-size .example name="Spread and sample size" level="easy"}
Two distributions have the same mean $\mu=100$, but standard deviations $\sigma=10$ and $\sigma=100$. To estimate the mean to within $10\%$ ($\varepsilon=0.1$) with failure probability $\delta=0.05$, @cor-mean-estimation-sample-size asks for
$$n\ge\Bigl(\frac{10}{100}\Bigr)^2\cdot\frac1{0.01\cdot0.05}=0.01\cdot2000=20
\qquad\text{and}\qquad
n\ge\Bigl(\frac{100}{100}\Bigr)^2\cdot2000=2000$$
samples. The variance is $100$ times larger, and so is the sample size.
:::

