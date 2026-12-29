---
title: "NP-Completeness Proofs by Reduction"
sources: [mit6046-16, mit6046r-8, clrs3e-34]
requires: [cs/time-complexity/complexity-classes]
aliases: [cs/theory/np-complete-reductions]   # old ids (moved)
status: draft
---

<!-- 2026-12-28: subset sum reduced directly from 3SAT (proof written and tested by script); 3DM only stated; unproved facts marked; partition edge case. -->

<!-- Added 2026-11-17 from MIT 6.046 (Spring 2015), Lecture 16 and Recitation 8, in our own wording; proofs written out in steps. Definitions of NP, reductions and NP-completeness are in @sec-cs-time-complexity-complexity-classes. -->

To show that a decision problem $X$ is NP-complete:

1. show $X\in\mathrm{NP}$ by giving a polynomial-time verifier for short certificates (@def-np);
2. choose a known NP-complete problem $Y$ and give a polynomial-time map $R$ from inputs of $Y$ to inputs of $X$;
3. prove that $y$ is a YES input of $Y$ if and only if $R(y)$ is a YES input of $X$ (both directions).

Then every problem in NP reduces to $Y$, hence to $X$ (@prp-np-complete-consequences). In particular, if $Y$ is just a special case of $X$, the map $R$ is nearly the identity. A reduction is usually built from *gadgets*: small pieces of the new input that imitate variables, clauses or other parts of the old one.

::: {#def-3sat .definition name="3SAT"}

*3SAT*: given a Boolean formula in conjunctive normal form in which every clause is the OR of exactly three literals (variables or negated variables), such as $(x_1\lor x_3\lor\bar x_6)\land(\bar x_2\lor x_3\lor\bar x_7)$, is there an assignment of true/false to the variables that makes the formula true?

:::

3SAT is NP-complete (Cook–Levin); we do not prove this here. The idea: a verifier is a circuit of polynomial size, and "does some certificate make this circuit output YES" can be written as a 3CNF formula. It is the usual starting point.

## Graph problems

::: {#thm-independent-set-np-complete .theorem name="Independent set"}

*Independent set*: given a graph $G$ and an integer $k$, does $G$ have $k$ pairwise non-adjacent vertices? This problem is NP-complete.

:::

::: {.proof}

1. *In NP:* the certificate is the $k$ vertices; check that no two are adjacent.

2. *Reduction from 3SAT.* For a formula with $m$ clauses, make a triangle for each clause, with one vertex per literal, and join every vertex labelled $x_i$ to every vertex labelled $\bar x_i$. Set $k=m$.

3. *If satisfiable:* pick one true literal in each clause; its vertices are in different triangles and never a variable and its negation, so they are independent: $m$ vertices.

4. *If an independent set of size $m$ exists:* it has exactly one vertex per triangle, and never both $x_i$ and $\bar x_i$. Set those literals true (other variables arbitrarily); every clause contains a true literal.

5. The graph has $3m$ vertices and $O(m^2)$ edges, so the map takes polynomial time.

:::

::: {#fig-np-complete-reductions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (c00) at (0.0,0) {$x_1$};
\node[small vertex, fill=accentLight, draw=accent] (c01) at (1.6,0) {$x_2$};
\node[small vertex] (c02) at (0.8,1.3) {$\bar x_3$};
\draw (c00) -- (c01) -- (c02) -- (c00);
\node[small vertex] (c10) at (4.5,0) {$\bar x_1$};
\node[small vertex] (c11) at (6.1,0) {$x_2$};
\node[small vertex, fill=accentLight, draw=accent] (c12) at (5.3,1.3) {$x_3$};
\draw (c10) -- (c11) -- (c12) -- (c10);
\draw[faint, dashed] (c00) to[bend right=15] (c10);
\draw[faint, dashed] (c02) to[bend right=15] (c12);
\end{tikzpicture}
\end{center}
```

The reduction from 3SAT to independent set for $(x_1\lor x_2\lor\bar x_3)\land(\bar x_1\lor x_2\lor x_3)$: a triangle per clause, and a dashed edge between each literal and its negation. Choosing one true literal per clause ($x_2$, $x_3$) gives an independent set of size $2$, one vertex per triangle.

:::

::: {#cor-vertex-cover-clique .corollary name="Vertex cover and clique"}

*Vertex cover* (are there $k$ vertices touching every edge?) and *clique* (are there $k$ pairwise adjacent vertices?) are NP-complete.

:::

::: {.proof}

$S$ is independent iff $V\setminus S$ is a vertex cover, so $(G,k)\mapsto(G,|V|-k)$ reduces independent set to vertex cover. $S$ is independent in $G$ iff it is a clique in the complement graph, so $(G,k)\mapsto(\bar G,k)$ reduces it to clique. Both are clearly in NP.

:::

Deciding whether a directed graph has a Hamiltonian cycle is NP-complete too (not proved here). It reduces to Hamiltonian path: split one vertex $v$ into two copies $v'$ (keeping $v$'s outgoing edges) and $v''$ (keeping its incoming edges); a Hamiltonian path must run from $v'$ to $v''$, which closes into a cycle through $v$.

## Number problems

::: {#thm-subset-sum-np-complete .theorem name="Subset sum"}

Subset sum (@exm-subset-sum) is NP-complete.

:::

The idea is to write numbers whose decimal digits keep separate accounts: one digit per variable and one per clause.

::: {.proof}

1. *In NP:* the certificate is the set of chosen numbers; add them and compare.

2. *The numbers,* for a 3CNF formula with variables $x_1,\dots,x_n$ and clauses $C_1,\dots,C_m$. Each has $n+m$ digits, one per variable and then one per clause, all $0$ unless said otherwise.

    a. For each $x_i$, two numbers $v_i,v_i'$ with a $1$ in digit $x_i$. In addition $v_i$ has a $1$ in digit $C_j$ if $C_j$ contains $x_i$, and $v_i'$ if $C_j$ contains $\bar x_i$.

    b. For each $C_j$, two *slack* numbers with $1$ and with $2$ in digit $C_j$.

    c. The target $t$ has $1$ in every variable digit and $4$ in every clause digit. The numbers form a list: equal numbers are separate items.

3. *No carries.* In any sum a variable digit is at most $2$ and a clause digit at most $3+1+2=6$. So a subset has sum $t$ exactly when every digit is right.

4. *Satisfiable ⇒ subset.* Take $v_i$ or $v_i'$ according to which literal is true. Digit $C_j$ is now the number $k\in\{1,2,3\}$ of true literals of $C_j$; add slack $4-k$ (that is $2+1$, $2$ or $1$).

5. *Subset ⇒ satisfiable.* A $1$ in digit $x_i$ forces exactly one of $v_i,v_i'$ to be chosen: this is the assignment. Slack gives at most $3$ of the $4$ in digit $C_j$, so $C_j$ has a true literal.

6. There are $2n+2m$ numbers of $n+m$ digits, so the map takes polynomial time.

:::

::: {#cor-partition-np-complete .corollary name="Partition"}

*Partition*: can a set $A$ of positive integers be split into two parts with equal sums? It is NP-complete.

:::

::: {.proof}

It is in NP: the certificate is one part. Given a subset sum instance $(A,t)$ with $\sigma=\sum A$: if $t>\sigma$ the answer is NO, so output a fixed NO instance such as $\{1,2\}$. Otherwise add the two numbers $\sigma+t$ and $2\sigma-t$. The total is $4\sigma$, so each part must sum to $2\sigma$; the two new numbers cannot be on the same side (their sum $3\sigma$ is too large). The side with $2\sigma-t$ needs $t$ more from $A$, so a partition exists iff some subset of $A$ sums to $t$.

:::

::: {#def-3dm .definition name="3-dimensional matching"}

*3DM*: given disjoint sets $X,Y,Z$ of $n$ elements each and a set $T\subseteq X\times Y\times Z$ of triples, is there a set of $n$ triples covering every element exactly once? 3DM is also NP-complete; we do not prove this here.

:::

The reduction to subset sum, and a direct one from 3SAT to clique, are worked in numbers in @exm-3sat-to-subset-sum and @exm-3sat-to-clique.

The numbers in these reductions are exponentially large, which is necessary: subset sum and partition have pseudopolynomial algorithms (@exm-subset-sum), so they are only *weakly* NP-complete. A problem is *strongly* NP-complete if it stays NP-complete when all numbers are bounded by a polynomial in the input size; then no pseudopolynomial algorithm exists unless P = NP. *3-partition* and *4-partition* (split $3n$ or $4n$ numbers into groups of $3$ or $4$ with equal sums) are strongly NP-complete (not proved here), and reductions from them show that packing rectangles into a rectangle and solving jigsaw puzzles are strongly NP-complete as well.
