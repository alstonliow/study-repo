::: {#fig-prefix-sums-4}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.65cm,y=0.65cm]
\foreach \row [count=\i] in {{1,0,1,1},{0,1,1,0},{1,1,0,1}} {
  \foreach \v [count=\j] in \row { \draw[cell frame] (\j-1,1-\i) rectangle (\j,-\i); \node[lab] at (\j-0.5,0.5-\i) {$\v$}; }
}
\fill[overlapB] (1,-1) rectangle (4,-3); \draw[hl] (1,-1) rectangle (4,-3);
\node[lab] at (2,0.6) {$A$};
\begin{scope}[xshift=4cm,yshift=0.325cm]
\foreach \row [count=\i from 0] in {{0,0,0,0,0},{0,1,1,2,3},{0,1,2,4,5},{0,2,4,6,8}} {
  \foreach \v [count=\j from 0] in \row { \draw[cell frame] (\j,-\i) rectangle (\j+1,-\i-1); \node[lab] at (\j+0.5,-\i-0.5) {$\v$}; }
}
\foreach \i/\j in {1/1,1/4,3/1,3/4} { \fill[overlapB] (\j,-\i) rectangle (\j+1,-\i-1); \draw[hl] (\j,-\i) rectangle (\j+1,-\i-1); }
\node[lab] at (2.5,0.5) {$P$};
\end{scope}
\end{tikzpicture}
\end{center}
```

The highlighted rectangle of $A$ (rows $2..3$, columns $2..4$) sums to $P[3][4]-P[1][4]-P[3][1]+P[1][1]=8-3-2+1=4$, from the four highlighted entries of $P$.

:::

<!-- Added 2026-12-21 in our own words (owner decision 2026-12-21: pseudocode and an example for every algorithm note). -->

::: {#exm-prefix-sums-count-five .example name="Subarrays with sum five" level="easy"}

*Problem:* Count the subarrays of $A=[3,-1,4,1,5,-2]$ whose sum is $t=5$, by @prp-prefix-sums-count.

*Solution:*

1. Start with $cnt=\{0\mapsto1\}$ and $s=0$. The running sums are $S_1,\dots,S_6=3,2,6,7,12,10$.

2. $j=1,2,3$: $S_j-5=-2,-3,1$ are not in the table, so the answer stays $0$; the table gains $3,2,6$.

3. $j=4$: $S_4=7$ and $7-5=2=S_2$ is in the table once, so one subarray ends here, $A[3..4]=4+1$. Put $7$ into the table.

4. $j=5$: $S_5=12$ and $12-5=7=S_4$ is in the table, so $A[5..5]=5$ counts. Put $12$ into the table.

5. $j=6$: $S_6=10$ and $10-5=5$ is not in the table. The answer is $2$, using one pass and no sliding window, although $A$ has negative entries.

:::

<!-- Added 2026-12-24 in our own words. -->

::: {#exm-prefix-sums-grid-square .example name="The fullest 2 by 2 square" level="easy"}

*Problem:* In the grid $A$ of @fig-prefix-sums-4, how many ones can a $2\times2$ square contain at most?

*Solution:*

1. The square with top left cell $(a,b)$ has $c=a+1$ and $d=b+1$, so by @prp-prefix-sums-rectangle its sum is $P[a+1][b+1]-P[a-1][b+1]-P[a+1][b-1]+P[a-1][b-1]$.

2. For $a=1$ and $b=1,2,3$ the sums are $2-0-0+0=2$, $4-0-1+0=3$ and $5-0-2+0=3$.

3. For $a=2$ and $b=1,2,3$ they are $4-1-0+0=3$, $6-2-2+1=3$ and $8-3-4+1=2$.

4. The maximum is $3$. With $P$ already built, all $(n-1)(m-1)$ squares take $O(nm)$ time.

:::
