<!-- Added 2026-12-09: examples after CLRS 3e (Figure 13.4, an insertion that uses all three cases) in our own words. -->

::: {#exm-red-black-insert-three-cases .example name="An insertion that uses all three cases" level="hard"}

*Problem:* Consider the red-black tree (@def-red-black-tree) with root $11$ (black). The node $11$ has children $2$ (red) and $14$ (black). The node $2$ has children $1$ (black) and $7$ (black); $7$ has children $5$ (red) and $8$ (red); $14$ has only a right child $15$ (red); all other children are black nil leaves. Insert the key $4$ and repair the colours as in @prp-red-black-insert-fixup.

*Solution:*

1. *Check the start.* On every path from the root to a nil leaf there are two black internal nodes: for example $11,1$ on the path through $2$ and $1$, $11,7$ on the path through $2$, $7$, $8$, and $11,14$ on the path through $15$. So $\operatorname{bh}(11)=2$, and no red node has a red child.

2. *Insert.* Search for $4$: it is less than $11$, greater than $2$, less than $7$, less than $5$, so the new red node $z=4$ becomes the left child of $5$. Now $z$ has a red parent $p=5$, with grandparent $g=7$ (black) and uncle $u=8$ (red).

3. *Case 1.* The uncle is red, so colour $5$ and $8$ black and $7$ red, and continue with $z=7$. The black-height is still $2$ on every path. Now $z=7$ has the red parent $p=2$, the grandparent $g=11$ (black) and the uncle $14$ (black), and $p$ is the left child of $g$.

4. *Case 2.* The uncle is black and $z=7$ is a *right* child of $p=2$. Rotate left at $2$: the node $7$ takes the place of $2$ as the left child of $11$, with left child $2$ (which keeps its left child $1$ and gets as its right child the old left child $5$ of $7$), and right child $8$. Set $z\leftarrow2$. Now $z=2$ is a left child of the red parent $7$, still below $g=11$ with the black uncle $14$.

5. *Case 3.* The uncle is black and $z$ is a left child. Colour $p=7$ black and $g=11$ red, then rotate right at $11$: the node $7$ becomes the root, with left child $2$ and right child $11$, and $11$ receives $8$ as its left child, keeping $14$ as its right child. The loop stops.

6. *Result.* The root $7$ is black; its left child $2$ is red with children $1$ (black) and $5$ (black, with the red left child $4$); its right child $11$ is red with children $8$ (black) and $14$ (black, with the red right child $15$). Every path from the root to a nil leaf passes two black internal nodes ($7$ and one of $1,5,8,14$), and no red node has a red child.

7. One insertion used one recolouring step (case 1) and two rotations (cases 2 and 3), the largest number of rotations the proposition allows.

:::

::: {#exm-red-black-delete-two-keys .example name="Two deletions that use all four cases" level="hard"}

*Problem:* Insert $5,2,1,6,4,3$ into an empty red-black tree, then delete $1$ and then $6$ (@prp-red-black-delete-fixup).

*Solution:* We write 5R for a red node with key $5$ and 5B for a black one. A node is followed by (left subtree, right subtree), and a dash is a nil leaf. Brackets are left out when both children are nil.

1. *After the six insertions* the tree is 2B(1B, 5R(4B(3R, -), 6B)):

   - 2B
     - left: 1B
     - right: 5R
       - left: 4B, with left child 3R
       - right: 6B

2. *Delete $1$.* The node $1$ is black and has no internal child, so $x$ is nil, the left child of $p=2$. Its sibling is $w=5$, red (case 1).

3. After case 1 the sibling is $w=4$, black. Its near child $3$ is red and its far child is nil (case 3).

4. After case 3 the sibling is $w=3$, black, with the red far child $4$ (case 4). Case 4 sets $x$ to the root, and the loop ends.

5. *Delete $6$.* The node $6$ is black, $x$ is nil, the right child of $p=5$. Its sibling is $w=3$, red (case 1). Here $x$ is a right child, so every rotation is mirrored.

6. Now $w=4$ is black with two black children (case 2). It becomes red and $x$ moves to $p=5$. This $x$ is red, so the loop ends and $x$ is coloured black.

| after | tree |
|---|---|
| insertions | 2B(1B, 5R(4B(3R, -), 6B)) |
| delete 1, case 1 | 5B(2R(-, 4B(3R, -)), 6B) |
| case 3 | 5B(2R(-, 3B(-, 4R)), 6B) |
| case 4 | 5B(3R(2B, 4B), 6B) |
| delete 6, case 1 | 3B(2B, 5R(4B, -)) |
| case 2, then $x$ black | 3B(2B, 5B(4R, -)) |

7. The first deletion made three rotations, the largest number possible. The second made one. In the last tree every path from the root to a nil leaf meets one black internal node below the root.

:::
