---
title: "MinHash and Locality-Sensitive Hashing for Near Duplicates"
sources: [cs336-14]
requires: [ai/scaling-and-data/bloom-filters]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS336 (Spring 2025), Lecture 14 (near-duplicate detection: Jaccard similarity, MinHash, banding for locality-sensitive hashing), in our own wording; the proofs and the numerical example are our own. -->

How can near-copies among millions of documents be found without comparing every pair? Exact hashing misses documents that differ in a few tokens. Treat each document as the set of its *shingles*, the runs of $w$ consecutive words, and compare sets.

::: {#def-jaccard .definition name="Jaccard similarity and near duplicates"}

The *Jaccard similarity* of finite sets $A$ and $B$ is $J(A,B)=|A\cap B|/|A\cup B|\in[0,1]$. Two documents are *near duplicates* if $J$ of their shingle sets is at least a chosen threshold.

:::

Comparing all pairs costs time quadratic in the number of documents. We want a hash $h$ with *similar sets colliding more often*, which is the opposite of an ordinary hash.

::: {#def-minhash .definition name="MinHash"}

Let $\pi$ be a uniformly random ordering of the universe of shingles, in practice induced by a random hash function. The *MinHash* of a nonempty set $A$ is its first element in that ordering, $h_\pi(A)=\min_\pi A$.

:::

::: {#thm-minhash-jaccard .theorem name="MinHash collisions estimate the Jaccard similarity"}

For nonempty sets $A,B$, $\Pr_\pi[h_\pi(A)=h_\pi(B)]=J(A,B)$.

:::

::: {.proof}

1. Look at the first element of $A\cup B$ in the ordering $\pi$. It is equally likely to be any element of $A\cup B$, by symmetry of a uniformly random ordering.

2. If it lies in $A\cap B$, it is the minimum of both sets, so $h_\pi(A)=h_\pi(B)$.

3. If it lies in $A\setminus B$ or $B\setminus A$, it is the minimum of exactly one set, and the other set's minimum is a different element, so the hashes differ.

4. Hence the probability of a collision is $|A\cap B|/|A\cup B|$.

:::

One MinHash gives a yes/no collision with probability $J$, far too noisy to threshold. With $n$ independent MinHashes, the fraction $\hat J$ of agreeing positions estimates $J$: it is a binomial proportion, with mean $J$ and variance $J(1-J)/n$. For $n=100$ and $J=0.7$ its standard deviation is $0.046$.

Finding the similar pairs without comparing all of them needs one more idea, a band structure.

::: {#def-lsh-banding .definition name="Banding (locality-sensitive hashing)"}

Compute $n=b\,r$ MinHashes of each document and split them into $b$ *bands* of $r$ values. Two documents are *candidates* if in at least one band all $r$ values agree. They are found by hashing each band's tuple of $r$ values into a table and reading off the buckets. For fixed $b$ and $r$, filling the tables takes time linear in the number of documents; listing the pairs costs as much as the number of pairs that share a bucket.

:::

::: {#prp-lsh-s-curve .proposition name="The S-curve"}

If $J(A,B)=s$, the pair is a candidate with probability
$$
P(s)=1-\bigl(1-s^{r}\bigr)^{b}.
$$
This rises steeply around $s^\ast\approx(1/b)^{1/r}$.

:::

::: {.proof}

1. By @thm-minhash-jaccard and independence, one MinHash agrees with probability $s$, so all $r$ in a band agree with probability $s^r$.

2. The $b$ bands are independent, so no band matches with probability $(1-s^r)^b$, and some band matches with the complementary probability.

3. At $s=(1/b)^{1/r}$ we have $s^r=1/b$ and $P=1-(1-1/b)^b\to1-1/e\approx0.63$ for large $b$; the "and" within a band pushes the curve down for smaller $s$, the "or" across bands pushes it up for larger $s$.

:::

The whole method ends with a check of the candidates, because banding can propose a dissimilar pair. Pairs that pass are merged with a union-find structure (@def-union-find), and one document of each group is kept.

```{=latex}
\begin{algorithm}
\caption{Removing near duplicates}
\begin{algorithmic}
\INPUT documents $0,\dots,N-1$; $b$, $r$; threshold $\tau$
\INPUT hash functions $g_1,\dots,g_{br}$
\FOR{each document $d$}
    \STATE $A_d\gets$ set of its word $w$-grams
    \STATE $M_d[i]\gets\min_{x\in A_d}g_i(x)$ for $i=1,\dots,br$
\ENDFOR
\STATE make each document its own group
\FOR{each band $\beta=1,\dots,b$}
    \STATE empty table $T$
    \FOR{$d=0$ \TO $N-1$}
        \STATE key $\gets$ the $r$ values of $M_d$ in band $\beta$
        \FOR{each earlier $e$ in $T[\text{key}]$}
            \IF{$J(A_e,A_d)\ge\tau$}
                \STATE merge the groups of $e$ and $d$
            \ENDIF
        \ENDFOR
        \STATE add $d$ to $T[\text{key}]$
    \ENDFOR
\ENDFOR
\RETURN the smallest index of every group
\end{algorithmic}
\end{algorithm}
```

The signature $M_d$ stores hash values: two sets have equal $\min g$ exactly when their first elements in the order given by $g$ agree, if $g$ has no ties, as with 64-bit values. Band $\beta$ consists of the positions $(\beta-1)r+1,\dots,\beta r$. A document with fewer than $w$ words has no $w$-gram and must be handled apart. Merging is transitive: a chain of near duplicates ends in one group, even if its two ends are less similar than $\tau$. A run on three small sets is @exm-minhash-and-lsh-three-sets.

::: {#exm-lsh-numbers .example name="Twenty bands of five"}

Let $b=20$ and $r=5$, so $100$ MinHashes per document. The threshold is $(1/20)^{1/5}=0.55$. Candidate probabilities: $s=0.5$ gives $0.47$, $s=0.7$ gives $0.975$, $s=0.8$ gives $0.9996$. Increasing $r$ moves the curve right and makes it steeper (stricter matching); increasing $b$ moves it left.

:::

::: {#fig-minhash-and-lsh-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[map] (0,0) -- (6.4,0); \draw[map] (0,0) -- (0,3.0);
\draw[hl] (0,0) .. controls (2.6,0.1) and (2.6,2.6) .. (4.2,2.7) -- (6.0,2.8);
\draw[faint] (0,0) -- (6.0,2.8);
\node[lab] at (3.2,-0.4) {Jaccard similarity $s$};
\node[lab] at (-0.3,3.2) {$P$};
\draw[faint] (2.9,0) -- (2.9,1.5); \node[lab] at (2.9,-0.8) {$(1/b)^{1/r}$};
\end{tikzpicture}
\end{center}
```

The probability that two documents become candidates, against their Jaccard similarity: banding turns the diagonal (one MinHash) into a steep S-curve around the threshold

:::
