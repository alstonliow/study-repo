::: {#exm-square-root-decomposition-blocks .example name="Range add and count with blocks of three"}

*Problem:* Take $a=(4,1,7,3,9,2,8,5,6)$ and $B=3$. Count the elements $\ge5$ in $a_1..a_7$. Then add $3$ to $a_2..a_7$ and count the elements $\ge8$ in $a_0..a_5$.

*Solution:*

1. The blocks are $(4,1,7)$, $(3,9,2)$, $(8,5,6)$, with sorted copies $(1,4,7)$, $(2,3,9)$, $(5,6,8)$ and tags $0$.

2. Count of $\ge5$ in $a_1..a_7$:

| block | covered | how | found |
|---|---|---|---|
| 0 | partly | walk $1,7$ | 1 |
| 1 | wholly | search $\ge5$ | 1 |
| 2 | partly | walk $8,5$ | 2 |

The answer is $4$.

3. Add $3$ to $a_2..a_7$. Blocks 0 and 2 are partly covered: their elements change and are sorted again. Block 1 only gets the tag.

| block | stored $a$ | tag | copy |
|---|---|---|---|
| 0 | 4, 1, 10 | 0 | 1, 4, 10 |
| 1 | 3, 9, 2 | 3 | 2, 3, 9 |
| 2 | 11, 8, 6 | 0 | 6, 8, 11 |

4. Count of $\ge8$ in $a_0..a_5$: block 0 is whole and has one copy value $\ge8$. Block 1 is whole, the threshold is $8-3=5$, and one copy value passes. The answer is $2$.

:::

::: {#exm-square-root-decomposition-heavy .example name="Heavy and light vertices on six vertices"}

*Problem:* The edges are $01,02,03,04,05,12,34$. Run $\mathrm{add}(0,5)$, $\mathrm{add}(2,2)$, $\mathrm{add}(0,1)$ and then read the vertices $1$, $0$, $3$.

*Solution:*

1. Here $m=7$ and $\sqrt{14}$ is about $3.742$; take $B=3$. The degrees of $0..5$ are $5,2,2,2,2,1$, so only vertex $0$ is heavy.

2. Vectors list $\mathrm{own}[0..5]$.

| operation | kind | $\mathrm{lazy}[0]$ | own |
|---|---|---|---|
| add(0,5) | heavy | 5 | (0,0,0,0,0,0) |
| add(2,2) | light | 5 | (2,2,0,0,0,0) |
| add(0,1) | heavy | 6 | (2,2,0,0,0,0) |

3. Vertices $1$ and $3$ have the heavy neighbour $0$; vertex $0$ has none. So the reads are $2+6=8$, then $2$, then $0+6=6$.

:::

::: {#exm-square-root-decomposition-mo .example name="Counting neighbouring values with Mo"}

*Problem:* Take $a=(2,3,2,1,3,2,1,2)$. For each range count the pairs $i<j$ in it with $|a_i-a_j|=1$. The queries are $q_1=[0,4]$, $q_2=[5,7]$, $q_3=[1,6]$, $q_4=[0,1]$, $q_5=[3,7]$.

*Solution:*

1. $\mathrm{Add}(x)$ first adds $\mathrm{cnt}[x-1]+\mathrm{cnt}[x+1]$ to cur, then increases $\mathrm{cnt}[x]$. $\mathrm{Remove}(x)$ decreases $\mathrm{cnt}[x]$, then subtracts the same sum.

2. Take $B=\lfloor8/\sqrt5\rfloor=3$. Blocks of $l$: $q_1,q_3,q_4$ are in block 0, sorted by $r$ upwards. $q_2,q_5$ are in block 1, sorted by $r$ downwards. The order is $q_4,q_1,q_3,q_2,q_5$.

| query | range | moves | cur | counts of 1, 2, 3 |
|---|---|---|---|---|
| $q_4$ | [0,1] | 2 | 1 | 0, 1, 1 |
| $q_1$ | [0,4] | 3 | 6 | 1, 2, 2 |
| $q_3$ | [1,6] | 3 | 8 | 2, 2, 2 |
| $q_2$ | [5,7] | 5 | 2 | 1, 2, 0 |
| $q_5$ | [3,7] | 2 | 6 | 2, 2, 1 |

3. The answers of $q_1..q_5$ are $6,2,8,1,6$. This order takes $15$ moves; the given order takes $33$.

:::
