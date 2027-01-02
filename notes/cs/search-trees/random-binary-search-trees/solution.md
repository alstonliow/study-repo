<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-clrs3e-12-q3" status="draft"}
**a.** The average is the sum of the depths divided by the number of nodes, and the sum is $P(T)$ by definition.

**b.** A node of $T_L$ or of $T_R$ is one level deeper in $T$ than in its subtree, and the root has depth $0$. As the two subtrees have $n-1$ nodes together,
$$P(T)=P(T_L)+P(T_R)+n-1.$$

**c.** The root is the first key inserted, so the number $i$ of smaller keys is uniform on $\{0,\dots,n-1\}$. Given $i$, the left and right subtrees are randomly built trees on $i$ and $n-i-1$ keys (as in the proof of @thm-random-bst-height). Taking expectations in (b) and averaging over $i$ gives the formula.

**d.** Both $\sum_{i=0}^{n-1}P(i)$ and $\sum_{i=0}^{n-1}P(n-i-1)$ run over $P(0),\dots,P(n-1)$, and $P(0)=0$. So
$$P(n)=\frac2n\sum_{k=1}^{n-1}P(k)+n-1.$$

**e.** This is the recurrence for the expected number of comparisons of randomized quicksort. To solve it directly, we show $P(n)\le2n\ln n$ by induction.

1. $P(1)=0$.

2. Since $x\ln x$ increases for $x\ge1$,
$$\sum_{k=1}^{n-1}k\ln k\le\int_1^nx\ln x\,dx=\frac{n^2}2\ln n-\frac{n^2}4+\frac14.$$

3. Hence
$$\begin{aligned}
P(n)&\le n-1+\frac4n\Big(\frac{n^2}2\ln n-\frac{n^2}4+\frac14\Big)\\
&=2n\ln n-1+\frac1n\le2n\ln n.
\end{aligned}$$

So $P(n)=O(n\lg n)$, and the expected average depth is $O(\lg n)$.

**f.** Shuffle the keys, and let quicksort always take the first element of its subarray as pivot and partition *stably*: the smaller elements keep their order, and so do the larger ones.

1. The first key of the list is the root of the tree built by inserting the list in order, and every other key is compared with it exactly once, as in the partition step.

2. The keys that go to the left subtree are the smaller ones in their old order, and likewise on the right. That is what the stable partition hands to the recursive calls.

3. By induction on the size, quicksort and the insertions make the same comparisons.
:::
