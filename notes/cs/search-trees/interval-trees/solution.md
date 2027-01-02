<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-clrs3e-14-3-q3" status="draft"}
Keys are the low endpoints, so the wanted interval is the first overlapping one in order. Go down one path:

```{.python}
def min_overlap(root, i):
    x = root
    while x is not None:
        if x.left is not None and x.left.max >= i.low:
            x = x.left
        elif x.low <= i.high and i.low <= x.high:
            return x
        else:
            x = x.right
    return None
```

*Correctness.* Invariant: if the tree has an interval overlapping $i$, then the subtree of $x$ contains the one with the smallest low endpoint.

1. Suppose $x.\mathrm{left}.\max\ge i.\mathrm{low}$. If the left subtree contains an overlapping interval, its low endpoint is at most that of $x$ and of everything on the right, so the minimum is on the left.

2. If the left subtree contains none, then it has an interval $i'$ with $i'.\mathrm{high}\ge i.\mathrm{low}$, which must satisfy $i.\mathrm{high}<i'.\mathrm{low}$ (@lem-interval-trichotomy). All low endpoints at $x$ and to the right are at least $i'.\mathrm{low}$, so nothing there overlaps $i$ either (@thm-interval-search-correct, step 6). Going left loses nothing.

3. Otherwise the left subtree is empty or has $\max<i.\mathrm{low}$, so it holds no overlapping interval. If $x$ overlaps $i$, it is the first in order among the rest: return it. If not, search the right subtree.

The path has $O(\lg n)$ nodes with $O(1)$ work each, so the time is $O(\lg n)$.
:::
