::: {#exm-level-ancestors-1 .example name="Jump pointer and ladder on a nine-vertex tree"}

Take the rooted tree on $1,\dots,9$ with the chain $1\to2\to3\to4\to5\to6$, the branch $3\to7\to8$ and the leaf $9$ below $4$. The heights are $h(6)=h(8)=h(9)=1$, $h(5)=h(7)=2$, $h(4)=3$, $h(3)=4$, $h(2)=5$ and $h(1)=6$, so the long-path decomposition has the paths $1,2,3,4,5,6$, then $7,8$ and $\{9\}$. The ladder of $7,8$ takes $2$ ancestors of its top: $[2,3,7,8]$; the ladder of $\{9\}$ is $[4,9]$; the ladder of the first path is the path itself, since nothing lies above $1$.

For $\operatorname{la}(8,3)$ (the ancestors of $8$ are $7,3,2$, so the answer is $2$): $2^1\le3<2^2$, so the jump pointer for $j=1$ leads from $8$ to $u=3$. The vertex $3$ has $h(3)=4>2$, and it is on the first path, whose ladder is $[1,2,3,4,5,6]$; the target is $k-2^j=1$ level above $u$, so one array read at the position of $3$ minus one gives $2$.

:::
