---
title: "Subgrid Counting"
sources: []
requires: [cs/data-structures/stacks-and-queues, cs/range-queries/prefix-sums]
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

Count the subrectangles of an $n\times m$ grid whose cells satisfy a property. The aim is $O(nm)$ or $O(nm\,|\Sigma|)$, not enumeration of the $\Theta(n^2m^2)$ rectangles.

::: {#prp-subgrid-histogram .proposition name="Monochromatic subrectangles by a histogram stack"}

Let $h_j$ be, for the current row $i$, the number of consecutive cells of the same colour ending at $(i,j)$ going upward, and let a rectangle be allowed to extend leftward while the colour stays equal. Process the row left to right with a monotone stack of heights, keeping $s_j$ = the number of valid rectangles whose bottom edge is on row $i$ and right edge in column $j$. Then $s_j=s_{j'}+h_j\,(j-j')$ where $j'$ is the nearest column to the left with $h_{j'}<h_j$ and equal colour, and the answer is $\sum_{i,j}s_j$. The total time is $O(nm)$ because each cell is pushed and popped once.

:::

The same scheme counts other families by changing what a column height means.

- *Border subgrids* (all border cells equal): fix the top and bottom rows, and use runs of equal colour along rows and columns to count compatible column pairs, with a hash or array indexed by colour.
- *All-letter subgrids* (every letter of the alphabet occurs): count the complement, subrectangles missing some letter, by inclusion–exclusion over subsets of letters, $2^{|\Sigma|}$ times a count of rectangles that avoid a given set; the avoid-count is the histogram-stack count with "allowed" cells instead of equal-colour cells.
- *Prefix sums* give $O(1)$ sums over any rectangle (`cs/range-queries/prefix-sums`), which supports the checks above.
