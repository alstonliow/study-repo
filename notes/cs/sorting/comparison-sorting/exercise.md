::: {.problem #prob-mit6006s20-2-q2 origin="external" source="mit6006s20-2-q2"}
**Sorting Sorts**

For each of the following scenarios, choose a sorting algorithm (from either selection sort, insertion sort, or merge sort) that best applies, and justify your choice. **Don't forget this! Your justification will be worth more points than your choice.** Each sort may be used more than once. If you find that multiple sorts could be appropriate for a scenario, identify their pros and cons, and choose the one that best suits the application. State and justify any assumptions you make. "Best" should be evaluated by asymptotic running time.

(a) Suppose you are given a data structure `D` maintaining an extrinsic order on $n$ items, supporting two standard sequence operations: `D.get_at(i)` in worst-case $\Theta(1)$ time and `D.set_at(i, x)` in worst-case $\Theta(n\log n)$ time. Choose an algorithm to best sort the items in `D` **in-place**.

(b) Suppose you have a static array $A$ containing pointers to $n$ comparable objects, pairs of which take $\Theta(\log n)$ time to compare. Choose an algorithm to best sort the pointers in $A$ so that the pointed-to objects appear in non-decreasing order.

(c) Suppose you have a **sorted array** $A$ containing $n$ integers, each of which fits into a single machine word. Now suppose someone performs some $\log\log n$ swaps between pairs of adjacent items in $A$ so that $A$ is no longer sorted. Choose an algorithm to best re-sort the integers in $A$.
:::

::: {.problem #prob-clrs3e-8-q7 origin="external" source="clrs3e-8-q7"}
**The 0-1 sorting lemma and columnsort**

A *compare-exchange* operation on two array elements $A[i]$ and $A[j]$, where $i<j$, has the form

```
COMPARE-EXCHANGE(A, i, j)
1  if A[i] > A[j]
2      exchange A[i] with A[j]
```

After the compare-exchange operation, we know that $A[i]\le A[j]$.

An *oblivious compare-exchange algorithm* operates solely by a sequence of prespecified compare-exchange operations. The indices of the positions compared in the sequence must be determined in advance, and although they can depend on the number of elements being sorted, they cannot depend on the values being sorted, nor can they depend on the result of any prior compare-exchange operation. For example, here is insertion sort expressed as an oblivious compare-exchange algorithm:

```
INSERTION-SORT(A)
1  for j = 2 to A.length
2      for i = j - 1 downto 1
3          COMPARE-EXCHANGE(A, i, i + 1)
```

The *0-1 sorting lemma* provides a powerful way to prove that an oblivious compare-exchange algorithm produces a sorted result. It states that if an oblivious compare-exchange algorithm correctly sorts all input sequences consisting of only 0s and 1s, then it correctly sorts all inputs containing arbitrary values.

You will prove the 0-1 sorting lemma by proving its contrapositive: if an oblivious compare-exchange algorithm fails to sort an input containing arbitrary values, then it fails to sort some 0-1 input. Assume that an oblivious compare-exchange algorithm $X$ fails to correctly sort the array $A[1..n]$. Let $A[p]$ be the smallest value in $A$ that algorithm $X$ puts into the wrong location, and let $A[q]$ be the value that algorithm $X$ moves to the location into which $A[p]$ should have gone. Define an array $B[1..n]$ of 0s and 1s as follows:
$$B[i]=\begin{cases}0&\text{if }A[i]\le A[p]\,,\\1&\text{if }A[i]>A[p]\,.\end{cases}$$

**a.** Argue that $A[q]>A[p]$, so that $B[p]=0$ and $B[q]=1$.

**b.** To complete the proof of the 0-1 sorting lemma, prove that algorithm $X$ fails to sort array $B$ correctly.

Now you will use the 0-1 sorting lemma to prove that a particular sorting algorithm works correctly. The algorithm, *columnsort*, works on a rectangular array of $n$ elements. The array has $r$ rows and $s$ columns (so that $n=rs$), subject to three restrictions:

- $r$ must be even,
- $s$ must be a divisor of $r$, and
- $r\ge2s^2$.

When columnsort completes, the array is sorted in *column-major order*: reading down the columns, from left to right, the elements monotonically increase.

Columnsort operates in eight steps, regardless of the value of $n$. The odd steps are all the same: sort each column individually. Each even step is a fixed permutation. Here are the steps:

1. Sort each column.
2. Transpose the array, but reshape it back to $r$ rows and $s$ columns. In other words, turn the leftmost column into the top $r/s$ rows, in order; turn the next column into the next $r/s$ rows, in order; and so on.
3. Sort each column.
4. Perform the inverse of the permutation performed in step 2.
5. Sort each column.
6. Shift the top half of each column into the bottom half of the same column, and shift the bottom half of each column into the top half of the next column to the right. Leave the top half of the leftmost column empty. Shift the bottom half of the last column into the top half of a new rightmost column, and leave the bottom half of this new column empty.
7. Sort each column.
8. Perform the inverse of the permutation performed in step 6.

Figure 8.5 shows an example of the steps of columnsort with $r=6$ and $s=3$. (Even though this example violates the requirement that $r\ge2s^2$, it happens to work.)

**c.** Argue that we can treat columnsort as an oblivious compare-exchange algorithm, even if we do not know what sorting method the odd steps use.

Although it might seem hard to believe that columnsort actually sorts, you will use the 0-1 sorting lemma to prove that it does. The 0-1 sorting lemma applies because we can treat columnsort as an oblivious compare-exchange algorithm. A couple of definitions will help you apply the 0-1 sorting lemma. We say that an area of an array is *clean* if we know that it contains either all 0s or all 1s. Otherwise, the area might contain mixed 0s and 1s, and it is *dirty*. From here on, assume that the input array contains only 0s and 1s, and that we can treat it as an array with $r$ rows and $s$ columns.

**d.** Prove that after steps 1--3, the array consists of some clean rows of 0s at the top, some clean rows of 1s at the bottom, and at most $s$ dirty rows between them.

**e.** Prove that after step 4, the array, read in column-major order, starts with a clean area of 0s, ends with a clean area of 1s, and has a dirty area of at most $s^2$ elements in the middle.

**f.** Prove that steps 5--8 produce a fully sorted 0-1 output. Conclude that columnsort correctly sorts all inputs containing arbitrary values.

**g.** Now suppose that $s$ does not divide $r$. Prove that after steps 1--3, the array consists of some clean rows of 0s at the top, some clean rows of 1s at the bottom, and at most $2s-1$ dirty rows between them. How large must $r$ be, compared with $s$, for columnsort to correctly sort when $s$ does not divide $r$?

**h.** Suggest a simple change to step 1 that allows us to maintain the requirement that $r\ge2s^2$ even when $s$ does not divide $r$, and prove that with your change, columnsort correctly sorts.
:::
