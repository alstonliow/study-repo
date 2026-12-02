---
title: "The Projected Subgradient Method"
sources: [res-stanford-ee364b-lectures-constrained-subgradient, res-bubeck-convex-opt-projected-subgradient]
requires: [math/optimization/first-order-methods/subgradient-method]
status: draft
---

<!-- Added 2026-12-03 from Stanford EE364B, slides "Subgradient Methods for Constrained Problems", and Bubeck, Convex Optimization: Algorithms and Complexity (2015), §3.1, in our own wording; proofs written out in steps. The primal-dual subgradient method and the dual projected subgradient method of the slides are left out. -->

To minimize a convex $f$ over a closed convex set $C$, take a subgradient step and then move back into $C$ to the nearest point.

::: {#def-euclidean-projection .definition name="Euclidean projection onto a closed convex set"}

For a nonempty closed convex set $C\subseteq\mathbb{R}^n$ and $y\in\mathbb{R}^n$, the *projection* $\Pi_C(y)=\operatorname*{arg\,min}_{z\in C}\lVert z-y\rVert_2$ is the unique closest point of $C$ to $y$ (existence: closedness; uniqueness: strict convexity of $\lVert z-y\rVert_2^2$).

:::

::: {#lem-projection-obtuse-angle .lemma name="Projection does not increase distances to $C$"}

Let $C$ be closed and convex, $y\in\mathbb{R}^n$ and $x\in C$. Then

$$
(y-\Pi_C(y))^{\mathsf T}(x-\Pi_C(y))\le0\qquad\text{and}\qquad\lVert\Pi_C(y)-x\rVert_2\le\lVert y-x\rVert_2 .
$$

:::

::: {.proof}

1. Write $p=\Pi_C(y)$. For $t\in(0,1]$ the point $p+t(x-p)$ lies in $C$, so $\lVert y-p\rVert^2\le\lVert y-p-t(x-p)\rVert^2=\lVert y-p\rVert^2-2t(y-p)^{\mathsf T}(x-p)+t^2\lVert x-p\rVert^2$.

2. Cancel $\lVert y-p\rVert^2$, divide by $t$ and let $t\to0$: $(y-p)^{\mathsf T}(x-p)\le0$.

3. Then $\lVert y-x\rVert^2=\lVert y-p\rVert^2+\lVert p-x\rVert^2-2(y-p)^{\mathsf T}(x-p)\ge\lVert p-x\rVert^2$.

:::

::: {#fig-projected-subgradient-method-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[emph] (0,0) circle (1.5);
\node[lab] at (-0.9,-0.7) {$C$};
\fill[ink] (3.6,1.8) circle[pt] node[lab, above right] {$y$};
\fill[ink] (1.342,0.671) circle[pt] node[lab, above left] {$\Pi_C(y)$};
\fill[ink] (-0.45,0.9) circle[pt] node[lab, above] {$x$};
\draw[hl] (3.6,1.8) -- (1.342,0.671);
\draw[faint] (1.342,0.671) -- (-0.45,0.9);
\draw[faint] (3.6,1.8) -- (-0.45,0.9);
\end{tikzpicture}
\end{center}
```

The angle at $\Pi_C(y)$ between the directions to $y$ and to any $x\in C$ is at least a right angle, so $x$ is closer to $\Pi_C(y)$ than to $y$.

:::

::: {#def-projected-subgradient-method .definition name="Projected subgradient method"}

For convex $f$ and a closed convex set $C$, starting at $x_1\in C$,

$$
y_{k+1}=x_k-\alpha_kg_k,\quad g_k\in\partial f(x_k),\qquad x_{k+1}=\Pi_C(y_{k+1}).
$$

:::

When $\Pi_C$ is cheap the method is as easy as the unconstrained one: for a box it clips each coordinate, for a Euclidean ball it rescales, and for an affine set $\{x\mid Ax=b\}$ with $x_k$ feasible it subtracts the component of $g_k$ in the row space of $A$.

::: {#thm-projected-subgradient-convergence .theorem name="Convergence of the projected subgradient method"}

Let $f$ be convex, $C$ closed and convex, $x^\star$ a minimizer of $f$ over $C$, $\lVert g\rVert_2\le G$ for all subgradients that occur, and $\lVert x_1-x^\star\rVert_2\le R$. Then

$$
f^{k}_{\rm best}-f^\star\le\frac{R^2+G^2\sum_{i=1}^k\alpha_i^2}{2\sum_{i=1}^k\alpha_i},
$$

the bound of @thm-subgradient-method-convergence, so all the step-size rules of @cor-subgradient-step-rules apply. In particular the averaged iterate satisfies $f\bigl(\tfrac1k\sum_{i\le k}x_i\bigr)-f^\star\le RG/\sqrt k$ for $\alpha=R/(G\sqrt k)$.

:::

::: {.proof}

1. Since $x^\star\in C$, @lem-projection-obtuse-angle gives $\lVert x_{i+1}-x^\star\rVert\le\lVert y_{i+1}-x^\star\rVert$.

2. Expand as for the unconstrained method: $\lVert y_{i+1}-x^\star\rVert^2=\lVert x_i-x^\star\rVert^2-2\alpha_ig_i^{\mathsf T}(x_i-x^\star)+\alpha_i^2\lVert g_i\rVert^2$, and use $g_i^{\mathsf T}(x_i-x^\star)\ge f(x_i)-f^\star$.

3. Hence $\lVert x_{i+1}-x^\star\rVert^2\le\lVert x_i-x^\star\rVert^2-2\alpha_i(f(x_i)-f^\star)+\alpha_i^2G^2$, exactly the inequality of the unconstrained proof; sum, telescope and divide as there.

4. For the averaged iterate, take $\alpha_i=\alpha$ constant in the summed inequality, $2\alpha\sum_i(f(x_i)-f^\star)\le R^2+k\alpha^2G^2$. By Jensen's inequality (@thm-jensen-inequality), $f(\bar x_k)\le\frac1k\sum_if(x_i)$, so $f(\bar x_k)-f^\star\le\frac{R^2}{2k\alpha}+\frac{\alpha G^2}{2}$, which is $RG/\sqrt k$ for $\alpha=R/(G\sqrt k)$. The averaged iterate lies in $C$ because $C$ is convex.

:::

::: {#exm-least-l1-norm .example name="Least $\ell_1$-norm solution of a linear system"}

Minimize $\lVert x\rVert_1$ subject to $Ax=b$, with $A\in\mathbb{R}^{m\times n}$ of full row rank. A subgradient of $\lVert x\rVert_1$ is $\operatorname{sign}(x)$ (@exm-subgradient-l1), and the projection onto $\{x\mid Ax=b\}$ is $\Pi(z)=z-A^{\mathsf T}(AA^{\mathsf T})^{-1}(Az-b)$. Starting from a feasible $x_1$ one step is

$$
x_{k+1}=x_k-\alpha_k\bigl(I-A^{\mathsf T}(AA^{\mathsf T})^{-1}A\bigr)\operatorname{sign}(x_k).
$$

:::

::: {#rmk-projected-subgradient-1 .remark name="Optimality over a set"}

For convex $f$ and a closed convex $C$ with a minimizer in the interior of $\operatorname{dom}f$, $x^\star$ minimizes $f$ over $C$ if and only if some $g\in\partial f(x^\star)$ satisfies $g^{\mathsf T}(y-x^\star)\ge0$ for all $y\in C$. Sufficiency is one line: $f(y)\ge f(x^\star)+g^{\mathsf T}(y-x^\star)\ge f(x^\star)$. For necessity one needs that $f'(x^\star;v)=\sup_{g\in\partial f(x^\star)}g^{\mathsf T}v$ and a minimax exchange (EE364B, Subgradients §2.5). Not every subgradient need satisfy the inequality.

:::
