::: {#exm-euler-tour-1 .example name="Flattening a tree and a subtree sum"}

Take the rooted tree with root $1$ whose children are $1\to(2,3)$, $2\to(4,5)$, $3\to(6)$, $5\to(7,8)$, with values $a_1,\dots,a_8=3,1,4,1,5,9,2,6$. A DFS that visits children in increasing order enters the vertices in the order $1,2,4,5,7,8,3,6$, so $\mathrm{tin}=0,1,6,2,3,7,4,5$ for $v=1,\dots,8$, and the array $B$ (value of the vertex entered at each time) is $B=(3,1,1,5,2,6,4,9)$. The subtree of $5$ is $\{5,7,8\}$ with $\mathrm{tin}(5)=3$ and $\mathrm{tout}(5)=6$, so its sum is $B[3]+B[4]+B[5]=5+2+6=13$.

:::
