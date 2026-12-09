::: {.problem #prob-mit6046s15-3-q1 origin="external" source="mit6046s15-3-q1"}
**Variants on van Emde Boas**

For each of the following variants on the van Emde Boas data structures (presented in Lecture 4 and CLRS, Section 20.3), carefully describe what changes are needed to the pseudocode (from either lecture or the textbook), and analyze the costs of the vEB operations INSERT, DELETE, and SUCCESSOR, comparing them with the costs of the same operations for the original vEB structure.

(a) Instead of dividing the structure into $u^{1/2}$ groups of $u^{1/2}$ numbers each, use $u^{1/3}$ groups of $u^{2/3}$ numbers each.

(b) In addition to excluding the minimum element from lower-level vEB structures, also exclude the maximum element from lower-level vEB structures (and store it in the already existing max attribute). (Use the original division into $u^{1/2}$ groups of $u^{1/2}$ numbers here.)
:::

::: {.problem #prob-mit6851ps-6-q1 origin="external" source="mit6851ps-6-q1"}
**Concise van Emde Boas.** Develop and analyze a data structure that supports insert, delete, successor and predecessor in the word-RAM model in $O(\lg\lg u)$ worst-case time. Your data structure should use $O(u)$ bits of space. Note that the van Emde Boas data structure from lecture used $\Theta(u)$ words of space, and thus $\Theta(u\lg u)$ bits of space.
:::

::: {.problem #prob-mit6851ps-6-q2 origin="external" source="mit6851ps-6-q2"}
**Union-Split-Find.** Develop and analyze a word-RAM data structure to maintain a set of disjoint intervals of the form $[a,b)$ such that $a,b\in U$. Your data structure should support the following operations in $O(\lg\lg u)$ time:

* $\mathrm{make}(a,b)$: Create the interval $[a,b)$ (must not overlap existing intervals).
* $\mathrm{union}(a,b,c)$: Merge the adjacent intervals $[a,b)$ and $[b,c)$ into $[a,c)$.
* $\mathrm{split}(a,b,k)$: For $k\in[a,b)$, split the interval $[a,b)$ into $[a,k)$ and $[k,b)$.
* $\mathrm{find}(k)$: Return the interval $[a,b)$ that contains $k$, or report that no interval contains $k$.
:::

::: {.problem #prob-mit6851ps-7-q1 origin="external" source="mit6851ps-7-q1"}
**Speeding up static van Emde Boas.** In this problem we will develop a static data structure matching the $O\bigl(\lg\frac{w-\lg n}{a}\bigr)$ predecessor time bound mentioned in class.

1. Develop and analyze a data structure that supports successor and predecessor queries in the word-RAM model in $O(\lg(w-\lg n))$ worst-case time using $O(n)$ space.
2. Develop and analyze a data structure that supports successor and predecessor queries in the word-RAM model in $O\bigl(\lg\frac{w}{\lg\lg n}\bigr)$ worst-case time using $O(n\log n)$ space.

Neither of your data structures needs to support insertions or deletions.
:::

::: {.problem #prob-clrs3e-20-q1 origin="external" source="clrs3e-20-q1"}
**Space requirements for van Emde Boas trees**

This problem explores the space requirements for van Emde Boas trees and suggests a way to modify the data structure to make its space requirement depend on the number $n$ of elements actually stored in the tree, rather than on the universe size $u$. For simplicity, assume that $\sqrt{u}$ is always an integer.

**a.** Explain why the following recurrence characterizes the space requirement $P(u)$ of a van Emde Boas tree with universe size $u$:

$$P(u) = (\sqrt{u} + 1) P(\sqrt{u}) + \Theta(\sqrt{u}) . \tag{20.5}$$

**b.** Prove that recurrence (20.5) has the solution $P(u) = O(u)$.

In order to reduce the space requirements, let us define a reduced-space van Emde Boas tree, or RS-vEB tree, as a vEB tree $V$ but with the following changes:

- The attribute $V.\mathit{cluster}$, rather than being stored as a simple array of pointers to vEB trees with universe size $\sqrt{u}$, is a hash table (see Chapter 11) stored as a dynamic table (see Section 17.4). Corresponding to the array version of $V.\mathit{cluster}$, the hash table stores pointers to RS-vEB trees with universe size $\sqrt{u}$. To find the $i$th cluster, we look up the key $i$ in the hash table, so that we can find the $i$th cluster by a single search in the hash table.
- The hash table stores only pointers to nonempty clusters. A search in the hash table for an empty cluster returns NIL, indicating that the cluster is empty.
- The attribute $V.\mathit{summary}$ is NIL if all clusters are empty. Otherwise, $V.\mathit{summary}$ points to an RS-vEB tree with universe size $\sqrt{u}$.

Because the hash table is implemented with a dynamic table, the space it requires is proportional to the number of nonempty clusters.

When we need to insert an element into an empty RS-vEB tree, we create the RS-vEB tree by calling the following procedure, where the parameter $u$ is the universe size of the RS-vEB tree:

```
CREATE-NEW-RS-VEB-TREE(u)
1  allocate a new vEB tree V
2  V.u = u
3  V.min = NIL
4  V.max = NIL
5  V.summary = NIL
6  create V.cluster as an empty dynamic hash table
7  return V
```

**c.** Modify the VEB-TREE-INSERT procedure to produce pseudocode for the procedure RS-VEB-TREE-INSERT$(V, x)$, which inserts $x$ into the RS-vEB tree $V$, calling CREATE-NEW-RS-VEB-TREE as appropriate.

**d.** Modify the VEB-TREE-SUCCESSOR procedure to produce pseudocode for the procedure RS-VEB-TREE-SUCCESSOR$(V, x)$, which returns the successor of $x$ in RS-vEB tree $V$, or NIL if $x$ has no successor in $V$.

**e.** Prove that, under the assumption of simple uniform hashing, your RS-VEB-TREE-INSERT and RS-VEB-TREE-SUCCESSOR procedures run in $O(\lg \lg u)$ expected amortized time.

**f.** Assuming that elements are never deleted from a vEB tree, prove that the space requirement for the RS-vEB tree structure is $O(n)$, where $n$ is the number of elements actually stored in the RS-vEB tree.

**g.** RS-vEB trees have another advantage over vEB trees: they require less time to create. How long does it take to create an empty RS-vEB tree?
:::

::: {.problem #prob-clrs3e-20-3-q1 origin="external" source="clrs3e-20.3-q1"}
Modify vEB trees to support duplicate keys.
:::

::: {.problem #prob-clrs3e-20-3-q2 origin="external" source="clrs3e-20.3-q2"}
Modify vEB trees to support keys that have associated satellite data.
:::
