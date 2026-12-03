::: {.problem #prob-cs364ae-4-q29 origin="external" source="cs364ae-4-q29"}
Prove that the payment $p_i(b)$ made by a bidder $i$ in the VCG mechanism is at least $0$ and at most $b_i(\omega^*)$, where $\omega^*$ is the outcome chosen by the mechanism.
:::

::: {.problem #prob-cs364ap-2-q13 origin="external" source="cs364ap-2-q13"}
In a procurement auction, the tables are turned: there is a single buyer and multiple sellers. Each seller $i$ has an intrinsic and private value for their good (which we will call a cost $c_i$), and the buyer wants to obtain a desired subset of goods. In the simplest case, the buyer needs to acquire one good — and, subject to this hard constraint, wants to pay as little as possible. The analog of the second-price auction is to award the buyer the cheapest good and charge the buyer the second-lowest reported cost.

We consider a stylized but educational more complex example. Let $G=(V,E)$ be an undirected graph. Each edge $e$ is a seller and has a private nonnegative cost $c_e$, while the buyer is required to buy a spanning tree. Assume that $G$ is 2-edge-connected (i.e., at least two edges cross every cut). You can also assume that all reported edge costs are distinct.

(a) We consider only the cost-minimizing allocation rule, which in this context picks the MST of $G$ (according to the reported costs of the edges). Prove that the DSIC payments (from the buyer to the edges) that always pay zero to unpicked edges are the following: for every edge $e$ of the chosen MST $T$, let $f$ denote the cheapest edge other than $e$ that crosses the (unique) cut induced by the two connected components of $T-\{e\}$; then the payment from the buyer to edge $e$ is $c_f$.

(b) Fix distinct edge costs for $G$, let $T_1$ be the corresponding MST, and $T_2$ the cheapest spanning tree edge-disjoint from $T_2$. (Assume that such a tree exists.) Construct a bipartite graph $H=(U,W)$ in which vertices of $U$ and $W$ correspond to the edges of $T_1$ and $T_2$, respectively. Include edge $(e_1,e_2)$ in $H$ if and only if $T_1-\{e_1\}\cup\{e_2\}$ is a connected subgraph (and hence a spanning tree) of $G$. Prove that $H$ has a perfect matching.

[Hint: You should assume and use Hall's Theorem, which states that a bipartite graph $H=(U,W)$ with $|U|=|W|$ has a perfect matching if and only if for every subset $S\subseteq U$ with neighbors $\Gamma(S)\subseteq W$ on the other side, $|S|\le|\Gamma(S)|$. (The "only if" direction is trivial; the "if" direction is not.)]

(c) Using parts (a) and (b), prove that the total payment charged by the mechanism in (a) to the buyer is at most that of the cheapest spanning tree that is edge-disjoint from the MST.

(d) In contrast, suppose a buyer is required to buy a path from vertex $s$ to vertex $t$ in a directed graph $G$ with $n$ vertices (again in which edges are sellers with private costs). Prove that the (unique) mechanism that implements the optimal allocation (i.e., that always selects a shortest path $P$) might charge the buyer $\Omega(n)$ times the length of the shortest path that is disjoint from the chosen path $P$.
:::

::: {.problem #prob-cs364ap-3-q15 origin="external" source="cs364ap-3-q15"}
This problem considers auctions that provide revenue guarantees.

(a) Consider an unlimited-supply auction ($n$ bidders with private valuations, $n$ identical goods, each bidder wants only one) with a twist: the auctioneer incurs a fixed production cost of $1$ if there is at least one winner; if no goods are sold, then no such cost is incurred. Call an auction for this problem budget-balanced if, whenever there is at least one winner, the prices charged to the winners sum to exactly the cost incurred (namely, $1$). Define the surplus of an outcome with winners $S$ to be $0$ if $S=\emptyset$ and $-1+\sum_{i\in S}v_i$ otherwise.

Note that the surplus can be maximized in this problem using the extension of the VCG mechanism described in Problem 12(a). Prove that with the standard VCG payments (in which losers pay $0$), this VCG mechanism is not budget-balanced — in fact, it can generate $0$ revenue even when the auctioneer incurs cost $1$.

(b) Prove that the following direct-revelation mechanism (given bids $b$) is budget-balanced and DSIC:

- Initialize $S$ to be all bidders.
- While $S\ne\emptyset$:
  - If $b_i\ge\frac1{|S|}$ for every $i\in S$, then halt. The winning bidders are those in $S$ and each pays $\frac1{|S|}$.
  - Otherwise, delete from $S$ an arbitrary bidder with $b_i<\frac1{|S|}$.
- If $S$ becomes empty, then halt with no winners (and no payments).

(c) The mechanism in (b) does not generally maximize the surplus. Precisely, show that the largest-possible difference (over all possible valuation profiles $v$) between the maximum surplus and the surplus achieved by this mechanism is exactly $-1+\sum_{i=1}^n\frac1i$. (This is roughly $\ln n$, minus a small constant.)

(d) We can generalize the result in (b) as follows. Consider an unlimited-supply auction with players $N$, in which the auctioneer incurs a (publicly known) cost of $C(S)$ when the set of winners is $S\subseteq N$. Assume that $C(\emptyset)=0$, that $C$ is nondecreasing (meaning $C(S)\le C(T)$ whenever $S\subseteq T$), and that $C$ is submodular, meaning that
$$C(T\cup\{i\})-C(T)\le C(S\cup\{i\})-C(S)$$
whenever $S\subseteq T$ and $i\notin T$.

The Shapley value of $i$ in $S$, denoted $\chi^{Sh}(i,S)$, is defined as follows. For an ordering $\pi$ of the players of $S$, let $T_\pi$ denote those preceding $i$ in $\pi$. Then $\chi^{Sh}(i,S):=\mathbb E_\pi[C(T_\pi\cup\{i\})-C(T_\pi)]$, where $\pi$ is chosen uniformly at random. In other words, assuming that the players of $S$ are added to the empty set 1-by-1 in a random order, $\chi^{Sh}(i,S)$ is the expected jump in cost caused by $i$'s arrival.

Prove that, under the assumptions on $C$ above, $\chi^{Sh}(i,S)\ge\chi^{Sh}(i,T)$ whenever $S\subseteq T$.

(e) By using Shapley values as prices, generalize the budget-balanced truthful mechanism in (b) to an unlimited-supply auction with an arbitrary nondecreasing, submodular cost function. Be sure to prove that your mechanism is DSIC and budget-balanced.

(f) Prove that the mechanism in (e) is weakly group-strategyproof (see Problem 14 for a definition).
:::
