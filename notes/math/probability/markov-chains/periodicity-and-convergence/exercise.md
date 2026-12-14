<!-- TODO: Owner-created problem; no external source. -->

::: {.problem #prob-periodicity-convergence-bipartite-chain origin="self" source=""}
Consider a Markov chain with state space $S=\{0,1,2,3,4\}$ and transition matrix
$$
P=\begin{pmatrix}
0&0&\frac13&\frac13&\frac13\\
0&0&\frac13&\frac13&\frac13\\
\frac12&\frac12&0&0&0\\
\frac12&\frac12&0&0&0\\
\frac12&\frac12&0&0&0
\end{pmatrix}.
$$

**(a)** Draw the transition graph and prove that the chain is irreducible.

**(b)** Find the period of state $0$,
$$
d(0)=\gcd\{n\ge 1:P^n(0,0)>0\}.
$$
Give a sufficient collection of return times to determine the gcd, and explain why no odd return time is possible.

**(c)** Without calculating the period of every state separately, prove that
$$
d(0)=d(1)=d(2)=d(3)=d(4).
$$
You may use the proposition that all states in an irreducible Markov chain have the same period.

Now modify the transition matrix by introducing a self-loop at state $0$:
$$
\widetilde P=\begin{pmatrix}
\frac12&0&\frac16&\frac16&\frac16\\
0&0&\frac13&\frac13&\frac13\\
\frac12&\frac12&0&0&0\\
\frac12&\frac12&0&0&0\\
\frac12&\frac12&0&0&0
\end{pmatrix}.
$$

**(d)** Prove that the modified chain remains irreducible.

**(e)** Prove that the modified chain is aperiodic. Use the definition of period and the return-time structure, and explain why showing $d(0)=1$ suffices to conclude that every state has period $1$.

**(f)** Consider the following lemma:

> **Aperiodic Return-Time Lemma.** If $d(i)=1$, then there exists an integer $N$ such that
> $$
> P^n(i,i)>0\qquad\text{for every }n\ge N.
> $$

Explain why this is stronger than saying only that the gcd of the return times is $1$. Identify the role of (i) closure of return times under addition, (ii) Bézout's identity, and (iii) constructing two consecutive positive return times.

For the modified chain with transition matrix $\widetilde P$:

**(g)** Find its invariant distribution $\pi$ by solving
$$
\pi\widetilde P=\pi,\qquad \sum_{i=0}^{4}\pi(i)=1.
$$

**(h)** Verify your result by direct substitution. Explain why a finite irreducible Markov chain has a unique invariant distribution.

Let the initial distribution of the modified chain be $\pi_0=(1,0,0,0,0)$.

**(i)** Without calculating $\widetilde P^n$, prove that
$$
\lim_{n\to\infty}\pi_0\widetilde P^n=\pi.
$$
Identify where finiteness, irreducibility, and aperiodicity are used in the convergence theorem. You may use its coupling proof.

**(j)** Return to the original transition matrix $P$. Explain why the original chain still has a unique invariant distribution but does not converge to it from every initial distribution. Use the bipartition of the transition graph to explain the oscillation.

**(k)** For each of finiteness, irreducibility, and aperiodicity, explain its role in the convergence theorem. Why should none of these assumptions be confused with the existence of an invariant distribution?
:::
