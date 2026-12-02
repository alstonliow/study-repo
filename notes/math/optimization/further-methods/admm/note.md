---
title: "ADMM: The Alternating Direction Method of Multipliers"
sources: [res-stanford-ee364b-lectures-admm, res-boyd-admm-method-of-multipliers, res-boyd-admm-algorithm, res-boyd-admm-convergence, res-boyd-admm-stopping, res-boyd-admm-lasso]
requires: [math/optimization/first-order-methods/proximal-operators]
relations:
  related: [math/optimization/further-methods/dual-decomposition]
status: draft
---

<!-- Added 2026-12-03 from Stanford EE364B, slides "Alternating Direction Method of Multipliers", and Boyd, Parikh, Chu, Peleato and Eckstein, Distributed Optimization and Statistical Learning via ADMM (2011), §2.3 and §3, §6.4 and §7.1, in our own wording; proofs written out in steps. The convergence theorem is quoted without proof, and the nonconvex heuristics, general-form consensus and sharing problems of the sources are left out. -->

Dual decomposition (@sec-math-optimization-further-methods-dual-decomposition) separates a problem but needs strong assumptions to converge. ADMM keeps its parallel structure and adds a quadratic penalty on the constraint violation, which makes the method converge under mild conditions. It is built from the *method of multipliers*, which is dual ascent on a penalized Lagrangian.

::: {#def-augmented-lagrangian .definition name="Augmented Lagrangian, method of multipliers"}

For $\min f(x)$ subject to $Ax=b$ and a penalty parameter $\rho>0$, the *augmented Lagrangian* is

$$
L_\rho(x,y)=f(x)+y^{\mathsf T}(Ax-b)+\frac\rho2\lVert Ax-b\rVert_2^2 .
$$

The *method of multipliers* iterates $x^{k+1}=\operatorname*{arg\,min}_xL_\rho(x,y^k)$ and $y^{k+1}=y^k+\rho(Ax^{k+1}-b)$.

:::

The penalty term does not change the feasible set, so the problem is equivalent to the original one, but it makes $L_\rho(\cdot,y)$ better behaved: it can be bounded below and strictly convex even when $f$ is not. The step size $\rho$ in the dual update is chosen so that $y^{k+1}$ is dual feasible, as the next argument shows.

::: {#prp-multiplier-dual-feasibility .proposition name="Dual feasibility of the multiplier update"}

If $x^{k+1}$ minimizes $L_\rho(\cdot,y^k)$ and $y^{k+1}=y^k+\rho(Ax^{k+1}-b)$, then $x^{k+1}$ minimizes the ordinary Lagrangian $f(x)+(y^{k+1})^{\mathsf T}(Ax-b)$ (for differentiable $f$: $\nabla f(x^{k+1})+A^{\mathsf T}y^{k+1}=0$).

:::

::: {.proof}

For differentiable $f$ the minimizer of $L_\rho(\cdot,y^k)$ satisfies $0=\nabla f(x^{k+1})+A^{\mathsf T}y^k+\rho A^{\mathsf T}(Ax^{k+1}-b)=\nabla f(x^{k+1})+A^{\mathsf T}y^{k+1}$. For convex $f$ this is the stationarity condition of the Lagrangian with multiplier $y^{k+1}$, hence it minimizes it, so $y^{k+1}$ is a dual feasible point (the dual function is finite there). The nondifferentiable case is the same with $0\in\partial f(x^{k+1})+A^{\mathsf T}y^{k+1}$.

:::

The method of multipliers couples all variables in the penalty $\lVert Ax-b\rVert^2$, so a separable $f$ no longer separates. ADMM splits the variable into two blocks and minimizes over them alternately.

::: {#def-admm .definition name="ADMM"}

Consider

$$
\begin{array}{ll}\text{minimize}&f(x)+g(z)\\ \text{subject to}&Ax+Bz=c,\end{array}
$$

with convex $f,g$, and $L_\rho(x,z,y)=f(x)+g(z)+y^{\mathsf T}(Ax+Bz-c)+\frac\rho2\lVert Ax+Bz-c\rVert^2$. *ADMM* iterates

$$
\begin{aligned}
x^{k+1}&=\operatorname*{arg\,min}_xL_\rho(x,z^k,y^k),\\
z^{k+1}&=\operatorname*{arg\,min}_zL_\rho(x^{k+1},z,y^k),\\
y^{k+1}&=y^k+\rho\,(Ax^{k+1}+Bz^{k+1}-c).
\end{aligned}
$$

:::

Where the method of multipliers minimizes jointly over $(x,z)$, ADMM does one pass of block minimization (a Gauss–Seidel sweep), which allows $f$ and $g$ to be handled by separate, simpler subproblems.

With the residual $r=Ax+Bz-c$ and the scaled dual variable $u=y/\rho$, completing the square, $y^{\mathsf T}r+\frac\rho2\lVert r\rVert^2=\frac\rho2\lVert r+u\rVert^2-\frac\rho2\lVert u\rVert^2$, gives the *scaled form*

$$
\begin{aligned}
x^{k+1}&=\operatorname*{arg\,min}_x\Bigl\{f(x)+\tfrac\rho2\lVert Ax+Bz^k-c+u^k\rVert^2\Bigr\},\\
z^{k+1}&=\operatorname*{arg\,min}_z\Bigl\{g(z)+\tfrac\rho2\lVert Ax^{k+1}+Bz-c+u^k\rVert^2\Bigr\},\\
u^{k+1}&=u^k+Ax^{k+1}+Bz^{k+1}-c,
\end{aligned}
$$

in which $u^k=\frac1\rho\sum_{j\le k}r^j$ is the running sum of residuals.

::: {#exm-admm-prox-form .example name="Constraint $x=z$: ADMM through proximal operators"}

With $A=I$, $B=-I$, $c=0$ (the constraint $x=z$) the scaled iteration is

$$
x^{k+1}=\operatorname{prox}_{f/\rho}(z^k-u^k),\qquad z^{k+1}=\operatorname{prox}_{g/\rho}(x^{k+1}+u^k),\qquad u^{k+1}=u^k+x^{k+1}-z^{k+1},
$$

by @def-proximal-operator. So ADMM needs only the proximal operators of $f$ and $g$ separately, even when the proximal operator of $f+g$ is hard.

:::

::: {#exm-admm-lasso .example name="Lasso"}

Write $\min\frac12\lVert Ax-b\rVert_2^2+\lambda\lVert z\rVert_1$ subject to $x=z$. By @exm-admm-prox-form and @exm-prox-examples the iteration is

$$
x^{k+1}=(A^{\mathsf T}A+\rho I)^{-1}\bigl(A^{\mathsf T}b+\rho(z^k-u^k)\bigr),\quad z^{k+1}=S_{\lambda/\rho}(x^{k+1}+u^k),\quad u^{k+1}=u^k+x^{k+1}-z^{k+1}.
$$

The $x$-update is a ridge regression whose matrix is the same in every iteration, so one factorization (Cholesky) is reused; the $z$-update is soft thresholding (@sec-math-optimization-first-order-methods-proximal-operators).

:::

::: {#exm-admm-consensus .example name="Global consensus"}

To minimize $\sum_{i=1}^Nf_i(x)$ write $\sum_if_i(x_i)$ subject to $x_i=z$ for all $i$ (here $g=0$ and the $x$-block is $(x_1,\dots,x_N)$). The scaled iteration is

$$
x_i^{k+1}=\operatorname*{arg\,min}_{x_i}\bigl\{f_i(x_i)+\tfrac\rho2\lVert x_i-z^k+u_i^k\rVert^2\bigr\},\qquad z^{k+1}=\frac1N\sum_i\bigl(x_i^{k+1}+u_i^k\bigr),\qquad u_i^{k+1}=u_i^k+x_i^{k+1}-z^{k+1}.
$$

The $N$ updates of $x_i$ are independent and run in parallel (for instance, one data block per machine), and the only communication is the averaging step. This is the decomposition of dual decomposition with a penalty that stabilizes it.

:::

## Convergence and stopping

::: {#thm-admm-convergence .theorem name="Convergence of ADMM (quoted)"}

Let $f$ and $g$ be closed, proper and convex, and suppose the unaugmented Lagrangian $L_0$ has a saddle point. Then for every $\rho>0$ the ADMM iterates satisfy: the residual $Ax^k+Bz^k-c\to0$, the objective $f(x^k)+g(z^k)\to p^\star$, and $y^k\to y^\star$ (a dual optimal point).

:::

The proof (Boyd et al. 2011, §3.2 and Appendix A) uses a Lyapunov function and is not reproduced here. The result is only asymptotic: in practice ADMM reaches moderate accuracy in tens of iterations and high accuracy slowly, and it is used when a modest-accuracy answer is enough. The speed depends on $\rho$.

::: {#prp-admm-residuals .proposition name="Primal and dual residuals"}

Put $r^{k+1}=Ax^{k+1}+Bz^{k+1}-c$ (primal residual) and $s^{k+1}=\rho A^{\mathsf T}B(z^{k+1}-z^k)$ (dual residual). If $f,g$ are closed and convex, then at every iteration $z^{k+1}$ satisfies the dual feasibility condition for $g$ exactly,

$$
0\in\partial g(z^{k+1})+B^{\mathsf T}y^{k+1},
$$

and $x^{k+1}$ satisfies the one for $f$ up to the dual residual: $s^{k+1}\in\partial f(x^{k+1})+A^{\mathsf T}y^{k+1}$.

:::

::: {.proof}

1. The $z$-update minimizes $g(z)+y^{k\mathsf T}Bz+\frac\rho2\lVert Ax^{k+1}+Bz-c\rVert^2$, so $0\in\partial g(z^{k+1})+B^{\mathsf T}y^k+\rho B^{\mathsf T}r^{k+1}=\partial g(z^{k+1})+B^{\mathsf T}y^{k+1}$, using $y^{k+1}=y^k+\rho r^{k+1}$.

2. The $x$-update gives $0\in\partial f(x^{k+1})+A^{\mathsf T}y^k+\rho A^{\mathsf T}(Ax^{k+1}+Bz^k-c)$.

3. Write $Ax^{k+1}+Bz^k-c=r^{k+1}+B(z^k-z^{k+1})$ and $y^k+\rho r^{k+1}=y^{k+1}$. Then $0\in\partial f(x^{k+1})+A^{\mathsf T}y^{k+1}+\rho A^{\mathsf T}B(z^k-z^{k+1})$, that is, $\rho A^{\mathsf T}B(z^{k+1}-z^k)\in\partial f(x^{k+1})+A^{\mathsf T}y^{k+1}$.

:::

So the optimality conditions (primal feasibility $r=0$, and dual feasibility $0\in\partial f(x)+A^{\mathsf T}y$ and $0\in\partial g(z)+B^{\mathsf T}y$) hold at an iterate up to the two residuals $r^{k+1}$ and $s^{k+1}$. A practical stopping rule is $\lVert r^{k}\rVert\le\epsilon^{\rm pri}$ and $\lVert s^{k}\rVert\le\epsilon^{\rm dual}$. The penalty $\rho$ trades the two: a large $\rho$ drives $r$ to $0$ quickly but makes $s$ slow, a small $\rho$ does the reverse.
