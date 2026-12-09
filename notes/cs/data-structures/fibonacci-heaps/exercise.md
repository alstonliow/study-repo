::: {.problem #prob-mit6854ps-1-q1 origin="external" source="mit6854ps-1-q1"}
Show a sequence of operations that can lead to a Fibonacci heap on $n$ elements which is a chain.
:::

::: {.problem #prob-mit6854ps-1-q2 origin="external" source="mit6854ps-1-q2"}
Suppose that Fibonacci heaps were modified so that a node is marked after losing $k-1$ children (as opposed to just one child in the original setting), and thus a node is cut after losing $k$ children.

(a) Assuming that $k$ is a constant, show that this will improve the amortized cost of decrease key (to a better constant) while it will increase the amortized cost of delete-min (by a constant factor). You may need to change the potential function for the analysis.

(b) Could one take $k$ growing with $n$ and still have logarithmic ranks for every node?
:::

::: {.problem #prob-clrs3e-19-q1 origin="external" source="clrs3e-19-q1"}
**Alternative implementation of deletion**

Professor Pisano has proposed the following variant of the FIB-HEAP-DELETE procedure, claiming that it runs faster when the node being deleted is not the node pointed to by $H.\mathit{min}$.

```
PISANO-DELETE(H, x)
1  if x == H.min
2      FIB-HEAP-EXTRACT-MIN(H)
3  else y = x.p
4      if y ≠ NIL
5          CUT(H, x, y)
6          CASCADING-CUT(H, y)
7      add x's child list to the root list of H
8      remove x from the root list of H
```

**a.** The professor's claim that this procedure runs faster is based partly on the assumption that line 7 can be performed in $O(1)$ actual time. What is wrong with this assumption?

**b.** Give a good upper bound on the actual time of PISANO-DELETE when $x$ is not $H.\mathit{min}$. Your bound should be in terms of $x.\mathit{degree}$ and the number $c$ of calls to the CASCADING-CUT procedure.

**c.** Suppose that we call PISANO-DELETE$(H, x)$, and let $H'$ be the Fibonacci heap that results. Assuming that node $x$ is not a root, bound the potential of $H'$ in terms of $x.\mathit{degree}$, $c$, $t(H)$, and $m(H)$.

**d.** Conclude that the amortized time for PISANO-DELETE is asymptotically no better than for FIB-HEAP-DELETE, even when $x \ne H.\mathit{min}$.
:::

::: {.problem #prob-clrs3e-19-q3 origin="external" source="clrs3e-19-q3"}
**More Fibonacci-heap operations**

We wish to augment a Fibonacci heap $H$ to support two new operations without changing the amortized running time of any other Fibonacci-heap operations.

**a.** The operation FIB-HEAP-CHANGE-KEY$(H, x, k)$ changes the key of node $x$ to the value $k$. Give an efficient implementation of FIB-HEAP-CHANGE-KEY, and analyze the amortized running time of your implementation for the cases in which $k$ is greater than, less than, or equal to $x.\mathit{key}$.

**b.** Give an efficient implementation of FIB-HEAP-PRUNE$(H, r)$, which deletes $q = \min(r, H.n)$ nodes from $H$. You may choose any $q$ nodes to delete. Analyze the amortized running time of your implementation. (Hint: You may need to modify the data structure and potential function.)
:::
