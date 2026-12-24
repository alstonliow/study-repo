---
title: "Augmented Search Trees: Order Statistics and Range Trees"
sources: [mit6046-9, clrs3e-14]
requires: [cs/search-trees/two-three-trees]
aliases: [cs/data-structures/augmented-search-trees]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.046 (Spring 2015), Lecture 9, in our own wording; proofs written out in steps. Builds on @def-subtree-augmentation. On 2026-11-25 order-statistic trees and range trees moved to their own notes (SPEC §8.6); this note is their overview. -->

Augmentation (@def-subtree-augmentation) stores at every node a value computed from its subtree. If the value of a node is computed in $O(1)$ time from the node and its children, it can be kept up to date at no extra cost. A rotation in an AVL tree, or a split, borrow or merge in a 2-3 tree, gives new children to only $O(1)$ nodes. Compute their values again from their children, the lower ones first, and then those of the $O(\log n)$ ancestors on the way up to the root.

Keeping a subtree sum correct through a rotation is worked in @exm-augment-sum-rotation.

Two augmented trees have their own notes: order-statistic trees (@sec-cs-search-trees-order-statistic-trees), augmented with subtree sizes, and range trees (@sec-cs-range-queries-range-trees), which answer range queries.

Linking the nodes of each level of a 2-3 tree to their neighbours, and storing in each node the smallest and largest key of its subtree, allows a search for $x$ that starts from a known key $y$: walk up and sideways from $y$ until the key range of a node contains $x$, then down. If $d\ge1$ stored keys lie from $y$ to $x$, the time is $O(1+\log d)$, which is not proved here. So searches near the last position are cheap.
