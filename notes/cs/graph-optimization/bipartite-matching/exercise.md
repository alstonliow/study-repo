::: {.problem #prob-mit6046r-7-q1 origin="external" source="mit6046r-7-q1"}
**Bipartite Vertex Cover**

Given a bipartite graph $G=(L\cup R,\ E\subseteq L\times R)$, find the set $S$ such that $S$ covers $G$ and $|S|$ is minimal.
:::

::: {.problem #prob-mit6854ps-1-q6 origin="external" source="mit6854ps-1-q6"}
We have seen in lecture that the maximum cardinality matching problem in a bipartite graph $G=(V,E)$ with $V=A\cup B$ can be formulated as a maximum flow problem in a network $H$ with vertex set $V\cup\{s,t\}$ and appropriately defined arcs and capacities. For any matching $M$ in $G$, there is a corresponding $0-1$ flow $f$ (i.e. with all (raw) flow values 0 or 1) in $H$ with $|f|=|M|$, and vice versa.

Use the max-flow min-cut theorem to show that there exists a matching $M$ in $G$ of cardinality $|A|$ (i.e. every vertex in $A$ is incident to an edge of $M$) if and only if for every $S\subseteq A$, we have $|N(S)|\ge|S|$ where $N(S)=\{v\in B:\exists u\in S\text{ with }(u,v)\in E\}$ is the set of neighbors of $S$ (or neighborhood).
:::

::: {.problem #prob-mit6854ps-1-q7 origin="external" source="mit6854ps-1-q7"}
Consider the following 2-player game between Alice and Bob. We are given a bipartite graph $G=(V,E)$ where $V$ is partitioned into $A\cup B$ (thus $A$ and $B$ are disjoint). Alice first chooses a vertex $a_1\in A$. Then Bob selects a vertex $b_1\in B$ which is adjacent to $a_1$. Alice now needs to select a vertex $a_2\in A$ which is adjacent to $b_1$, and different from $a_1$. And we keep alternating between the 2 players. At any stage, a player needs to select a vertex which is (i) adjacent to the last vertex selected by its opponent and (ii) distinct from all previously selected vertices. A player loses as soon as he/she can't select such a vertex.

For example, if the graph is a path $u-v-w-x$ on 4 vertices with $A=\{u,w\}$ and $B=\{v,x\}$ then Bob has a winning strategy. If Alice first plays $u$ then Bob will play $v$ (and then Alice $w$ and Bob $x$), and if she plays $w$, he will play $x$. It is also easy to construct instances where Alice has a winning strategy (e.g. a complete bipartite graph with $|A|>|B|$).

Design a polynomial-time algorithm which given a bipartite graph decides whether Alice or Bob has a winning strategy. And explain what the corresponding winning strategy (for that player) is.
:::

::: {.problem #prob-clrs3e-26-q2 origin="external" source="clrs3e-26-q2"}
**Minimum path cover**

A *path cover* of a directed graph $G=(V,E)$ is a set $P$ of vertex-disjoint paths such that every vertex in $V$ is included in exactly one path in $P$. Paths may start and end anywhere, and they may be of any length, including $0$. A *minimum path cover* of $G$ is a path cover containing the fewest possible paths.

**a.** Give an efficient algorithm to find a minimum path cover of a directed acyclic graph $G=(V,E)$. (*Hint:* Assuming that $V=\{1,2,\ldots,n\}$, construct the graph $G'=(V',E')$, where
$$\begin{aligned} V' &= \{x_0,x_1,\ldots,x_n\}\cup\{y_0,y_1,\ldots,y_n\}\,,\\ E' &= \{(x_0,x_i) : i\in V\}\cup\{(y_i,y_0) : i\in V\}\cup\{(x_i,y_j) : (i,j)\in E\}\,,\end{aligned}$$
and run a maximum-flow algorithm.)

**b.** Does your algorithm work for directed graphs that contain cycles? Explain.
:::

::: {.problem #prob-clrs3e-26-q6 origin="external" source="clrs3e-26-q6"}
**The Hopcroft-Karp bipartite matching algorithm**

In this problem, we describe a faster algorithm, due to Hopcroft and Karp, for finding a maximum matching in a bipartite graph. The algorithm runs in $O(\sqrt{V}E)$ time. Given an undirected, bipartite graph $G=(V,E)$, where $V=L\cup R$ and all edges have exactly one endpoint in $L$, let $M$ be a matching in $G$. We say that a simple path $P$ in $G$ is an *augmenting path* with respect to $M$ if it starts at an unmatched vertex in $L$, ends at an unmatched vertex in $R$, and its edges belong alternately to $M$ and $E-M$. (This definition of an augmenting path is related to, but different from, an augmenting path in a flow network.) In this problem, we treat a path as a sequence of edges, rather than a sequence of vertices. A shortest augmenting path with respect to a matching $M$ is an augmenting path with a minimum number of edges.

Given two sets $A$ and $B$, the *symmetric difference* $A\oplus B$ is defined as $(A-B)\cup(B-A)$, that is, the elements that are in exactly one of the two sets.

**a.** Show that if $M$ is a matching and $P$ is an augmenting path with respect to $M$, then the symmetric difference $M\oplus P$ is a matching and $|M\oplus P|=|M|+1$. Show that if $P_1,P_2,\ldots,P_k$ are vertex-disjoint augmenting paths with respect to $M$, then the symmetric difference $M\oplus(P_1\cup P_2\cup\cdots\cup P_k)$ is a matching with cardinality $|M|+k$.

The general structure of our algorithm is the following:

```text
HOPCROFT-KARP(G)
1  M = ∅
2  repeat
3      let P = {P_1, P_2, ..., P_k} be a maximal set of vertex-disjoint
           shortest augmenting paths with respect to M
4      M = M ⊕ (P_1 ∪ P_2 ∪ ... ∪ P_k)
5  until P == ∅
6  return M
```

The remainder of this problem asks you to analyze the number of iterations in the algorithm (that is, the number of iterations in the **repeat** loop) and to describe an implementation of line 3.

**b.** Given two matchings $M$ and $M^*$ in $G$, show that every vertex in the graph $G'=(V,M\oplus M^*)$ has degree at most $2$. Conclude that $G'$ is a disjoint union of simple paths or cycles. Argue that edges in each such simple path or cycle belong alternately to $M$ or $M^*$. Prove that if $|M|\le|M^*|$, then $M\oplus M^*$ contains at least $|M^*|-|M|$ vertex-disjoint augmenting paths with respect to $M$.

Let $l$ be the length of a shortest augmenting path with respect to a matching $M$, and let $P_1,P_2,\ldots,P_k$ be a maximal set of vertex-disjoint augmenting paths of length $l$ with respect to $M$. Let $M'=M\oplus(P_1\cup\cdots\cup P_k)$, and suppose that $P$ is a shortest augmenting path with respect to $M'$.

**c.** Show that if $P$ is vertex-disjoint from $P_1,P_2,\ldots,P_k$, then $P$ has more than $l$ edges.

**d.** Now suppose that $P$ is not vertex-disjoint from $P_1,P_2,\ldots,P_k$. Let $A$ be the set of edges $(M\oplus M')\oplus P$. Show that $A=(P_1\cup P_2\cup\cdots\cup P_k)\oplus P$ and that $|A|\ge(k+1)l$. Conclude that $P$ has more than $l$ edges.

**e.** Prove that if a shortest augmenting path with respect to $M$ has $l$ edges, the size of the maximum matching is at most $|M|+|V|/(l+1)$.

**f.** Show that the number of **repeat** loop iterations in the algorithm is at most $2\sqrt{|V|}$. (*Hint:* By how much can $M$ grow after iteration number $\sqrt{|V|}$?)

**g.** Give an algorithm that runs in $O(E)$ time to find a maximal set of vertex-disjoint shortest augmenting paths $P_1,P_2,\ldots,P_k$ for a given matching $M$. Conclude that the total running time of HOPCROFT-KARP is $O(\sqrt{V}E)$.
:::
