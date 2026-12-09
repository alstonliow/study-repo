<!-- Added 2026-12-09: examples after CLRS 3e (Figures 10.1 and 10.2, a stack and a queue in arrays) in our own words. -->

::: {#exm-stack-and-queue-in-arrays .example name="A stack and a queue stored in arrays" level="easy"}

*Problem:* Following @def-sequence-interface, a stack uses only `insert_last` and `delete_last`, and a queue only `insert_last` and `delete_first`. (a) Start with the stack $[15,6,2,9]$ and perform push $17$, push $3$, pop. (b) A queue lives in a static array of $12$ slots (@def-static-array), indices $0,\dots,11$, and occupies the slots $6,\dots,10$ with the items $15,6,9,8,4$. Perform enqueue $17$, enqueue $3$, enqueue $5$, dequeue.

*Solution:*

1. *Stack.* Keep an index $t$ of the next free slot, here $t=4$. Push $17$ writes slot $4$ and gives $t=5$; push $3$ writes slot $5$ and gives $t=6$. Pop decreases $t$ to $5$ and returns the item in slot $5$, which is $3$. The stack is $[15,6,2,9,17]$, and every operation touched one slot: $O(1)$.

2. *Queue.* Keep the index $h$ of the first item and the index $t$ of the next free slot; here $h=6$ and $t=11$. Enqueue writes slot $t$ and then moves $t$ forward by one, wrapping from $11$ back to $0$, that is $t\leftarrow(t+1)\bmod12$.

3. Enqueue $17$: write slot $11$, and $t=(11+1)\bmod12=0$. Enqueue $3$: write slot $0$, and $t=1$. Enqueue $5$: write slot $1$, and $t=2$. The queue now wraps around the end of the array: its items occupy the slots $6,\dots,11,0,1$.

4. Dequeue returns the item in slot $h=6$, which is $15$, and sets $h=(6+1)\bmod12=7$. The queue is $[6,9,8,4,17,3,5]$ and the number of items is $(t-h)\bmod12=(2-7)\bmod12=7$.

5. With indices taken modulo the length, both ends of the sequence move in $O(1)$ time, and no item is ever shifted. If $h=t$ is read as "empty", at most $11$ of the $12$ slots can be used, since a full queue would look the same.

:::
