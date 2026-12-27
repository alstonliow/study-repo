---
title: "Subgrid Counting"
sources: []
requires: [cs/data-structures/stacks-and-queues, cs/algorithm-patterns/prefix-sums]
aliases: [cs/algorithm-patterns/subgrid-counting]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

Count the subrectangles of an $n\times m$ grid whose cells satisfy a property. The aim is $O(nm)$ or $O(nm\,|\Sigma|)$, not enumeration of the $\Theta(n^2m^2)$ rectangles.

::: {#prp-subgrid-histogram .proposition name="Monochromatic subrectangles by a histogram stack"}

Let $h_j$ be, for the current row $i$, the number of consecutive cells of the same colour ending at $(i,j)$ going upward, and let a rectangle be allowed to extend leftward while the colour stays equal. Process the row left to right with a monotone stack of heights, keeping $s_j$ = the number of valid rectangles whose bottom edge is on row $i$ and right edge in column $j$. Let the columns $b+1,\dots,j$ be the longest stretch of row $i$ that ends at $j$ and has one colour. If $j'$ is the nearest column of this stretch to the left of $j$ with $h_{j'}<h_j$, then
$$s_j=s_{j'}+h_j\,(j-j');$$
if there is none, $s_j=h_j\,(j-b)$. The answer is $\sum_{i,j}s_j$. The total time is $O(nm)$ because each cell is pushed and popped once.

:::

::: {.proof}

1. A valid rectangle with bottom right cell $(i,j)$ and left column $k$ has $b<k\le j$, and its height can be any of $1,\dots,\min(h_k,\dots,h_j)$. So $s_j=\sum_{k=b+1}^{j}\min(h_k,\dots,h_j)$.

2. For $j'<k\le j$ the minimum is $h_j$, since no height between $j'$ and $j$ is smaller. These $k$ contribute $h_j(j-j')$, or $h_j(j-b)$ if there is no $j'$.

3. For $k\le j'$ the minimum is $\min(h_k,\dots,h_{j'})$, since the heights after $j'$ are at least $h_j>h_{j'}$. These $k$ contribute $s_{j'}$ by step 1 for column $j'$.

:::

```{=latex}
\begin{algorithm}
\caption{One-colour rectangles by a stack}
\begin{algorithmic}
\INPUT Grid $c[1..n][1..m]$ of colours
\OUTPUT The number of one-colour subrectangles
\STATE $total\gets0$; $h[j]\gets0$ for all $j$
\FOR{$i=1$ to $n$}
    \STATE $h[j]\gets1+h[j]\cdot[c[i][j]=c[i-1][j]]$
    \STATE $S\gets$ empty stack; $b\gets0$
    \FOR{$j=1$ to $m$}
        \IF{$j>1$ and $c[i][j]\ne c[i][j-1]$}
            \STATE $S\gets$ empty stack; $b\gets j-1$
        \ENDIF
        \WHILE{$S\ne\emptyset$ and $h[\mathrm{top}(S)]\ge h[j]$}
            \STATE pop $S$
        \ENDWHILE
        \STATE $p\gets\mathrm{top}(S)$ if $S\ne\emptyset$, else $b$
        \STATE $s[j]\gets h[j]\,(j-p)$, plus $s[p]$ if $S\ne\emptyset$
        \STATE push $j$ onto $S$; $total\gets total+s[j]$
    \ENDFOR
\ENDFOR
\RETURN $total$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-subgrid-counting-1 .animation}
The stack of heights on the grid of @exm-subgrid-1, row by row: $s[j]$ counts the rectangles whose bottom-right corner is $(i,j)$.
:::

In that line the bracket is $1$ if the condition holds and $0$ if not, and $h$ is updated for every column $j$ of the row. A change of colour along the row starts a new block: the stack is emptied and $b$ is the column before it, so that $s$ counts only rectangles inside the block.

The same scheme counts other families by changing what a column height means.

- *Border subgrids* (all border cells equal): fix the top and bottom rows, and use runs of equal colour along rows and columns to count compatible column pairs, with a hash or array indexed by colour.
- *All-letter subgrids* (every letter of the alphabet occurs): count the complement, subrectangles missing some letter, by inclusion–exclusion over subsets of letters, $2^{|\Sigma|}$ times a count of rectangles that avoid a given set; the avoid-count is the histogram-stack count with "allowed" cells instead of equal-colour cells.
- *Prefix sums* give $O(1)$ sums over any rectangle (@sec-cs-algorithm-patterns-prefix-sums), which supports the checks above.
