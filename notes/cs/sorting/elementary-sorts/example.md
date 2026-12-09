<!-- Added 2026-12-09: examples after CLRS 3e (Figure 2.2, insertion sort on six numbers) in our own words. -->

::: {#exm-insertion-sort-six-numbers .example name="Insertion sort and inversions" level="easy"}

*Problem:* Run insertion sort (@def-insertion-sort) on $A=[5,2,4,6,1,3]$. In each round, write the array, count the items moved one place to the right, and compare the total with the number of inversions of $A$.

*Solution:*

1. *Round for $A[1]=2$.* The sorted prefix is $[5]$. The item $5$ is larger than $2$ and moves right; the array is $[2,5,4,6,1,3]$. One move.

2. *Round for $4$.* The prefix is $[2,5]$; $5>4$ moves, $2<4$ stops. The array is $[2,4,5,6,1,3]$. One move.

3. *Round for $6$.* The prefix is $[2,4,5]$, and $5<6$, so nothing moves. The array is unchanged. Zero moves.

4. *Round for $1$.* The prefix is $[2,4,5,6]$, and all four items are larger than $1$, so all move. The array is $[1,2,4,5,6,3]$. Four moves.

5. *Round for $3$.* The prefix is $[1,2,4,5,6]$; the items $6,5,4$ are larger than $3$ and move, and $2<3$ stops. The array is $[1,2,3,4,5,6]$. Three moves.

6. *Total.* $1+1+0+4+3=9$ moves.

7. *Inversions.* An inversion is a pair $i<j$ with $A[i]>A[j]$. In the original array they are $(5,2),(5,4),(5,1),(5,3)$, then $(2,1)$, then $(4,1),(4,3)$, then $(6,1),(6,3)$: $4+1+2+2=9$ pairs. Each move of an item over a larger one repairs exactly one inversion, and no other step changes the array, so the number of moves equals the number of inversions. That is why insertion sort is fast on almost sorted arrays (@thm-selection-insertion-sort).

:::
