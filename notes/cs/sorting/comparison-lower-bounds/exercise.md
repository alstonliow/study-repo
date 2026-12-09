::: {.problem #prob-clrs3e-8-q1 origin="external" source="clrs3e-8-q1"}
**Probabilistic lower bounds on comparison sorting**

In this problem, we prove a probabilistic $\Omega(n\lg n)$ lower bound on the running time of any deterministic or randomized comparison sort on $n$ distinct input elements. We begin by examining a deterministic comparison sort $A$ with decision tree $T_A$. We assume that every permutation of $A$'s inputs is equally likely.

**a.** Suppose that each leaf of $T_A$ is labeled with the probability that it is reached given a random input. Prove that exactly $n!$ leaves are labeled $1/n!$ and that the rest are labeled $0$.

**b.** Let $D(T)$ denote the external path length of a decision tree $T$; that is, $D(T)$ is the sum of the depths of all the leaves of $T$. Let $T$ be a decision tree with $k>1$ leaves, and let $LT$ and $RT$ be the left and right subtrees of $T$. Show that $D(T)=D(LT)+D(RT)+k$.

**c.** Let $d(k)$ be the minimum value of $D(T)$ over all decision trees $T$ with $k>1$ leaves. Show that $d(k)=\min_{1\le i\le k-1}\{d(i)+d(k-i)+k\}$. (*Hint:* Consider a decision tree $T$ with $k$ leaves that achieves the minimum. Let $i_0$ be the number of leaves in $LT$ and $k-i_0$ the number of leaves in $RT$.)

**d.** Prove that for a given value of $k>1$ and $i$ in the range $1\le i\le k-1$, the function $i\lg i+(k-i)\lg(k-i)$ is minimized at $i=k/2$. Conclude that $d(k)=\Omega(k\lg k)$.

**e.** Prove that $D(T_A)=\Omega(n!\lg(n!))$, and conclude that the average-case time to sort $n$ elements is $\Omega(n\lg n)$.

Now, consider a randomized comparison sort $B$. We can extend the decision-tree model to handle randomization by incorporating two kinds of nodes: ordinary comparison nodes and "randomization" nodes. A randomization node models a random choice of the form RANDOM$(1,r)$ made by algorithm $B$; the node has $r$ children, each of which is equally likely to be chosen during an execution of the algorithm.

**f.** Show that for any randomized comparison sort $B$, there exists a deterministic comparison sort $A$ whose expected number of comparisons is no more than those made by $B$.
:::

::: {.problem #prob-clrs3e-8-q4 origin="external" source="clrs3e-8-q4"}
**Water jugs**

Suppose that you are given $n$ red and $n$ blue water jugs, all of different shapes and sizes. All red jugs hold different amounts of water, as do the blue ones. Moreover, for every red jug, there is a blue jug that holds the same amount of water, and vice versa.

Your task is to find a grouping of the jugs into pairs of red and blue jugs that hold the same amount of water. To do so, you may perform the following operation: pick a pair of jugs in which one is red and one is blue, fill the red jug with water, and then pour the water into the blue jug. This operation will tell you whether the red or the blue jug can hold more water, or that they have the same volume. Assume that such a comparison takes one time unit. Your goal is to find an algorithm that makes a minimum number of comparisons to determine the grouping. Remember that you may not directly compare two red jugs or two blue jugs.

**a.** Describe a deterministic algorithm that uses $\Theta(n^2)$ comparisons to group the jugs into pairs.

**b.** Prove a lower bound of $\Omega(n\lg n)$ for the number of comparisons that an algorithm solving this problem must make.

**c.** Give a randomized algorithm whose expected number of comparisons is $O(n\lg n)$, and prove that this bound is correct. What is the worst-case number of comparisons for your algorithm?
:::

::: {.problem #prob-clrs3e-8-q5 origin="external" source="clrs3e-8-q5"}
**Average sorting**

Suppose that, instead of sorting an array, we just require that the elements increase on average. More precisely, we call an $n$-element array $A$ *$k$-sorted* if, for all $i=1,2,\dots,n-k$, the following holds:
$$\frac{\sum_{j=i}^{i+k-1}A[j]}k\le\frac{\sum_{j=i+1}^{i+k}A[j]}k\,.$$

**a.** What does it mean for an array to be $1$-sorted?

**b.** Give a permutation of the numbers $1,2,\dots,10$ that is $2$-sorted, but not sorted.

**c.** Prove that an $n$-element array is $k$-sorted if and only if $A[i]\le A[i+k]$ for all $i=1,2,\dots,n-k$.

**d.** Give an algorithm that $k$-sorts an $n$-element array in $O(n\lg(n/k))$ time.

We can also show a lower bound on the time to produce a $k$-sorted array, when $k$ is a constant.

**e.** Show that we can sort a $k$-sorted array of length $n$ in $O(n\lg k)$ time. (*Hint:* Use the solution to Exercise 6.5-9.)

**f.** Show that when $k$ is a constant, $k$-sorting an $n$-element array requires $\Omega(n\lg n)$ time. (*Hint:* Use the solution to the previous part along with the lower bound on comparison sorts.)
:::

::: {.problem #prob-clrs3e-8-q6 origin="external" source="clrs3e-8-q6"}
**Lower bound on merging sorted lists**

The problem of merging two sorted lists arises frequently. We have seen a procedure for it as the subroutine MERGE in Section 2.3.1. In this problem, we will prove a lower bound of $2n-1$ on the worst-case number of comparisons required to merge two sorted lists, each containing $n$ items.

First we will show a lower bound of $2n-o(n)$ comparisons by using a decision tree.

**a.** Given $2n$ numbers, compute the number of possible ways to divide them into two sorted lists, each with $n$ numbers.

**b.** Using a decision tree and your answer to part (a), show that any algorithm that correctly merges two sorted lists must perform at least $2n-o(n)$ comparisons.

Now we will show a slightly tighter $2n-1$ bound.

**c.** Show that if two elements are consecutive in the sorted order and from different lists, then they must be compared.

**d.** Use your answer to the previous part to show a lower bound of $2n-1$ comparisons for merging two sorted lists.
:::
