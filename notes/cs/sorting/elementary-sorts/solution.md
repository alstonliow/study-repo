<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-clrs3e-2-q2" status="draft"}
**a.** That $A'$ is a permutation of $A$: the output holds the same items as the input. (Filling the array with zeros would satisfy (2.3) too.) It holds because the only changes are exchanges.

**b.** *Invariant* of lines 2 to 4: at the start of the iteration with index $j$, $A[j]$ is a smallest element of $A[j\,..\,n]$, and $A[j\,..\,n]$ is a permutation of the elements that were there when the loop started (the rest of $A$ is unchanged).

1. *Initialisation:* for $j=n$ the subarray has one element.

2. *Maintenance:* lines 3 and 4 put the smaller of $A[j-1]$ and $A[j]$ into position $j-1$. Since $A[j]$ was smallest in $A[j\,..\,n]$, now $A[j-1]$ is smallest in $A[j-1\,..\,n]$. An exchange keeps the elements, so the invariant holds for $j-1$.

3. *Termination:* the loop ends with $j=i$. So $A[i]$ is a smallest element of $A[i\,..\,n]$, which is a permutation of its old contents.

**c.** *Invariant* of lines 1 to 4: at the start of the iteration with index $i$, $A[1\,..\,i-1]$ holds the $i-1$ smallest elements of the input in sorted order, and $A[i\,..\,n]$ holds the others.

1. *Initialisation:* for $i=1$ the first part is empty.

2. *Maintenance:* by (b) the inner loop moves a smallest element of $A[i\,..\,n]$ to position $i$ and leaves $A[1\,..\,i-1]$ alone. That element is at least every element of $A[1\,..\,i-1]$, so $A[1\,..\,i]$ holds the $i$ smallest in sorted order.

3. *Termination:* the loop ends with $i=n$. Then $A[1\,..\,n-1]$ holds the $n-1$ smallest in order, and the element left in $A[n]$ is at least all of them. So (2.3) holds.

**d.**

1. For a given $i$ the inner loop runs $n-i$ times, in all
$$\sum_{i=1}^{n-1}(n-i)=\frac{n(n-1)}2$$
comparisons. The running time is $\Theta(n^2)$.

2. Insertion sort is also $\Theta(n^2)$ in the worst case. But bubblesort makes all these comparisons on every input, while insertion sort takes only $\Theta(n)$ time on a sorted one.
:::
