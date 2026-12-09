::: {.problem #prob-clrs3e-2-q2 origin="external" source="clrs3e-2-q2"}
**Correctness of bubblesort**

Bubblesort is a popular, but inefficient, sorting algorithm. It works by repeatedly swapping adjacent elements that are out of order.

```
BUBBLESORT(A)
1  for i = 1 to A.length - 1
2      for j = A.length downto i + 1
3          if A[j] < A[j - 1]
4              exchange A[j] with A[j - 1]
```

**a.** Let $A'$ denote the output of BUBBLESORT$(A)$. To prove that BUBBLESORT is correct, we need to prove that it terminates and that
$$A'[1]\le A'[2]\le\cdots\le A'[n]\,,\tag{2.3}$$
where $n=A.length$. In order to show that BUBBLESORT actually sorts, what else do we need to prove?

The next two parts will prove inequality (2.3).

**b.** State precisely a loop invariant for the **for** loop in lines 2--4, and prove that this loop invariant holds. Your proof should use the structure of the loop invariant proof presented in this chapter.

**c.** Using the termination condition of the loop invariant proved in part (b), state a loop invariant for the **for** loop in lines 1--4 that will allow you to prove inequality (2.3). Your proof should use the structure of the loop invariant proof presented in this chapter.

**d.** What is the worst-case running time of bubblesort? How does it compare to the running time of insertion sort?
:::

::: {.problem #prob-clrs3e-2-q4 origin="external" source="clrs3e-2-q4"}
**Inversions**

Let $A[1..n]$ be an array of $n$ distinct numbers. If $i<j$ and $A[i]>A[j]$, then the pair $(i,j)$ is called an *inversion* of $A$.

**a.** List the five inversions of the array $\langle 2,3,8,6,1\rangle$.

**b.** What array with elements from the set $\{1,2,\dots,n\}$ has the most inversions? How many does it have?

**c.** What is the relationship between the running time of insertion sort and the number of inversions in the input array? Justify your answer.

**d.** Give an algorithm that determines the number of inversions in any permutation on $n$ elements in $\Theta(n\lg n)$ worst-case time. (*Hint:* Modify merge sort.)
:::
