::: {.problem #prob-cs364ae-8-q67 origin="external" source="cs364ae-8-q67"}
Prove that in every network cost-sharing game in which all players have a common source vertex and a common sink vertex, there is a one-to-one correspondence between strong Nash equilibria and minimum-cost outcomes. (Thus, in such games, strong Nash equilibria always exist and the POA of such equilibria is $1$.)
:::

::: {.problem #prob-cs364ae-8-q68 origin="external" source="cs364ae-8-q68"}
Prove that the network cost-sharing game shown in @fig-strong-nash-equilibria-1 has no strong Nash equilibria.
:::

*Note (these notes):* In @fig-strong-nash-equilibria-1 the two players are read as player $i$ going from $s_i$ to $t_i$; the handout's figure shows only the graph and its edge costs.

::: {#fig-strong-nash-equilibria-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.6cm,y=1.2cm]
\node[small vertex] (s1) at (2,3) {$s_1$}; \node[small vertex] (s2) at (0,2) {$s_2$};
\node[small vertex] (v) at (2,1.5) {$v$};
\node[small vertex] (t1) at (0,1) {$t_1$}; \node[small vertex] (t2) at (2,0) {$t_2$};
\draw[->] (s1)--(s2) node[midway,above,lab] {$1$};
\draw[->] (s1)--(v) node[midway,right,lab] {$2$};
\draw[->] (s2)--(v) node[midway,above,lab] {$3$};
\draw[->] (v)--(t1) node[midway,below,lab] {$3$};
\draw[->] (v)--(t2) node[midway,right,lab] {$2$};
\draw[->] (t1)--(t2) node[midway,below,lab] {$1$};
\end{tikzpicture}
\end{center}
```

The network cost-sharing game of the exercise; edge labels are the fixed edge costs.

:::
