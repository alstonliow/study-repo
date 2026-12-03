::: {.problem #prob-cs364ae-4-q34 origin="external" source="cs364ae-4-q34"}
Recall the reverse auction setting from lecture. $B$ denotes the set of bidders. There is a set $\mathcal F\subseteq2^B$ of feasible sets that is upward closed (i.e., supersets of feasible sets are again feasible).

- Initialize $S:=B$.
- While there is a bidder $i\in S$ such that $S\setminus\{i\}$ is feasible:
  (\*) Delete some such bidder from $S$.
- Return $S$.

Suppose we implement the step (\*) using a scoring rule, which assigns a number to each bidder $i$. At each iteration, the bidder with the largest score (whose deletion does not destroy feasibility of $S$) gets deleted. The score assigned to a bidder can depend on $i$, $i$'s bid, the bids of other bidders that have already been deleted, the feasible set $\mathcal F$, and the history of what happened in previous iterations. (Note a score is not allowed to depend on the value of the bids of other bidders that have not yet been deleted.)

Assume that the scoring rule is increasing — holding everything fixed except for $b_i$, $i$'s score is increasing in its bid $b_i$. Then, show that the allocation rule above is monotone: for every $i$ and $b_{-i}$, if $i$ wins with bid $b_i$ and $b_i'<b_i$, then $i$ also wins with bid $b_i'$.
:::

::: {.problem #prob-cs364ap-3-q14 origin="external" source="cs364ap-3-q14"}
This problem concerns the same class of reverse auctions as in Exercise 34. Under the same assumptions as in that exercise, prove that the corresponding DSIC reverse auction is in fact weakly group-strategyproof. This means that for every coalition $S\subseteq B$ of bidders, every set $b_{-S}$ of bids of the other bidders $B\setminus S$, and every set $v_S$ of true valuations for $S$, there is no set $b_S$ of bids that results in every bidder of $S$ receiving strictly higher utility than with truthful bids $v_S$.
:::
