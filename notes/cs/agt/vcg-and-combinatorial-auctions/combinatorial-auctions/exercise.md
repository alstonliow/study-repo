::: {.problem #prob-cs364ae-4-q30 origin="external" source="cs364ae-4-q30"}
Consider a combinatorial auction where you know a priori that every bidder is unit demand. This means that the valuation of a bidder $i$ can be described by $m$ private parameters (one per good) $v_{i1},\ldots,v_{im}$, and its valuation for an arbitrary set $S$ of goods is defined as $\max_{j\in S}v_{ij}$. Prove that the VCG mechanism can be implemented in polynomial time for unit-demand bidders. [Cf., Problem 12(d) on Problem Set #2.]
:::

::: {.problem #prob-cs364ae-4-q31 origin="external" source="cs364ae-4-q31"}
Consider two goods ($A$ and $B$) and three bidders. Bidder #1 has valuation $1$ for $A$ and $B$ together (i.e., $v_1(AB)=1$) and $0$ otherwise. Bidder #2 has valuation $1$ for $A$ (i.e., $v_2(AB)=v_2(A)=1$) and $0$ otherwise. Bidder #3 has valuation $1$ for $B$ and $0$ otherwise. Compute the VCG allocation and payments when only the first two bidders are present. Do the same when all three bidders are present.

Can adding an extra bidder ever decrease the revenue of the Vickrey (single-item) auction? Give a brief explanation.
:::

::: {.problem #prob-cs364ae-4-q32 origin="external" source="cs364ae-4-q32"}
Show that the following is possible: two bidders in a combinatorial auction are given no goods by the VCG mechanism if they bid truthfully, yet both can achieve positive utility if they both submit suitable false bids.

Can this ever happen in the Vickrey auction? Give a brief explanation.
:::

::: {.problem #prob-cs364ae-4-q33 origin="external" source="cs364ae-4-q33"}
Consider a combinatorial auction in which a bidder can submit multiple bids under different names, unbeknownst to the mechanism. The allocation and payment of a bidder is the union and sum of the allocations and payments, respectively assigned to all of its pseudonyms. Show that the following is possible: a bidder in a combinatorial auction can earn higher utility from the VCG mechanism by submitting multiple bids than by bidding truthfully.

Can this ever happen in the Vickrey auction? Give a brief explanation.
:::

::: {.problem #prob-cs364ap-1-q5 origin="external" source="cs364ap-1-q5"}
Consider an auction setting with a set $M$ of distinct goods. Each bidder $i$ has a publicly known subset $T_i\subseteq M$ of goods that it wants, and a private valuation $v_i$ of getting them. If bidder $i$ receives the goods $A_i\subseteq M$ at a total price of $p$, then its utility is $v_ix_i-p$, where $x_i$ is $1$ if $A_i\supseteq T_i$ and $0$ otherwise.

(a) A subset $S$ of bidders is feasible if every good of $M$ is sought by at most one bidder of $S$ — that is, if $T_i\cap T_j=\emptyset$ for each distinct $i,j\in S$. Consider the problem of computing the feasible subset of bidders that maximizes the social surplus $\sum_{i=1}^nv_ix_i$. Prove that this problem is NP-hard. Specifically, prove that computing a maximum-weight Independent Set of a graph with maximum degree $d$ reduces to the problem of maximizing the social surplus of bidders who each desire a set $T_i$ with cardinality at most $d$.

(b) Here is a natural greedy algorithm for the above social surplus maximization problem, given a reported bid from each player:

(1) Initialize $S=\emptyset$, $X=M$.

(2) Sort and re-index the bidders so that $b_1\ge b_2\ge\cdots\ge b_n$.

(3) For $i=1,2,3,\ldots,n$:
 - If $T_i\subseteq X$, then:
   - Delete $T_i$ from $X$.
   - Add $i$ to $S$.

Does this algorithm define a monotone allocation rule? Prove it or give an explicit counterexample.

(c) Prove that if all bidders report truthfully and have sets $T_i$ of cardinality at most $d$, then the outcome of the mechanism in (b) has social surplus at least $\frac1d$ times that of the maximum possible.
:::

::: {.problem #prob-cs364ap-2-q12 origin="external" source="cs364ap-2-q12"}
(a) Consider a general mechanism design problem, with a set $\Omega$ of outcomes, and $n$ players, where player $i$ has a private real-valued valuation $v_i(\omega)$ for each outcome $\omega\in\Omega$. Suppose the function $f:\Omega\to\mathbb R$ has the form
$$f(\omega)=c(\omega)+\sum_{i=1}^nw_iv_i(\omega),$$
where $c$ is a publicly known function of the outcome, and where each $w_i$ is a nonnegative, public, player-specific weight. Such a function is called an affine maximizer.

Show that for every affine maximizer objective function $f$ and every subset $\Omega'\subseteq\Omega$ of the outcomes, there is a DSIC mechanism that maximizes $f$ over $\Omega'$.

[Hint: modify the VCG mechanism. Don't worry about individual rationality.]

(b) For the rest of this problem, consider a combinatorial auction with a set $S$ of $m$ goods and $n$ bidders. Assume that the valuation $v_i(\cdot)$ of bidder $i$ depends only on its bundle $T_i$ of goods; that it is nondecreasing (so $T_1\subseteq T_2$ implies that $v_i(T_1)\le v_i(T_2)$); that $v_i(\emptyset)=0$; and that $v_i$ is subadditive, meaning that $v_i(T_1)+v_i(T_2)\ge v_i(T_1\cup T_2)$ for every pair $T_1,T_2$ of disjoint subsets of goods.

In this and the next two parts, we ignore incentive constraints and focus on polynomial-time approximate surplus maximization, assuming that valuations are known. Given $S$ and $v_1,\ldots,v_n$, call the surplus maximization problem lopsided if there is an optimal allocation of goods in which at least half of the total surplus of the allocation is due to players that were allocated a bundle with at least $\sqrt m$ goods. (I.e., if $2\sum_{i\in A}v_i(T_i^*)\ge\sum_{i=1}^nv_i(T_i^*)$, where $\{T_i^*\}$ is the optimal allocation and $A$ is the subset of bidders $i$ with $|T_i^*|\ge\sqrt m$.)

Show that in a lopsided problem, there is an allocation that gives all of the goods to a single player and achieves an $\Omega(1/\sqrt m)$ fraction of the maximum-possible surplus.

(c) Show that in a problem that is not lopsided, there is an allocation that gives at most one good to each player and achieves an $\Omega(1/\sqrt m)$ fraction of the maximum-possible surplus.

[Hint: use subadditivity.]

(d) Give a polynomial-time $\Omega(1/\sqrt m)$-approximate surplus maximization algorithm for subadditive valuations.

[Hint: make use of a graph matching algorithm.]

(e) Give a polynomial-time, $\Omega(1/\sqrt m)$-approximate, DSIC combinatorial auction for bidders with subadditive valuations.

[Hint: use part (a).]
:::
