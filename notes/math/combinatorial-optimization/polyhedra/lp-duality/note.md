---
title: "Linear Programming Duality"
sources: [mit18433-3, mit6046-15, clrs3e-29]
requires: [math/combinatorial-optimization/polyhedra/farkas-lemma]
status: draft
---

<!-- Added 2026-11-26 from MIT 18.433 (Spring 2015), lecture notes on polyhedral theory and linear programming (Section 3.2), in our own wording; example our own (checked by computation); proofs written out in steps.
     Merged 2026-11-26 (owner decision, best-version rule) with the duality blocks of cs/algorithm-topics/linear-programming (MIT 6.046, Lecture 15): the ids def-dual-lp, thm-weak-duality and thm-strong-duality are kept from there; the statements and proofs are the 18.433 general form; the standard-form dual in def-dual-lp and the "primal has an optimum" case of strong duality come from the 6.046 version. Lagrange duality (@thm-weak-strong-duality, @prp-complementary-slackness) is the convex generalisation and stays separate. -->

Given a linear program that maximises, how can we prove that no feasible point does better than the one we found? By adding up its constraints with nonnegative weights. The best such proof is again a linear program, and its value is exactly the true maximum.

::: {#def-dual-lp .definition name="Primal and dual linear programs"}

For $A\in\mathbb R^{m\times n}$, $b\in\mathbb R^m$ and $c\in\mathbb R^n$, the *primal* and *dual* linear programs are
$$(P)\quad\max\{c^{\mathsf T}x: Ax\le b\},\qquad\qquad (D)\quad\min\{b^{\mathsf T}y: A^{\mathsf T}y=c,\ y\ge0\}.$$
A point satisfying the constraints is *feasible*. The optimum value of (P) is $-\infty$ if (P) is *infeasible* and $+\infty$ if it is *unbounded* (its objective takes arbitrarily large values); for (D) the conventions are reversed. The primal has $n$ variables, the dual has $m$, one per primal constraint.

:::

Other forms reduce to this one by writing equalities as two inequalities and sign constraints as rows of $A$. In particular the dual of the *standard form* "maximise $c^{\mathsf T}x$ subject to $Ax\le b$, $x\ge0$" is "minimise $b^{\mathsf T}y$ subject to $A^{\mathsf T}y\ge c$, $y\ge0$": the multipliers of the rows $-x\le0$ are the slack in $A^{\mathsf T}y\ge c$.

::: {#thm-weak-duality .theorem name="Weak duality"}

If $x$ is feasible for (P) and $y$ for (D), then
$$c^{\mathsf T}x\le b^{\mathsf T}y .$$
In particular, if (P) is unbounded then (D) is infeasible.

:::

::: {.proof}

$c^{\mathsf T}x=(A^{\mathsf T}y)^{\mathsf T}x=y^{\mathsf T}(Ax)\le y^{\mathsf T}b$, where the inequality uses $y\ge0$ and $Ax\le b$.

:::

::: {#thm-strong-duality .theorem name="Strong duality"}

If (P) has an optimal solution, or if (P) and (D) are both feasible, then both have optimal solutions and
$$\max\{c^{\mathsf T}x:Ax\le b\}=\min\{b^{\mathsf T}y:A^{\mathsf T}y=c,\ y\ge0\}.$$

:::

::: {.proof}

0. If (P) has an optimal solution, (D) is feasible: otherwise Farkas' lemma (@lem-farkas, applied to $A^{\mathsf T}y=c$, $y\ge0$) gives $d$ with $Ad\le0$ and $c^{\mathsf T}d>0$, and moving from a feasible point along $d$ would make (P) unbounded. So in both cases (P) and (D) are feasible.

1. Fix feasible $x^*$ for (P) and $y^*$ for (D). It suffices to find feasible $x,y$ with $c^{\mathsf T}x\ge b^{\mathsf T}y$: by weak duality they are then equal and both optimal. Suppose, for a contradiction, that the system
$$Ax\le b,\qquad A^{\mathsf T}y=c,\qquad -y\le0,\qquad -c^{\mathsf T}x+b^{\mathsf T}y\le0$$
in the unknowns $(x,y)$ has no solution.

2. By the theorem of the alternatives for mixed systems (@thm-theorem-of-alternatives with free multipliers for equalities, @sec-math-combinatorial-optimization-polyhedra-farkas-lemma) there are multipliers $s\ge0$ (for $Ax\le b$), $t\in\mathbb R^n$ free (for the equalities), $u\ge0$ (for $-y\le0$) and $v\ge0$ (for the last row) with
$$A^{\mathsf T}s-vc=0,\qquad At-u+vb=0,\qquad b^{\mathsf T}s+c^{\mathsf T}t<0 .$$
(The first two say the coefficients of $x$ and of $y$ vanish; the last says the right-hand side is negative.)

3. *Case $v=0$.* Then $A^{\mathsf T}s=0$ with $s\ge0$, so $y^*+\alpha s$ is dual feasible for every $\alpha\ge0$. Also $At=u\ge0$, so $A(x^*-\alpha t)\le b$ and $x^*-\alpha t$ is primal feasible. Weak duality gives $c^{\mathsf T}(x^*-\alpha t)\le b^{\mathsf T}(y^*+\alpha s)$, that is,
$$c^{\mathsf T}x^*-b^{\mathsf T}y^*\le\alpha\,(b^{\mathsf T}s+c^{\mathsf T}t).$$
The right side tends to $-\infty$ as $\alpha\to\infty$ while the left side is fixed: a contradiction.

4. *Case $v>0$.* Divide everything by $v$. Then $A^{\mathsf T}(s/v)=c$ with $s/v\ge0$, so $s/v$ is dual feasible; and $A(-t/v)=b-u/v\le b$, so $-t/v$ is primal feasible. Weak duality gives $c^{\mathsf T}(-t/v)\le b^{\mathsf T}(s/v)$, that is $b^{\mathsf T}s+c^{\mathsf T}t\ge0$: a contradiction.

5. So the system has a solution, and the two optimal values are attained and equal.

:::

If only one of (P), (D) is feasible, the other is infeasible and the feasible one is unbounded (exercise), so the equality of optimal values still holds with the conventions $\pm\infty$. If neither is feasible, the values are $-\infty$ and $+\infty$.

::: {#thm-lp-complementary-slackness .theorem name="Complementary slackness" related="prp-complementary-slackness"}

Let $x$ be feasible for (P) and $y$ for (D). Then both are optimal if and only if, for every row $i$,
$$y_i=0\quad\text{or}\quad a_i^{\mathsf T}x=b_i\qquad(\text{or both}).$$

:::

::: {.proof}

1. As in weak duality, $b^{\mathsf T}y-c^{\mathsf T}x=y^{\mathsf T}(b-Ax)=\sum_iy_i(b_i-a_i^{\mathsf T}x)$, a sum of nonnegative terms.

2. By weak and strong duality, $x$ and $y$ are both optimal exactly when this gap is $0$, that is, when every term $y_i(b_i-a_i^{\mathsf T}x)$ is $0$.

:::

::: {#exm-lp-duality-small .example name="Certifying an optimum"}

Maximise $x_1+x_2$ subject to $x_1+2x_2\le4$, $3x_1+x_2\le6$, $-x_1\le0$, $-x_2\le0$. The point $x=(\frac85,\frac65)$ makes the first two rows tight and has value $\frac{14}5$. The dual asks for $y\ge0$ with $y_1+3y_2-y_3=1$ and $2y_1+y_2-y_4=1$; complementary slackness forces $y_3=y_4=0$ (rows $3$ and $4$ are slack), and then $y=(\frac25,\frac15,0,0)$. Its value $4\cdot\frac25+6\cdot\frac15=\frac{14}5$ equals the primal value, which proves both optimal.

:::

The dual of a three-variable program, a weak-duality bound and a certificate are worked in @exm-lp-duality-three-variables.

::: {#fig-lp-duality-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\fill[tintA] (0,0) -- (2.8,0) -- (2.24,1.68) -- (0,2.8) -- cycle;
\draw[emph] (0,0) -- (2.8,0) -- (2.24,1.68) -- (0,2.8) -- cycle;
\draw[->, faint] (-0.2,0) -- (3.92,0) node[lab, right] {$x_1$};
\draw[->, faint] (0,-0.2) -- (0,3.64) node[lab, above] {$x_2$};
\node[hl dot] (v) at (2.24,1.68) {};
\draw[->, hl] (v) -- ++(0.7,0.7) node[lab, above right] {$c$};
\draw[->, emph] (v) -- ++(0.35,0.7) node[lab, above left] {$a_1$};
\draw[->, emph] (v) -- ++(0.95,0.32) node[lab, right] {$a_2$};
\node[lab, below left] at (v) {$(\tfrac85,\tfrac65)$};
\node[lab] at (0.98,0.98) {feasible};
\end{tikzpicture}
\end{center}
```

The example: the objective $c=(1,1)$ at the optimal vertex lies in the cone of the normals $a_1=(1,2)$ and $a_2=(3,1)$ of the two tight rows, $c=\frac25a_1+\frac15a_2$; these weights are the optimal dual solution.

:::

To find optimal solutions, the simplex method walks along vertices of the feasible region (@sec-math-combinatorial-optimization-polyhedra-vertices-of-polyhedra); no variant is known to run in polynomial time. The ellipsoid method (@sec-math-combinatorial-optimization-polyhedra-ellipsoid-method) and interior-point methods (@sec-math-optimization-descent-newton-interior-point-barrier-method) do.
