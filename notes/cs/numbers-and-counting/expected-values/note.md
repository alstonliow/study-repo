---
title: "Expected Values in Programs"
sources: []
requires: [math/probability/random-variables/indicator-variables, math/probability/random-variables/conditional-expectation]
aliases: [cs/algorithm-patterns/expected-values]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-24 in our own words; the examples are our own (checked by computation). TODO: add a source if one is integrated later. -->

How does a program compute an expected value? Summing over all outcomes is almost never possible. There are three ways around it: add up expectations of simple parts, move probabilities through states, or solve an equation for each state.

## Add up simple parts

Write the quantity as a sum of indicators (@def-indicator-variable) and add their probabilities (@thm-linearity-of-expectation). The parts may depend on each other. For the number of inversions in a random sequence the parts are the *pairs*:
$$E[\text{inversions}]=\sum_{i<j}\Pr(a_i>a_j).$$
For two independent values uniform on $\{1,2\}$ this is $\Pr(a_1=2,a_2=1)=\frac14$. Each pair needs only its own small calculation.

*Largest value.* For a maximum the probability of "at most $k$" is easier than that of "exactly $k$". Let $X$ be the largest of $n$ independent values uniform on $\{1,\dots,m\}$. Then $\Pr(X\le k)=(k/m)^n$, and
$$E[X]=\sum_{k=1}^mk\left[\Bigl(\frac km\Bigr)^n-\Bigl(\frac{k-1}m\Bigr)^n\right].$$
For $n=m=2$ this is $1\cdot\frac14+2\cdot\frac34=\frac74$. Compute $(k/m)^n$ as a power of the fraction: $k^n$ and $m^n$ alone overflow.

## Move probabilities forward

If the process runs through *states*, let $p_t(x)$ be the probability of being in state $x$ after $t$ steps. Start with $p_0$, and in each step let every state $x$ give the share $p_t(x)\cdot\Pr(x\to y)$ to each next state $y$. For the sum of several dice the states are the sums so far. Two dice give $3$ or $4$ with probability $\frac{2+3}{36}=\frac5{36}$.

If several independent objects move, run this once for each object. Let $p^{(r)}(x)$ be the probability that object $r$ ends in $x$. The probability that none of them is in $x$ at the end is $\prod_r(1-p^{(r)}(x))$, and the sum over $x$ is the expected number of empty places.

## An equation for each state

Let $E(x)$ be the expected number of further steps, or the expected cost, from state $x$. Look at the next step only:

::: {#prp-expectation-first-step .proposition name="First step"}

Let a process move from state $x$ to state $y$ with probability $P(x,y)$, independently of the past, and let a step from $x$ cost $c(x)$. Let $E(x)$ be the expected total cost until a final state is reached, with $E=0$ in the final states. If these expectations are finite, then for every other state
$$E(x)=c(x)+\sum_yP(x,y)\,E(y).$$

:::

::: {.proof}

After the first step, which costs $c(x)$, the process goes on from $y$ as if it had started there. So given that the first step leads to $y$, the expected cost is $c(x)+E(y)$. The law of total expectation (@thm-total-expectation) averages this over $y$.

:::

*No way back.* If the process never returns to a state, the equations are a dynamic program: compute the final states first, or use memoization. The probability of *winning* obeys the same relation with cost $0$. Its value is $1$ in the final states that win and $0$ in those that lose.

*Staying in place.* Often the only possible return is from $x$ to $x$ itself. Then solve the equation for $E(x)$:
$$E(x)=\frac{c(x)+\sum_{y\ne x}P(x,y)\,E(y)}{1-P(x,x)}.$$

::: {#exm-expected-waiting .example name="Waiting for three different cards"}

In each step one of $3$ cards is drawn at random and put back. How many steps does it take on average to see all three? Let $E(k)$ be the expected number of further steps when $k$ cards are still missing.

1. *Equation:* with probability $\frac k3$ a missing card appears, otherwise nothing changes:
   $$E(k)=1+\frac k3E(k-1)+\frac{3-k}3E(k),\qquad E(0)=0.$$
2. *Solved for $E(k)$:* $E(k)=\frac3k+E(k-1)$.
3. *Values:* $E(1)=3$, $E(2)=\frac32+3=\frac92$, $E(3)=1+\frac92=\frac{11}2$.

:::

So a step that succeeds with probability $p$ takes $1/p$ tries on average. If longer returns are possible, the equations are a system of linear equations (@sec-math-probability-markov-chains-hitting-times). With many states a general solver is too slow. But often the equations can be ordered so that each one brings in only one new unknown. Then call the first unknown $X$, write the others one after another as $a+bX$, and get $X$ from the last equation. Modulo a prime this is exact. With `double` the rounding errors can grow at every step, so a long chain may give a completely wrong result.

## Two ways to print the answer

*Decimal numbers.* Use `double` and print enough digits. Adding probabilities is safe. Subtracting two almost equal numbers loses digits, so avoid it.

*Modulo a prime $q$.* Some problems ask for the fraction $a/b$ as $a\cdot b^{-1}\bmod q$ (@def-modular-inverse). Then compute with residues from the start: $\frac12$ is $500\,000\,004$ modulo $10^9+7$. All rules for fractions stay true as long as no denominator is divisible by $q$. Comparing such residues with $<$ has no meaning.
