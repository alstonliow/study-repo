::: {.problem #prob-mit6006s20-6-q2 origin="external" source="mit6006s20-6-q2"}
**Short Circuits**

Given a weighted directed graph $G=(V,E,w)$ and vertex $s\in V$, with the property that, for every vertex $v\in V$, some minimum-weight path from $s$ to $v$ traverses at most $k$ edges, describe an algorithm to find the shortest-path weight from $s$ to each $v\in V$ in $O(|V|+k|E|)$ time.
:::

::: {.problem #prob-mit6006s20-6-q4 origin="external" source="mit6006s20-6-q4"}
**Conservative Cycles**

In Wentonian physics, a force field acts on the motion of a particle by requiring a certain positive or negative amount of work to move along any path. A force field is conservative if the total sum of work is zero along every closed loop. Given a discrete force field represented by $n$ possible particle locations $\ell_i$ and $O(n)$ possible particle transitions, where transition $(\ell_i,\ell_j,w_{ij})$ moves a particle along a directed path from location $\ell_i$ to location $\ell_j$ requiring (positive or negative) integer work $w_{ij}$, describe an $O(n^2)$-time algorithm to determine whether the force field is conservative.

(Footnote: Note that a transition from $\ell_i$ to $\ell_j$ does not imply the existence of a transition from $\ell_j$ to $\ell_i$.)
:::

::: {.problem #prob-mit6006r-12-q1 origin="external" source="mit6006r-12-q1"}
Alice, Bob, and Casey are best friends who live in different corners of a rural school district. During the summer, they decide to meet every Saturday at some intersection in the district to play tee-ball. Each child will bike to the meeting location from their home along dirt roads. Each dirt road between road intersections has a level of fun associated with biking along it in a certain direction, depending on the incline and quality of the road, the number of animals passed, etc. Road fun-ness may be positive, but could also be be negative, e.g. when a road is difficult to traverse in a given direction, or passes by a scary dog, etc. The children would like to: choose a road intersection to meet and play tee-ball that maximizes the total fun of all three children in reaching their chosen meeting location; or alternatively, abandon tee-ball altogether in favor of biking, if a loop of roads exists in their district along which they can bike all day with ever increasing fun. Help the children organize their Saturday routine by finding a tee-ball location, or determining that there exists a continuously fun bike loop in their district (for now, you do not have to find such a loop). You may assume that each child can reach any road in the district by bike.
:::

::: {.problem #prob-mit6006-12-q1 origin="external" source="mit6006-12-q1"}
Given undirected graph $G$, return whether $G$ contains a negative-weight cycle
:::

::: {.problem #prob-mit6006-12-q2 origin="external" source="mit6006-12-q2"}
Given SSSP algorithm $A$ that runs in $O(|V|(|V|+|E|))$ time, show how to use it to solve SSSP in $O(|V||E|)$ time
:::

::: {.problem #prob-clrs3e-24-q1 origin="external" source="clrs3e-24-q1"}
**Yen's improvement to Bellman-Ford**

Suppose that we order the edge relaxations in each pass of the Bellman-Ford algorithm as follows. Before the first pass, we assign an arbitrary linear order $v_1,v_2,\ldots,v_{|V|}$ to the vertices of the input graph $G=(V,E)$. Then, we partition the edge set $E$ into $E_f\cup E_b$, where $E_f=\{(v_i,v_j)\in E : i<j\}$ and $E_b=\{(v_i,v_j)\in E : i>j\}$. (Assume that $G$ contains no self-loops, so that every edge is in either $E_f$ or $E_b$.) Define $G_f=(V,E_f)$ and $G_b=(V,E_b)$.

**a.** Prove that $G_f$ is acyclic with topological sort $\langle v_1,v_2,\ldots,v_{|V|}\rangle$ and that $G_b$ is acyclic with topological sort $\langle v_{|V|},v_{|V|-1},\ldots,v_1\rangle$.

Suppose that we implement each pass of the Bellman-Ford algorithm in the following way. We visit each vertex in the order $v_1,v_2,\ldots,v_{|V|}$, relaxing edges of $E_f$ that leave the vertex. We then visit each vertex in the order $v_{|V|},v_{|V|-1},\ldots,v_1$, relaxing edges of $E_b$ that leave the vertex.

**b.** Prove that with this scheme, if $G$ contains no negative-weight cycles that are reachable from the source vertex $s$, then after only $\lceil|V|/2\rceil$ passes over the edges, $v.d=\delta(s,v)$ for all vertices $v\in V$.

**c.** Does this scheme improve the asymptotic running time of the Bellman-Ford algorithm?
:::

::: {.problem #prob-clrs3e-24-q3 origin="external" source="clrs3e-24-q3"}
**Arbitrage**

*Arbitrage* is the use of discrepancies in currency exchange rates to transform one unit of a currency into more than one unit of the same currency. For example, suppose that $1$ U.S. dollar buys $49$ Indian rupees, $1$ Indian rupee buys $2$ Japanese yen, and $1$ Japanese yen buys $0.0107$ U.S. dollars. Then, by converting currencies, a trader can start with $1$ U.S. dollar and buy $49\times 2\times 0.0107=1.0486$ U.S. dollars, thus turning a profit of $4.86$ percent.

Suppose that we are given $n$ currencies $c_1,c_2,\ldots,c_n$ and an $n\times n$ table $R$ of exchange rates, such that one unit of currency $c_i$ buys $R[i,j]$ units of currency $c_j$.

**a.** Give an efficient algorithm to determine whether or not there exists a sequence of currencies $\langle c_{i_1},c_{i_2},\ldots,c_{i_k}\rangle$ such that
$$R[i_1,i_2]\cdot R[i_2,i_3]\cdots R[i_{k-1},i_k]\cdot R[i_k,i_1]>1\,.$$
Analyze the running time of your algorithm.

**b.** Give an efficient algorithm to print out such a sequence if one exists. Analyze the running time of your algorithm.
:::

::: {.problem #prob-clrs3e-24-q5 origin="external" source="clrs3e-24-q5"}
**Karp's minimum mean-weight cycle algorithm**

Let $G=(V,E)$ be a directed graph with weight function $w:E\to\mathbb{R}$, and let $n=|V|$. We define the *mean weight* of a cycle $c=\langle e_1,e_2,\ldots,e_k\rangle$ of edges in $E$ to be
$$\mu(c)=\frac{1}{k}\sum_{i=1}^{k}w(e_i)\,.$$
Let $\mu^*=\min_c\mu(c)$, where $c$ ranges over all directed cycles in $G$. We call a cycle $c$ for which $\mu(c)=\mu^*$ a *minimum mean-weight cycle*. This problem investigates an efficient algorithm for computing $\mu^*$.

Assume without loss of generality that every vertex $v\in V$ is reachable from a source vertex $s\in V$. Let $\delta(s,v)$ be the weight of a shortest path from $s$ to $v$, and let $\delta_k(s,v)$ be the weight of a shortest path from $s$ to $v$ consisting of *exactly* $k$ edges. If there is no path from $s$ to $v$ with exactly $k$ edges, then $\delta_k(s,v)=\infty$.

**a.** Show that if $\mu^*=0$, then $G$ contains no negative-weight cycles and $\delta(s,v)=\min_{0\le k\le n-1}\delta_k(s,v)$ for all vertices $v\in V$.

**b.** Show that if $\mu^*=0$, then
$$\max_{0\le k\le n-1}\frac{\delta_n(s,v)-\delta_k(s,v)}{n-k}\ge0$$
for all vertices $v\in V$. (*Hint:* Use both properties from part (a).)

**c.** Let $c$ be a $0$-weight cycle, and let $u$ and $v$ be any two vertices on $c$. Suppose that $\mu^*=0$ and that the weight of the simple path from $u$ to $v$ along the cycle is $x$. Prove that $\delta(s,v)=\delta(s,u)+x$. (*Hint:* The weight of the simple path from $v$ to $u$ along the cycle is $-x$.)

**d.** Show that if $\mu^*=0$, then on each minimum mean-weight cycle there exists a vertex $v$ such that
$$\max_{0\le k\le n-1}\frac{\delta_n(s,v)-\delta_k(s,v)}{n-k}=0\,.$$
(*Hint:* Show how to extend a shortest path to any vertex on a minimum mean-weight cycle along the cycle to make a shortest path to the next vertex on the cycle.)

**e.** Show that if $\mu^*=0$, then
$$\min_{v\in V}\max_{0\le k\le n-1}\frac{\delta_n(s,v)-\delta_k(s,v)}{n-k}=0\,.$$

**f.** Show that if we add a constant $t$ to the weight of each edge of $G$, then $\mu^*$ increases by $t$. Use this fact to show that
$$\mu^*=\min_{v\in V}\max_{0\le k\le n-1}\frac{\delta_n(s,v)-\delta_k(s,v)}{n-k}\,.$$

**g.** Give an $O(VE)$-time algorithm to compute $\mu^*$.
:::

::: {.problem #prob-clrs3e-24-q6 origin="external" source="clrs3e-24-q6"}
**Bitonic shortest paths**

A sequence is *bitonic* if it monotonically increases and then monotonically decreases, or if by a circular shift it monotonically increases and then monotonically decreases. For example the sequences $\langle 1,4,6,8,3,-2\rangle$, $\langle 9,2,-4,-10,-5\rangle$, and $\langle 1,2,3,4\rangle$ are bitonic, but $\langle 1,3,12,4,2,10\rangle$ is not bitonic. (See Problem 15-3 for the bitonic euclidean traveling-salesman problem.)

Suppose that we are given a directed graph $G=(V,E)$ with weight function $w:E\to\mathbb{R}$, where all edge weights are unique, and we wish to find single-source shortest paths from a source vertex $s$. We are given one additional piece of information: for each vertex $v\in V$, the weights of the edges along any shortest path from $s$ to $v$ form a bitonic sequence.

Give the most efficient algorithm you can to solve this problem, and analyze its running time.
:::
