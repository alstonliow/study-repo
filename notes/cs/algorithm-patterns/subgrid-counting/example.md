<!-- Added 2026-12-22 for the animation of the algorithm: a concrete run on a 3 by 4 grid, in our own words; checked against counting every subrectangle. -->

::: {#exm-subgrid-1 .example name="Single-colour rectangles in a 3 by 4 grid" level="easy"}

*Problem:* Count the subrectangles of one colour in the grid with rows $AABB$, $BAAB$, $AAAA$, by @prp-subgrid-histogram.

*Solution:* Row by row, the heights $h$ are those of the equal-colour runs going up, and $s[j]$ is the number of rectangles with bottom-right corner $(i,j)$.

1. *Row 1* ($AABB$). The heights are $1,1,1,1$. Column 1 gives $s=1$. In column 2 the top (column 1, height $1\ge1$) is popped, so $s=1\cdot2=2$. The colour changes before column 3, so the stack restarts with $b=2$ and $s=1$; in column 4 column 3 is popped and $s=1\cdot(4-2)=2$. Hence $s=1,2,1,2$ with sum $6$.

2. *Row 2* ($BAAB$). The heights are $1,2,1,2$ and the blocks are column 1, columns 2 and 3, and column 4. Column 1: $s=1$. Column 2 restarts the stack with $b=1$: $s=2\cdot1=2$. In column 3 the top (column 2, height $2\ge1$) is popped, the stack is empty, and $s=1\cdot(3-1)=2$. Column 4 restarts with $b=3$: $s=2\cdot1=2$. Hence $s=1,2,2,2$ with sum $7$.

3. *Row 3* ($AAAA$). The heights are $1,3,2,1$ and the whole row is one block. Column 1: $s=1$. Column 2: the top, column 1, is lower, so $s=1+3\cdot1=4$. Column 3: column 2 (height $3\ge2$) is popped, the top is column 1, so $s=1+2\cdot2=5$. Column 4: columns 3 and 1 (heights $2$ and $1$, both $\ge1$) are popped, the stack is empty, so $s=1\cdot4=4$. The sum is $14$.

4. The total is $6+7+14=27$.

:::
