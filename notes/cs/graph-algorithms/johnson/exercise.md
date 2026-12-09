::: {.problem #prob-mit6006s20-6-q6 origin="external" source="mit6006s20-6-q6"}
**Johnson's Algorithm**

In this problem, you will implement Johnson's Algorithm to compute all-pairs shortest-path weights in a general weighted directed graph $G$, as described in Lecture 14. The input to your algorithm will be: a positive integer $n$ representing the number of vertices of your graph identified by consecutive integers $0$ to $n-1$, and a tuple $S$ of triples, where each triple $(u,v,w)$ corresponds to a directed edge from vertex $u$ to $v$ of weight $w$. Your output should be a length-$n$ tuple $D$ of length-$n$ tuples where $D[u][v]=\delta(u,v)$ for all $u,v\in\{0,\dots,n-1\}$, except when the input graph contains a negative-weight cycle when you should return `None`.

Please implement the `johnson(n, S)` function in the template code provided. Your code template contains working implementations of Bellman–Ford and Dijkstra (using a binary heap as a priority queue) modified from the recitation notes. Note that you will have to construct your own adjacency list and weight function if you would like to use this code. You can download the code template and some test cases from the website.
:::

::: {.problem #prob-mit6046-11-q1 origin="external" source="mit6046-11-q1"}
Bellman-Ford consult any system of difference constraints (or report that it is unsolvable) in $O(VE)$ time where $V$ = variables and $E$ = constraints. An exercise is to prove the Bellman-Ford minimizes $\max_i x_i-\min_i x_i$.

*Note (these notes):* A system of difference constraints asks for reals $x_1,\dots,x_n$ with $x_j-x_i\le b_{ij}$ for given pairs $(i,j)$. Build a graph with a vertex per variable and an edge $i\to j$ of weight $b_{ij}$ per constraint. Add a new vertex $s$ with an edge of weight $0$ to every variable, as in Johnson's algorithm (@def-johnson). Run Bellman–Ford (@thm-bellman-ford) from $s$: a negative cycle means no solution, and otherwise $x_i=\delta(s,i)$ is a solution.
:::

::: {.problem #prob-clrs3e-25-q2 origin="external" source="clrs3e-25-q2"}
**Shortest paths in $\epsilon$-dense graphs**

A graph $G=(V,E)$ is *$\epsilon$-dense* if $|E|=\Theta(V^{1+\epsilon})$ for some constant $\epsilon$ in the range $0<\epsilon\le1$. By using $d$-ary min-heaps (see Problem 6-2) in shortest-path algorithms on $\epsilon$-dense graphs, we can match the running times of Fibonacci-heap-based algorithms without using as complicated a data structure.

**a.** What are the asymptotic running times for INSERT, EXTRACT-MIN, and DECREASE-KEY, as a function of $d$ and the number $n$ of elements in a $d$-ary min-heap? What are these running times if we choose $d=\Theta(n^\alpha)$ for some constant $0<\alpha\le1$? Compare these running times to the amortized costs of these operations for a Fibonacci heap.

**b.** Show how to compute shortest paths from a single source on an $\epsilon$-dense directed graph $G=(V,E)$ with no negative-weight edges in $O(E)$ time. (*Hint:* Pick $d$ as a function of $\epsilon$.)

**c.** Show how to solve the all-pairs shortest-paths problem on an $\epsilon$-dense directed graph $G=(V,E)$ with no negative-weight edges in $O(VE)$ time.

**d.** Show how to solve the all-pairs shortest-paths problem in $O(VE)$ time on an $\epsilon$-dense directed graph $G=(V,E)$ that may have negative-weight edges but has no negative-weight cycles.
:::

::: {.problem #prob-clrs3e-25-3-q2 origin="external" source="clrs3e-25.3-q2"}
What is the purpose of adding the new vertex $s$ to $V$, yielding $V'$?
:::

::: {.problem #prob-clrs3e-25-3-q5 origin="external" source="clrs3e-25.3-q5"}
Suppose that we run Johnson's algorithm on a directed graph $G$ with weight function $w$. Show that if $G$ contains a $0$-weight cycle $c$, then $\widehat{w}(u,v)=0$ for every edge $(u,v)$ in $c$.
:::
