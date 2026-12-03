---
title: "The Pigou Bound: Worst Cases Are Pigou-Like"
sources: [cs364a-11]
requires: [cs/agt/price-of-anarchy/selfish-routing]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 11, in our own wording; proof written out in steps. The numbers of the table were recomputed from the closed form. -->

The main theorem of selfish routing says that the worst price of anarchy over all networks with cost functions from a class $\mathcal C$ is already attained by two-edge networks.

::: {#def-pigou-like-network .definition name="Pigou-like network"}

A *Pigou-like network* has two vertices $s,t$, two parallel edges from $s$ to $t$, a rate $r>0$, a cost function $c$ on the first edge and the constant function $c(r)$ on the second edge.

:::

The second edge is never worse than the first, so in equilibrium all traffic takes the first edge, at cost $r\,c(r)$. Routing $x$ units on the first edge costs $x\,c(x)+(r-x)\,c(r)$. Letting $x$ range over all of $[0,\infty)$ does not change the infimum because $c$ is nondecreasing.

::: {#def-pigou-bound .definition name="Pigou bound"}

For a set $\mathcal C$ of nonnegative, continuous, nondecreasing cost functions,

$$
\alpha(\mathcal C)=\sup_{c\in\mathcal C}\ \sup_{r\ge0}\ \sup_{x\ge0}\ \frac{r\,c(r)}{x\,c(x)+(r-x)\,c(r)} .
$$

:::

If $\mathcal C$ contains all constant functions, $\alpha(\mathcal C)$ is the worst price of anarchy over Pigou-like networks, hence a lower bound on the worst case over all networks.

::: {#thm-pigou-bound .theorem name="Tight price of anarchy bound (Roughgarden; Correa–Schulz–Stier-Moses)"}

In every selfish routing network with cost functions in $\mathcal C$, the price of anarchy is at most $\alpha(\mathcal C)$.

:::

::: {.proof}

Let $f$ be an equilibrium flow and $f^*$ a minimum-cost flow.

*Step 1: frozen costs.* All used paths have the same cost $L$ in $f$ and every path costs at least $L$, so

$$
\sum_Pf_P\,c_P(f)=rL,\qquad \sum_Pf^*_P\,c_P(f)\ge rL .
$$

Rewriting both sums edge by edge and subtracting gives

$$
\sum_{e}(f^*_e-f_e)\,c_e(f_e)\ \ge\ 0 .\tag{1}
$$

In words: with the edge costs frozen at their equilibrium values, no flow beats $f$.

*Step 2: one edge at a time.* Apply the definition of $\alpha(\mathcal C)$ with $c=c_e$, $r=f_e$, $x=f^*_e$:

$$
\alpha(\mathcal C)\ \ge\ \frac{f_e\,c_e(f_e)}{f^*_e\,c_e(f^*_e)+(f_e-f^*_e)\,c_e(f_e)} .
$$

Rearranged,

$$
f^*_e\,c_e(f^*_e)\ \ge\ \frac1{\alpha(\mathcal C)}\,f_e\,c_e(f_e)+(f^*_e-f_e)\,c_e(f_e).
$$

*Step 3: sum over edges.* Summing and using (1),

$$
C(f^*)\ \ge\ \frac{C(f)}{\alpha(\mathcal C)}+\underbrace{\sum_e(f^*_e-f_e)\,c_e(f_e)}_{\ge0}\ \ge\ \frac{C(f)}{\alpha(\mathcal C)} .
$$

Hence $C(f)/C(f^*)\le\alpha(\mathcal C)$. $\square$

:::

::: {#exm-pigou-bound-values .example name="Polynomial cost functions"}

For affine functions (even concave ones) $\alpha=\tfrac43$, attained by Pigou's example. For polynomials with nonnegative coefficients of degree at most $d$ the worst case is the nonlinear Pigou network of @exm-pigou, and

$$
\alpha_d=\frac{(d+1)\sqrt[d]{d+1}}{(d+1)\sqrt[d]{d+1}-d}\approx\frac{d}{\ln d}.
$$

| $d$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $\alpha_d$ | $1.33$ | $1.63$ | $1.90$ | $2.15$ |

Quartic cost functions are used as a model of road traffic, and the bound is only slightly above $2$ even there.

:::

::: {#rmk-pigou-bound-1}

The proof works for any network because the cost function appears only through one edge at a time. The same proof works for several source–sink pairs. The bound shows that inefficiency comes from highly nonlinear costs, not from the shape of the network.

:::
