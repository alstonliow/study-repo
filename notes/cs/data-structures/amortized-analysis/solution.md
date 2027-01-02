<!-- Solutions marked status="draft" were written by Claude in our own words, checked
     against the official answers; not copied. Owner to review, then remove status. -->

::: {.solution for="prob-mit6046s15-4-q1" status="draft"}
(a) Keep the queue $Q$ itself (a linked list) and a double-ended queue $D$ of *candidate minima*. Invariant: $D$ lists, in queue order, exactly those elements of $Q$ that are smaller than every element enqueued after them; hence $D$ is strictly increasing from front to back, and its front is the minimum of $Q$.

(b) ENQUEUE$(x)$: append $x$ to $Q$; while $D$ is non-empty and its back is greater than $x$, pop the back of $D$; append $x$ to $D$. DEQUEUE: remove the front $y$ of $Q$; if the front of $D$ is $y$, pop it from $D$; return $y$. FIND-MIN: return the front of $D$.

(c) *Enqueue:* the new $x$ belongs in $D$ (nothing comes after it). An old element $z>x$ stops qualifying, since $x$ comes after it; those are exactly the popped back elements, because $D$ is increasing and so all of them sit at the back. Elements smaller than $x$ still qualify. *Dequeue:* removing the oldest element $y$ changes no other element's status; $y$ is in $D$ iff it is the front of $D$ (as $D$ is in queue order). *Find-min:* the minimum of $Q$ is smaller than everything after it, so it is in $D$, and it is the smallest, so it is the front.

(d) Worst case: ENQUEUE may pop $\Theta(n)$ elements; DEQUEUE and FIND-MIN are $O(1)$. Amortized: each element is appended to $D$ once and popped from $D$ at most once, so $m$ operations do $O(m)$ pops in total (aggregate method, or potential $\Phi=|D|$, @def-potential-method): $O(1)$ amortized per operation.
:::

::: {.solution for="prob-clrs3e-17-q2" status="draft"}
**a.** Binary search each full array in turn until the key is found. At worst all $k$ arrays are full:
$$\sum_{i=0}^{k-1}O(i+1)=O(k^2)=O(\lg^2n).$$

**b.** Make a sorted array of size $1$ holding the new element and carry it upwards, like adding $1$ to a binary counter (@exm-binary-counter):

1. While $A_i$ is full, merge the carried array with $A_i$ into a sorted array of size $2^{i+1}$, and empty $A_i$.

2. Put the carried array into the first empty $A_i$.

*Worst case:* when $n=2^k-1$ all $k$ arrays are merged, at cost $\sum_{i<k}O(2^{i+1})=\Theta(n)$.

*Amortised:* over $n$ insertions into an empty structure, the merge that empties $A_i$ happens at most $n/2^{i+1}$ times and costs $O(2^{i+1})$. That is $O(n)$ per level and $O(n\lg n)$ over $O(\lg n)$ levels: $O(\lg n)$ amortised per insertion. (In accounting terms, each element moves up at most $\lg n$ times.)

**c.** To delete $x$:

1. Search for the array $A_i$ holding $x$.

2. Let $A_j$ be the smallest full array (the lowest $1$ bit of $n$). Take one element $y$ out of $A_j$.

3. If $i\ne j$, remove $x$ from $A_i$ and insert $y$ there at its sorted place.

4. Cut the $2^j-1$ remaining elements of $A_j$ (without $x$ if $i=j$) into pieces of sizes $1,2,\dots,2^{j-1}$. Each piece is sorted; they become $A_0,\dots,A_{j-1}$, and $A_j$ is emptied.

This matches the bits of $n-1$ and costs $O(n)$ in the worst case. With insertions and deletions mixed there is no good amortised bound: alternating them at $n=2^m-1$ costs $\Theta(n)$ every time.
:::
