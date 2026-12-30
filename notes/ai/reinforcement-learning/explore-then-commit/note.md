---
title: "Explore-Then-Commit"
sources: [res-lattimore-bandits-explore-then-commit]
requires: [ai/reinforcement-learning/multi-armed-bandits, math/probability/limit-theorems/chernoff-bounds]
status: draft
---

<!-- Repaired 2026-12-30: the condition of the two-arm bound made strict, the number in the example corrected (the theorem has n-mk, not n), and our own gap-free choice of m added. -->

<!-- Added 2026-12-03 from Lattimore and Szepesvári, Bandit Algorithms (2020), chapter 6 (explore-then-commit), in our own wording. We assume rewards in an interval of length $2$ and use Hoeffding's inequality, where the book assumes 1-subgaussian rewards, and split the failure event in two, so our constants differ from the book's; the choice of $m$ and the numbers in the example are our own. -->

How much regret does a bandit player pay (@def-bandit-regret) if it first learns which arm is best and only then uses it? This is the simplest way to separate exploring from exploiting.

::: {#def-explore-then-commit .definition name="Explore-then-commit"}

*Explore-then-commit* (ETC) with exploration parameter $m\ge1$ pulls each of the $k$ arms $m$ times, in turn (rounds $1,\dots,mk$), and then pulls, in all remaining rounds, an arm with the highest empirical mean $\hat\mu_i$ of the exploration phase (ties broken arbitrarily).

:::

Throughout, rewards lie in an interval of length $2$, say $[-1,1]$ (the analysis only needs the tail bound that this gives, @thm-hoeffding-inequality): for $s$ independent rewards of an arm with mean $\mu$ and empirical mean $\hat\mu$,

$$
\Pr(\hat\mu-\mu\ge\varepsilon)\le e^{-s\varepsilon^2/2},\qquad \Pr(\mu-\hat\mu\ge\varepsilon)\le e^{-s\varepsilon^2/2}.
$$

::: {#thm-etc-regret .theorem name="Regret of explore-then-commit"}

For $1\le m\le n/k$,

$$
R_n\ \le\ m\sum_{i=1}^k\Delta_i\ +\ (n-mk)\sum_{i=1}^k2\Delta_i\,e^{-m\Delta_i^2/8}.
$$

:::

::: {.proof}

1. Let arm $1$ be optimal. By @lem-regret-decomposition, $R_n=\sum_i\Delta_iE[T_i(n)]$, so we bound $E[T_i(n)]$ for each $i$ with $\Delta_i>0$.

2. Arm $i$ is pulled $m$ times during exploration. Afterwards it is pulled in all $n-mk$ remaining rounds if the commit step chooses it, and in none otherwise. So $E[T_i(n)]\le m+(n-mk)\Pr(\text{commit to }i)$.

3. If ETC commits to $i$, then $\hat\mu_i\ge\hat\mu_1$. Then $\hat\mu_i\ge\mu_i+\Delta_i/2$ or $\hat\mu_1\le\mu_1-\Delta_i/2$, since otherwise $\hat\mu_i<\mu_i+\Delta_i/2=\mu_1-\Delta_i/2<\hat\mu_1$.

4. Each of the two events involves $m$ independent rewards, so by the tail bounds it has probability at most $e^{-m(\Delta_i/2)^2/2}=e^{-m\Delta_i^2/8}$. A union bound gives $\Pr(\text{commit to }i)\le2e^{-m\Delta_i^2/8}$.

5. Substitute into step 2 and then into step 1.

:::

The bound shows the trade-off. The first term, the price of exploring, grows with $m$; the second, the price of committing to a wrong arm, shrinks with $m$ exponentially.

::: {#prp-etc-two-arms .proposition name="Choosing $m$ for two arms"}

Let $k=2$ with gap $\Delta$ and $n\Delta^2>8$. With $m=\bigl\lceil\frac{8}{\Delta^2}\ln\frac{n\Delta^2}{8}\bigr\rceil$ (assumed $\le n/2$),

$$
R_n\ \le\ \Delta+\frac{8}{\Delta}\Bigl(\ln\frac{n\Delta^2}{8}+2\Bigr).
$$

:::

::: {.proof}

1. With $\Delta_1=0$ and $\Delta_2=\Delta$, @thm-etc-regret reads $R_n\le m\Delta+2n\Delta e^{-m\Delta^2/8}$.

2. The choice of $m$ gives $e^{-m\Delta^2/8}\le 8/(n\Delta^2)$, so the second term is at most $16/\Delta$.

3. Also $m\le\frac8{\Delta^2}\ln\frac{n\Delta^2}8+1$, so $m\Delta\le\frac8\Delta\ln\frac{n\Delta^2}8+\Delta$. Adding the two terms gives the claim.

:::

So the regret is of order $\frac1\Delta\log(n\Delta^2)$: logarithmic in the horizon, and large when the gap is small, since nearly equal arms are hard to tell apart.

::: {#exm-etc-numbers .example name="Numbers for two arms"}

Let $\Delta=0.5$ and $n=1000$. Then $n\Delta^2/8=31.25$, $\ln31.25\approx3.44$, and @prp-etc-two-arms takes $m=\lceil32\cdot3.44\rceil=111$ pulls per arm. Then $n-2m=778$, and the bound of @thm-etc-regret is

$$
\begin{aligned}
R_n&\le111\cdot0.5+778\cdot2\cdot0.5\,e^{-111\cdot0.25/8}\\
&\approx55.5+24.2=79.7.
\end{aligned}
$$

Always pulling the worse arm would cost $n\Delta=500$.

:::

The weakness of ETC is that the good $m$ depends on the gap $\Delta$, which the agent does not know. For two arms one can still choose $m$ from $n$ alone, at a price: take $m=\lceil n^{2/3}\rceil$, which is at most $n/2$ for $n\ge10$.

1. By @thm-etc-regret, $R_n\le m\Delta+2n\Delta e^{-m\Delta^2/8}$.

2. Rewards in $[-1,1]$ give $\Delta\le2$, so $m\Delta\le2n^{2/3}+2$.

3. As a function of $\Delta$, $\Delta e^{-m\Delta^2/8}$ is largest at $\Delta=2/\sqrt m$, where it equals $2e^{-1/2}/\sqrt m$. With $\sqrt m\ge n^{1/3}$, the second term is at most $4e^{-1/2}n^{2/3}$.

4. So for every gap

   $$
   \begin{aligned}
   R_n&\le(2+4e^{-1/2})\,n^{2/3}+2\\
   &\approx4.43\,n^{2/3}+2.
   \end{aligned}
   $$

This grows like $n^{2/3}$, much faster than $\log n$. The *upper confidence bound* algorithm (@def-ucb) does better without knowing $\Delta$: it keeps exploring, by choosing arms that could still be best. A run of both on the same rewards is in @exm-upper-confidence-bound-run.
