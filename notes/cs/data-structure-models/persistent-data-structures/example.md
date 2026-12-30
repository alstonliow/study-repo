::: {#exm-persistent-data-structures-kth .example name="Second smallest in a range"}

*Problem:* Take $a=(3,1,4,2)$ and $m=4$. Build the persistent segment tree and find the $2$nd smallest of $a_2,a_3,a_4$.

*Solution:*

1. Insert $3,1,4,2$ in this order. New nodes are numbered as they are created, so the roots are $\mathrm{root}[1..4]=1,4,7,10$.

2. Each insertion creates three nodes. A child $0$ is the empty tree.

| node | interval | $s$ | left | right |
|---|---|---|---|---|
| 1 | [1,4] | 1 | 0 | 2 |
| 2 | [3,4] | 1 | 3 | 0 |
| 3 | [3,3] | 1 | 0 | 0 |
| 4 | [1,4] | 2 | 5 | 2 |
| 5 | [1,2] | 1 | 6 | 0 |
| 6 | [1,1] | 1 | 0 | 0 |
| 7 | [1,4] | 3 | 5 | 8 |
| 8 | [3,4] | 2 | 3 | 9 |
| 9 | [4,4] | 1 | 0 | 0 |
| 10 | [1,4] | 4 | 11 | 8 |
| 11 | [1,2] | 2 | 6 | 12 |
| 12 | [2,2] | 1 | 0 | 0 |

3. Call $\text{Kth}(\mathrm{root}[1],\mathrm{root}[4],2)$, so $u=1$, $w=10$, $k=2$. Here $d$ is $s$ of the left child of $w$ minus $s$ of the left child of $u$.

| $[l,r]$ | $u$ | $w$ | $k$ | $d$ | move |
|---|---|---|---|---|---|
| [1,4] | 1 | 10 | 2 | $2-0=2$ | left |
| [1,2] | 0 | 11 | 2 | $1-0=1$ | right |
| [2,2] | 0 | 12 | 1 | leaf | stop |

4. The answer is $2$. Indeed, $a_2,a_3,a_4=1,4,2$ sorted is $1,2,4$.

:::
