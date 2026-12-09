<!-- Added 2026-12-09: examples after CLRS 3e (Figures 10.3 and 10.5, a doubly linked list and its array form) in our own words. -->

::: {#exm-doubly-linked-list-arrays .example name="A doubly linked list kept in arrays" level="medium"}

*Problem:* The doubly linked list (@def-linked-list) with items $9,16,4,1$ in this order is stored in three arrays `key`, `next` and `prev` indexed by $1,\dots,8$, where $0$ means "no node". The nodes sit at indices $7,5,2,4$ in list order, so the head is $L=7$. The unused indices $1,3,6,8$ form a free list, chained through `next`, with its first index in a variable $F=1$. Insert the item $25$ at the front, then delete the item $4$.

*Solution:*

1. *Before.* The arrays say `key[7]=9`, `key[5]=16`, `key[2]=4`, `key[4]=1`; `next[7]=5`, `next[5]=2`, `next[2]=4`, `next[4]=0`; `prev[7]=0`, `prev[5]=7`, `prev[2]=5`, `prev[4]=2`. The free list is $1\to3\to6\to8$: `next[1]=3`, `next[3]=6`, `next[6]=8`, `next[8]=0`.

2. *Take a node from the free list.* The new node is index $x=F=1$, and the free list moves on, $F\leftarrow\texttt{next}[1]=3$. Set `key[1]=25`.

3. *Link it in at the front.* The new node points to the old head, `next[1]=7`, and has no predecessor, `prev[1]=0`. The old head points back, `prev[7]=1`. The head becomes $L=1$. The list reads $25,9,16,4,1$. Four array entries and two variables changed, whatever the length of the list.

4. *Delete the item $4$.* It sits at index $2$, with `prev[2]=5` and `next[2]=4`. Its predecessor skips it, `next[5]=4`, and its successor points back, `prev[4]=5`. The list reads $25,9,16,1$. Because the node has a predecessor, the head does not change.

5. *Return the node.* Index $2$ goes to the front of the free list, `next[2]=F=3` and $F\leftarrow2$, so the next insertion reuses it. The free list is $2\to3\to6\to8$.

6. Both operations changed a fixed number of entries, so they take $O(1)$ time. Given the *position* of the item (here index $2$) the deletion needs no search; finding the position of an item with a given key would cost $\Theta(n)$.

:::
