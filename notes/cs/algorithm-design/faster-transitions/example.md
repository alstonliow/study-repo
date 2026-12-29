<!-- Added 2026-12-28: our own numbers, computed by a script. -->

::: {#exm-faster-transitions-values .example name="Heaviest increasing subsequence"}

*Problem:* $v=(3,1,4,2,5)$ and $w=(4,2,3,6,1)$. Compute $f(i)$ with a Fenwick tree of prefix maxima.

*Solution:* the values are already the places $1,\dots,5$. The tree starts with zeros; "below" is the prefix maximum up to $v_i-1$, and the tree is shown after storing $f(i)$ at place $v_i$.

| $i$ | $v_i$ | $w_i$ | below | $f(i)$ | $T[1..5]$ |
|---|---|---|---|---|---|
| $1$ | $3$ | $4$ | $0$ | $4$ | $0,0,4,4,0$ |
| $2$ | $1$ | $2$ | $0$ | $2$ | $2,2,4,4,0$ |
| $3$ | $4$ | $3$ | $4$ | $7$ | $2,2,4,7,0$ |
| $4$ | $2$ | $6$ | $2$ | $8$ | $2,8,4,8,0$ |
| $5$ | $5$ | $1$ | $8$ | $9$ | $2,8,4,8,9$ |

The heaviest increasing subsequence has weight $9$.

:::

::: {#exm-faster-transitions-windows .example name="Three kinds of window"}

*Problem:* run the monotone queue on the three examples of the note. An entry $j\!:g(j)$ of the queue is an index with its value, front first.

*Solution:*

1. Last $K=2$ positions, $f(0)=0$, maximum, $a=(2,-1,-4,3,-2,-5,4)$. Here $R(i)=i-1$.

   | $i$ | $a_i$ | $L(i)$ | queue | $f(i)$ |
   |---|---|---|---|---|
   | $1$ | $2$ | $0$ | $0\!:0$ | $2$ |
   | $2$ | $-1$ | $0$ | $1\!:2$ | $1$ |
   | $3$ | $-4$ | $1$ | $1\!:2, 2\!:1$ | $-2$ |
   | $4$ | $3$ | $2$ | $2\!:1, 3\!:-2$ | $4$ |
   | $5$ | $-2$ | $3$ | $4\!:4$ | $2$ |
   | $6$ | $-5$ | $4$ | $4\!:4, 5\!:2$ | $-1$ |
   | $7$ | $4$ | $5$ | $5\!:2, 6\!:-1$ | $6$ |

2. Blocks with sum at most $S=6$, $f(0)=0$, minimum, $a=(2,3,1,4,2,2)$, $c=(5,1,4,6,2,3)$. Again $R(i)=i-1$.

   | $i$ | $a_i$ | $c_i$ | $L(i)$ | queue | $f(i)$ |
   |---|---|---|---|---|---|
   | $1$ | $2$ | $5$ | $0$ | $0\!:0$ | $5$ |
   | $2$ | $3$ | $1$ | $0$ | $0\!:0, 1\!:5$ | $1$ |
   | $3$ | $1$ | $4$ | $0$ | $0\!:0, 2\!:1$ | $4$ |
   | $4$ | $4$ | $6$ | $2$ | $2\!:1, 3\!:4$ | $7$ |
   | $5$ | $2$ | $2$ | $3$ | $3\!:4, 4\!:7$ | $6$ |
   | $6$ | $2$ | $3$ | $4$ | $5\!:6$ | $9$ |

3. Previous row: $\mathrm{old}=(5,1,0,4,2)$, $w=1$, $\mathrm{gain}=(2,0,3,1,4)$. The queue holds places of the old row.

   | $x$ | window | queue | gain | $\mathrm{new}(x)$ |
   |---|---|---|---|---|
   | $1$ | $1,2$ | $1\!:5, 2\!:1$ | $2$ | $7$ |
   | $2$ | $1,2,3$ | $1\!:5, 2\!:1, 3\!:0$ | $0$ | $5$ |
   | $3$ | $2,3,4$ | $4\!:4$ | $3$ | $7$ |
   | $4$ | $3,4,5$ | $4\!:4, 5\!:2$ | $1$ | $5$ |
   | $5$ | $4,5$ | $4\!:4, 5\!:2$ | $4$ | $8$ |

:::
