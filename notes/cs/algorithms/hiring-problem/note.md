---
title: "The Hiring Problem"
sources: [clrs3e-5.1]
requires: [cs/algorithms/randomized-algorithms]
status: draft
---

<!-- Added 2026-12-09 after CLRS 3e, Sections 5.1 and 5.2 (indicator analysis, randomized version), in our own words; proofs written out in steps. -->

An employment agency sends one candidate per day. Interviewing costs a little, but hiring costs a lot, since the current assistant is fired and the agency is paid. The rule is to always keep the best candidate seen so far, so whenever a new candidate is better than the current assistant, hire. How much will this cost? The same question arises whenever we scan a sequence and keep a running maximum: how often does the current winner change?

Number the candidates $1,\dots,n$ in order of arrival, and let candidate $0$ be a dummy who is worse than everyone.

```{=latex}
\begin{algorithm}
\caption{Hire-assistant}
\begin{algorithmic}
\INPUT Candidates $1,\dots,n$ arriving in this order
\OUTPUT The best candidate
\STATE $best\gets0$
\FOR{$i=1$ to $n$}
    \STATE interview candidate $i$
    \IF{candidate $i$ is better than candidate $best$}
        \STATE $best\gets i$ and hire candidate $i$
    \ENDIF
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

::: {#fig-hiring-problem-1 .animation}
Hire-assistant on the third order of @exm-hiring-counts: a candidate is hired when better than all before.
:::

## The cost

Let interviewing cost $c_i$ and hiring cost $c_h$ with $c_h\gg c_i$, and let $X$ be the number of hires. Then the total cost is $c_in+c_hX$. The first term is the same for every order of arrival, so only $X$ matters.

In the worst case every candidate is hired: this happens when the candidates arrive in strictly increasing order of quality, and the cost is $c_in+c_hn$. At the other extreme, if the best candidate comes first, there is a single hire. We do not control the order, so we ask what happens on average.

## Probabilistic analysis

To take an average we must assume a distribution of the inputs. Here the only information that matters is the relative ranking of the candidates, so assume that the $n!$ possible rankings are equally likely.

::: {#def-random-order-assumption .definition name="Random order of arrival"}

The candidates arrive in *random order* if the arrival order is a uniformly random permutation of their ranks: each of the $n!$ orders has probability $1/n!$.

:::

::: {#thm-expected-hires .theorem name="Expected number of hires"}

If the candidates arrive in random order, the expected number of hires is
$$E[X]=H_n=1+\frac12+\dots+\frac1n=\ln n+O(1),$$
so the expected hiring cost is $O(c_h\ln n)$.

:::

::: {.proof}

1. Let $X_i$ indicate that candidate $i$ is hired (@def-indicator-variable). Then $X=X_1+\dots+X_n$, and $E[X_i]=\Pr[\text{candidate }i\text{ is hired}]$ by @prp-expectation-of-indicator.

2. Candidate $i$ is hired exactly when they are better than each of candidates $1,\dots,i-1$, that is, when they are the best of the first $i$ candidates.

3. In a uniformly random order, the first $i$ candidates are in a uniformly random relative order, so each of them is equally likely to be the best of those $i$. Hence $E[X_i]=1/i$.

4. By linearity of expectation (@thm-linearity-of-expectation), no independence being needed,
$$E[X]=\sum_{i=1}^nE[X_i]=\sum_{i=1}^n\frac1i=H_n.$$

5. By @cor-harmonic-bounds, $\ln(n+1)\le H_n\le1+\ln n$, so $E[X]=\ln n+O(1)$.

:::

So the average hiring cost is far smaller than the worst case of $n$ hires: about $\ln n$ hires, for instance fewer than $3$ on average among $10$ candidates ($H_{10}\approx2.93$).

## Randomizing the algorithm

The analysis above assumed something about the input. If the agency sends candidates in an order we do not trust, we can impose the distribution ourselves: permute the candidates uniformly at random (@sec-cs-algorithms-random-permutations) before running Hire-assistant. This is *Randomized-hire-assistant*.

::: {#prp-randomized-hire .proposition name="Randomized hiring"}

For every input order, the expected number of hires of Randomized-hire-assistant is $H_n$, so the expected hiring cost is $O(c_h\ln n)$.

:::

::: {.proof}

1. After the random permutation, the order in which candidates are examined is a uniformly random permutation of their ranks, whatever the original order was.

2. This is the situation of @def-random-order-assumption, so @thm-expected-hires applies.

:::

The difference is where the randomness lives. In probabilistic analysis the algorithm is deterministic and the average is over inputs, so an unlucky input exists; with the randomized algorithm the average is over its own coin flips, and no input is bad for it. Only unlucky random choices are. Randomized algorithms are introduced in @sec-cs-algorithms-randomized-algorithms.

The number of hires for three orders of ten candidates, and a check of $E[X]=H_n$ by listing all orders, are in @exm-hiring-counts.
