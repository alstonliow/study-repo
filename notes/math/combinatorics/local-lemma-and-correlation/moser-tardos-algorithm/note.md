---
title: "The Algorithmic Local Lemma: Moser's Entropy Compression"
sources: [mit18226-6]
requires: [math/combinatorics/local-lemma-and-correlation/lovasz-local-lemma]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 6, Section 6.6, in our own wording; proofs written out in steps. -->

The local lemma is non-constructive: a random sample avoids all bad events only with exponentially small probability. Moser (2009) and Moser–Tardos (2010) showed that in the random variable model a solution can be found efficiently by repeated resampling.

::: {#rmk-moser-tardos-hard-in-general .remark name="Why a model is needed"}

In general the problem is computationally hard. Let $f:[2^k]\to[2^k]$ be an easily computed bijection and $y$ given. For $x$ uniform, the $k$ events "$f(x)$ and $y$ differ at bit $i$" are independent, so the local lemma (with empty dependency graph) guarantees an $x$ with $f(x)=y$; but finding it inverts $f$, which for a one-way function (for instance discrete logarithm) is believed hard.

:::

::: {#def-moser-tardos .definition name="Moser–Tardos resampling algorithm"}

In the random variable model, start with arbitrary values of all variables. While some bad event is violated, pick one (by a fixed rule) and resample all variables it depends on uniformly and independently.

:::

::: {#thm-moser-tardos .theorem name="Moser–Tardos (2010), quoted"}

If $x_1,\dots,x_n\in[0,1)$ satisfy $\Pr(A_i)\le x_i\prod_{j\in N(i)}(1-x_j)$ for all $i$, then the expected number of times that $A_i$ is chosen for resampling is at most $x_i/(1-x_i)$. So the expected running time is at most $\sum_ix_i/(1-x_i)$ resamplings.

:::

::: {#rmk-moser-tardos-1 .remark name="Las Vegas and Monte Carlo"}

A *Las Vegas* algorithm always returns a correct answer but its running time is random; a *Monte Carlo* algorithm always halts but may err. Moser–Tardos is Las Vegas. By Markov's inequality, stopping after $C$ times the expected time gives a Monte Carlo algorithm with failure probability $\le1/C$. The converse conversion needs a fast way to check the answer: for the Ramsey colouring problem (colour $K_n$ with no monochromatic clique of size $100\log_2n$) a random colouring succeeds with overwhelming probability, but we know no efficient way to verify it, and finding a Las Vegas algorithm is a major open problem.

:::

The following special case has a short proof by *entropy compression*. A *$k$-CNF* is a conjunction of clauses, each an "or" of $k$ literals on distinct variables.

::: {#def-moser-fix .definition name="Moser's fix-it algorithm"}

Start with arbitrary values. While some clause $C$ is violated, call $\operatorname{fix}(C)$, where $\operatorname{fix}(C)$ resamples the variables of $C$ uniformly at random and then, while some violated clause $D$ shares a variable with $C$ (possibly $D=C$), calls $\operatorname{fix}(D)$.

:::

::: {#lem-fix-outer-loop .lemma name="Outer loop"}

Each clause is the violated clause of the outer loop at most once.

:::

::: {.proof}

After $\operatorname{fix}(C)$ returns, $C$ is satisfied, and every clause that was satisfied before the call is still satisfied (a clause is violated at the end of the inner loop only if it shares no variable with $C$ or was handled by a recursive call). So $C$ never shows up violated again. $\blacksquare$

:::

::: {#lem-fix-recursive-calls .lemma name="Number of recursive calls"}

Let every clause of a $k$-CNF on $N$ variables share variables with at most $2^{k-3}$ other clauses. Fix a clause $C_0$ and the current assignment. Then, in an execution of $\operatorname{fix}(C_0)$, for every $\ell\ge1$,
$$
\Pr(\text{at least }\ell\text{ recursive calls of fix})\le2^{-\ell+N+1}.
$$

:::

::: {.proof}

1. Formalise the randomness as a string $x\in\{0,1\}^{k\ell}$ whose consecutive blocks of $k$ bits are used at each resampling. If a recursive call is made for the $\ell$-th time, stop and declare failure: the string is used up.

2. Record an *execution trace*: for each recursive call $\operatorname{fix}(D)$ made inside $\operatorname{fix}(C)$, record the bit $0$ followed by $k-3$ bits giving the index $j$ of $D$ among the at most $2^{k-3}$ clauses sharing a variable with $C$; and record the bit $1$ whenever an inner loop ends. The trace can be decoded with a stack, and has length at most $\ell(k-2)+\ell\le\ell(k-1)$ bits (variable-length bookkeeping costs at most one extra bit).

3. *Key claim:* at the moment of failure the string $x$ can be recovered from the current assignment of the $N$ variables and the trace. The trace tells which clauses were resampled and in which order. When $\operatorname{fix}(D)$ was called, $D$ was violated, and a violated $k$-clause has a unique falsifying assignment; so we can undo the last resampling, putting the overwritten values back as the corresponding random bits, and continue backwards.

4. Hence the map $x\mapsto(\text{assignment},\text{trace})$ is injective on the set of failing strings. There are at most $2^N$ assignments and $2^{\ell(k-1)+1}$ traces, so $\Pr(\text{fail})\cdot2^{k\ell}\le2^N2^{\ell(k-1)+1}$, that is $\Pr(\text{fail})\le2^{-\ell+N+1}$. $\blacksquare$

:::

::: {#thm-moser-correct .theorem name="Moser's algorithm is correct and fast"}

If every clause of a $k$-CNF with $N$ variables and $m$ clauses shares variables with at most $2^{k-3}$ other clauses, the algorithm of @def-moser-fix finds a satisfying assignment, and the expected number of calls of $\operatorname{fix}$ is at most $mN+O(m)$.

:::

::: {.proof}

1. By @lem-fix-recursive-calls, the number of recursive calls in one outer call exceeds $N+t+1$ with probability at most $2^{-t}$, so its expectation is $N+O(1)$.

2. By @lem-fix-outer-loop there are at most $m$ outer calls, hence $m(N+O(1))$ calls in expectation. The algorithm terminates exactly when no clause is violated. $\blacksquare$

:::

::: {#rmk-moser-tardos-2 .remark name="Entropy compression, and how tight it is"}

Tao's phrase "entropy compression" describes the argument: each call of $\operatorname{fix}$ turns $k$ fresh random bits into $k-1$ bits of trace (plus a bounded amount of state), reversibly, which cannot continue forever. The local lemma gives satisfiability when each clause meets at most $2^k/e-1$ others, so the condition $2^{k-3}$ is tight up to a constant. The Moser–Tardos analysis gives a seemingly different proof of the local lemma; relating it to the inductive proof is an open-ended problem.

:::

::: {#fig-moser-tardos-algorithm-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (a) at (0,0) {violated clause $C$};
\node[box] (b) at (4.2,0) {resample its variables};
\node[box] (c) at (8.4,0) {fix neighbours};
\draw[->] (a)--(b); \draw[->] (b)--(c); \draw[->] (c) to[bend left=35] (a);
\end{tikzpicture}
\end{center}
```

Moser's algorithm: resample a violated clause, then recursively repair the neighbouring clauses it may have broken.

:::
