---
title: "Generating Random Permutations"
sources: [clrs3e-5.3]
requires: [cs/algorithms/hiring-problem]
status: draft
---

<!-- Added 2026-12-09 after CLRS 3e, Section 5.3, in our own words; proofs written out in steps. -->

Randomized-hire-assistant (@prp-randomized-hire) and many other randomized algorithms begin by randomly permuting their input, so that no input order is better or worse than another. We need a procedure that produces every permutation with the same probability.

::: {#def-uniform-random-permutation .definition name="Uniform random permutation"}

A procedure that rearranges an array $A$ of $n$ distinct elements produces a *uniform random permutation* if each of the $n!$ arrangements of $A$ appears with probability exactly $\frac1{n!}$.

:::

It is not enough that each element lands in each position with probability $\frac1n$; that is weaker than uniformity (a cyclic shift by a random offset has this property but produces only $n$ of the $n!$ arrangements).

## Permuting by sorting

Give each element a random priority and sort the elements by priority. To make ties unlikely, draw each priority independently from $\{1,\dots,n^3\}$. There are $n(n-1)/2$ pairs, and a given pair is equal with probability $1/n^3$. So some two priorities are equal with probability below $\frac1{2n}$. Below we assume that all are distinct.

```{=latex}
\begin{algorithm}
\caption{Permute-by-sorting}
\begin{algorithmic}
\INPUT Array $A[1..n]$
\OUTPUT $A$ rearranged by random priorities
\FOR{$i=1$ to $n$}
    \STATE $P[i]\gets$ a random integer from $\{1,\dots,n^3\}$
\ENDFOR
\STATE sort $A$ with the keys $P$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-random-permutations-1 .animation}
Permute-by-sorting on six items with random priorities: the items are sorted by priority.
:::

The cost is dominated by the sort, $\Theta(n\lg n)$ for a comparison sort.

::: {#thm-permute-by-sorting .theorem name="Permuting by sorting is uniform"}

If the priorities are distinct, Permute-by-sorting produces a uniform random permutation.

:::

::: {.proof}

1. Fix a target arrangement, described by a permutation $\pi$ of $\{1,\dots,n\}$: the element $A[i]$ must receive the $\pi(i)$th smallest priority. Let $E_i$ be the event that $A[i]$ receives the $\pi(i)$th smallest priority. We show $\Pr[E_1\cap\dots\cap E_n]=\frac1{n!}$.

2. By the chain rule for conditional probability,
$$\Pr\Bigl[\bigcap_{i=1}^nE_i\Bigr]=\Pr[E_1]\cdot\Pr[E_2\mid E_1]\cdots\Pr[E_n\mid E_{n-1}\cap\dots\cap E_1].$$

3. $\Pr[E_1]=\frac1n$: the priorities are an exchangeable family of $n$ distinct values, so $A[1]$ is equally likely to have any rank.

4. Given $E_1,\dots,E_{i-1}$, the elements $A[1],\dots,A[i-1]$ have used up $i-1$ specified ranks, and $A[i]$ is equally likely to take any of the $n-(i-1)$ ranks that remain. So $\Pr[E_i\mid E_{i-1}\cap\dots\cap E_1]=\frac1{n-i+1}$.

5. Therefore
$$\Pr\Bigl[\bigcap_{i=1}^nE_i\Bigr]=\frac1n\cdot\frac1{n-1}\cdots\frac12\cdot\frac11=\frac1{n!},$$
for every $\pi$, which is uniformity.

:::

## Permuting in place

A better procedure needs no sort and no extra array. At step $i$, choose the element for position $i$ uniformly from the elements not yet fixed, positions $i,\dots,n$, and swap it into place. Position $i$ is never touched again.

```{=latex}
\begin{algorithm}
\caption{Randomize-in-place}
\begin{algorithmic}
\INPUT Array $A[1..n]$
\OUTPUT $A$ rearranged as a uniform random permutation
\FOR{$i=1$ to $n$}
    \STATE $j\gets$ a uniformly random integer from $\{i,\dots,n\}$
    \STATE swap $A[i]$ and $A[j]$
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

::: {#fig-random-permutations-2 .animation}
Randomize-in-place on six items: position $i$ swaps with a random later position, one position at a time.
:::

The running time is $O(n)$. To show correctness we count the possible prefixes. A *$k$-permutation* of the $n$ elements is a sequence of $k$ distinct elements; there are $n!/(n-k)!$ of them.

::: {#thm-randomize-in-place .theorem name="Randomize-in-place is uniform"}

Randomize-in-place produces a uniform random permutation.

:::

::: {.proof}

We use the loop invariant: just before iteration $i$, for each $(i-1)$-permutation $\sigma$ of the $n$ elements, the prefix $A[1..i-1]$ equals $\sigma$ with probability $\frac{(n-i+1)!}{n!}$.

1. *Initialization* ($i=1$). The prefix is empty and there is a single $0$-permutation, the empty sequence, which it equals with probability $\frac{n!}{n!}=1$.

2. *Maintenance.* Take an $i$-permutation $\langle x_1,\dots,x_i\rangle$. After iteration $i$ it is the prefix $A[1..i]$ exactly when two events occur: $E_1$, that the old prefix $A[1..i-1]$ was $\langle x_1,\dots,x_{i-1}\rangle$, and $E_2$, that iteration $i$ put $x_i$ at position $i$.

3. By the invariant, $\Pr[E_1]=\frac{(n-i+1)!}{n!}$. Given $E_1$, the element $x_i$ is one of the $n-i+1$ elements in positions $i,\dots,n$, and the algorithm picks each of them with probability $\frac1{n-i+1}$, so $\Pr[E_2\mid E_1]=\frac1{n-i+1}$.

4. Hence
$$\Pr[E_1\cap E_2]=\Pr[E_2\mid E_1]\Pr[E_1]=\frac1{n-i+1}\cdot\frac{(n-i+1)!}{n!}=\frac{(n-i)!}{n!},$$
which is the invariant for the next iteration, with $i+1$ in place of $i$.

5. *Termination* ($i=n+1$). Every $n$-permutation $\sigma$ is the array $A[1..n]$ with probability $\frac{(n-(n+1)+1)!}{n!}=\frac{0!}{n!}=\frac1{n!}$.

:::

A common mistake is to draw $j$ from all of $\{1,\dots,n\}$ at every step. This gives $n^n$ equally likely runs, and for $n\ge3$ they cannot be shared equally among $n!$ arrangements: $n-1$ divides $n!$ but has no factor in common with $n^n$. For $n=3$, the $27$ runs give $123$, $312$ and $321$ four times each, and $132$, $213$ and $231$ five times each.

A run of Randomize-in-place on three elements, where all six choice sequences give six different arrangements, is in @exm-randomize-in-place-three.
