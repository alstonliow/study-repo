<!-- Added 2026-12-09: own examples of polynomial-time verifiers, in the style of Sipser 3e Chapter 7 (no matching book Example). -->

::: {#exm-clique-verifier .example name="A verifier for CLIQUE" level="easy"}

*Problem:* Show that $\mathit{CLIQUE}\in\mathrm{NP}$ by giving a polynomial-time verifier, and run it on a small graph.

*Solution:*

1. *Certificate.* For $\langle G,k\rangle$ the certificate $c$ is a list of $k$ nodes of $G$.

2. *Verifier $V$ on $\langle\langle G,k\rangle,c\rangle$.* Check that the $k$ listed nodes are distinct nodes of $G$. Then, for each of the $\binom k2$ pairs, look up in the adjacency matrix whether the two nodes are joined. Accept iff every lookup succeeds.

3. *Running time.* There are $\binom k2\le n^2$ lookups, each polynomial in the size of the input, since $k\le n$ may be assumed. So $V$ runs in polynomial time and, by @thm-np-verifier, $\mathit{CLIQUE}\in\mathrm{NP}$.

4. *A trace.* Let $G$ have nodes $1,\dots,5$ and edges $12,13,23,24,34,45$, and $k=3$. The certificate $(1,2,3)$ passes: $12,13,23$ are all edges. The certificate $(2,3,4)$ passes too. The certificate $(1,2,4)$ fails at the pair $14$, which is not an edge. Failure of one certificate says nothing about $\langle G,3\rangle$: it is in $\mathit{CLIQUE}$ because some certificate is accepted.

:::

::: {#exm-subset-sum-guess .example name="Subset sum by guessing" level="medium"}

*Problem:* Let $\mathit{SUBSET\text{-}SUM}=\{\langle a_1,\dots,a_m,T\rangle:\ \sum_{i\in S}a_i=T \text{ for some } S\subseteq\{1,\dots,m\}\}$, with numbers in binary. Show it is in $\mathrm{NP}$ in both views of @thm-np-verifier.

*Solution:*

1. *Verifier view.* The certificate is the set $S$, written as an $m$-bit string. $V$ adds the $a_i$ with $i\in S$ and compares the total with $T$. Addition of at most $m$ binary numbers takes time polynomial in the input length, so $V$ is polynomial.

2. *Nondeterministic view.* An NTM $N$ guesses, for $i=1,\dots,m$, one bit $b_i$ ("take $a_i$" or not), keeping a running sum $\sigma\gets\sigma+b_ia_i$. At the end it accepts iff $\sigma=T$. Each of the $2^m$ branches takes $O(m)$ additions, polynomial in the input length, and some branch accepts iff a subset with sum $T$ exists.

3. *Instance.* For $\langle3,5,7,11;\,15\rangle$ the branch with bits $(1,0,0,1)$ computes $3+11=14\ne15$ and rejects, and so do the branches $(0,1,1,0)$ with sum $12$ and $(0,0,0,0)$ with sum $0$. The branch $(1,1,1,0)$ computes $3+5+7=15$ and accepts, so the instance is in $\mathit{SUBSET\text{-}SUM}$.

4. *Why no deterministic polynomial bound is known.* The deterministic simulation tries all $2^m$ choices; the numbers are in binary, so a dynamic program over sums up to $T$ is exponential in the length of $T$, not polynomial.

:::
