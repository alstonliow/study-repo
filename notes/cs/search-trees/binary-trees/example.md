<!-- Added 2026-12-09: examples after CLRS 3e (Figures 12.1 to 12.4, a search tree on eleven keys) in our own words. -->

::: {#exm-bst-eleven-keys .example name="Traversal, successor and deletion on one tree" level="medium"}

*Problem:* Consider the binary tree with root $15$. The node $15$ has children $6$ and $18$; $6$ has children $3$ and $7$; $3$ has children $2$ and $4$; $7$ has only a right child $13$, which has only a left child $9$; $18$ has children $17$ and $20$. List its traversal order (@def-traversal-order), find the successors of $15$ and of $13$, and delete the node $6$ (@prp-binary-tree-insert-delete).

*Solution:*

1. *Traversal order.* List the left subtree of $15$, then $15$, then the right subtree. The left subtree of $6$ gives $2,3,4$, then comes $6$, then the subtree of $7$ gives $7,9,13$. After $15$ the subtree of $18$ gives $17,18,20$. So the order is
   $$2,3,4,6,7,9,13,15,17,18,20.$$

2. *Successor of $15$.* The node $15$ has a right child, so by @prp-binary-tree-navigation the successor is the first node of its right subtree: from $18$ follow left pointers to $17$, which has no left child. The successor is $17$, as in the list.

3. *Successor of $13$.* The node $13$ has no right child, so walk up while arriving from a right child. From $13$ we go up to $7$, arriving from its right child; from $7$ up to $6$, again from the right; from $6$ up to $15$, now from the left child $6$. So the successor is $15$.

4. *Delete $6$.* The node $6$ has a left child, so swap its item with its predecessor, the last node of the left subtree: from $3$ follow right pointers to $4$. The predecessor $4$ is a leaf, so after swapping items the node that held $4$ holds $6$ and is detached, while the node that held $6$ now holds $4$.

5. The traversal order of the remaining items is $2,3,4,7,9,13,15,17,18,20$, which is the old list without $6$. Finding the predecessor took two steps down from the node, within the height $h$ of the tree.

:::
