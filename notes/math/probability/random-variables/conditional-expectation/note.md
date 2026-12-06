---
title: "Conditional Expectation"
sources: [mcs-18.4]
requires: [math/probability/random-variables/expectation-and-variance]
aliases: [math/probability/discrete/conditional-expectation]   # old ids (moved)
status: draft
---
---
---

<!-- Rewritten 2026-12-06 in review after MIT 6.042J, Mathematics for Computer Science (2015), §18.4.5–18.4.6, in our own words. -->

Expectations, like probabilities, can be conditioned on an event. The main use is to split a hard expectation into simple cases: find the average in each case and weight it by the probability of the case.

::: {#def-conditional-expectation .definition name="Conditional expectation"}

Let $X$ be a random variable and $A$ an event with $\Pr(A)>0$. The *conditional expectation* of $X$ given $A$ is
$$E[X\mid A]=\sum_xx\Pr(X=x\mid A),$$
the expectation of $X$ under the conditional probabilities $\Pr(\,\cdot\mid A)$ (@def-conditional-probability), when the sum converges absolutely.

:::

For a fair die $D$, $E[D\mid D\ge4]=\frac{4+5+6}3=5$, while $E[D]=\frac72$.

::: {#thm-total-expectation .theorem name="Law of total expectation"}

If the events $A_1,A_2,\dots$ partition the sample space and each has positive probability, then
$$E[X]=\sum_iE[X\mid A_i]\Pr(A_i).$$

:::

::: {.proof}

1. By the law of total probability (@thm-law-of-total-probability), $\Pr(X=x)=\sum_i\Pr(X=x\mid A_i)\Pr(A_i)$ for every value $x$.

2. Multiply by $x$ and sum over $x$. The double sum converges absolutely (its absolute version is $E[|X|]$), so the order of summation may be exchanged:
   $$E[X]=\sum_x\sum_ix\Pr(X=x\mid A_i)\Pr(A_i)=\sum_i\Pr(A_i)\sum_xx\Pr(X=x\mid A_i)=\sum_iE[X\mid A_i]\Pr(A_i).$$

:::

::: {#fig-conditional-expectation-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (r) at (0,0) {$E[X]$};
\node[box] (a0) at (4,1.3) {$E[X\mid A_1]$};
\draw (r.east) -- node[edge label] {$\Pr(A_1)$} (a0.west);
\node[box] (a1) at (4,0) {$E[X\mid A_2]$};
\draw (r.east) -- node[edge label] {$\Pr(A_2)$} (a1.west);
\node[box] (a2) at (4,-1.3) {$E[X\mid A_3]$};
\draw (r.east) -- node[edge label] {$\Pr(A_3)$} (a2.west);
\end{tikzpicture}
\end{center}
```

The law of total expectation: average the conditional means $E[X\mid A_i]$ over the partition, weighting each by $\Pr(A_i)$

:::

The mean height of a person is the mean height of men times the proportion of men plus the same for women. Linearity also holds under conditioning: $E[aX+bY\mid A]=aE[X\mid A]+bE[Y\mid A]$.

The law is most useful when the cases are "what happens at the first step" and the process then starts afresh.

::: {#exm-mean-time-to-failure .example name="Mean time to failure"}

A system fails each hour, independently, with probability $p>0$. Let $C$ be the hour of the first failure and $m=E[C]$ (finite, since $\Pr(C>k)=(1-p)^k$). Condition on the first hour:

1. With probability $p$ it fails in hour $1$, and then $C=1$.

2. With probability $1-p$ it survives, and the process starts afresh, so $E[C\mid\text{survive hour 1}]=1+m$.

3. By @thm-total-expectation, $m=p\cdot1+(1-p)(1+m)$, so $pm=1$ and $m=\frac1p$.

This is the mean of the geometric distribution (@prp-standard-distributions-1-4), found without summing a series.

:::

::: {#exm-conditional-expectation-two-children .example name="Waiting for a pattern"}

Flip a fair coin until heads appears twice in a row, and let $T$ be the number of flips. Let $a=E[T]$ and $b$ the expected number of further flips when the last flip was heads. Conditioning on the next flip,
$$a=1+\tfrac12b+\tfrac12a,\qquad b=1+\tfrac12\cdot0+\tfrac12a.$$
Substituting the second into the first, $a=\frac32+\frac34a$, so $a=6$ (compare @exm-two-heads).

:::
