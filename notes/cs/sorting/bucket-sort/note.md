---
title: "Bucket Sort"
sources: [clrs3e-8.4]
requires: [cs/sorting/counting-sort]
status: draft
---

<!-- Added 2026-12-09 after CLRS 3e, Section 8.4, in our own words; proofs written out in steps. -->

Counting sort (@def-counting-sort) is fast because the keys lie in a small integer range. Bucket sort is fast for a different reason: the input is assumed to come from a random process that spreads the numbers uniformly and independently over $[0,1)$, so no part of the interval receives many of them.

::: {#def-bucket-sort .definition name="Bucket sort"}

*Bucket sort* of $n$ numbers $a_1,\dots,a_n\in[0,1)$ uses $n$ buckets, the bucket $B_i$ collecting the numbers in $\bigl[\tfrac in,\tfrac{i+1}n\bigr)$, $i=0,\dots,n-1$:

1. Put each $a_j$ into the bucket $B_{\lfloor na_j\rfloor}$.
2. Sort every bucket with insertion sort (@def-insertion-sort).
3. List the buckets in the order $B_0,B_1,\dots,B_{n-1}$, each from first to last.

:::

```{=latex}
\begin{algorithm}
\caption{Bucket sort}
\begin{algorithmic}
\INPUT Numbers $a_1,\dots,a_n\in[0,1)$
\OUTPUT The numbers in nondecreasing order
\STATE let $B_0,\dots,B_{n-1}$ be empty lists
\FOR{$j=1$ to $n$}
    \STATE append $a_j$ to $B_{\lfloor na_j\rfloor}$
\ENDFOR
\FOR{$i=0$ to $n-1$}
    \STATE sort $B_i$ by insertion sort
\ENDFOR
\RETURN $B_0,B_1,\dots,B_{n-1}$ joined in this order
\end{algorithmic}
\end{algorithm}
```

::: {#fig-bucket-sort-1 .animation}
Bucket sort of the ten numbers of @exm-bucket-sort-ten: distribute, sort each bucket, join.
:::

The buckets are linked lists, so step 1 takes $O(n)$ time in the worst case, as does the final concatenation; a run on ten numbers is worked in @exm-bucket-sort-ten.

::: {#prp-bucket-sort-correct .proposition name="Bucket sort sorts"}

The output of @def-bucket-sort is the input in nondecreasing order.

:::

::: {.proof}

1. Take two numbers $a_i\le a_j$. Because $x\mapsto\lfloor nx\rfloor$ is nondecreasing, $\lfloor na_i\rfloor\le\lfloor na_j\rfloor$: $a_i$ lies in the same bucket as $a_j$ or in an earlier one.

2. If the buckets are the same, step 2 puts $a_i$ before $a_j$. If $a_i$'s bucket is earlier, step 3 does.

:::

## Expected running time

Let $n_i$ be the number of numbers that land in $B_i$. Insertion sort takes quadratic time in the bucket size, so for some constant $c$ the total time is at most
$$T(n)\le c\,n+c\sum_{i=0}^{n-1}n_i^{2}.$$

::: {#thm-bucket-sort-expected .theorem name="Bucket sort is linear in expectation"}

If the $a_j$ are independent and uniform on $[0,1)$, then $\mathbb E[n_i^2]=2-\tfrac1n$ for every bucket $i$, and bucket sort runs in $\Theta(n)$ expected time.

:::

::: {.proof}

1. Let $X_{ij}$ be the indicator variable (@def-indicator-variable) that $a_j$ falls in $B_i$. Each bucket has width $\tfrac1n$, so $\Pr[X_{ij}=1]=\tfrac1n$ and $n_i=\sum_{j=1}^nX_{ij}$.

2. Expand the square and split the diagonal from the off-diagonal terms:
$$n_i^2=\sum_{j=1}^nX_{ij}^2+\sum_{j\ne k}X_{ij}X_{ik}.$$

3. An indicator variable satisfies $X_{ij}^2=X_{ij}$, so $\mathbb E[X_{ij}^2]=\tfrac1n$.

4. For $j\ne k$ the variables $X_{ij}$ and $X_{ik}$ depend on different, independent numbers, so by @thm-expectation-of-product $\mathbb E[X_{ij}X_{ik}]=\mathbb E[X_{ij}]\,\mathbb E[X_{ik}]=\tfrac1{n^2}$.

5. By linearity of expectation (@thm-linearity-of-expectation), with $n$ diagonal terms and $n(n-1)$ ordered pairs $j\ne k$,
$$\mathbb E[n_i^2]=n\cdot\frac1n+n(n-1)\cdot\frac1{n^2}=1+\frac{n-1}n=2-\frac1n.$$

6. Taking expectations of the bound on $T(n)$ and using step 5,
$$\mathbb E[T(n)]\le cn+c\sum_{i=0}^{n-1}\Bigl(2-\frac1n\Bigr)=cn+c(2n-1)=O(n).$$
Reading the input already costs $n$, so the expected time is $\Theta(n)$.

:::

Uniformity is used only through $\sum_i\mathbb E[n_i^2]=O(n)$. Any input distribution for which the sum of the squared bucket sizes is linear in $n$ also gives linear expected time.
