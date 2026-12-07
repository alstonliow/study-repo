<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs255hw-2-q2" status="draft"}
a. 1. Walk down the path $S_r$ from the root to leaf $r$. At each of the $\log_2 n$ nodes on the path other than the leaf, there is a child that is *not* on the path (the sibling of the path's next node). Call these $\log_2 n$ siblings $w_1,\dots,w_{\log_2 n}$, one per level.
2. The header contains $E(k_{w_j},k)$ for each $j$.
3. Any player $i\ne r$: the paths of $i$ and $r$ share a prefix from the root and then split at some node; the child on the $i$ side is a sibling $w_j$, and it lies on the path of $i$. So player $i$ holds $k_{w_j}$ and recovers $k$.
4. Player $r$ holds only keys on its own path, none of which is a $w_j$ (they are all off the path). The keys it knows, and which the attacker published, do not decrypt any header entry, and by the security of $E$ the content key stays hidden.

b. 1. Mark the union $U$ of the paths $S_{r_1},\dots,S_{r_s}$. It has at most $s(1+\log_2 n)$ nodes.
2. Let $W$ be the set of nodes not in $U$ whose parent is in $U$. For each node of $U$, at most one child is outside $U$ per revoked-leaf path, so $|W|\le s\log_2 n$ (each revoked path contributes at most $\log_2 n$ sibling nodes).
3. The header contains $E(k_w,k)$ for each $w\in W$.
4. Any non-revoked leaf $i$: walking from the root down to $i$ one leaves $U$ at some node, entering a node of $W$ that is an ancestor of $i$, so player $i$ holds its key. A revoked player holds only keys on its path, which lie in $U$, not in $W$.
5. The header has $O(s\log n)$ ciphertexts.
:::
