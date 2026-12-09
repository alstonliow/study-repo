<!-- Added 2026-12-09: examples after CLRS 3e (Sections 20.2 and 20.3, the set {2,3,4,5,7,14,15} with u = 16) in our own words. -->

::: {#exm-veb-seven-keys .example name="Successor and insert on seven keys" level="medium"}

*Problem:* Store $\{2,3,4,5,7,14,15\}$ in a vEB structure $V$ with $u=16$ (@def-veb) and answer `successor(V, 7)` and `successor(V, 5)` as in @prp-veb-successor. Then insert $9$.

*Solution:*

1. Here $\sqrt u=4$, with $x=4\,\mathrm{high}(x)+\mathrm{low}(x)$. Then $V.\min=2$ and $V.\max=15$. The minimum is not stored in any cluster. The other keys sort into clusters: cluster $0$ holds $\mathrm{low}(3)=3$; cluster $1$ holds $\mathrm{low}$ of $4,5,7$, that is $0,1,3$; cluster $2$ is empty; cluster $3$ holds $\mathrm{low}$ of $14,15$, that is $2,3$. The summary holds the non-empty clusters $\{0,1,3\}$.

2. `successor(V, 7)`. First $7<V.\min=2$ is false. Then $\mathrm{high}(7)=1$ and $\mathrm{low}(7)=3$. The maximum of cluster $1$ is $3$, so $\mathrm{low}(7)<3$ is false: nothing above $7$ lies in its cluster.

3. So we ask the summary for the successor of $1$, which is $3$ (the next non-empty cluster, since cluster $2$ is empty). The minimum of cluster $3$ is $2$, so the answer is $3\cdot4+2=14$.

4. `successor(V, 5)`. Now $\mathrm{high}(5)=1$ and $\mathrm{low}(5)=1<3=$ the maximum of cluster $1$, so the answer lies in cluster $1$: the recursive call finds the successor of $1$ inside it, which is $3$, and the result is $1\cdot4+3=7$. Only this one call is made, on a universe of size $4$.

5. `insert(V, 9)`. Since $2<9<15$, the minimum and maximum of $V$ do not change. We have $\mathrm{high}(9)=2$ and $\mathrm{low}(9)=1$. Cluster $2$ is empty, so we insert $2$ into the summary (one recursive call, on a universe of size $4$) and set the minimum and maximum of cluster $2$ to $1$ directly, without a recursive call.

6. Now the summary holds $\{0,1,2,3\}$, and `successor(V, 7)` would still be asked of cluster $1$, fail there, and ask the summary for the successor of $1$, which is now $2$, giving $2\cdot4+1=9$. The set is $\{2,3,4,5,7,9,14,15\}$.

:::
