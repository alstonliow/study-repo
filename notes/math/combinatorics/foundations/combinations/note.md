---
title: Unordered Selection without Replacement
sources: [fit1058-cn-8.8, cs70-10.4, cs97si-2]
requires: [math/combinatorics/foundations/selection, math/discrete/sets/power-set]
aliases: [math/discrete/counting/combinations]   # old ids (moved)
status: draft
---

<!-- Migrated from 1058note 08-counting-combinatorics.tex, §8.8. -->

How many ways are there to choose $r$ of $n$ objects if the order does not matter? This number is $\binom nr$, the number of $r$-subsets of an $n$-set (@sec-math-discrete-sets-power-set).

::: {#prp-binomial-formula .proposition name="Factorial formula"}
$$
\binom{n}{r} = \frac{n!}{(n-r)!\,r!} = \frac{(n)_r}{r!}.
$$
:::

The formula divides out the order: each $r$-subset corresponds to $r!$ ordered sequences (@sec-math-combinatorics-foundations-selection). This step is a general rule.

::: {#thm-division-rule .theorem name='Division rule ("Second Rule of Counting") (extra)'}
Let $A,B$ be finite and let $f:A\to B$ be *$m$-to-one*, i.e. every $b\in B$ has exactly $m$ preimages. Then
$$
|B| = \frac{|A|}{m}.
$$
:::

::: {.proof}
Each $a\in A$ has exactly one image, so the preimage sets $f^{-1}(b)$, $b\in B$, are pairwise disjoint with union $A$. By the sum rule (@sec-math-combinatorics-foundations-sum-and-product-rules),
$$
|A| = \sum_{b\in B}\left|f^{-1}(b)\right| = \sum_{b\in B} m = m\,|B|.
$$
:::

Every $b$ must have the *same* number $m$ of preimages. @sec-math-combinatorics-foundations-stars-and-bars shows a natural situation where this fails.

::: {#exm-poker-hands .example name="Poker hands"}
Let $A$ be the set of ordered $5$-card deals, $B$ the set of $5$-card hands, and let $f$ send a deal to its set of cards. Each hand arises from exactly $5!$ deals, so $f$ is $5!$-to-one and
$$
|B| = \frac{52\cdot51\cdot50\cdot49\cdot48}{5!} = \frac{52!}{47!\,5!} = 2\,598\,960.
$$
:::

::: {#prp-pascal-identity .proposition name="Pascal's identity, combinatorial proof"}
$$
\binom{n}{r} = \binom{n-1}{r-1} + \binom{n-1}{r}.
$$
:::

::: {.proof}
Fix element $x\in A$, $|A|=n$. Every $r$-subset of $A$ either contains $x$ (choose the remaining $r-1$ from $A\setminus\{x\}$: $\binom{n-1}{r-1}$ ways) or excludes $x$ (choose all $r$ from $A\setminus\{x\}$: $\binom{n-1}{r}$ ways) -- exhaustive, mutually exclusive cases.
:::

::: {#thm-binomial-theorem .theorem name="Binomial theorem"}
For all $n\in\mathbb{N}$ and all numbers $a,b$,
$$
(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{\,n-k}.
$$
:::

::: {.proof}
1. Write $(a+b)^n$ as the product of $n$ factors $f_1f_2\cdots f_n$, each equal to $a+b$.

2. Multiplying out, each term of the expansion picks either $a$ or $b$ from every factor. So there are $2^n$ terms, one for each sequence of choices.

3. A term equals $a^kb^{\,n-k}$ exactly when $a$ is picked from $k$ of the factors and $b$ from the other $n-k$. The term is fixed by the set of factors that give $a$.

4. There are $\binom nk$ such sets (@prp-binomial-formula). So $a^kb^{\,n-k}$ appears $\binom nk$ times, and adding up over $k=0,\dots,n$ gives the formula.
:::

::: {#cor-alternating-sum .corollary name="Alternating sum"}
For $n\ge1$,
$$
\sum_{k=0}^n(-1)^k\binom{n}{k}=0.
$$
:::

::: {.proof}
Let $|A|=n\ge1$ and fix $a\in A$. The map $X\mapsto X\triangle\{a\}$ (add $a$ if absent, remove it if present) is a bijection from the even-size subsets of $A$ to the odd-size ones. So there are equally many of each, i.e. $\sum_{k \text{ even}}\binom nk=\sum_{k \text{ odd}}\binom nk$, which is the claim.
:::

::: {.proof name="Second proof, from the binomial theorem"}
Put $a=-1$ and $b=1$ in @thm-binomial-theorem: for $n\ge1$,
$$
0=(-1+1)^n=\sum_{k=0}^{n}\binom nk(-1)^k.
$$
:::

The hypothesis $n\ge1$ is needed: for $n=0$ the sum is $\binom00=1$.

To prove an identity combinatorially, show that both sides count the same set. Either count one set in two ways (*double counting*), or exhibit a bijection between the sets counted by the two sides (@thm-bijection-rule). Pascal's identity above is a double-counting proof, and so is the next one.

::: {#prp-hockey-stick .proposition name="Hockey-stick identity (extra)"}
For $0\le k<n$,
$$
\binom{n}{k+1}=\binom{n-1}{k}+\binom{n-2}{k}+\cdots+\binom{k}{k}=\sum_{i=1}^{n-k}\binom{n-i}{k}.
$$
:::

::: {.proof}
**Left side**: $\binom{n}{k+1}$ counts the $(k+1)$-subsets $X\subseteq\{1,\dots,n\}$.

**Right side** (classify $X$ by its minimum): Suppose $\min X=i$. Then $X=\{i\}\cup Y$, where $Y$ is a $k$-subset of $\{i+1,\dots,n\}$, a set with $n-i$ elements. So there are $\binom{n-i}{k}$ such $X$.

- $Y$ needs $k$ elements, so $n-i\ge k$, i.e. $1\le i\le n-k$.
- Every $X$ has exactly one minimum, so these cases are disjoint and exhaustive.

By the sum rule (@sec-math-combinatorics-foundations-sum-and-product-rules),
$$
\binom{n}{k+1}=\sum_{i=1}^{n-k}\binom{n-i}{k}.
$$
:::

::: {#exm-hockey-stick .example}
$n=5$, $k=1$: $\binom52=10$, and $\binom41+\binom31+\binom21+\binom11=4+3+2+1=10$. The $2$-subsets of $\{1,\dots,5\}$ with minimum $1,2,3,4$ number $4,3,2,1$ respectively.
:::

In Pascal's triangle the summands lie along a diagonal, and the left-hand side sits just off the end of that diagonal, giving a hockey-stick shape.

::: {#fig-combinations-1}

```{=latex}
\begin{tikzpicture}
  \node at (0.000,0.000) {$1$};
  \node at (-0.475,-0.750) {$1$};
  \node[ball] at (0.475,-0.750) {$1$};
  \node at (-0.950,-1.500) {$1$};
  \node[ball] at (0.000,-1.500) {$2$};
  \node at (0.950,-1.500) {$1$};
  \node at (-1.425,-2.250) {$1$};
  \node[ball] at (-0.475,-2.250) {$3$};
  \node at (0.475,-2.250) {$3$};
  \node at (1.425,-2.250) {$1$};
  \node at (-1.900,-3.000) {$1$};
  \node[ball] at (-0.950,-3.000) {$4$};
  \node at (0.000,-3.000) {$6$};
  \node at (0.950,-3.000) {$4$};
  \node at (1.900,-3.000) {$1$};
  \node at (-2.375,-3.750) {$1$};
  \node at (-1.425,-3.750) {$5$};
  \node[hl ball] at (-0.475,-3.750) {$10$};
  \node at (0.475,-3.750) {$10$};
  \node at (1.425,-3.750) {$5$};
  \node at (2.375,-3.750) {$1$};
\end{tikzpicture}
```

Pascal's triangle, rows $0$ to $5$. The blue diagonal $\binom11+\binom21+\binom31+\binom41=1+2+3+4$ sums to the red entry $\binom52=10$, the blade of the hockey stick

:::

## Arrangements with repeated letters

<!-- Added 2026-11-17 from MIT 6.042J, Mathematics for Computer Science (2015), Section 14.6 (mcs-14.6), in our own wording. -->

::: {#thm-bookkeeper-rule .theorem name="Bookkeeper rule (multinomial coefficients)"}

Let $n=k_1+k_2+\dots+k_m$. The number of sequences of length $n$ that contain the letter $a_i$ exactly $k_i$ times, for $i=1,\dots,m$, is the *multinomial coefficient*
$$\binom n{k_1,k_2,\dots,k_m}=\frac{n!}{k_1!\,k_2!\cdots k_m!}.$$

:::

::: {.proof}

1. Label the copies of each letter to make all $n$ symbols distinct, $a_1^{(1)},\dots,a_1^{(k_1)},a_2^{(1)},\dots$: there are $n!$ arrangements of the labelled symbols.

2. Erasing the labels maps these arrangements onto the sequences we want, and each sequence comes from exactly $k_1!\,k_2!\cdots k_m!$ labelled arrangements (permute the labels within each letter).

3. By the division rule (@thm-division-rule) the number of sequences is $\frac{n!}{k_1!\cdots k_m!}$.

:::

For example, the letters of BOOKKEEPER (one B, two O, two K, three E, one P, one R) can be arranged in $\frac{10!}{1!\,2!\,2!\,3!\,1!\,1!}=151\,200$ ways. With $m=2$ the rule gives $\binom n{k,n-k}=\binom nk$, and the same labelling argument proves the multinomial theorem $(x_1+\dots+x_m)^n=\sum\binom n{k_1,\dots,k_m}x_1^{k_1}\cdots x_m^{k_m}$, the sum over all $k_1+\dots+k_m=n$.

## Computing binomial coefficients

<!-- Added 2026-11-26 from Stanford CS 97SI (Winter 2011-12), Lecture 2 (computing binomial coefficients), in our own wording; proof written out in steps. -->

::: {#prp-pascal-table .proposition name="Pascal's triangle as a table"}

Filling a table row by row with $\binom{n}{0}=\binom{n}{n}=1$ and Pascal's identity (@prp-pascal-identity) for $0<r<n$ computes all $\binom{n}{r}$ with $0\le r\le n\le N$ using $O(N^2)$ additions and no division. The same recursion with every entry reduced modulo $m$ gives $\binom{n}{r}\bmod m$ for any modulus $m$, prime or not.

:::

::: {.proof}

1. Row $n$ depends only on row $n-1$, so filling rows in increasing order computes each entry from entries already known; by Pascal's identity and the base cases, every entry is correct, by induction on $n$.

2. There are $\binom{N+2}{2}=O(N^2)$ entries, each costing one addition.

3. Reduction modulo $m$ respects addition, so reducing every entry gives the residues of the true values.

:::

For example row $6$ is $1,6,15,20,15,6,1$. The formula $n!/(r!(n-r)!)$ is worse in practice: the factorials overflow long before the result does, and modulo $m$ it needs inverses of $r!$ and $(n-r)!$, which exist only when they are coprime to $m$ (for a prime $m>n$, by @thm-inverse).

In a program, first return $0$ if $r<0$ or $r>n$, since the formula would read outside its tables. For many values modulo a large prime use @prp-binomial-mod-prime. Compute the number $\binom n2$ of pairs in `long long`: the product $n(n-1)$ no longer fits into `int` from $n=46\,342$ on.

Often the objects that *break* a condition are easier to count than those that satisfy it. Then count all and subtract. For example, the pairs $i<j$ with $a_i\ne a_j$ number
$$\binom n2-\sum_v\binom{c_v}2,$$
where $c_v$ is how often the value $v$ occurs. For $2,2,3,2,5$ this is $10-3=7$. If an object can break the condition in two ways, those that break it in both have been subtracted twice and are added back (@prp-ie-two-sets).
