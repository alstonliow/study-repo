::: {.problem #prob-mit6046s15-4-q2 origin="external" source="mit6046s15-4-q2"}
**Quicksort Analysis**

In this problem, we will analyze the time complexity of QUICKSORT in terms of error probabilities, rather than in terms of expectation. Suppose the array to be sorted is $A[1..n]$, and write $x_i$ for the element that starts in array location $A[i]$ (before QUICKSORT is called). Assume that all the $x_i$ values are distinct.

In solving this problem, it will be useful to recall a claim from lecture. Here it is, slightly restated:

*Claim:* Let $c>1$ be a real constant, and let $\alpha$ be a positive integer. Then, with probability at least $1-\frac1{n^\alpha}$, $3(\alpha+c)\lg n$ tosses of a fair coin produce at least $c\lg n$ heads.

Note: High probability bounds, and this Claim, will be covered in Tuesday's lecture.

(a) Consider a particular element $x_i$. Consider a recursive call of QUICKSORT on subarray $A[p..p+m-1]$ of size $m\ge2$ which includes element $x_i$. Prove that, with probability at least $\frac12$, either this call to QUICKSORT chooses $x_i$ as the pivot element, or the next recursive call to QUICKSORT containing $x_i$ involves a subarray of size at most $\frac34m$.

(b) Consider a particular element $x_i$. Prove that, with probability at least $1-\frac1{n^2}$, the total number of times the algorithm compares $x_i$ with pivots is at most $d\lg n$, for a particular constant $d$. Give a value for $d$ explicitly.

(c) Now consider all of the elements $x_1,x_2,\dots,x_n$. Apply your result from part (b) to prove that, with probability at least $1-\frac1n$, the total number of comparisons made by QUICKSORT on the given array input is at most $d'n\lg n$, for a particular constant $d'$. Give a value for $d'$ explicitly. *Hint:* The Union Bound may be useful for your analysis.

(d) Generalize your results above to obtain a bound on the number of comparisons made by QUICKSORT that holds with probability $1-\frac1{n^\alpha}$, for any positive integer $\alpha$, rather than just probability $1-\frac1n$ (i.e., $\alpha=1$).
:::

::: {.problem #prob-clrs3e-7-1-q3 origin="external" source="clrs3e-7.1-q3"}
Give a brief argument that the running time of PARTITION on a subarray of size $n$ is $\Theta(n)$.
:::

::: {.problem #prob-clrs3e-7-2-q5 origin="external" source="clrs3e-7.2-q5"}
Suppose that the splits at every level of quicksort are in the proportion $1-\alpha$ to $\alpha$, where $0<\alpha\le1/2$ is a constant. Show that the minimum depth of a leaf in the recursion tree is approximately $-\lg n/\lg\alpha$ and the maximum depth is approximately $-\lg n/\lg(1-\alpha)$. (Don't worry about integer round-off.)
:::

::: {.problem #prob-clrs3e-7-4-q4 origin="external" source="clrs3e-7.4-q4"}
Show that RANDOMIZED-QUICKSORT's expected running time is $\Omega(n\lg n)$.
:::

::: {.problem #prob-clrs3e-7-q1 origin="external" source="clrs3e-7-q1"}
**Hoare partition correctness**

The version of PARTITION given in this chapter is not the original partitioning algorithm. Here is the original partition algorithm, which is due to C. A. R. Hoare:

```
HOARE-PARTITION(A, p, r)
 1  x = A[p]
 2  i = p - 1
 3  j = r + 1
 4  while TRUE
 5      repeat
 6          j = j - 1
 7      until A[j] <= x
 8      repeat
 9          i = i + 1
10      until A[i] >= x
11      if i < j
12          exchange A[i] with A[j]
13      else return j
```

**a.** Demonstrate the operation of HOARE-PARTITION on the array $A=\langle13,19,9,5,12,8,7,4,11,2,6,21\rangle$, showing the values of the array and auxiliary values after each iteration of the **while** loop in lines 4--13.

The next three questions ask you to give a careful argument that the procedure HOARE-PARTITION is correct. Assuming that the subarray $A[p..r]$ contains at least two elements, prove the following:

**b.** The indices $i$ and $j$ are such that we never access an element of $A$ outside the subarray $A[p..r]$.

**c.** When HOARE-PARTITION terminates, it returns a value $j$ such that $p\le j<r$.

**d.** Every element of $A[p..j]$ is less than or equal to every element of $A[j+1..r]$ when HOARE-PARTITION terminates.

The PARTITION procedure in Section 7.1 separates the pivot value (originally in $A[r]$) from the two partitions it forms. The HOARE-PARTITION procedure, on the other hand, always places the pivot value (originally in $A[p]$) into one of the two partitions $A[p..j]$ and $A[j+1..r]$. Since $p\le j<r$, this split is always nontrivial.

**e.** Rewrite the QUICKSORT procedure to use HOARE-PARTITION.
:::

::: {.problem #prob-clrs3e-7-q2 origin="external" source="clrs3e-7-q2"}
**Quicksort with equal element values**

The analysis of the expected running time of randomized quicksort in Section 7.4.2 assumes that all element values are distinct. In this problem, we examine what happens when they are not.

**a.** Suppose that all element values are equal. What would be randomized quicksort's running time in this case?

**b.** The PARTITION procedure returns an index $q$ such that each element of $A[p..q-1]$ is less than or equal to $A[q]$ and each element of $A[q+1..r]$ is greater than $A[q]$. Modify the PARTITION procedure to produce a procedure PARTITION$'(A,p,r)$, which permutes the elements of $A[p..r]$ and returns two indices $q$ and $t$, where $p\le q\le t\le r$, such that

- all elements of $A[q..t]$ are equal,
- each element of $A[p..q-1]$ is less than $A[q]$, and
- each element of $A[t+1..r]$ is greater than $A[q]$.

Like PARTITION, your PARTITION$'$ procedure should take $\Theta(r-p)$ time.

**c.** Modify the RANDOMIZED-PARTITION procedure to call PARTITION$'$, and name the new procedure RANDOMIZED-PARTITION$'$. Then modify the QUICKSORT procedure to produce a procedure QUICKSORT$'(A,p,r)$ that calls RANDOMIZED-PARTITION$'$ and recurses only on partitions of elements not known to be equal to each other.

**d.** Using QUICKSORT$'$, how would you adjust the analysis in Section 7.4.2 to avoid the assumption that all elements are distinct?
:::

::: {.problem #prob-clrs3e-7-q3 origin="external" source="clrs3e-7-q3"}
**Alternative quicksort analysis**

An alternative analysis of the running time of randomized quicksort focuses on the expected running time of each individual recursive call to RANDOMIZED-QUICKSORT, rather than on the number of comparisons performed.

**a.** Argue that, given an array of size $n$, the probability that any particular element is chosen as the pivot is $1/n$. Use this to define indicator random variables $X_i=\mathrm I\{i\text{th smallest element is chosen as the pivot}\}$. What is $\mathrm E[X_i]$?

**b.** Let $T(n)$ be a random variable denoting the running time of quicksort on an array of size $n$. Argue that
$$\mathrm E[T(n)]=\mathrm E\left[\sum_{q=1}^{n}X_q\bigl(T(q-1)+T(n-q)+\Theta(n)\bigr)\right].\tag{7.5}$$

**c.** Show that we can rewrite equation (7.5) as
$$\mathrm E[T(n)]=\frac2n\sum_{q=2}^{n-1}\mathrm E[T(q)]+\Theta(n)\,.\tag{7.6}$$

**d.** Show that
$$\sum_{k=2}^{n-1}k\lg k\le\frac12n^2\lg n-\frac18n^2\,.\tag{7.7}$$
(*Hint:* Split the summation into two parts, one for $k=2,3,\dots,\lceil n/2\rceil-1$ and one for $k=\lceil n/2\rceil,\dots,n-1$.)

**e.** Using the bound from equation (7.7), show that the recurrence in equation (7.6) has the solution $\mathrm E[T(n)]=\Theta(n\lg n)$. (*Hint:* Show, by substitution, that $\mathrm E[T(n)]\le an\lg n$ for sufficiently large $n$ and for some positive constant $a$.)
:::

::: {.problem #prob-clrs3e-7-q4 origin="external" source="clrs3e-7-q4"}
**Stack depth for quicksort**

The QUICKSORT algorithm of Section 7.1 contains two recursive calls to itself. After QUICKSORT calls PARTITION, it recursively sorts the left subarray and then it recursively sorts the right subarray. The second recursive call in QUICKSORT is not really necessary; we can avoid it by using an iterative control structure. This technique, called *tail recursion*, is provided automatically by good compilers. Consider the following version of quicksort, which simulates tail recursion:

```
TAIL-RECURSIVE-QUICKSORT(A, p, r)
1  while p < r
2      // Partition and sort left subarray.
3      q = PARTITION(A, p, r)
4      TAIL-RECURSIVE-QUICKSORT(A, p, q - 1)
5      p = q + 1
```

**a.** Argue that TAIL-RECURSIVE-QUICKSORT$(A,1,A.length)$ correctly sorts the array $A$.

Compilers usually execute recursive procedures by using a *stack* that contains pertinent information, including the parameter values, for each recursive call. The information for the most recent call is at the top of the stack, and the information for the initial call is at the bottom. Upon calling a procedure, its information is *pushed* onto the stack; when it terminates, its information is *popped*. Since we assume that array parameters are represented by pointers, the information for each procedure call on the stack requires $O(1)$ stack space. The *stack depth* is the maximum amount of stack space used at any time during a computation.

**b.** Describe a scenario in which TAIL-RECURSIVE-QUICKSORT's stack depth is $\Theta(n)$ on an $n$-element input array.

**c.** Modify the code for TAIL-RECURSIVE-QUICKSORT so that the worst-case stack depth is $\Theta(\lg n)$. Maintain the $O(n\lg n)$ expected running time of the algorithm.
:::

::: {.problem #prob-clrs3e-7-q5 origin="external" source="clrs3e-7-q5"}
**Median-of-3 partition**

One way to improve the RANDOMIZED-QUICKSORT procedure is to partition around a pivot that is chosen more carefully than by picking a random element from the subarray. One common approach is the *median-of-3* method: choose the pivot as the median (middle element) of a set of 3 elements randomly selected from the subarray. (See Exercise 7.4-6.) For this problem, let us assume that the elements in the input array $A[1..n]$ are distinct and that $n\ge3$. We denote the sorted output array by $A'[1..n]$. Using the median-of-3 method to choose the pivot element $x$, define $p_i=\Pr\{x=A'[i]\}$.

**a.** Give an exact formula for $p_i$ as a function of $n$ and $i$ for $i=2,3,\dots,n-1$. (Note that $p_1=p_n=0$.)

**b.** By what amount have we increased the likelihood of choosing the pivot as $x=A'[\lfloor(n+1)/2\rfloor]$, the median of $A[1..n]$, compared with the ordinary implementation? Assume that $n\to\infty$, and give the limiting ratio of these probabilities.

**c.** If we define a "good" split to mean choosing the pivot as $x=A'[i]$, where $n/3\le i\le2n/3$, by what amount have we increased the likelihood of getting a good split compared with the ordinary implementation? (*Hint:* Approximate the sum by an integral.)

**d.** Argue that in the $\Omega(n\lg n)$ running time of quicksort, the median-of-3 method affects only the constant factor.
:::

::: {.problem #prob-clrs3e-7-q6 origin="external" source="clrs3e-7-q6"}
**Fuzzy sorting of intervals**

Consider a sorting problem in which we do not know the numbers exactly. Instead, for each number, we know an interval on the real line to which it belongs. That is, we are given $n$ closed intervals of the form $[a_i,b_i]$, where $a_i\le b_i$. We wish to *fuzzy-sort* these intervals, i.e., to produce a permutation $\langle i_1,i_2,\dots,i_n\rangle$ of the intervals such that for $j=1,2,\dots,n$, there exist $c_j\in[a_{i_j},b_{i_j}]$ satisfying $c_1\le c_2\le\cdots\le c_n$.

**a.** Design a randomized algorithm for fuzzy-sorting $n$ intervals. Your algorithm should have the general structure of an algorithm that quicksorts the left endpoints (the $a_i$ values), but it should take advantage of overlapping intervals to improve the running time. (As the intervals overlap more and more, the problem of fuzzy-sorting the intervals becomes progressively easier. Your algorithm should take advantage of such overlapping, to the extent that it exists.)

**b.** Argue that your algorithm runs in expected time $\Theta(n\lg n)$ in general, but runs in expected time $\Theta(n)$ when all of the intervals overlap (i.e., when there exists a value $x$ such that $x\in[a_i,b_i]$ for all $i$). Your algorithm should not be checking for this case explicitly; rather, its performance should naturally improve as the amount of overlap increases.
:::

::: {.problem #prob-clrs3e-8-q4 origin="external" source="clrs3e-8-q4"}
**Water jugs**

Suppose that you are given $n$ red and $n$ blue water jugs, all of different shapes and sizes. All red jugs hold different amounts of water, as do the blue ones. Moreover, for every red jug, there is a blue jug that holds the same amount of water, and vice versa.

Your task is to find a grouping of the jugs into pairs of red and blue jugs that hold the same amount of water. To do so, you may perform the following operation: pick a pair of jugs in which one is red and one is blue, fill the red jug with water, and then pour the water into the blue jug. This operation will tell you whether the red or the blue jug can hold more water, or that they have the same volume. Assume that such a comparison takes one time unit. Your goal is to find an algorithm that makes a minimum number of comparisons to determine the grouping. Remember that you may not directly compare two red jugs or two blue jugs.

**a.** Describe a deterministic algorithm that uses $\Theta(n^2)$ comparisons to group the jugs into pairs.

**b.** Prove a lower bound of $\Omega(n\lg n)$ for the number of comparisons that an algorithm solving this problem must make.

**c.** Give a randomized algorithm whose expected number of comparisons is $O(n\lg n)$, and prove that this bound is correct. What is the worst-case number of comparisons for your algorithm?
:::
