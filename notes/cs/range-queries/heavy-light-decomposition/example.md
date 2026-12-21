::: {#exm-hld-2 .example name="A path maximum across two light edges"}

Take the rooted tree on $1,\dots,11$ with $1\to(2,3)$, $2\to(4,5)$, $4\to 7$, $3\to 6$, $6\to(9,10)$, $9\to 11$, $11\to 8$ and values $a_1,\dots,a_{11}=4,7,2,3,1,6,5,2,8,3,1$. The subtree sizes are $s(8)=1$, $s(11)=2$, $s(9)=3$, $s(6)=5$, $s(3)=6$, $s(4)=2$, $s(2)=4$ and $s(1)=11$, so the heavy children are $3$ for $1$, $4$ for $2$, $7$ for $4$, $6$ for $3$, $9$ for $6$, $11$ for $9$ and $8$ for $11$. The heavy paths are $1,3,6,9,11,8$ and $2,4,7$, with $10$ and $5$ alone. The heavy-first DFS numbers the vertices $1,3,6,9,11,8,10,2,4,7,5$ with $\mathrm{pos}=0,\dots,10$ in this order.

For the path from $7$ to $10$ (maximum of the values on it): $\mathrm{head}(7)=2$ and $\mathrm{head}(10)=10$, and $10$ has the deeper head, so the range $[\mathrm{pos}(10),\mathrm{pos}(10)]=[6,6]$ gives $3$ and $10$ is replaced by its parent $6$. Now $\mathrm{head}(7)=2$ is deeper than $\mathrm{head}(6)=1$: the range $[7,9]$ gives $\max(7,3,5)=7$ and $7$ is replaced by $1$. Both vertices lie on the heavy path with head $1$, and the range $[0,2]$ gives $\max(4,2,6)=6$. The answer is $\max(3,7,6)=7$, from two light edges and three ranges.

:::
