<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-clrs3e-13-q2" status="draft"}
Here $\mathrm{bh}$ counts the black nodes below a node, nil leaf included, as in @def-red-black-tree, and $T.bh$ is the black-height of the root ($0$ for the empty tree).

**a.**

1. *Insertion.* Rotations and recolourings inside the fix-up keep the black count of every path (@prp-red-black-insert-fixup). Only the last line changes it: when it turns a red root black, add $1$ to $T.bh$.

2. *Deletion.* The fix-up also keeps the counts (@prp-red-black-delete-fixup), counting the extra black. So $T.bh$ drops by $1$ exactly when the extra black reaches a black root and is thrown away, not when case 4 ends the loop by setting $x$ to the root.

Both tests take $O(1)$ time and no space in the nodes. While descending from the root, whose black-height is $T.bh$, a child $w$ of $v$ has $\mathrm{bh}(w)=\mathrm{bh}(v)-1$ if $w$ is black (nil included) and $\mathrm{bh}(v)$ if it is red.

**b.** Start at the root of $T_1$ and keep going to the right child, tracking $\mathrm{bh}$, until reaching a black node with $\mathrm{bh}=T_2.bh$.

1. Along this path the black nodes have the black-heights $T_1.bh,\,T_1.bh-1,\,\dots,0$, so there is exactly one such node $y$.

2. It has the largest keys: two black nodes with equal black-height cannot be ancestor and descendant, and any other one, $z$, branches off to the left of the rightmost path. So the keys of $z$ are below those of $y$.

The height is $O(\lg n)$, so this takes $O(\lg n)$ time.

**c.** Put $x$ where $y$ was, as a child of $y$'s old parent, with $T_y$ as its left subtree and $T_2$ as its right subtree. The order holds: keys of $T_y\le x.key\le$ keys of $T_2$, and all other keys of $T_1$ are at most $x.key$, with the same relation to this whole subtree as they had to $T_y$, which lay at the right end. Only a constant number of pointers change.

**d.** Make $x$ **red**.

1. Both children of $x$, the node $y$ and the root of $T_2$, are black with the same black-height. So property 5 holds below $x$.

2. Paths from above that reach $x$ still meet the same number of black nodes as before, namely $y$ and $T_2.bh$ more. Properties 1 and 3 are clear.

3. What can fail is property 2 ($x$ is the root) or property 4 (the parent of $x$ is red). This is the situation of @prp-red-black-insert-fixup with $z=x$. Run the insertion fix-up: $O(\lg n)$ time and at most two rotations.

The result has black-height $T_1.bh$, plus $1$ if the last step recolours a red root.

**e.** If $T_1.bh\le T_2.bh$, mirror everything: walk down the left spine of $T_2$ to the black node $y$ with the smallest keys and black-height $T_1.bh$, put a red $x$ there with $T_1$ as left and $T_y$ as right subtree, and run the same fix-up. The mirror image of a red-black tree is a red-black tree, so nothing new has to be proved.

**f.** Finding $y$ is $O(\lg n)$, the splice $O(1)$, the fix-up $O(\lg n)$, and the black-heights are stored: $O(\lg n)$ in all.
:::
