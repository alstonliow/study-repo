---
title: "Dual Decomposition"
sources: [res-stanford-ee364b-lectures-decomposition, res-boyd-admm-dual-decomposition]
requires: [math/optimization/first-order-methods/subgradient-method]
status: draft
---

<!-- Added 2026-12-03 from Stanford EE364B, notes "Notes on Decomposition Methods", and Boyd et al., ADMM monograph (2011), §2.1–2.2, in our own wording; proofs written out in steps. Primal decomposition, general decomposition structures, rate control and network flow examples of the EE364B notes are left out. The example is our own. -->

A problem is *separable* when it splits into independent small problems. Often the pieces are coupled only by a few shared resources, such as a total budget, a shared bandwidth or a network capacity. Dualizing the coupling constraints turns the problem into one that separates again, and the price of each shared resource is coordinated by a simple update.

::: {#def-coupled-separable-problem .definition name="Separable objective with a coupling constraint"}

The problem is

$$
\begin{array}{ll}\text{minimize}&\sum_{i=1}^Nf_i(x_i)\\ \text{subject to}&\sum_{i=1}^NA_ix_i=b,\end{array}
$$

with $x_i\in\mathbb{R}^{n_i}$, convex $f_i$, and $A_i\in\mathbb{R}^{m\times n_i}$. Without the constraint it would split into $N$ problems in the $x_i$.

:::

::: {#prp-dual-decomposition-separable .proposition name="The Lagrangian separates"}

The Lagrangian (@def-lagrangian) is $L(x,\nu)=\sum_i\bigl(f_i(x_i)+\nu^{\mathsf T}A_ix_i\bigr)-\nu^{\mathsf T}b$, so the dual function is a sum of $N$ independent minimizations,

$$
g(\nu)=-\nu^{\mathsf T}b+\sum_{i=1}^N\inf_{x_i}\bigl(f_i(x_i)+\nu^{\mathsf T}A_ix_i\bigr)=-\nu^{\mathsf T}b-\sum_{i=1}^Nf_i^*(-A_i^{\mathsf T}\nu).
$$

:::

::: {.proof}

$L(\cdot,\nu)$ is a sum of functions of the separate blocks $x_i$ plus a constant, so its infimum is the sum of the infima. The second form is the definition of the conjugate (@def-conjugate-function): $\inf_{x_i}(f_i(x_i)+\nu^{\mathsf T}A_ix_i)=-\sup_{x_i}\bigl((-A_i^{\mathsf T}\nu)^{\mathsf T}x_i-f_i(x_i)\bigr)=-f_i^*(-A_i^{\mathsf T}\nu)$.

:::

The dual problem is to maximize the concave function $g$ over $\nu$, that is, to minimize the convex function $-g$ (@def-lagrange-dual-problem). It is unconstrained when each infimum is finite, and a subgradient of $-g$ is available at the cost of the $N$ small minimizations.

::: {#prp-dual-subgradient .proposition name="A subgradient of the dual function"}

Let $\hat x_i$ minimize $f_i(x_i)+\hat\nu^{\mathsf T}A_ix_i$ for each $i$, that is, $\hat x$ minimizes $L(\cdot,\hat\nu)$. Then the constraint residual $b-\sum_iA_i\hat x_i$ is a subgradient of $-g$ at $\hat\nu$.

:::

::: {.proof}

1. For every $\nu$, $g(\nu)=\inf_xL(x,\nu)\le L(\hat x,\nu)=\sum_if_i(\hat x_i)+\nu^{\mathsf T}\bigl(\sum_iA_i\hat x_i-b\bigr)$.

2. At $\nu=\hat\nu$ equality holds because $\hat x$ minimizes $L(\cdot,\hat\nu)$, so $L(\hat x,\nu)=g(\hat\nu)+(\nu-\hat\nu)^{\mathsf T}\bigl(\sum_iA_i\hat x_i-b\bigr)$.

3. Hence $g(\nu)\le g(\hat\nu)+(\nu-\hat\nu)^{\mathsf T}(\sum_iA_i\hat x_i-b)$ for all $\nu$. Negating, $-g(\nu)\ge-g(\hat\nu)+(\nu-\hat\nu)^{\mathsf T}\bigl(b-\sum_iA_i\hat x_i\bigr)$, the subgradient inequality (@def-subgradient).

:::

::: {#def-dual-decomposition .definition name="Dual decomposition"}

*Dual decomposition* applies the subgradient method (@def-subgradient-method) to $-g$. Given prices $\nu_k$:

1. Each subsystem solves $x_i^{k+1}\in\operatorname*{arg\,min}_{x_i}\bigl(f_i(x_i)+\nu_k^{\mathsf T}A_ix_i\bigr)$, independently and possibly in parallel.
2. The coordinator updates the prices with the residual of the coupling constraint:
$$
\nu_{k+1}=\nu_k+\alpha_k\Bigl(\sum_{i=1}^NA_ix_i^{k+1}-b\Bigr).
$$

:::

::: {#fig-dual-decomposition-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[hl box] (c) at (0,2) {coordinator: price $\nu$};
\foreach \i/\x in {1/-3.2,2/0,3/3.2} {
  \node[box] (s\i) at (\x,0) {\footnotesize min $f_\i+\nu^{\mathsf T}A_\i x_\i$};
  \draw[->, faint] ([xshift=-0.3cm]c.south) -- node[lab, left] {} ([xshift=-0.3cm]s\i.north);
  \draw[->, hl] ([xshift=0.3cm]s\i.north) -- ([xshift=0.3cm]c.south);
}
\end{tikzpicture}
\end{center}
```

One round of dual decomposition: the coordinator broadcasts the price $\nu$ (faint arrows), each subsystem solves its own small problem and returns $A_ix_i$ (solid arrows), and the coordinator raises the price of resources that are over-used.

:::

The update has an economic reading. The vector $\nu$ is a price of the coupled resources; each subsystem chooses its own best action given the price, and the price goes up for the components where total demand $\sum_iA_ix_i$ exceeds the supply $b$ and goes down where it falls short.

Convergence of the dual iteration follows from the convergence of the subgradient method for $-g$ (@thm-subgradient-method-convergence), provided a dual optimal $\nu^\star$ exists (for instance under Slater's condition, @thm-slater) and the residuals are bounded: $g(\nu_k)$ approaches $d^\star=p^\star$ at the rate $O(1/\sqrt k)$ for the best iterate. Primal iterates $x^k$ are generally *not* feasible before convergence, and without strict convexity of the $f_i$ the minimizers $x_i^{k+1}$ may not even be unique or may not converge. When every $f_i$ is strongly convex, each minimizer is unique and continuous in $\nu$, $g$ is differentiable with gradient the residual, and the price iteration is gradient ascent with a fixed small step.

::: {#exm-dual-decomposition-budget .example name="Sharing a budget"}

Minimize $\frac12\sum_{i=1}^nx_i^2$ subject to $\sum_ix_i=b$, with each $x_i$ a scalar subsystem. The subproblem $\min_{x_i}\frac12x_i^2+\nu x_i$ gives $x_i(\nu)=-\nu$, and the residual is $\sum_ix_i-b=-n\nu-b$. The price update $\nu_{k+1}=\nu_k+\alpha(-n\nu_k-b)=(1-n\alpha)\nu_k-\alpha b$ converges for $0<\alpha<2/n$ to $\nu^\star=-b/n$, where every subsystem plays $x_i=b/n$, the optimal equal split.

:::

The method is simple and parallel but slow, and it needs a unique, bounded subproblem solution at each price: if some $f_i$ is linear in a direction, $f_i(x_i)+\nu^{\mathsf T}A_ix_i$ is unbounded below for prices where it has a nonzero slope. The alternating direction method of multipliers (@sec-math-optimization-further-methods-admm) repairs these weaknesses by adding a quadratic penalty to the Lagrangian.
