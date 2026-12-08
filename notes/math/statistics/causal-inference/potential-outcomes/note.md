---
title: "Potential Outcomes and Randomized Experiments"
sources: [cmu36705-21]
requires: [math/statistics/hypothesis-testing/exact-tests]
status: draft
---

<!-- Added 2026-12-08 from CMU 36-705 Lecture 21 (sections 1-5), in our own wording. Observational studies, confounding and adjustment are not covered here. -->

Association is not causation: aspirin use goes with headaches, but aspirin does not cause them. A causal question compares what would happen to the same unit under different treatments, and the potential outcomes framework makes that precise.

::: {#def-potential-outcomes .definition name="Potential outcomes"}

Let $A\in\{0,1\}$ be a treatment and $Y$ the observed outcome. The *potential outcomes* $Y(0),Y(1)$ are the outcomes that would be observed under $A=0$ and $A=1$. The observed outcome satisfies the *consistency* relation
$$Y=Y(A)=(1-A)\,Y(0)+A\,Y(1).$$

:::

For each unit only one of $Y(0),Y(1)$ is observed, the other is missing; this is the fundamental problem of causal inference. For a continuous treatment $a$ there is a whole curve $(Y(a))_a$, of which only the value at $A$ is seen. A causal statement is meaningful only if one can say what the treatment is and what the potential outcomes would be.

::: {#def-ate .definition name="Average treatment effect"}

The *average treatment effect* is $\psi=E[Y(1)]-E[Y(0)]$, the mean outcome if everyone were treated minus the mean if nobody were. The *associational contrast* is $\alpha=E[Y\mid A=1]-E[Y\mid A=0]$.

:::

In general $E[Y(a)]\ne E[Y\mid A=a]$, so $\psi\ne\alpha$; $E[Y(a)]$ is also written $E[Y\mid\mathrm{do}(A=a)]$.

::: {#thm-randomization .theorem name="Randomization makes association causal"}

If $A$ is independent of $(Y(0),Y(1))$, as when treatment is assigned by a coin flip, then $\alpha=\psi$.

:::

::: {.proof}

1. By consistency, $E[Y\mid A=1]=E[Y(1)\mid A=1]$ and $E[Y\mid A=0]=E[Y(0)\mid A=0]$.

2. By independence, $E[Y(1)\mid A=1]=E[Y(1)]$ and $E[Y(0)\mid A=0]=E[Y(0)]$.

3. Subtracting, $\alpha=E[Y(1)]-E[Y(0)]=\psi$.

:::

Then $\psi$ is estimated by the difference of group means $\hat\alpha=\bar Y_1-\bar Y_0$, with $\bar Y_j$ the mean of the $n_j$ units having $A=j$. By the CLT, $\sqrt n(\hat\alpha-\psi)\Rightarrow N(0,\tau^2)$; for fair-coin assignment $\tau^2=2\sigma_1^2+2\sigma_0^2$ with $\sigma_j^2=\operatorname{Var}[Y\mid A=j]$, since each group has about $n/2$ units. This is why companies run randomized trials.

## Fisher's exact test of the sharp null

::: {#def-sharp-null .definition name="Sharp null hypothesis"}

The *sharp null* says that the treatment has no effect on any unit: $Y_i(0)=Y_i(1)$ for every $i$.

:::

Under the sharp null both potential outcomes of each unit are known, equal to the observed $Y_i$. Rerunning the assignment mechanism, that is, permuting the treatment labels $A_1,\dots,A_n$ as the randomisation would, gives the exact null distribution of any test statistic such as $|\hat\alpha|$. The p-value is the proportion of rerandomised assignments with a statistic at least as large as the observed one. This is the permutation test (@def-permutation-test), now justified by the randomisation rather than by an assumption about the data distribution.
