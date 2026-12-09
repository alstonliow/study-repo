::: {.problem #prob-clrs3e-9-q4 origin="external" source="clrs3e-9-q4"}
**Alternative analysis of randomized selection**

In this problem, we use indicator random variables to analyze the RANDOMIZED-SELECT procedure in a manner akin to our analysis of RANDOMIZED-QUICKSORT in Section 7.4.2.

As in the quicksort analysis, we assume that all elements are distinct, and we rename the elements of the input array $A$ as $z_1,z_2,\dots,z_n$, where $z_i$ is the $i$th smallest element. Thus, the call RANDOMIZED-SELECT$(A,1,n,k)$ returns $z_k$.

For $1\le i<j\le n$, let
$$X_{ijk}=\mathrm I\{z_i\text{ is compared with }z_j\text{ sometime during the execution of the algorithm to find }z_k\}\,.$$

**a.** Give an exact expression for $\mathrm E[X_{ijk}]$. (*Hint:* Your expression may have different values, depending on the values of $i$, $j$, and $k$.)

**b.** Let $X_k$ denote the total number of comparisons between elements of array $A$ when finding $z_k$. Show that
$$\mathrm E[X_k]\le2\left(\sum_{i=1}^{k}\sum_{j=k}^{n}\frac1{j-i+1}+\sum_{j=k+1}^{n}\frac{j-k-1}{j-k+1}+\sum_{i=1}^{k-2}\frac{k-i-1}{k-i+1}\right).$$

**c.** Show that $\mathrm E[X_k]\le4n$.

**d.** Conclude that, assuming all elements of array $A$ are distinct, RANDOMIZED-SELECT runs in expected time $O(n)$.
:::
