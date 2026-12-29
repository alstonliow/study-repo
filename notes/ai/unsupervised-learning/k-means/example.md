<!-- Added 2026-12-28: our own numbers, computed by a script. -->

::: {#exm-k-means-seeding .example name="Seeding by squared distances"}

*Problem:* seed $k=3$ centroids for the points $0,1,2,9,10$ by $k$-means++, when the first centroid is $0$ and the second draw gives $10$.

*Solution:*

1. The squared distances to $0$ are $0,1,4,81,100$, with sum $186$. So the second centroid is $9$ or $10$ with probability $\frac{181}{186}\approx0.97$. A uniform choice among the other points would take one of them with probability $\frac12$ only.

2. After $10$ is chosen, the minimum with the squared distances $100,81,64,1,0$ is $0,1,4,1,0$, with sum $6$. The third centroid is $2$ with probability $\frac46$, and $1$ or $9$ with probability $\frac16$ each.

3. Suppose it is $2$. The assignment step gives $\{0\}$ or $\{0,1\}$, because $1$ is as far from $0$ as from $2$. With the tie going to $0$, the clusters are $\{0,1\},\{2\},\{9,10\}$, the centroids become $0.5,\,2,\,9.5$, and the distortion is $\frac12+0+\frac12=1$. The next iteration changes nothing.

:::
