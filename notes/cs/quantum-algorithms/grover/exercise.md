::: {.problem #prob-dewolfqc-7-q1 origin="external" source="dewolfqc-7-q1"}
(a) Suppose $n=2$, and $x=x_{00}x_{01}x_{10}x_{11}=0001$.
Give the specific initial state, three intermediate states, and final state in Grover's algorithm, for $k=1$ iterations (using the decomposition of one Grover iterate into a product of four unitaries from @def-grover-iterate).
What is the success probability?

(b) Give the final state  after $k=2$ iterations.
What is now the success probability?
:::

::: {.problem #prob-dewolfqc-7-q2 origin="external" source="dewolfqc-7-q2"}
(a) Suppose you have a quantum algorithm for some computational problem that takes $\sqrt{N}$ operations on inputs of size $N$, each operation of constant cost $C$. And the best-possible classical algorithm for the same computational problem takes $N$ operations, each of constant cost $c$. Suppose $C$ is much larger than $c$ (which is certainly the case in the current state of quantum technology: doing one elementary quantum gate is much more expensive than doing one classical logic gate). How large does the input-size $N$ have to be before the quantum algorithm has lower cost than the best-possible classical algorithm?

(b) Suppose you have a quantum algorithm of cost $C\sqrt{2^n}$ for satisfiability of $n$-variable Boolean formulas, where the best-possible classical algorithm has cost $c 2^n$, and again $C$ is much larger than $c$. 
How large does $n$ have to be before the quantum algorithm has lower cost than the best-possible classical algorithm?
:::

::: {.problem #prob-dewolfqc-7-q3 origin="external" source="dewolfqc-7-q3"}
Show that if the number of solutions is $t=N/4$, then Grover's algorithm
always finds a solution with certainty after just one query. How many queries would
a classical algorithm need to find a solution with certainty if $t=N/4$?
And if we allow the classical algorithm error probability 1/10?
:::

::: {.problem #prob-dewolfqc-7-q4 origin="external" source="dewolfqc-7-q4"}
Suppose we have a string of $N=2^n$ bits,
containing $t$ ones (solutions) and $N-t$ zeroes.  You may assume you know the number $t$.

(a) Show that we can use Grover's algorithm
to find the positions of *all* $t$ ones, using an expected number
of $O(t\sqrt{N})$ queries.
You can argue on a high level, no need to draw actual quantum circuits.

(b) Show that this can be improved to an expected number
of $O(\sqrt{tN})$ queries.
:::

::: {.problem #prob-dewolfqc-7-q5 origin="external" source="dewolfqc-7-q5"}
At the end of @sec-cs-quantum-algorithms-grover we claimed without proof that Grover's algorithm can be tweaked to work *with probability 1* if we know the number of solutions exactly.  For $N=2^n$, this question asks you to provide such an exact algorithm for an $x\in\{0,1\}^N$ with a unique solution (so we are promised that there is exactly one $i\in\{0,1\}^n$ with $x_i=1$, and our goal is to find this $i$).

(a) Give the success probability of the basic version of Grover's algorithm after $k$ iterations.

(b) Suppose the optimal number of iterations $\tilde{k}=\frac{\pi}{4\arcsin(1/\sqrt{N})}-\frac{1}{2}$ is not an integer.  Show that if we round $\tilde{k}$ up to the nearest integer, doing $\lceil \tilde{k}\rceil$ iterations, then the algorithm will have success probability strictly less than 1.

(c) Define a new $2N$-bit string $y\in\{0,1\}^{2N}$, indexed by $(n+1)$-bit strings $j=j_1\ldots j_n j_{n+1}$, by setting
$$
y_j=\left\{
\begin{array}{ll}
1 & \text{if }x_{j_1\ldots j_n}=1 \text{ and } j_{n+1}=0,\\
0 & \text{otherwise.}
\end{array}
\right.
$$
Show how you can implement the following $(n+1)$-qubit unitary
$$
S_y:|j\rangle\mapsto (-1)^{y_j}|j\rangle,
$$
using one query to $x$ (of the usual form $O_x:|i,b\rangle\mapsto|i,b\oplus x_i\rangle$) and a few elementary gates.

(d) Let $\gamma\in[0,2\pi)$ and let $U_\gamma=\left(
\begin{array}{cc}
\cos\gamma & -\sin\gamma\\
\sin\gamma & \cos\gamma
\end{array}
\right)$ be the corresponding rotation matrix. Let ${\cal A}=H^{\otimes n}\otimes U_\gamma$ be an $(n+1)$-qubit unitary. What is the probability (as a function of $\gamma$) that measuring the state ${\cal A}|0^{n+1}\rangle$ in the computational basis gives a solution $j\in\{0,1\}^{n+1}$ for $y$ (i.e., such that $y_j=1$)?

(e) Give a quantum algorithm that finds the unique solution in string $x$ with probability 1 using $O(\sqrt{N})$ queries to $x$.
:::

::: {.problem #prob-dewolfqc-7-q6 origin="external" source="dewolfqc-7-q6"}
Given query access to $x\in\{0,1\}^N$, with unknown Hamming weight $t=|x|$, we want to find a solution, i.e., an index $i\in\{0,\ldots,N-1\}$ such that $x_i=1$. If $x=0^N$ then our search algorithm should output “no solution.”

(a) Suppose we know an integer $s$ such that $t\in\{1,\ldots,s\}$. Give a quantum algorithm that finds a solution with probability 1, using $O(\sqrt{sN})$ queries to $x$.

(b) Suppose we know that $t\in\{s+1,\ldots,N\}$.  Give a quantum algorithm that finds a solution with probability at least $1-2^{-s}$, using $O(\sqrt{sN})$ queries to $x$.

(c) For given $\varepsilon>2^{-N}$, give a quantum algorithm that solves the search problem with probability $\geq 1-\varepsilon$ using $O(\sqrt{N\log(1/\varepsilon)})$ queries, without assuming anything about $t$.
:::

::: {.problem #prob-dewolfqc-7-q9 origin="external" source="dewolfqc-7-q9"}
Suppose you are given query access to $x\in\{0,1\}^N$, where $|x|=1$ and $N=2^n$. You want to find the unique index $i=i_{n-1}\ldots i_0\in\{0,1\}^n$ such that $x_i=1$.

(a) Let $k\in\{1,\ldots,n-1\}$.
Fix the first $n-k$ bits of the $n$-bit index $i_{n-1}\ldots i_0$ to specific values $i^*_{n-1}\ldots i^*_k$.
Give a quantum algorithm to find a solution with success probability 1 (if one exists) among the $2^k$ indices $i\in\{0,1\}^n$ that start with $i^*_{n-1}\ldots i^*_k$, using $O(\sqrt{2^k})$ queries and $O(\sqrt{2^k}\, k)$ other gates.

(b) Give a quantum algorithm that solves the search problem on $x$ using $O(\sqrt{N})$ queries and $O(\sqrt{N}\log\log N)$ other gates.\
*Comment:* The $O(\sqrt{N}\log\log N)$ gates achieved here is better than standard Grover, which uses $O(\sqrt{N}\log N)$ gates. The $\log\log N$ can be reduced a bit further, to nearly-constant.
:::

::: {.problem #prob-dewolfqc-7-q10 origin="external" source="dewolfqc-7-q10"}
Let $x=x_0\ldots x_{N-1}$ be a sequence of distinct real numbers, where $N=2^n$, and each $x_i$ can be written exactly using $b$ bits.
We can query these in the usual way, i.e., we can apply $(n+b)$-qubit unitary $O_x:|i,0^b\rangle\mapsto|i,x_i\rangle$, as well as its inverse.
The *minimum* of $x$ is defined as $\min\{x_i\mid i\in\{0,\ldots,N-1\}\}$.
Give a quantum algorithm that finds (with probability $\geq 2/3$) an index achieving the minimum,
using at most $O(\sqrt{N}\log N)$ queries to the input, and prove that this algorithm works.

Bonus: give a quantum algorithm that uses $O(\sqrt{N})$ queries.
:::

::: {.problem #prob-dewolfqc-7-q11 origin="external" source="dewolfqc-7-q11"}
Let $x=x_0\ldots x_{N-1}$, where $N=2^n$ and $x_i\in\{0,1\}^n$, be an input that
we can query in the usual way.
We are promised that this input is 2-to-1: for each $i$ there is exactly one other $j$ such that $x_i=x_j$.
 (Footnote: The 2-to-1 inputs for Simon's algorithm are a very special case
of this, where the collisions are determined by a secret string $s\in\{0,1\}^n$: $x_i$ equals $x_j$ if $i=j\oplus s$.)
Such an $(i,j)$-pair is called a *collision*.

(a) Suppose $S$ is a uniformly  randomly chosen set of $s\leq N/2$ elements of $\{0,\ldots,N-1\}$.
What is the probability that there exists a collision in $S$?

(b) Give a classical randomized algorithm that finds a collision (with probability $\geq 2/3$) using $O(\sqrt{N})$ queries to $x$.

(c) Give a quantum algorithm that finds a collision (with probability $\geq 2/3$) using $O(N^{1/3})$ queries.
:::

::: {.problem #prob-dewolfqc-7-q12 origin="external" source="dewolfqc-7-q12"}
Consider an undirected graph $G=(V,E)$, with vertex set $V=\{1,\ldots,n\}$ and edge-set $E$.  We say $G$ is *connected* if, for every pair of vertices $i,j \in V$, there is a path between $i$ and $j$ in the graph. The *adjacency matrix* of $G$ is the $n\times n$ Boolean matrix $M$ where $M_{ij}=1$ iff $(i,j)\in E$ (note that $M$ is a symmetric matrix because $G$ is undirected).
Suppose we are given input graph $G$ in the form of a unitary that allows us to query whether an edge $(i,j)$ is present in $G$ or not:
$$
O_M:|i,j,b\rangle\mapsto|i,j,b\oplus M_{ij}\rangle.
$$

(a) Assume $G$ is connected. Suppose we have a set $A$ of edges which we already know to be in the graph (so $A\subseteq E$; you can think of $A$ as given classically, you don't have to query it).  Let $G_A=(V,A)$ be the subgraph induced by only these edges, and suppose $G_A$ is not connected, so it consists of $c>1$ connected components. Call an edge $(i,j)\in E$ “good” if it connects two of these components.  Give a quantum algorithm that finds a good edge with an *expected* number of $O(n/\sqrt{c-1})$ queries to $M$.

(b) Give a quantum algorithm that uses at most $O(n^{3/2})$ queries to $M$ and decides (with success probability at least $2/3$) whether $G$ is connected or not.

(c) Show that classical algorithms for deciding (with success probability at least $2/3$) whether $G$ is connected, need to make $\Omega(n^2)$ queries to $M$.
:::
