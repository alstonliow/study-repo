---
title: "The Subgradient Method"
sources: [res-stanford-ee364b-lectures-subgradient-method]
requires: [math/optimization/first-order-methods/subgradients]
relations:
  related: [math/optimization/foundations/gradient-descent]
status: draft
---

<!-- Added 2026-12-03 from Stanford EE364B, notes "Subgradient Methods" (Boyd, May 2014), in our own wording; the convergence proof is written out in steps. The numbers of the figure are our own (computed by hand). Polyak's step length, alternating projections and the primal-dual subgradient method of those notes are left out. -->

Gradient descent (@def-gradient-descent) needs a gradient. The subgradient method replaces it by any subgradient (@def-subgradient), so it minimizes every convex function for which one subgradient can be computed at each point.

::: {#def-subgradient-method .definition name="Subgradient method"}

For a convex $f:\mathbb{R}^n\to\mathbb{R}$, an initial point $x_1$ and step sizes $\alpha_k>0$, the *subgradient method* iterates

$$
x_{k+1}=x_k-\alpha_k g_k,\qquad g_k\in\partial f(x_k),
$$

and keeps the best point seen so far, $f^{k}_{\rm best}=\min_{i\le k}f(x_i)$.

:::

Three things differ from gradient descent. The step sizes are fixed in advance, not found by a line search. The method is *not a descent method*: $f(x_{k+1})$ can exceed $f(x_k)$, even for a small step, because $-g_k$ need not be a descent direction. That is why the best value is tracked. And since $0\in\partial f(x)$ is the optimality condition (@prp-subdifferential-basic), the method has no stopping test of the form "$g=0$": a subgradient away from $0$ can occur at a minimizer.

The usual step-size rules, all chosen before the run:

- constant step size $\alpha_k=\alpha$;
- constant step length $\alpha_k=\gamma/\lVert g_k\rVert_2$, so that $\lVert x_{k+1}-x_k\rVert_2=\gamma$;
- square summable but not summable: $\sum_k\alpha_k^2<\infty$, $\sum_k\alpha_k=\infty$ (for example $\alpha_k=a/(b+k)$);
- nonsummable diminishing: $\alpha_k\to0$, $\sum_k\alpha_k=\infty$ (for example $a/\sqrt k$).

::: {#fig-subgradient-method-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (5.2,0) node[lab,anchor=north east] {$k$};
\draw[->] (0,0) -- (0,3.1) node[lab,anchor=north west] {$f(x_k)$};
\foreach \k in {1,2,...,8} { \node[lab,tick] at ({0.6*\k-0.3},-0.25) {\k}; }
\foreach \y in {0.5,1} { \node[lab,tick] at (-0.35,{\y*2.8}) {\y}; }
\draw[hl] plot coordinates {(0.3,2.8) (0.9,1.96) (1.5,1.12) (2.1,0.28) (2.7,0.56) (3.3,0.28) (3.9,0.56) (4.5,0.28)};
\node[dot] at (0.3,2.8) {}; \node[dot] at (0.9,1.96) {}; \node[dot] at (1.5,1.12) {}; \node[dot] at (2.1,0.28) {}; \node[dot] at (2.7,0.56) {}; \node[dot] at (3.3,0.28) {}; \node[dot] at (3.9,0.56) {}; \node[dot] at (4.5,0.28) {};
\end{tikzpicture}
\end{center}
```

The subgradient method on $f(x)=|x|$ from $x_1=1$ with constant step $\alpha=0.3$ and $g_k=\operatorname{sign}(x_k)$: the values $1,0.7,0.4,0.1,0.2,0.1,0.2,\dots$ stop decreasing and alternate. The method is not a descent method, and a constant step gets only within a fixed distance of the minimum value $0$.

:::

## Convergence

::: {#thm-subgradient-method-convergence .theorem name="Convergence of the subgradient method"}

Let $f$ be convex with a minimizer $x^\star$, suppose $\lVert g\rVert_2\le G$ for all subgradients that occur, and $\lVert x_1-x^\star\rVert_2\le R$. Then for every $k$ and every choice of step sizes

$$
f^{k}_{\rm best}-f^\star\ \le\ \frac{R^2+G^2\sum_{i=1}^k\alpha_i^2}{2\sum_{i=1}^k\alpha_i}.
$$

:::

::: {.proof}

1. The key quantity is not $f$ but the distance to $x^\star$. Expand the square, using $x_{i+1}=x_i-\alpha_ig_i$:
$$
\lVert x_{i+1}-x^\star\rVert^2=\lVert x_i-x^\star\rVert^2-2\alpha_ig_i^{\mathsf T}(x_i-x^\star)+\alpha_i^2\lVert g_i\rVert^2 .
$$

2. The subgradient inequality at $x_i$ with $z=x^\star$ gives $f^\star\ge f(x_i)+g_i^{\mathsf T}(x^\star-x_i)$, that is $g_i^{\mathsf T}(x_i-x^\star)\ge f(x_i)-f^\star$. Therefore
$$
\lVert x_{i+1}-x^\star\rVert^2\le\lVert x_i-x^\star\rVert^2-2\alpha_i\bigl(f(x_i)-f^\star\bigr)+\alpha_i^2G^2 .
$$

3. Sum over $i=1,\dots,k$; the squared distances telescope. Since $\lVert x_{k+1}-x^\star\rVert^2\ge0$ and $\lVert x_1-x^\star\rVert\le R$,
$$
2\sum_{i=1}^k\alpha_i\bigl(f(x_i)-f^\star\bigr)\le R^2+G^2\sum_{i=1}^k\alpha_i^2 .
$$

4. Each $f(x_i)-f^\star\ge f^{k}_{\rm best}-f^\star$, so the left side is at least $2\bigl(f^{k}_{\rm best}-f^\star\bigr)\sum_i\alpha_i$. Divide.

:::

::: {#cor-subgradient-step-rules .corollary name="Step-size rules"}

Under the assumptions of @thm-subgradient-method-convergence:

1. Constant step size $\alpha$: $f^{k}_{\rm best}-f^\star\le\dfrac{R^2}{2k\alpha}+\dfrac{G^2\alpha}{2}$, which tends to $G^2\alpha/2$ as $k\to\infty$.
2. Constant step length $\gamma$ (so $\alpha_i=\gamma/\lVert g_i\rVert_2\ge\gamma/G$ and $\alpha_i^2\lVert g_i\rVert^2=\gamma^2$): $f^{k}_{\rm best}-f^\star\le\dfrac{R^2+\gamma^2k}{2k\gamma/G}\to G\gamma/2$.
3. Square summable but not summable, or nonsummable diminishing: $f^{k}_{\rm best}\to f^\star$.
4. With a horizon $k$ fixed in advance and $\alpha=R/(G\sqrt k)$: $f^{k}_{\rm best}-f^\star\le RG/\sqrt k$.

:::

::: {.proof}

1. Put $\alpha_i=\alpha$ in the theorem: the numerator is $R^2+kG^2\alpha^2$ and the denominator $2k\alpha$.

2. Steps 1–3 of the proof of the theorem give $2\sum_i\alpha_i(f(x_i)-f^\star)\le R^2+\sum_i\alpha_i^2\lVert g_i\rVert^2=R^2+k\gamma^2$ before $\lVert g_i\rVert\le G$ is used, and $\sum_i\alpha_i\ge k\gamma/G$ in the denominator.

3. For a square summable sequence the numerator stays bounded while $\sum_i\alpha_i\to\infty$. For a diminishing sequence, given $\epsilon>0$ choose $N$ with $\alpha_i\le\epsilon/G^2$ for $i>N$; then the terms $i>N$ contribute at most $\tfrac{\epsilon}{2}$ to the bound, and the finitely many earlier terms are divided by $\sum_i\alpha_i\to\infty$.

4. Substitute $\alpha=R/(G\sqrt k)$ in part 1: $\frac{R^2G\sqrt k}{2kR}+\frac{G^2R}{2G\sqrt k}=\frac{RG}{\sqrt k}$.

:::

So $O(1/\epsilon^2)$ iterations give an $\epsilon$-suboptimal point: $k\ge(RG/\epsilon)^2$ by part 4. This is slow, but it does not depend on the dimension $n$, and in high dimension no method that only queries subgradients can do better in the worst case over Lipschitz convex functions (lower bounds of Nemirovski and Yudin, Bubeck §3.5).

::: {#rmk-subgradient-method-1 .remark name="Smooth versus nonsmooth"}

If $f$ is differentiable with an $L$-Lipschitz gradient, gradient descent with step $1/L$ has the much better rate $O(1/k)$ (the rate for function values is proved for the composite case in @thm-proximal-gradient-rate). The subgradient method pays for generality with the rate $O(1/\sqrt k)$. Sums of a smooth function and a simple nonsmooth one, such as the lasso, are better handled by the proximal gradient method (@sec-math-optimization-first-order-methods-proximal-gradient-method).

:::
