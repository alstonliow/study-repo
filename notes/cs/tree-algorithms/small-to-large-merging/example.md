<!-- Added 2026-12-22 for the animation of the merging: a concrete tree for the recipe of @exm-small-to-large-1, in our own words. -->

::: {#exm-small-to-large-2 .example name="Distinct colours in an eight-vertex tree" level="easy"}

*Problem:* The tree rooted at $1$ has the edges $1\text{–}2$, $1\text{–}3$, $2\text{–}4$, $2\text{–}5$, $3\text{–}6$, $6\text{–}7$, $6\text{–}8$, and the vertices $1,\dots,8$ have the colours $1,2,1,4,1,2,3,3$. Find the number of distinct colours in every subtree with the sets of @exm-small-to-large-1, and count the insertions (@thm-small-to-large).

*Solution:* The vertices are processed in the order $4,5,2,7,8,6,3,1$; each set starts as the colour of its vertex, and a merge moves the smaller set into the larger (on a tie the set of the vertex stays).

1. The leaves $4,5,7,8$ have the sets $\{4\},\{1\},\{3\},\{3\}$ and the answers $1,1,1,1$.

2. Vertex $2$ starts as $\{2\}$. Merging $\{4\}$ costs one insertion and gives $\{2,4\}$; merging $\{1\}$ costs one more and gives $\{2,4,1\}$, so the answer for $2$ is $3$.

3. Vertex $6$ starts as $\{2\}$. Merging the leaf $\{3\}$ of $7$ gives $\{2,3\}$ (one insertion); merging the leaf $\{3\}$ of $8$ inserts $3$ again, which is already there, so the set stays $\{2,3\}$ (one insertion), and the answer is $2$.

4. Vertex $3$ starts as $\{1\}$, which is smaller than the set $\{2,3\}$ of its child $6$. The roles swap: $1$ is inserted into $\{2,3\}$, giving $\{2,3,1\}$ with one insertion, and the answer is $3$.

5. Vertex $1$ starts as $\{1\}$. The set $\{2,4,1\}$ of vertex $2$ is larger, so $1$ is inserted into it (already there, one insertion). The sets $\{2,4,1\}$ and $\{2,3,1\}$ have the same size, so the three elements of the second are inserted into the first: $2$ and $1$ are already there, $3$ is new, giving $\{2,4,1,3\}$ with the answer $4$.

6. The answers for $1,\dots,8$ are $4,3,3,1,1,2,1,1$. The insertions are $0+2+2+1+4=9$ (vertices $2,6,3,1$ and the leaves), below $n\log_2 n=24$.

:::
