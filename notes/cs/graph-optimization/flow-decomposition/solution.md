<!-- Solutions marked status="draft" were written by Claude in our own words, checked
     against the official answers; not copied. Owner to review, then remove status. -->

::: {.solution for="prob-mit6854ps-2-q1" status="draft"}
Call $\min_{e\in P}l(e)$ the *width* of $P$; removing a cycle from a walk never lowers its width, so the best walk width equals the best simple path width.

*(a)* Keep labels $b(v)$, with $b(s)=+\infty$ and $b(v)=-\infty$ otherwise. Repeatedly extract an unprocessed vertex $v$ of largest $b(v)$, mark it processed, and for each edge $(v,w)$ set $b(w)\gets\max\big(b(w),\min(b(v),l(v,w))\big)$, remembering $v$ as $w$'s parent when the label improves. The parents give the path.

1. Every label is the width of some path from $s$, so $b(v)\le\beta(v)$, the optimum.

2. Suppose some $v$ is extracted with $b(v)<\beta(v)$, the first such. Take an optimal path to $v$, and on it the first unprocessed vertex $y$ with predecessor $x$ (processed, so $b(x)=\beta(x)\ge\beta(v)$ by the choice of $v$, and widths only shrink along a path). When $x$ was processed, $b(y)$ became at least $\min(b(x),l(x,y))\ge\beta(v)>b(v)$.

3. But $v$ was extracted before $y$, so $b(v)\ge b(y)$: a contradiction. Hence every extracted label is optimal.

*(b)* Labels other than $\pm\infty$ are edge lengths, integers in $1..m$. Keep an array of $m$ buckets (doubly linked lists) indexed by label, plus a pointer $j$. The extracted labels never increase (a new label $\min(b(v),l)$ is at most the label just extracted), so to extract a maximum, move $j$ downwards to the next non-empty bucket. Raising a label moves a vertex between buckets in $O(1)$. The pointer moves at most $m$ times in all, each edge is relaxed once, and each vertex extracted once: $O(m+n)$, which is $O(m)$ when every vertex is reachable.
:::

::: {.solution for="prob-mit6854ps-2-q2" status="draft"}
*(a)* The width of a path depends only on the *order* of the capacities, not their values. Replace each residual capacity by its rank $1,\dots,m'$ in the given order ($m'\le2m$ residual edges, equal capacities get equal ranks). A path of largest minimum rank is a fattest path, and by part (b) of the previous problem it is found in $O(m)$ with bucket lists.

*(b)* Pushing $\delta$ along the path $P$:

1. residual capacities of the edges of $P$ drop by $\delta$ (some become $0$ and leave);
2. those of the reverse edges of $P$ grow by $\delta$ (some appear);
3. all others are unchanged.

Within each group the order is preserved, since all members change by the same amount. So the new order is the merge of three sorted lists: the unchanged edges (the old order with $P$ and its reverses deleted), the edges of $P$ shifted down, and the reverse edges shifted up. Deleting and merging take $O(m)$.

*(c)* Sort once, $O(m\log m)$. By @thm-fattest-augmenting-path there are $O(m\log(nU))$ augmentations, each $O(m)$: total $O(m^2\log(nU))$.
:::
