::: {.problem #prob-mit6006s20-1-q4 origin="external" source="mit6006s20-1-q4"}
**Doubly Linked List**

In Lecture 2, we described a singly linked list. In this problem, you will implement a doubly linked list, supporting some additional constant-time operations. Each node `x` of a doubly linked list maintains an `x.prev` pointer to the node preceeding it in the sequence, in addition to an `x.next` pointer to the node following it in the sequence. A doubly linked list `L` maintains a pointer to `L.tail`, the last node in the sequence, in addition to `L.head`, the first node in the sequence. For this problem, doubly linked lists should not maintain their length.

(a) Given a doubly linked list as described above, describe algorithms to implement the following sequence operations, each in $O(1)$ time.

`insert_first(x)` `insert_last(x)` `delete_first()` `delete_last()`

(b) Given two nodes `x1` and `x2` from a doubly linked list `L`, where `x1` occurs before `x2`, describe a constant-time algorithm to remove all nodes from `x1` to `x2` inclusive from `L`, and return them as a new doubly linked list.

(c) Given node `x` from a doubly linked list `L1` and second doubly linked list `L2`, describe a constant-time algorithm to splice list `L2` into list `L1` after node `x`. After the splice operation, `L1` should contain all items previously in either list, and `L2` should be empty.

(d) Implement the operations above in the `Doubly_Linked_List_Seq` class in the provided code template; do not modify the `Doubly_Linked_List_Node` class. You can download the code template including some test cases from the website.
:::

::: {.problem #prob-mit6006r-2-q1 origin="external" source="mit6006r-2-q1"}
Suppose the next pointer of the last node of a linked list points to an earlier node in the list, creating a cycle. Given a pointer to the head of the list (without knowing its size), describe a linear-time algorithm to find the number of nodes in the cycle. Can you do this while using only constant additional space outside of the original linked list?
:::

::: {.problem #prob-clrs3e-10-q1 origin="external" source="clrs3e-10-q1"}
**Comparisons among lists**

For each of the four types of lists in the following table, what is the asymptotic worst-case running time for each dynamic-set operation listed?

| | unsorted, singly linked | sorted, singly linked | unsorted, doubly linked | sorted, doubly linked |
|---|---|---|---|---|
| SEARCH$(L,k)$ | | | | |
| INSERT$(L,x)$ | | | | |
| DELETE$(L,x)$ | | | | |
| SUCCESSOR$(L,x)$ | | | | |
| PREDECESSOR$(L,x)$ | | | | |
| MINIMUM$(L)$ | | | | |
| MAXIMUM$(L)$ | | | | |
:::

::: {.problem #prob-clrs3e-10-q2 origin="external" source="clrs3e-10-q2"}
**Mergeable heaps using linked lists**

A *mergeable heap* supports the following operations: MAKE-HEAP (which creates an empty mergeable heap), INSERT, MINIMUM, EXTRACT-MIN, and UNION. Show how to implement mergeable heaps using linked lists in each of the following cases. Try to make each operation as efficient as possible. Analyze the running time of each operation in terms of the size of the dynamic set(s) being operated on.

**a.** Lists are sorted.

**b.** Lists are unsorted.

**c.** Lists are unsorted, and dynamic sets to be merged are disjoint.

(Because we have defined a mergeable heap to support MINIMUM and EXTRACT-MIN, we can also refer to it as a *mergeable min-heap*. Alternatively, if it supported MAXIMUM and EXTRACT-MAX, it would be a *mergeable max-heap*.)
:::

::: {.problem #prob-clrs3e-10-q3 origin="external" source="clrs3e-10-q3"}
**Searching a sorted compact list**

Exercise 10.3-4 asked how we might maintain an $n$-element list compactly in the first $n$ positions of an array. We shall assume that all keys are distinct and that the compact list is also sorted, that is, $key[i]<key[next[i]]$ for all $i=1,2,\dots,n$ such that $next[i]\ne\mathrm{NIL}$. We will also assume that we have a variable $L$ that contains the index of the first element on the list. Under these assumptions, you will show that we can use the following randomized algorithm to search the list in $O(\sqrt n)$ expected time.

```
COMPACT-LIST-SEARCH(L, n, k)
 1  i = L
 2  while i != NIL and key[i] < k
 3      j = RANDOM(1, n)
 4      if key[i] < key[j] and key[j] <= k
 5          i = j
 6          if key[i] == k
 7              return i
 8      i = next[i]
 9  if i == NIL or key[i] > k
10      return NIL
11  else return i
```

If we ignore lines 3--7 of the procedure, we have an ordinary algorithm for searching a sorted linked list, in which index $i$ points to each position of the list in turn. The search terminates once the index $i$ "falls off" the end of the list or once $key[i]\ge k$. In the latter case, if $key[i]=k$, clearly we have found a key with the value $k$. If, however, $key[i]>k$, then we will never find a key with the value $k$, and so terminating the search was the right thing to do.

Lines 3--7 attempt to skip ahead to a randomly chosen position $j$. Such a skip benefits us if $key[j]$ is larger than $key[i]$ and no larger than $k$; in such a case, $j$ marks a position in the list that $i$ would have to reach during an ordinary list search. Because the list is compact, we know that any choice of $j$ between $1$ and $n$ indexes some object in the list rather than a slot on the free list.

Instead of analyzing the performance of COMPACT-LIST-SEARCH directly, we shall analyze a related algorithm, COMPACT-LIST-SEARCH$'$, which executes two separate loops. This algorithm takes an additional parameter $t$ which determines an upper bound on the number of iterations of the first loop.

```
COMPACT-LIST-SEARCH'(L, n, k, t)
 1  i = L
 2  for q = 1 to t
 3      j = RANDOM(1, n)
 4      if key[i] < key[j] and key[j] <= k
 5          i = j
 6          if key[i] == k
 7              return i
 8  while i != NIL and key[i] < k
 9      i = next[i]
10  if i == NIL or key[i] > k
11      return NIL
12  else return i
```

To compare the execution of the algorithms COMPACT-LIST-SEARCH$(L,n,k)$ and COMPACT-LIST-SEARCH$'(L,n,k,t)$, assume that the sequence of integers returned by the calls of RANDOM$(1,n)$ is the same for both algorithms.

**a.** Suppose that COMPACT-LIST-SEARCH$(L,n,k)$ takes $t$ iterations of the **while** loop of lines 2--8. Argue that COMPACT-LIST-SEARCH$'(L,n,k,t)$ returns the same answer and that the total number of iterations of both the **for** and **while** loops within COMPACT-LIST-SEARCH$'$ is at least $t$.

In the call COMPACT-LIST-SEARCH$'(L,n,k,t)$, let $X_t$ be the random variable that describes the distance in the linked list (that is, through the chain of $next$ pointers) from position $i$ to the desired key $k$ after $t$ iterations of the **for** loop of lines 2--7 have occurred.

**b.** Argue that the expected running time of COMPACT-LIST-SEARCH$'(L,n,k,t)$ is $O(t+\mathrm E[X_t])$.

**c.** Show that $\mathrm E[X_t]\le\sum_{r=1}^n(1-r/n)^t$. (*Hint:* Use equation (C.25).)

**d.** Show that $\sum_{r=0}^{n-1}r^t\le n^{t+1}/(t+1)$.

**e.** Prove that $\mathrm E[X_t]\le n/(t+1)$.

**f.** Show that COMPACT-LIST-SEARCH$'(L,n,k,t)$ runs in $O(t+n/t)$ expected time.

**g.** Conclude that COMPACT-LIST-SEARCH runs in $O(\sqrt n)$ expected time.

**h.** Why do we assume that all keys are distinct in COMPACT-LIST-SEARCH? Argue that random skips do not necessarily help asymptotically when the list contains repeated key values.
:::
