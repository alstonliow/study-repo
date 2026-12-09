::: {.problem #prob-clrs3e-8-q2 origin="external" source="clrs3e-8-q2"}
**Sorting in place in linear time**

Suppose that we have an array of $n$ data records to sort and that the key of each record has the value $0$ or $1$. An algorithm for sorting such a set of records might possess some subset of the following three desirable characteristics:

1. The algorithm runs in $O(n)$ time.
2. The algorithm is stable.
3. The algorithm sorts in place, using no more than a constant amount of storage space in addition to the original array.

**a.** Give an algorithm that satisfies criteria 1 and 2 above.

**b.** Give an algorithm that satisfies criteria 1 and 3 above.

**c.** Give an algorithm that satisfies criteria 2 and 3 above.

**d.** Can you use any of your sorting algorithms from parts (a)--(c) as the sorting method used in line 2 of RADIX-SORT, so that RADIX-SORT sorts $n$ records with $b$-bit keys in $O(bn)$ time? Explain how or why not.

**e.** Suppose that the $n$ records have keys in the range from $1$ to $k$. Show how to modify counting sort so that it sorts the records in place in $O(n+k)$ time. You may use $O(k)$ storage outside the input array. Is your algorithm stable? (*Hint:* How would you do it for $k=3$?)
:::
