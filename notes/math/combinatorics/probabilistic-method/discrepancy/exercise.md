::: {.problem #prob-mit18226f22-4-q1 origin="external" source="mit18226f22-4-q1"}
Prove that with probability $1-o(1)$ as $n\to\infty$, every bipartite subgraph of $G(n,1/2)$ has at most $n^2/8+10n^{3/2}$ edges.
:::

::: {.problem #prob-mit18226f22-4-q4 origin="external" source="mit18226f22-4-q4"}
*Planted clique.* Give a deterministic polynomial-time algorithm for the following task so that it succeeds over the random input with probability approaching $1$ as $n\to\infty$.

Input: some unlabeled $n$-vertex $G$ created as the union of $G(n,1/2)$ and a clique on $t=\lfloor100\sqrt{n\log n}\rfloor$ vertices.

Output: a clique in $G$ of size $t$.
:::

::: {.problem #prob-mit18226f22-4-q5 origin="external" source="mit18226f22-4-q5"}
*Weighing coins.* You are given $n$ coins, each with one of two known weights, but otherwise indistinguishable. You can use a scale that outputs the combined weight of any subset of the coins. You must decide in advance which subsets $S_1,\dots,S_k\subseteq[n]$ of the coins to weigh. We wish to determine the minimum number of weighings needed to identify the weight of every coin. (Below, $X$ and $Y$ represent two possibilities for which coins are of the first weight.)

(a) Prove that if $k\le1.99n/\log_2n$ and $n$ is sufficiently large, then for every $S_1,\dots,S_k\subseteq[n]$, there are two distinct subsets $X,Y\subseteq[n]$ such that $|X\cap S_i|=|Y\cap S_i|$ for all $i\in[k]$.

(There is a neat solution to part (a) using information theory, though here you are explicitly asked to solve it using the Chernoff bound.)

(b) Show that there is some constant $C$ such that (a) is false if $1.99$ is replaced by $C$. (What is the best $C$ you can get?)
:::
