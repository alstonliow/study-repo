<!-- Added 2026-12-09: examples after CLRS 3e (Section 19.3, Figure 19.5) in our own words. -->

::: {#fig-fibonacci-heaps-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,0) {$7$};
\node[small vertex] (b) at (0.8,0) {$21$};
\node[small vertex] (c) at (1.6,0) {$18$};
\node[small vertex] (d) at (2.4,0) {$52$};
\node[small vertex] (e) at (3.2,0) {$38$};
\node[small vertex] (e1) at (3.2,-0.9) {$41$};
\draw (e)--(e1);
\node[lab,tick] at (1.6,0.5) {root list (degrees $0,0,0,0,1$)};
\draw[emph,->] (3.8,-0.4) -- (4.6,-0.4);
\node[small vertex] (A) at (5.4,0) {$7$};
\node[small vertex] (A1) at (5.0,-0.9) {$21$};
\node[small vertex] (A2) at (5.8,-0.9) {$18$};
\node[small vertex] (A3) at (5.8,-1.8) {$52$};
\draw (A)--(A1) (A)--(A2) (A2)--(A3);
\node[small vertex] (E) at (7.0,0) {$38$};
\node[small vertex] (E1) at (7.0,-0.9) {$41$};
\draw (E)--(E1);
\node[lab,tick] at (6.2,0.5) {after linking: degrees $2$ and $1$};
\end{tikzpicture}
\end{center}
```

One consolidation by hand. Link $7,21$, then $18,52$ ($18$ on top), then the two roots of degree $1$ ($7$ on top). Root $38$ finds $A[1]$ empty and stays.

:::

::: {#exm-fibonacci-heap-cascading-cuts .example name="Two decrease-key calls with cascading cuts" level="medium"}

*Problem:* A Fibonacci heap (@def-fibonacci-heap) has three trees. Root $7$ has children $24$, $17$, $23$; root $18$ has the child $21$; root $38$ has children $39$, $41$. Further, $24$ has children $26$ and $46$; $26$ has the child $35$; $17$ has the child $30$; $21$ has the child $52$. The only marked node is $26$. Run `decrease_key(46, 15)` and then `decrease_key(35, 5)`, tracking the potential $\Phi=t+2m$ of @def-fibonacci-heap and checking the bound $\hat c=O(1)$ of @prp-fibonacci-heap-decrease-key.

*Solution:*

1. *Start.* There are $t=3$ trees and $m=1$ marked node ($26$), so $\Phi=3+2\cdot1=5$.

2. *First call, $46\to15$.* The parent of $46$ is $24$, with key $24>15$, so the heap order is violated and we cut $46$: it becomes a root with key $15$, unmarked. Now look at the old parent $24$: it is not a root and not marked, so it becomes marked and the cascade stops. The call made $c=1$ cut.

3. After this call $t=4$ (roots $15,7,18,38$) and $m=2$ (nodes $26,24$), so $\Phi=4+4=8$. The change is $\Delta\Phi=3=4-c$, the bound of the proposition, so with one unit per cut the amortised cost is $1+3=4$. The minimum stays $7$, since $15>7$.

4. *Second call, $35\to5$.* The parent of $35$ is $26$, and $26>5$, so we cut $35$: it becomes a root with key $5$. Its old parent $26$ is marked, so it has now lost its second child: cut $26$ too, making it an unmarked root.

5. The parent of $26$ is $24$, which is also marked (from the first call), so cut $24$ as well, making it an unmarked root. The parent of $24$ is $7$, which is a root, so the cascade stops. The call made $c=3$ cuts ($35$, $26$, $24$) and marked no new node.

6. After this call the roots are $15,5,26,24,7,18,38$, so $t=7$, and no node is marked, so $m=0$ and $\Phi=7$. The new minimum is $5$ (it is smaller than the old minimum $7$).

7. The change is $\Delta\Phi=7-8=-1$. The bound is $\Delta\Phi\le4-c=1$, and the exact value is lower because this cascade did not end by marking a node: $t$ grew by $c=3$ and $m$ fell by $2$, so $\Delta\Phi=3-4=-1$.

8. Summing the amortised costs of the two calls, each is $c_i+\Delta\Phi_i$ with $c_i$ the number of cuts (one unit each): $1+3=4$ and $3-1=2$. Both are constants although the second call touched a path of three nodes; the potential paid for the long cascade by the marks the earlier call had left.

:::
