<!-- Added 2026-12-09: examples after CLRS 3e (Figure 6.4, the extraction phase of heap sort) in our own words. -->

::: {#exm-heap-sort-extraction .example name="The extraction phase of heap sort" level="medium"}

*Problem:* The array $A=[16,14,10,8,7,9,3,2,4,1]$ is a max-heap. Run the second phase of @def-heap-sort on it: repeatedly swap the maximum to the end of the heap, shrink the heap and heapify down. Write the array after each step, with the sorted suffix after a bar.

*Solution:*

1. Swap $A[0]=16$ with $A[9]=1$ and shrink the heap to $9$ items: $[1,14,10,8,7,9,3,2,4\,|\,16]$. Heapify down: $1$ is smaller than its children $14$ and $10$, swap with $14$; then its children $8$ and $7$, swap with $8$; then its children $2$ and $4$, swap with $4$. This gives $[14,8,10,4,7,9,3,2,1\,|\,16]$.

2. Swap $14$ with the last heap item $1$: $[1,8,10,4,7,9,3,2\,|\,14,16]$. Heapify down: swap $1$ with $10$, then with $9$ (children $9$ and $3$): $[10,8,9,4,7,1,3,2\,|\,14,16]$.

3. Swap $10$ with $2$: $[2,8,9,4,7,1,3\,|\,10,14,16]$. Heapify down: swap $2$ with its larger child $9$; at its new position its children are $1$ and $3$, and $3>2$, so swap with $3$: $[9,8,3,4,7,1,2\,|\,10,14,16]$.

4. Swap $9$ with $2$: $[2,8,3,4,7,1\,|\,9,10,14,16]$. Heapify down: swap with $8$, then the children $4$ and $7$: swap with $7$. The array is $[8,7,3,4,2,1\,|\,9,10,14,16]$.

5. Swap $8$ with $1$: $[1,7,3,4,2\,|\,8,\dots]$. Heapify down: swap with $7$, then with $4$ (children $4$ and $2$): $[7,4,3,1,2\,|\,8,9,10,14,16]$.

6. Swap $7$ with $2$: $[2,4,3,1\,|\,7,\dots]$. Heapify down: swap with $4$ (child $1$ is smaller than $2$): $[4,2,3,1\,|\,7,8,9,10,14,16]$.

7. Swap $4$ with $1$: $[1,2,3\,|\,4,\dots]$. Heapify down: swap with $3$: $[3,2,1\,|\,4,7,8,9,10,14,16]$.

8. Swap $3$ with $1$: $[1,2\,|\,3,\dots]$, then heapify down: swap with $2$: $[2,1\,|\,3,4,\dots]$. Swap $2$ with $1$: $[1\,|\,2,3,4,7,8,9,10,14,16]$, and a heap of one item is already ordered.

9. The final array is $[1,2,3,4,7,8,9,10,14,16]$. Each of the $n-1=9$ rounds costs one swap plus at most $\lfloor\log_2n\rfloor$ levels of heapify, so the phase takes $O(n\log n)$ time.

:::
