<!-- Added 2026-12-09: examples after CLRS 3e (Figure 14.4 and Section 14.3, two interval searches) in our own words. -->

::: {#exm-interval-tree-search .example name="Two searches in an interval tree" level="medium"}

*Problem:* The interval tree has root $[16,21]$ with children $[8,9]$ and $[25,30]$; $[8,9]$ has children $[5,8]$ and $[15,23]$; $[25,30]$ has children $[17,19]$ and $[26,26]$; $[5,8]$ has children $[0,3]$ and $[6,10]$; $[17,19]$ has the right child $[19,20]$. Find an interval overlapping $i=[22,25]$ and one overlapping $i=[11,14]$.

*Solution:*

1. *The max values* (@def-interval-tree) are $[0,3]\mapsto3$, $[6,10]\mapsto10$, $[5,8]\mapsto10$, $[15,23]\mapsto23$, $[8,9]\mapsto23$, $[19,20]\mapsto20$, $[17,19]\mapsto20$, $[26,26]\mapsto26$, $[25,30]\mapsto30$ and the root $\mapsto30$.

2. *Search for $[22,25]$.* At the root $[16,21]$: $16\le25$ but $22\le21$ fails, so no overlap. The left $\max$ is $23\ge22$, go left. At $[8,9]$: $22\le9$ fails, no overlap; its left $\max$ is $10<22$, go right. At $[15,23]$: $15\le25$ and $22\le23$ both hold, so it overlaps; return $[15,23]$ after visiting three nodes.

3. *Search for $[11,14]$.* At the root: $11\le21$ and $16\le14$ fails, no overlap; left $\max$ is $23\ge11$, go left. At $[8,9]$: $11\le9$ fails; left $\max$ is $10<11$, go right. At $[15,23]$: $15\le14$ fails, no overlap; it has no left child, so go right, reaching nil. The search returns nil.

4. By @thm-interval-search-correct no stored interval overlaps $[11,14]$. A direct check agrees: an overlapping interval needs low endpoint at most $14$, which leaves $[0,3],[5,8],[6,10],[8,9]$, and their high endpoints $3,8,10,9$ are all below $11$.

:::
