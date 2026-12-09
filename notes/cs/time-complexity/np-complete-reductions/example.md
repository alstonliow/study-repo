<!-- Added 2026-12-09: examples after CLRS 3e (Figures 34.14 and 34.19) in our own words. -->

::: {#exm-3sat-to-clique .example name="From a 3-CNF formula to a clique" level="medium"}

*Problem:* Reduce $\varphi=C_1\land C_2\land C_3$ with $C_1=(x_1\lor\bar x_2\lor\bar x_3)$, $C_2=(\bar x_1\lor x_2\lor x_3)$ and $C_3=(x_1\lor x_2\lor x_3)$ (@def-3sat) to the clique problem of @cor-vertex-cover-clique, directly and not through independent set. Find the clique that corresponds to a satisfying assignment.

*Solution:*

1. Make one triple of vertices per clause, a vertex for each literal: $v_{r,1},v_{r,2},v_{r,3}$ for $C_r$, labelled by its literals. There are $9$ vertices, and the target clique size is the number of clauses, $k=3$.

2. Join two vertices by an edge if they lie in different triples and their literals are consistent, that is, one is not the negation of the other. Vertices of the same triple are never joined.

3. Count the edges. Between two triples there are $3\cdot3=9$ vertex pairs, so $27$ in all. The inconsistent pairs are: $x_1$ in $C_1$ with $\bar x_1$ in $C_2$; $\bar x_2$ in $C_1$ with $x_2$ in $C_2$; $\bar x_3$ in $C_1$ with $x_3$ in $C_2$; $\bar x_2$ and $\bar x_3$ in $C_1$ with $x_2$ and $x_3$ in $C_3$; and $\bar x_1$ in $C_2$ with $x_1$ in $C_3$. That is $3+2+1=6$ pairs, leaving $27-6=21$ edges.

4. A clique of size $3$ has no two vertices in one triple, so it has exactly one vertex in each triple. All its pairs are consistent, so its three literals can be made true at once.

5. Take the assignment $x_2=0$, $x_3=1$ (with $x_1$ arbitrary). It satisfies $C_1$ through $\bar x_2$, and $C_2$ and $C_3$ through $x_3$. Choose these vertices: $\bar x_2$ in $C_1$, $x_3$ in $C_2$, $x_3$ in $C_3$.

6. They form a clique: $\bar x_2$ and $x_3$ are consistent (different variables), and the two copies of $x_3$ are consistent (the same literal, not a negation). So $G$ has a clique of size $3$.

7. Conversely, from any $3$-clique read off the chosen literals, set each of them true, and set the remaining variables arbitrarily. No variable is forced both ways, because a literal and its negation are never adjacent. Each clause has one true literal, so $\varphi$ is satisfiable.

8. The graph has $3m$ vertices and at most $9\binom m2$ edges for $m$ clauses, so the construction takes polynomial time.

:::

::: {#exm-3sat-to-subset-sum .example name="From a 3-CNF formula to subset sum" level="hard"}

*Problem:* Let $\varphi=C_1\land C_2\land C_3\land C_4$ with $C_1=(x_1\lor\bar x_2\lor\bar x_3)$, $C_2=(\bar x_1\lor\bar x_2\lor\bar x_3)$, $C_3=(\bar x_1\lor\bar x_2\lor x_3)$ and $C_4=(x_1\lor x_2\lor x_3)$. Build a subset sum instance (@thm-subset-sum-np-complete) by writing numbers in base $10$ with $3+4=7$ digits, one digit per variable and per clause, and find the subset for the assignment $x_1=0$, $x_2=0$, $x_3=1$.

*Solution:*

1. The digits, from the left, are $x_1,x_2,x_3,C_1,C_2,C_3,C_4$. The target is $t=1114444$: a $1$ in each variable digit and a $4$ in each clause digit.

2. For each variable $x_i$ make two numbers: $v_i$ for the literal $x_i$ and $v_i'$ for $\bar x_i$. Each has a $1$ in the digit of $x_i$, and a $1$ in the digit of every clause that contains its literal.

3. Literal $x_1$ occurs in $C_1,C_4$ and $\bar x_1$ in $C_2,C_3$, so $v_1=1001001$ and $v_1'=1000110$. Literal $x_2$ occurs in $C_4$ and $\bar x_2$ in $C_1,C_2,C_3$, so $v_2=0100001$ and $v_2'=0101110$. Literal $x_3$ occurs in $C_3,C_4$ and $\bar x_3$ in $C_1,C_2$, so $v_3=0010011$ and $v_3'=0011100$.

4. For each clause $C_j$ make two slack numbers: $1$ and $2$ in the digit of $C_j$, and zeros elsewhere. For example, those of $C_1$ are $1000$ and $2000$. There are $8$ slack numbers, so $14$ numbers in all.

5. Take the assignment $x_1=0$, $x_2=0$, $x_3=1$. Choose $v_1'$ (since $x_1$ is false), $v_2'$ and $v_3$, the numbers of the true literals.

6. Add them: $1000110+0101110+0010011=1111231$. The variable digits are $1,1,1$, matching $t$. The clause digits are $C_1:1$, $C_2:2$, $C_3:3$, $C_4:1$. These are the numbers of true literals in each clause, and each is between $1$ and $3$ because every clause is satisfied.

7. The slack numbers make up the difference to $4$: $3$ for $C_1$ (use $1+2$), $2$ for $C_2$ (use the $2$), $1$ for $C_3$ (use the $1$), and $3$ for $C_4$ (use $1+2$). Each deficit is reachable, since it lies in $\{1,2,3\}$ with slack values $1$ and $2$ available. The total is exactly $1114444$.

8. Conversely, no digit position can exceed $6$ in any sum ($3$ literal ones plus slack $1+2$), so with base $10$ nothing carries between digits. A subset summing to $t$ must then have a $1$ in each variable digit, so for each $i$ exactly one of $v_i,v_i'$ is chosen. That defines an assignment. A clause digit equal to $4$ needs at least one literal one, since the slack numbers give at most $3$. So every clause has a true literal, and $\varphi$ is satisfiable.

9. The instance has $2\cdot3+2\cdot4=14$ numbers of $7$ digits, which is polynomial in the size of $\varphi$. As in step 5 of the proof of @thm-subset-sum-np-complete, the numbers are exponentially large in value, which is allowed because the encoding is in digits.

:::
