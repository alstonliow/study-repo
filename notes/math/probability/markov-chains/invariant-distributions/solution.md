<!-- Solutions marked status="draft" were written by Claude in our own words, checked
     against the official answers; not copied. Owner to review, then remove status. -->

::: {.solution for="prob-eecs126hw-3-q5" status="draft"}
(a) The state is the order of the books on the shelf. From a permutation $\sigma$, moving book $j$ to the front gives a permutation $\sigma_j$; the $N$ choices give $N$ distinct results (they have different front books), one of which is $\sigma$ itself (moving the front book). So $P(\sigma,\sigma_j)=1/N$ for each $j$, and $P(\sigma,\tau)=0$ for every other $\tau$.

(b) The uniform distribution $\pi(\sigma)=1/N!$. A permutation $\tau$ with front book $j$ is reached in one step exactly from the $N$ permutations obtained by inserting book $j$ into one of the $N$ positions of the rest of $\tau$, each with probability $1/N$. So every column of $P$ sums to $1$: $P$ is doubly stochastic, and $\sum_\sigma\frac1{N!}P(\sigma,\tau)=\frac1{N!}$, which is the invariance equation (@def-invariant-distribution). The chain is irreducible (any order can be built by moving books to the front in reverse order), so the stationary distribution is unique.
:::

::: {.solution for="prob-mit6041f10-8-q1" status="draft"}
(a) Let the state be the number $i\in\{0,\dots,5\}$ of pairs at the front door in the morning (so $5-i$ are at the back).

1. For $1\le i\le4$: leave by the front and return by the back moves a pair to the back, $i\to i-1$ with probability $\frac14$; leave by the back and return by the front gives $i\to i+1$ with probability $\frac14$; otherwise the state stays, probability $\frac12$.
2. For $i=0$: leaving by the front he runs barefoot and nothing moves; only "back out, front in" changes the state. So $0\to1$ with probability $\frac14$ and $0\to0$ with probability $\frac34$. Symmetrically $5\to4$ with probability $\frac14$ and $5\to5$ with probability $\frac34$.

(b) The chain is irreducible and aperiodic, and its transition matrix is symmetric, hence doubly stochastic, so the uniform distribution $\pi_i=\frac16$ is invariant (@thm-invariant-iff-constant). He runs barefoot in state $0$ when leaving by the front and in state $5$ when leaving by the back, so the long-run fraction (@thm-markov-fraction-of-time) is
$$\pi_0\cdot\tfrac12+\pi_5\cdot\tfrac12=\tfrac16.$$
:::

::: {.solution for="prob-mit18s096finps-2-q4" status="draft"}
(a) Two states that never move: $P=I_2$. Then $\pi P=\pi$ for every distribution $\pi=(p,1-p)$, so every distribution is stationary. More generally any chain with two closed classes has non-unique stationary distributions.

(b) The displayed condition says the columns sum to one (the rows always do, $P$ being a transition matrix). With $\pi_i=1/m$,
$$\sum_i\pi_ip_{ij}=\frac1m\sum_ip_{ij}=\frac1m=\pi_j\qquad\text{for every }j,$$
and $\pi$ is a probability vector, so it is stationary.
:::

::: {.solution for="prob-mit18s096finps-2-q9" status="draft"}
(a) States $\{1,\dots,m\}$ with $p_{i,i+1}=b$ for $i<m$, $p_{i,i-1}=1-b$ for $i>1$, $p_{11}=1-b$, $p_{mm}=b$, and all other entries $0$: a tridiagonal matrix with $1-b$ below the diagonal, $b$ above it, and $1-b$, $b$ in the two corners of the diagonal.

(b) Assume $0<b<1$. The chain only moves between neighbours, so in a stationary state the flow across each edge balances: $\pi_ib=\pi_{i+1}(1-b)$. (These equations imply $\pi P=\pi$: for state $j$, inflow from $j\mp1$ equals outflow to $j\mp1$.) With $\rho=b/(1-b)$, $\pi_i=\pi_1\rho^{i-1}$, and normalising,
$$\pi_i=\frac{\rho^{i-1}(1-\rho)}{1-\rho^m}\quad(\rho\ne1),\qquad\pi_i=\frac1m\quad(b=\tfrac12).$$
The chain is irreducible, so this is the unique stationary distribution.
:::
