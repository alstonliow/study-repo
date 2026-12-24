<!-- Added 2026-12-22 for the animation of the table: a concrete run of @thm-knuth on five piles, in our own words; checked against the full scan of all splits. -->

::: {#exm-knuth-2 .example name="Merging five piles with the narrowed range" level="easy"}

*Problem:* The piles $1,1,2,3,1$ are merged two adjacent piles at a time, a merge costing the combined size, as in @exm-knuth-1. Fill the table $f(i,j)$ and the splits $K(i,j)$ by @thm-knuth.

*Solution:* The prefix sums are $S=0,1,2,4,7,8$, so $w(i,j)=S_j-S_{i-1}$. The base is $f(i,i)=0$ and $K(i,i)=i$. For each interval the splits $k$ in the range $[K(i,j-1),\,K(i+1,j)]$ (at most $j-1$) are tried, and $w(i,j)$ is added to the least sum $f(i,k)+f(k+1,j)$.

1. *Two piles.* The only split is $k=i$, so $K=1,2,3,4$ and $f(1,2)=0+0+2=2$, $f(2,3)=3$, $f(3,4)=5$, $f(4,5)=4$.

2. *Three piles.* For $(1,3)$ the range is $[1,2]$: $k=1$ gives $0+3=3$ and $k=2$ gives $2+0=2$, so $K(1,3)=2$ and $f(1,3)=2+4=6$. Likewise $f(2,4)=3+6=9$ with $K(2,4)=3$, and $f(3,5)=4+6=10$ with $K(3,5)=3$.

3. *Four piles.* For $(1,4)$ the range is $[K(1,3),K(2,4)]=[2,3]$, two splits instead of three: $k=2$ gives $2+5=7$ and $k=3$ gives $6+0=6$, so $K(1,4)=3$ and $f(1,4)=6+7=13$. For $(2,5)$ the range is $[3,3]$, one split instead of three: $f(2,5)=3+4+7=14$ with $K(2,5)=3$.

4. *Five piles.* For $(1,5)$ the range is $[K(1,4),K(2,5)]=[3,3]$, one split instead of four: $f(1,5)=6+4+8=18$ with $K(1,5)=3$.

5. In all $14$ splits are tried; trying every split would take $4+6+6+4=20$.

:::
