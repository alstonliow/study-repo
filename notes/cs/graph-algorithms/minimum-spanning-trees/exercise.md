::: {.problem #prob-mit6046s15-6-q2 origin="external" source="mit6046s15-6-q2"}
**Minimum Spanning Trees with Unique Edge Weights**

Consider an undirected graph $G=(V,E)$ with a weight function $w$ providing nonnegative real-valued weights, such that the weights of all the edges are different.

(a) Prove that, under the given uniqueness assumption, $G$ has a unique Minimum Spanning Tree.

Each of the next three parts outlines an MST algorithm for graphs with unique edge weights. In each case, say whether this is a correct MST algorithm or not. If so, give a proof, a more detailed description of an efficient algorithm, and an analysis. If not, give a specific counterexample. (We are omitting the point values for these parts because we will assign more points to algorithms and fewer to counterexamples.)

(b) [Batched Edge-Addition MST] The algorithm maintains a set $A$ of edges that are known to be in the MST. Initially, $A$ is empty. The algorithm operates in phases; in each, it adds a batch of one or more edges to $A$. Phases continue until we have a spanning tree.

Specifically, in each phase, the algorithm does the following: For each component tree $C$ in the forest formed by $A$, identify the lightest weight edge $e_C$ crossing the cut between $C$ and the rest of the components. After determining these edges for all component trees, add all of the edges $e_C$ to $A$, in one batch.

(c) [Divide-and-Conquer MST] The algorithm uses a simple Divide-and-Conquer strategy: Divide the set $V$ of vertices arbitrarily into disjoint sets $V_1$ and $V_2$, each of size roughly $V/2$. Define graph $G_1=(V_1,E_1)$, where $E_1$ is the subset of $E$ for which both endpoints are in $V_1$. Define $G_2=(V_2,E_2)$ analogously.

Recursively find (unique) MSTs for both $G_1$ and $G_2$; call them $T_1$ and $T_2$. Then find the (unique) lightest edge that crosses the cut between the two sets of vertices $V_1$ and $V_2$, and add that to form the final spanning tree $T$.

(d) [Cycle-Breaking MST] The algorithm operates in phases. In each phase, the algorithm first finds some nonempty subset of the simple cycles in the graph. Then it identifies the heaviest edge on each cycle, and removes all these heavy edges. Phases continue until we have a spanning tree.
:::

::: {.problem #prob-clrs3e-23-q1 origin="external" source="clrs3e-23-q1"}
**Second-best minimum spanning tree**

Let $G=(V,E)$ be an undirected, connected graph whose weight function is $w:E\to\mathbb{R}$, and suppose that $|E|\ge|V|$ and all edge weights are distinct.

We define a second-best minimum spanning tree as follows. Let $\mathcal{T}$ be the set of all spanning trees of $G$, and let $T'$ be a minimum spanning tree of $G$. Then a *second-best minimum spanning tree* is a spanning tree $T$ such that $w(T)=\min_{T''\in\mathcal{T}-\{T'\}}\{w(T'')\}$.

**a.** Show that the minimum spanning tree is unique, but that the second-best minimum spanning tree need not be unique.

**b.** Let $T$ be the minimum spanning tree of $G$. Prove that $G$ contains edges $(u,v)\in T$ and $(x,y)\notin T$ such that $T-\{(u,v)\}\cup\{(x,y)\}$ is a second-best minimum spanning tree of $G$.

**c.** Let $T$ be a spanning tree of $G$ and, for any two vertices $u,v\in V$, let $max[u,v]$ denote an edge of maximum weight on the unique simple path between $u$ and $v$ in $T$. Describe an $O(V^2)$-time algorithm that, given $T$, computes $max[u,v]$ for all $u,v\in V$.

**d.** Give an efficient algorithm to compute the second-best minimum spanning tree of $G$.
:::

::: {.problem #prob-clrs3e-23-q3 origin="external" source="clrs3e-23-q3"}
**Bottleneck spanning tree**

A *bottleneck spanning tree* $T$ of an undirected graph $G$ is a spanning tree of $G$ whose largest edge weight is minimum over all spanning trees of $G$. We say that the value of the bottleneck spanning tree is the weight of the maximum-weight edge in $T$.

**a.** Argue that a minimum spanning tree is a bottleneck spanning tree.

Part (a) shows that finding a bottleneck spanning tree is no harder than finding a minimum spanning tree. In the remaining parts, we will show how to find a bottleneck spanning tree in linear time.

**b.** Give a linear-time algorithm that given a graph $G$ and an integer $b$, determines whether the value of the bottleneck spanning tree is at most $b$.

**c.** Use your algorithm for part (b) as a subroutine in a linear-time algorithm for the bottleneck-spanning-tree problem. (*Hint:* You may want to use a subroutine that contracts sets of edges, as in the MST-REDUCE procedure described in Problem 23-2.)
:::

::: {.problem #prob-clrs3e-23-q4 origin="external" source="clrs3e-23-q4"}
**Alternative minimum-spanning-tree algorithms**

In this problem, we give pseudocode for three different algorithms. Each one takes a connected graph and a weight function as input and returns a set of edges $T$. For each algorithm, either prove that $T$ is a minimum spanning tree or prove that $T$ is not necessarily a minimum spanning tree. Also describe the most efficient implementation of each algorithm, whether or not it computes a minimum spanning tree.

**a.**
```text
MAYBE-MST-A(G, w)
1  sort the edges into nonincreasing order of edge weights w
2  T = E
3  for each edge e, taken in nonincreasing order by weight
4      if T - {e} is a connected graph
5          T = T - {e}
6  return T
```

**b.**
```text
MAYBE-MST-B(G, w)
1  T = ∅
2  for each edge e, taken in arbitrary order
3      if T ∪ {e} has no cycles
4          T = T ∪ {e}
5  return T
```

**c.**
```text
MAYBE-MST-C(G, w)
1  T = ∅
2  for each edge e, taken in arbitrary order
3      T = T ∪ {e}
4      if T has a cycle c
5          let e' be a maximum-weight edge on c
6          T = T - {e'}
7  return T
```
:::
