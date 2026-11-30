---
title: "Knuth's Optimization"
sources: []
requires: [cs/algorithm-design/interval-subproblems, cs/algorithm-design/divide-and-conquer-dp]
status: draft
---

<!-- Added 2026-12-01 for the CSES interval problems, in our own wording. TODO: add a source. -->

Interval dynamic programs such as optimal binary search trees or "merge adjacent piles" have the form
$$f(i,j)=\min_{i\le k<j}\bigl(f(i,k)+f(k+1,j)\bigr)+w(i,j),\qquad f(i,i)=0,$$
which takes $O(n^3)$ time. Knuth observed that the best split moves monotonically.

::: {#def-knuth-quadrangle .definition name="Quadrangle inequality and monotonicity"}

A cost $w$ satisfies the *quadrangle inequality* if for all $a\le b\le c\le d$
$$w(a,c)+w(b,d)\le w(a,d)+w(b,c),$$
and is *monotone on intervals* if $w(b,c)\le w(a,d)$ for $a\le b\le c\le d$. Let $K(i,j)$ be the smallest split $k$ attaining the minimum for $f(i,j)$.

:::

::: {#thm-knuth .theorem name="Knuth's optimization"}

If $w$ satisfies the quadrangle inequality and is monotone, then
$$K(i,j-1)\le K(i,j)\le K(i+1,j),$$
and consequently all values $f(i,j)$ can be computed in $O(n^2)$ time by trying only $k\in[K(i,j-1),K(i+1,j)]$.

:::

::: {.proof}

1. First, by induction on $j-i$, $f$ itself satisfies the quadrangle inequality, using that of $w$. The inequality $K(i,j-1)\le K(i,j)\le K(i+1,j)$ then follows by the exchange argument of Theorem @thm-dc-opt-monotone in the note on divide-and-conquer DP: a smaller split that is no better for $(i,j-1)$ stays no better for $(i,j)$, and symmetrically for the other end. <!-- TODO: this is a sketch of the standard argument; write out the induction. -->

2. *Time.* For a fixed difference $d=j-i$ the ranges $[K(i,j-1),K(i+1,j)]$ for $i=1,2,\dots$ chain together: the right end of one is the left end of the next. So their total length is $K(n-d+1,n)-K(1,d)+(n-d)\le 2n$.

3. Summed over all $d$ this gives $O(n^2)$. $\square$

:::

::: {#exm-knuth-1 .example name="Optimal merging cost"}

Merging adjacent piles with cost equal to the combined size has $w(i,j)=S_j-S_{i-1}$ (prefix sums). Then $w(a,c)+w(b,d)=w(a,d)+w(b,c)$, which satisfies the quadrangle inequality with equality, and $w$ is monotone because sizes are non-negative. So the table is filled in $O(n^2)$, using the arrays $K$ computed so far.

:::

::: {#rmk-knuth-1 .remark name="Implementation"}

Fill the table by increasing $j-i$, store $K(i,j)$ next to $f(i,j)$, and take $K(i,i)=i$ as the initial value. The same bound is obtained by divide-and-conquer optimization (@sec-cs-algorithm-design-divide-and-conquer-dp) for each layer when the number of groups is fixed, and the optimal-BST algorithm (@sec-cs-algorithm-design-optimal-bst) is the classic application.

:::
