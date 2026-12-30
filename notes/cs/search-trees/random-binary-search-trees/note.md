---
title: "Randomly Built Binary Search Trees"
sources: [clrs3e-12.4]
requires: [cs/search-trees/binary-search-trees]
aliases: [cs/data-structures/random-binary-search-trees]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-09 after CLRS 3e, Section 12.4, in our own words; proofs written out in steps. -->

Every operation on a binary search tree (@def-binary-search-tree) takes $O(h)$ time, but $h$ ranges from $\lfloor\lg n\rfloor$ to $n-1$: inserting keys in increasing order builds a chain. As with quicksort (@def-quicksort), the typical case is much closer to the best case than to the worst. With insertions and deletions mixed, little is known, so we analyse trees built by insertions alone.

::: {#def-randomly-built-bst .definition name="Randomly built binary search tree"}

A *randomly built binary search tree* on $n$ distinct keys is the tree obtained by inserting the keys one at a time into an initially empty tree, in an order that is uniformly random among the $n!$ permutations.

:::

This is not the same as choosing uniformly among all binary search trees on the $n$ keys: a balanced shape arises from more insertion orders than a chain does (@exm-random-bst-three).

::: {#thm-random-bst-height .theorem name="Expected height of a random tree"}

The expected height of a randomly built binary search tree on $n$ distinct keys is $O(\lg n)$. More precisely, with $X_n$ the height,
$$2^{\mathbb E[X_n]}\le\frac14\binom{n+3}3=\frac{n^3+6n^2+11n+6}{24}.$$

:::

::: {.proof}

1. *Set-up.* Let $X_n$ be the height and $Y_n=2^{X_n}$ the *exponential height*; put $Y_0=0$ and note $Y_1=1$. Let $R_n$ be the rank of the key inserted first, which becomes the root. It is uniform on $\{1,\dots,n\}$.

2. *Recursion.* Let $n\ge2$. If $R_n=i$, the left subtree is a randomly built tree on the $i-1$ smaller keys and the right subtree one on the $n-i$ larger keys. The height of a tree is $1$ plus the larger subtree height, so the exponential height is twice the larger one:
$$Y_n=2\max(Y_{i-1},Y_{n-i}).$$

3. Let $Z_{n,i}$ be the indicator variable of $R_n=i$. For $n\ge2$, $\mathbb E[Z_{n,i}]=\tfrac1n$ and $Y_n=\sum_{i=1}^nZ_{n,i}\cdot2\max(Y_{i-1},Y_{n-i})$.

4. *Independence.* Among the insertion orders that start with key $i$, the $i-1$ smaller keys appear in each of their $(i-1)!$ relative orders equally often. So, given $R_n=i$, the left subtree is a random tree on $i-1$ keys. Let $Y_{i-1}$ denote the exponential height of such a tree. Its law does not depend on which key came first, so $Z_{n,i}$ is independent of $Y_{i-1}$. The same holds on the right with $Y_{n-i}$.

5. *Recurrence.* For $n\ge2$, by linearity of expectation (@thm-linearity-of-expectation), independence (@thm-expectation-of-product), and $\max(a,b)\le a+b$ for $a,b\ge0$,
$$\mathbb E[Y_n]=\sum_{i=1}^n\frac1n\cdot2\,\mathbb E[\max(Y_{i-1},Y_{n-i})]\le\frac2n\sum_{i=1}^n\bigl(\mathbb E[Y_{i-1}]+\mathbb E[Y_{n-i}]\bigr).$$
Each of $\mathbb E[Y_0],\dots,\mathbb E[Y_{n-1}]$ occurs once in each of the two parts, so
$$\mathbb E[Y_n]\le\frac4n\sum_{i=0}^{n-1}\mathbb E[Y_i].$$

6. *Solving it.* Claim: $\mathbb E[Y_n]\le\tfrac14\binom{n+3}3$ for all $n\ge0$. The bases hold: $0=\mathbb E[Y_0]\le\tfrac14\binom33=\tfrac14$ and $1=\mathbb E[Y_1]\le\tfrac14\binom43=1$. For $n\ge2$ use induction and the identity $\sum_{i=0}^{n-1}\binom{i+3}3=\binom{n+3}4$ (repeated use of Pascal's rule $\binom{i+4}4-\binom{i+3}4=\binom{i+3}3$):
$$\mathbb E[Y_n]\le\frac4n\sum_{i=0}^{n-1}\frac14\binom{i+3}3=\frac1n\binom{n+3}4=\frac1n\cdot\frac{(n+3)!}{4!\,(n-1)!}=\frac14\cdot\frac{(n+3)!}{3!\,n!}=\frac14\binom{n+3}3.$$

7. *Back to the height.* The function $x\mapsto2^x$ is convex, so Jensen's inequality (@thm-jensen-inequality) gives
$$2^{\mathbb E[X_n]}\le\mathbb E\bigl[2^{X_n}\bigr]=\mathbb E[Y_n]\le\frac14\cdot\frac{(n+3)(n+2)(n+1)}6=\frac{n^3+6n^2+11n+6}{24}.$$

8. Taking logarithms, $\mathbb E[X_n]\le\lg\frac{n^3+6n^2+11n+6}{24}=3\lg n+O(1)=O(\lg n)$.

:::

The exponential height is used because the height of a tree is $1+\max$ of two heights, which has no clean expectation, while twice a maximum becomes a sum after the bound $\max(a,b)\le a+b$ and so gives a solvable recurrence. A count for three keys, where the recurrence is slightly loose, is worked in @exm-random-bst-three.
