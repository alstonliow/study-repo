---
title: "Countable-State Markov Chains"
sources: [eecs126-3]
requires: [math/probability/markov-chains/periodicity-and-convergence, math/probability/markov-chains/hitting-times]
status: draft
---

<!-- Source: UC Berkeley EECS 126 Fall 2021, note "Markov Chains", Section 2 (eecs126-3), own wording; proofs in steps; reviewed 2026-12-07 (remarks to prose, one figure, examples in example.md). -->

With infinitely many states (a queue length, a random walk on $\mathbb{Z}$), irreducibility and aperiodicity no longer guarantee an invariant distribution: the chain may wander off. The finite theory (@def-markov-chain) carries over with the same transition rule on a countable state space.

::: {#def-recurrent-transient .definition name="Recurrent and transient states"}

Let $T_i^+=\min\{n\ge1:X_n=i\}$ be the first *return* time to state $i$. State $i$ is
$$\text{recurrent if }\Pr_i(T_i^+<\infty)=1,\qquad\text{transient otherwise.}$$
A recurrent state is *positive recurrent* if $E_i[T_i^+]<\infty$ and *null recurrent* if $E_i[T_i^+]=\infty$.

:::

::: {#thm-recurrence-visits .theorem name="Recurrence and the number of visits"}

Let $V_i=\sum_{n\ge0}\mathbf 1\{X_n=i\}$ be the number of visits to $i$. Starting from $i$:

1. if $i$ is recurrent, $V_i=\infty$ with probability $1$;
2. if $i$ is transient, $V_i$ is geometric with $E_i[V_i]=1/(1-f)<\infty$, where $f=\Pr_i(T_i^+<\infty)$.

Hence $i$ is recurrent if and only if $\sum_{n\ge0}P^n(i,i)=\infty$.

:::

::: {.proof}

1. By the Markov property at each return time, each return is followed by a fresh copy of the chain started at $i$ (@prp-markov-fresh-start, applied at a stopping time). So $\Pr_i(V_i\ge k+1)=f^k$.

2. If $f=1$ this is $1$ for all $k$, so $V_i=\infty$ almost surely. If $f<1$, $V_i$ is geometric with success probability $1-f$, and $E_i[V_i]=1/(1-f)$.

3. By linearity, $E_i[V_i]=\sum_n\Pr_i(X_n=i)=\sum_nP^n(i,i)$, which is finite exactly when $f<1$.

:::

::: {#thm-class-properties .theorem name="Class properties"}

In a communicating class, either all states are recurrent or all are transient; either all are positive recurrent or none is; and all have the same period.

:::

::: {.proof}

1. Let $i\leftrightarrow j$, with $P^a(i,j)>0$ and $P^b(j,i)>0$. For every $n$, $P^{a+n+b}(i,i)\ge P^a(i,j)P^n(j,j)P^b(j,i)$.

2. Summing over $n$, if $\sum_nP^n(j,j)=\infty$ then $\sum_nP^n(i,i)=\infty$; by symmetry and @thm-recurrence-visits, $i$ and $j$ are both recurrent or both transient.

3. Positive recurrence follows from @thm-positive-recurrence-invariant below (an invariant distribution charges all states of the class); the period statement is @prp-period-class.

:::

::: {#thm-positive-recurrence-invariant .theorem name="Invariant distributions on a countable state space"}

An irreducible chain has an invariant distribution $\pi$ if and only if it is positive recurrent. Then $\pi$ is unique and
$$\pi(i)=\frac{1}{E_i[T_i^+]}\quad\text{for every state }i.$$
If moreover the chain is aperiodic, $\Pr(X_n=i)\to\pi(i)$ from every initial distribution.

:::

The formula is the countable version of the long-run fraction of time (@thm-markov-fraction-of-time): between consecutive visits to $i$ the chain spends on average $E_i[T_i^+]$ steps. We state the theorem without proof; the convergence part uses the same coupling argument as @thm-markov-convergence.

The random walk on $\mathbb{Z}$ is transient for $p\ne\frac12$ and null recurrent for $p=\frac12$ (@exm-random-walk-on-integers).

A birth–death chain with a drift down has a geometric invariant distribution (@exm-birth-death-chain).

::: {#fig-countable-markov-chains-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,...,3} \node[small vertex] (s\i) at (1.8*\i,0) {$\i$};
\node[lab] (s4) at (7.2,0) {$\cdots$};
\foreach \i/\j in {0/1,1/2,2/3,3/4} { \draw[->] (s\i) to[bend left=30] node[edge label, above] {$p$} (s\j); \draw[->] (s\j) to[bend left=30] node[edge label, below] {$q$} (s\i); }
\draw[->] (s0) to[out=200, in=160, looseness=6] node[edge label, left] {$q$} (s0);
\end{tikzpicture}
\end{center}
```

The reflected random walk of @exm-birth-death-chain. Up with probability $p$, down with probability $q$, and at $0$ a down step stays put. When $p<q$ the drift towards $0$ makes the chain positive recurrent with $\pi(i)=(1-\rho)\rho^i$.

:::
