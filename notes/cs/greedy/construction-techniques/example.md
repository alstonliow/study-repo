<!-- Added 2026-12-24 in our own words; classical constructions, none of them a problem of the learning path. TODO: add a source if one is integrated later. -->

::: {#exm-distinct-differences .example name="All neighbouring differences different"}

*Problem:* Arrange $1,\dots,n$ as $a_1,\dots,a_n$ so that the $n-1$ numbers $\lvert a_{i+1}-a_i\rvert$ are pairwise different.

*Solution:*

1. The differences lie in $1,\dots,n-1$, so each of these values must occur once. The value $n-1$ puts $1$ next to $n$, which suggests working inwards from both ends.

2. Take $1,n,2,n-1,3,n-2,\dots$, that is $a_{2j-1}=j$ and $a_{2j}=n+1-j$. The odd positions hold $1,\dots,\lceil n/2\rceil$ and the even positions $n,n-1,\dots,\lceil n/2\rceil+1$, so every number occurs once.

3. The differences are
$$\begin{aligned}a_{2j}-a_{2j-1}&=(n+1-j)-j=n-(2j-1),\\a_{2j}-a_{2j+1}&=(n+1-j)-(j+1)=n-2j,\end{aligned}$$
so $\lvert a_{i+1}-a_i\rvert=n-i$ for every $i$, all different. For $n=6$ the sequence is $1,6,2,5,3,4$ with differences $5,4,3,2,1$.

:::

::: {#exm-dominoes-two-cells-removed .example name="Dominoes on a board with two cells removed"}

*Problem:* Two cells are removed from an $m\times n$ board with $m$ even and $n\ge2$. When can the rest be covered by $1\times2$ dominoes?

*Solution:* Colour cell $(i,j)$ black or white by the parity of $i+j$. A covering exists exactly when the removed cells have different colours.

1. *Invariant first.* A domino covers one black and one white cell, and the board has $mn/2$ of each. Removing two cells of one colour leaves unequal numbers, so no covering exists.

2. *One pattern for all sizes.* There is a closed tour through all cells that moves between cells sharing a side: go along row $1$ from column $1$ to column $n$, then snake down the other rows within columns $2,\dots,n$, and return up column $1$. Since $m$ is even, the snake ends in column $2$ of the last row.

3. Colours alternate along the tour. Two removed cells of different colours cut it into two paths. Going from one removed cell to the other changes the colour an odd number of times, so each path between them has an even number of cells, possibly none.

4. Cover each path by pairing its consecutive cells.

:::
