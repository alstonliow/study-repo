<!-- Added 2026-12-09: examples after CLRS 3e (Sections 29.1 and 29.5, the conversion and the auxiliary program) in our own words. -->

::: {#exm-simplex-equality-form .example name="Putting a program into equality form and checking a basis" level="medium"}

*Problem:* Minimise $2x_1+3x_2$ subject to $x_1+x_2=7$, $x_1-2x_2\le4$, $x_1\ge0$, where $x_2$ has no sign constraint. Write it in the form $\min\{c^{\mathsf T}x:Ax=b,\ x\ge0\}$ used by @def-simplex-method, and check that one particular basis is optimal.

*Solution:*

1. The free variable $x_2$ is written as $x_2=x_2'-x_2''$ with $x_2',x_2''\ge0$. Any value of $x_2$ is reached, for instance $x_2'=x_2$, $x_2''=0$ if $x_2\ge0$.

2. The inequality $x_1-2x_2'+2x_2''\le4$ gets a slack variable $x_4\ge0$ and becomes an equality: $x_1-2x_2'+2x_2''+x_4=4$.

3. Naming the variables $(x_1,x_2',x_2'',x_4)$, the data are
$$
A=\begin{pmatrix}1&1&-1&0\\1&-2&2&1\end{pmatrix},\quad b=\begin{pmatrix}7\\4\end{pmatrix},\quad c=(2,\ 3,\ -3,\ 0).
$$
The rows are independent, so $A$ has rank $m=2$.

4. Take the basis $B=\{1,2\}$ (columns of $x_1$ and $x_2'$). Then
$$
A_B=\begin{pmatrix}1&1\\1&-2\end{pmatrix},\quad A_B^{-1}=\begin{pmatrix}\frac23&\frac13\\\frac13&-\frac13\end{pmatrix}.
$$

5. The basic solution is $x_B=A_B^{-1}b=\bigl(\frac{14}3+\frac43,\ \frac73-\frac43\bigr)=(6,1)$, so $x=(6,1,0,0)$. It is nonnegative, hence feasible (a vertex). Its cost is $2\cdot6+3\cdot1=15$.

6. Compute $y^{\mathsf T}=c_B^{\mathsf T}A_B^{-1}=\bigl(2\cdot\frac23+3\cdot\frac13,\ 2\cdot\frac13-3\cdot\frac13\bigr)=\bigl(\frac73,-\frac13\bigr)$.

7. The reduced costs $\bar c_j=c_j-y^{\mathsf T}A_j$ for the nonbasic columns are
$$
\bar c_3=-3-\bigl(\tfrac73\cdot(-1)-\tfrac13\cdot2\bigr)=-3+3=0,\qquad
\bar c_4=0-\bigl(-\tfrac13\bigr)\cdot1=\tfrac13.
$$

8. Since $\bar c\ge0$, @prp-simplex-correct says $x$ is optimal. In the original variables the optimum is $x_1=6$, $x_2=x_2'-x_2''=1$ with cost $15$. As a check, $y^{\mathsf T}b=\frac73\cdot7-\frac13\cdot4=\frac{45}3=15$ equals the cost, as the dual solution of that proposition requires.

:::

::: {#exm-simplex-auxiliary-program .example name="Finding a starting basis with an auxiliary program" level="hard"}

*Problem:* The standard-form program $\max\ 2x_1-x_2$ subject to $2x_1-x_2\le2$, $x_1-5x_2\le-4$, $x\ge0$ has a slack basic solution $x=0$ that violates the second constraint. Decide feasibility with an auxiliary program, and do the same for the program with constraints $x_1+x_2\le2$ and $-x_1-x_2\le-5$.

*Solution:*

1. Add a new variable $x_0\ge0$ to the left side of every constraint and minimise $x_0$:
$$
\min x_0\quad\text{s.t.}\quad 2x_1-x_2-x_0\le2,\quad x_1-5x_2-x_0\le-4,\quad x_0,x_1,x_2\ge0.
$$

2. Taking $x_1=x_2=0$ and $x_0=4$ is feasible for the auxiliary program: $-4\le2$ and $-4\le-4$. So the auxiliary program has an obvious starting vertex, although the original program does not. The value $x_0=4$ is the amount by which the most violated constraint, $-4$, must be relaxed.

3. Run the simplex method (@def-simplex-method) on the auxiliary program from this vertex. The objective $x_0\ge0$ is bounded below, so it ends at an optimum.

4. The original program is feasible exactly when the auxiliary optimum is $0$. Here $(x_1,x_2,x_0)=\bigl(\frac{14}9,\frac{10}9,0\bigr)$ is feasible for the auxiliary program: $2\cdot\frac{14}9-\frac{10}9=2\le2$ and $\frac{14}9-\frac{50}9=-4\le-4$. Its objective value is $0$, the smallest possible, so the optimum is $0$ and the original program is feasible. The simplex method can now be started from an optimal basis of the auxiliary program with $x_0$ removed.

5. Now the second program. Its auxiliary program is $\min x_0$ subject to $x_1+x_2-x_0\le2$ and $-x_1-x_2-x_0\le-5$. Put $s=x_1+x_2\ge0$. The constraints say $x_0\ge s-2$ and $x_0\ge5-s$.

6. The smaller $x_0$ can be is $\max(s-2,\,5-s,\,0)$. The two lower bounds are equal at $s-2=5-s$, that is $s=\frac72$, where both equal $\frac32$; at every other $s$ the maximum is larger.

7. So the auxiliary optimum is $\frac32>0$, which shows the second program is infeasible. This agrees with the constraints themselves: they require $x_1+x_2\le2$ and $x_1+x_2\ge5$.

:::
