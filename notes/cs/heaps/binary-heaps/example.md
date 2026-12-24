<!-- Added 2026-12-09: examples after CLRS 3e (Figures 6.2 and 6.5, heapify and increasing a key) in our own words. -->

::: {#exm-heapify-down-trace .example name="Heapify down on a heap with one bad node" level="easy"}

*Problem:* The array $Q=[16,4,10,14,7,9,3,2,8,1]$ (indices $0,\dots,9$) satisfies the max-heap property (@def-max-heap) everywhere except at index $1$, which holds $4$. Restore the property by heapifying down from index $1$ (@prp-heap-insert-delete).

*Solution:*

1. With $\mathrm{left}(i)=2i+1$ and $\mathrm{right}(i)=2i+2$ (@def-complete-binary-tree), the children of index $1$ are indices $3$ and $4$, holding $14$ and $7$. The item $4$ is smaller than both, and the larger child is $14$, so swap them:
   $$Q=[16,14,10,4,7,9,3,2,8,1].$$

2. The item $4$ is now at index $3$, whose children are indices $7$ and $8$, holding $2$ and $8$. It is smaller than $8$, the larger child, so swap again:
   $$Q=[16,14,10,8,7,9,3,2,4,1].$$

3. The item $4$ is at index $8$, whose children would be indices $17$ and $18$. These do not exist, so stop.

4. Check: $16\ge14,10$; $14\ge8,7$; $10\ge9,3$; $8\ge2,4$; $7\ge1$ at index $4$, whose only child is index $9$. The array is a max-heap. The item $4$ moved down two levels, and swapping with the *larger* child is what puts $14$ above both $4$ and $7$ in step 1.

:::

::: {#exm-heap-increase-key .example name="Raising a key and heapifying up" level="easy"}

*Problem:* In the max-heap $Q=[16,14,10,8,7,9,3,2,4,1]$, the key at index $8$ is raised from $4$ to $15$. Restore the heap property.

*Solution:*

1. After the change $Q=[16,14,10,8,7,9,3,2,15,1]$. Only the pair (index $8$, its parent) can violate the property, as in the heapify-up invariant of @prp-heap-insert-delete.

2. The parent of index $8$ is $\lfloor(8-1)/2\rfloor=3$, holding $8<15$. Swap: $Q=[16,14,10,15,7,9,3,2,8,1]$. The old parent $8$ is now a child of the raised key and smaller than it.

3. The item $15$ is at index $3$ with parent index $1$, holding $14<15$. Swap: $Q=[16,15,10,14,7,9,3,2,8,1]$.

4. The item $15$ is at index $1$ with parent index $0$, holding $16\ge15$. Stop.

5. The key climbed two levels, which is at most the height $\lfloor\log_2 10\rfloor=3$ of the heap, so the cost is $O(\log n)$.

:::
