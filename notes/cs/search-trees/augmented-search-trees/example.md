<!-- Added 2026-12-09: examples after CLRS 3e (Section 14.2, maintaining an augmented value through a rotation) in our own words. -->

::: {#exm-augment-sum-rotation .example name="Subtree sums through a rotation" level="easy"}

*Problem:* Augment every node of a binary search tree with the sum of all keys in its subtree (@def-subtree-augmentation). The tree has root $7$ with children $3$ and $9$, and the node $3$ has children $1$ and $5$. Compute the stored sums, rotate right at the root (@def-rotation), and recompute only what must change.

*Solution:*

1. A node's sum is its key plus the sums of its children, so it takes $O(1)$ time from local data. The leaves $1$, $5$, $9$ store their own keys. The node $3$ stores $1+3+5=9$, and the root stores $9+7+9=25$.

2. Rotate right at the root $y=7$. Its left child $x=3$ becomes the new root, $x$'s right subtree $\{5\}$ moves over to become the left subtree of $y$, and $y$ becomes the right child of $x$. The order of keys stays $1,3,5,7,9$.

3. The subtrees of $1$, $5$ and $9$ are untouched, so their sums stay valid. Only $y$ and $x$ have new children.

4. Recompute bottom-up, $y$ first because it is now below $x$: $y$ has children $5$ and $9$, so its sum is $5+7+9=21$. Then $x$ has children $1$ and $y$, so its sum is $1+3+21=25$.

5. The new root stores $25$, the old root's sum: the rotation changes the shape inside the subtree but not the set of keys in it, so the sum at the top of the rotated part never changes. Two nodes were recomputed, $O(1)$ work. This is why a value that can be computed from a node and its children can be kept up to date through rebalancing by rotations.

:::
