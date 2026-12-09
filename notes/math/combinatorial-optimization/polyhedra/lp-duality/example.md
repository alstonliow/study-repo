<!-- Added 2026-12-09: examples after CLRS 3e (Section 29.4, the three-variable program) in our own words. -->

::: {#exm-lp-duality-three-variables .example name="Dual of a three-variable program, weak duality and a certificate" level="medium"}

*Problem:* Take the standard-form program (P): maximise $3x_1+x_2+2x_3$ subject to
$$
x_1+x_2+3x_3\le30,\qquad 2x_1+2x_2+5x_3\le24,\qquad 4x_1+x_2+2x_3\le36,\qquad x\ge0.
$$
Write its dual (@def-dual-lp), use @thm-weak-duality to bound (P), and certify that $x=(8,4,0)$ is optimal.

*Solution:*

1. The program has $n=3$ variables and $m=3$ constraints, with $c=(3,1,2)$ and $b=(30,24,36)$. By the standard-form dual stated after @def-dual-lp, (D) minimises $30y_1+24y_2+36y_3$ subject to $y\ge0$ and
$$
\begin{aligned}
y_1+2y_2+4y_3&\ge3,\\
y_1+2y_2+y_3&\ge1,\\
3y_1+5y_2+2y_3&\ge2.
\end{aligned}
$$
The columns of $A$ became the rows of the dual constraints, and $c$ became the right-hand side.

2. A feasible dual point gives an upper bound by @thm-weak-duality. Try $y=(0,\frac12,\frac12)$. The constraints read $1+2=3\ge3$, $1+\frac12=\frac32\ge1$ and $\frac52+1=\frac72\ge2$, so $y$ is feasible. Its value is $24\cdot\frac12+36\cdot\frac12=30$. So every feasible $x$ has $3x_1+x_2+2x_3\le30$.

3. Now certify the point $x=(8,4,0)$. It is feasible: $8+4=12\le30$, $16+8=24\le24$ and $32+4=36\le36$. Its value is $3\cdot8+4+0=28$.

4. Choose the better dual point $y=(0,\frac16,\frac23)$. The constraints read
$$
\tfrac26+\tfrac83=3\ge3,\qquad\tfrac26+\tfrac23=1\ge1,\qquad\tfrac56+\tfrac43=\tfrac{13}6\ge2,
$$
so $y$ is feasible. Its value is $24\cdot\frac16+36\cdot\frac23=4+24=28$.

5. Both values are $28$. By @thm-weak-duality, every feasible $x'$ has value at most $28$, so $x$ is optimal; and every feasible $y'$ has value at least $28$, so $y$ is optimal for (D). The two values agree, as @thm-strong-duality says they must.

6. The pair also fits complementary slackness (@thm-lp-complementary-slackness). The first primal constraint is slack ($12<30$) and $y_1=0$. The third dual constraint is slack ($\frac{13}6>2$) and $x_3=0$. The other constraints are tight on both sides.

7. The same numbers are read off the last slack form of the simplex method: the objective ends as $z=28-\frac{x_3}6-\frac{x_5}6-\frac{2x_6}3$. The slack variables $x_5,x_6$ belong to constraints $2$ and $3$, and their coefficients, with sign changed, are $y_2=\frac16$ and $y_3=\frac23$; the first slack $x_4$ is basic, so $y_1=0$.

:::
