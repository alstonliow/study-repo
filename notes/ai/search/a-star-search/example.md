<!-- Added 2026-12-24: our own grid; every removal computed by a short Python script. -->

::: {#exm-a-star-search-grid .example name="A* and UCS on a grid with a wall" level="easy"}

*Problem:* Cells $(x,y)$ with $x=0,\dots,4$ and $y=0,\dots,3$ (row $y=3$ on top). The cells marked `#` are walls; the start is $S=(1,1)$ and the end $G=(4,1)$.

| $y$ \\ $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 3 | . | . | . | . | . |
| 2 | . | . | . | `#` | . |
| 1 | . | $S$ | . | `#` | $G$ |
| 0 | . | . | . | `#` | . |

A move to a neighbouring free cell costs $1$, and $h(x,y)=\lvert x-4\rvert+\lvert y-1\rvert$ (the future cost without walls, so consistent). Run A* and UCS. Neighbours are generated in the order up, right, down, left. A* removes the smallest $f=g+h$, ties by smaller $h$, then first in; UCS removes the smallest $g$, ties first in. A neighbour is pushed only if its $g$ gets smaller.

*Solution:*

1. A*. Each row is one removal; the last column lists the cells pushed, with $g+h=f$.

| no. | removed | $g$ | $h$ | $f$ | pushed |
|------|----------|-----|-----|-----|---------------------------------------------|
| 1 | (1,1) | 0 | 3 | 3 | (1,2): 1+4=5; (2,1): 1+2=3; (1,0): 1+4=5; (0,1): 1+4=5 |
| 2 | (2,1) | 1 | 2 | 3 | (2,2): 2+3=5; (2,0): 2+3=5 |
| 3 | (2,2) | 2 | 3 | 5 | (2,3): 3+4=7 |
| 4 | (2,0) | 2 | 3 | 5 | none |
| 5 | (1,2) | 1 | 4 | 5 | (1,3): 2+5=7; (0,2): 2+5=7 |
| 6 | (1,0) | 1 | 4 | 5 | (0,0): 2+5=7 |
| 7 | (0,1) | 1 | 4 | 5 | none |
| 8 | (2,3) | 3 | 4 | 7 | (3,3): 4+3=7 |
| 9 | (3,3) | 4 | 3 | 7 | (4,3): 5+2=7 |
| 10 | (4,3) | 5 | 2 | 7 | (4,2): 6+1=7 |
| 11 | (4,2) | 6 | 1 | 7 | (4,1): 7+0=7 |
| 12 | (4,1) | 7 | 0 | 7 | end state: stop |

2. Following the parents back from $G$ gives the path (1,1), (2,1), (2,2), (2,3), (3,3), (4,3), (4,2), (4,1) of cost $7$. A* removed $12$ of the $17$ free cells.

3. UCS, the same way.

| no. | removed | $g$ | pushed, at cost $g+1$ |
|------|----------|-----|---------------------------------------------|
| 1 | (1,1) | 0 | (1,2), (2,1), (1,0), (0,1) |
| 2 | (1,2) | 1 | (1,3), (2,2), (0,2) |
| 3 | (2,1) | 1 | (2,0) |
| 4 | (1,0) | 1 | (0,0) |
| 5 | (0,1) | 1 | none |
| 6 | (1,3) | 2 | (2,3), (0,3) |
| 7 | (2,2) | 2 | none |
| 8 | (0,2) | 2 | none |
| 9 | (2,0) | 2 | none |
| 10 | (0,0) | 2 | none |
| 11 | (2,3) | 3 | (3,3) |
| 12 | (0,3) | 3 | none |
| 13 | (3,3) | 4 | (4,3) |
| 14 | (4,3) | 5 | (4,2) |
| 15 | (4,2) | 6 | (4,1) |
| 16 | (4,1) | 7 | end state: stop |

4. UCS removed $16$ cells and returns (1,1), (1,2), (1,3), (2,3), (3,3), (4,3), (4,2), (4,1), another path of cost $7$.

5. The tie rule matters. With ties in $f$ broken only by first in, first out, A* would remove $15$ cells: (1,3), (0,2) and (0,0), all with $f=7$, would come out before (2,3).

:::
