::: {#exm-min-cost-flow-1 .example name="Four vertices"}

*Problem:* The edges, written (capacity, cost), are $s\to a\,(2,1)$, $s\to b\,(2,4)$, $a\to b\,(1,1)$, $a\to t\,(1,5)$, $b\to t\,(3,1)$. Find a min-cost maximum flow, with potentials.

*Solution:*

1. Start with $h=0$. In each round, $d$ is the Dijkstra distance for the reduced lengths, then $h$ grows by $d$. Vectors list $s,a,b,t$.

| round | $d$ | new $h$ | path |
|---|---|---|---|
| 1 | (0,1,2,3) | (0,1,2,3) | $s\,a\,b\,t$ |
| 2 | (0,0,2,2) | (0,1,4,5) | $s\,b\,t$ |
| 3 | (0,0,1,1) | (0,1,5,6) | $s\,a\,t$ |

2. The cost of one unit along the path is $h(t)-h(s)$.

| round | pushed | unit cost | sent | cost |
|---|---|---|---|---|
| 1 | 1 | 3 | 1 | 3 |
| 2 | 2 | 5 | 3 | 13 |
| 3 | 1 | 6 | 4 | 19 |

3. After round 3 both edges out of $s$ are full. The maximum flow has value $4$ and its least cost is $19$. The unit costs $3,5,6$ never fall.

:::

::: {#fig-min-cost-flow-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=2.1cm,y=1.3cm,>=Stealth]
\node[small vertex] (s) at (0,0) {$s$};
\node[small vertex] (a) at (1,1) {$a$};
\node[small vertex] (b) at (1,-1) {$b$};
\node[small vertex] (t) at (2,0) {$t$};
\draw[->,hl] (s) -- node[edge label] {$2/2,\ 1$} (a);
\draw[->,hl] (s) -- node[edge label] {$2/2,\ 4$} (b);
\draw[->,hl] (a) -- node[edge label] {$1/1,\ 1$} (b);
\draw[->,hl] (a) -- node[edge label] {$1/1,\ 5$} (t);
\draw[->,hl] (b) -- node[edge label] {$3/3,\ 1$} (t);
\end{tikzpicture}
\end{center}
```

The final flow of @exm-min-cost-flow-1; each edge shows flow/capacity and cost. Every edge is saturated, and the cost is $2+8+1+5+3=19$.

:::
