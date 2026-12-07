::: {.problem #prob-dewolfqc-8-q3 origin="external" source="dewolfqc-8-q3"}
This exercise is about obtaining a quantum algorithm for finding collisions with a slightly different quantum walk. Consider the problem of Section @sec-cs-quantum-algorithms-quantum-walk-applications: we can query elements of the sequence of integers $x_0,\ldots,x_{n-1}$, and want to find distinct $i$ and $j$ such that $x_i=x_j$ (or report that there are no collisions). Again consider the Johnson graph $J(n,r)$, for some $r$ to be optimized over later. Deviating from Section @sec-cs-quantum-algorithms-quantum-walk-applications, now call a vertex $R$ *marked* if there exist $i\in R$ and $j\in\{0,\ldots,n-1\}\setminus R$ such that $x_i=x_j$. Show that we can find a marked vertex in this graph with high probability using $O(n^{2/3})$ queries to $x$. You may ignore small error probabilities, for example when using Grover's algorithm. Be explicit about what data you store about $x$ at each vertex $R$.
:::

::: {.problem #prob-dewolfqc-8-q4 origin="external" source="dewolfqc-8-q4"}
Let $A$, $B$, and $C$ be $n\times n$ matrices with real entries.
We'd like to decide whether or not $AB=C$.  Of course, you could multiply $A$ and $B$ and compare the result with $C$,
but matrix multiplication is expensive (the current best algorithm takes time roughly $O(n^{2.38})$).

(a) Give a classical randomized algorithm that verifies whether $AB=C$ (with success probability at least $2/3$) using $O(n^2)$ steps,
using the fact that matrix-vector multiplication can be done in $O(n^2)$ steps.

(b) Show that if we have query-access to the entries of the matrices (i.e., oracles that map $i,j,0\mapsto i,j,A_{i,j}$ and similarly for $B$ and $C$), then every classical algorithm needs at least $\Omega(n^2)$ queries to detect a difference between $AB$ and $C$ with error probability $\leq 1/3$.

(c) Give a quantum walk algorithm that verifies whether $AB=C$ (with success probability at least $2/3$) using $O(n^{5/3})$ queries to matrix-entries.
:::

::: {.problem #prob-dewolfqc-8-q5 origin="external" source="dewolfqc-8-q5"}
A 3-SAT instance $\phi$ over $n$ Boolean variables $x_1,\ldots,x_n$ is a formula which is the AND of a number of clauses, each of which is an OR of 3 variables or their negations. For example, $\phi(x_1,\ldots,x_4)=(x_1\vee x_2\vee \overline{x_3})\wedge(x_2\vee x_3\vee \overline{x_4})$ is a 3-SAT formula with 2 clauses.  A satisfying assignment is a setting of the $n$ variables such that $\phi(x_1,\ldots,x_n)=1$ (i.e, TRUE). You may assume the number of clauses is at most some polynomial in $n$.  In general it is NP-hard to find a satisfying assignment to such a formula.  Brute force would try out all $2^n$ possible truth-assignments, but something much better is possible: consider the following simple algorithm of Schöning, 
which is a classical random walk on the set of all $N=2^n$ truth assignments:
> Start with a uniformly random $x\in\{0,1\}^n$.  
> Repeat the following at most $3n$ times: if $\phi(x)=1$ then STOP, else find the leftmost clause that is false, randomly choose one of its 3 variables and flip its value.

One can show that this algorithm has probability at least $(3/4)^n/\sqrt{5n}$ of finding a satisfying assignment (if $\phi$ is satisfiable).  You may assume this without proof.

(a) Use the above to give a classical algorithm that finds a satisfying assignment with high probability in time $(4/3)^n\cdot p(n)$, where
$p(n)$ is some polynomial factor.

(b) Give a quantum algorithm that finds a satisfying assignment (with high probability) in time $\sqrt{(4/3)^n}\cdot p(n)$.
:::
