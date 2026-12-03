::: {.problem #prob-cs364ap-2-q10 origin="external" source="cs364ap-2-q10"}
This problem steps through a reasonably general "simple near-optimal auction" result. Consider a single-parameter environment for which every feasible vector $(x_1,\ldots,x_n)\in X$ is 0-1 — that is, in every outcome, each bidder either "wins" or "loses". Suppose also that the feasible set is downward-closed, meaning that if $S$ is a feasible set of winning bidders and $T\subseteq S$, then $T$ is also a feasible set of winning bidders. Assume further that, for every bidder $i$, its valuation distribution satisfies the monotone hazard rate (MHR) condition, meaning that $\frac{f_i(v_i)}{1-F_i(v_i)}$ is nondecreasing in $v_i$.

(a) Prove that a MHR distribution is regular.

(b) Prove that uniform and exponential distributions satisfy the MHR condition.

(c) Let $r_i$ be the monopoly price for the (MHR) distribution $F_i$ — recall that this is $\arg\max_{r\ge0}\{r\cdot(1-F_i(r))\}$. Let $\varphi_i$ be its virtual valuation function. Prove that, for every $v_i\ge r_i$, $r_i+\varphi_i(v_i)\ge v_i$.

(d) Consider the following allocation rule $x$:

(i) Let $S$ denote the bidders $i$ that satisfy $v_i\ge r_i$.

(ii) Maximize surplus among bidders in $S$, subject to feasibility. That is, compute $W=\arg\max_{T\subseteq S:\,T\text{ feasible}}\sum_{i\in T}v_i$.

(iii) Define $x_i(v)=1$ if $i\in W$ and $0$ otherwise.

Convince yourself that this allocation rule is monotone and always outputs a feasible outcome. Recall that with a 0-1 feasible set, the payment of a winning bidder is its critical bid — the smallest bid it could make and continue to win.

(e) For the rest of this problem, let $M$ denote the DSIC mechanism induced by the allocation rule in (d), and let $M^*$ denote the mechanism that maximizes expected revenue in the given environment.

Prove that the expected surplus of $M$ is at least that of $M^*$. [Hint: use the downward-closure assumption to reason about the outcome selected by $M^*$.]

(f) Prove that the expected revenue of $M$ is at least half of its expected surplus. [Hint: use (c).]

(g) Prove that the expected revenue of $M$ is at least half the expected revenue of the optimal mechanism $M^*$.
:::

::: {.problem #prob-cs364ap-2-q11 origin="external" source="cs364ap-2-q11"}
Consider the following pricing problem. There is one consumer who wants at most one of $n$ non-identical goods. Assume that the consumer's private valuations $v_1,\ldots,v_n$ for the $n$ goods are drawn from known independent regular distributions $F_1,\ldots,F_n$. Our goal is to set prices $p_1,\ldots,p_n$ for the $n$ goods (which can depend on the $F_i$'s but not the actual $v_i$'s) to maximize expected revenue, assuming that the consumer responds to prices by picking the good that maximizes $v_i-p_i$ (or picking no good if $p_i>v_i$ for every $i$).

(a) Prove that the maximum-achievable expected revenue is bounded above by the expected revenue of an optimal single-item auction with $n$ bidders with valuations drawn i.i.d. from distributions $F_1,\ldots,F_n$.

(b) Use the Prophet Inequality to exhibit a set of prices $p_1,\ldots,p_n$ for the single-consumer pricing problem that achieves expected revenue at least half that of the upper bound identified in (a).

[Warning: The proof is a little tricky. The equivalence of expected revenue and expected virtual surplus holds only for auctions in single-parameter environments. The single-consumer pricing problem studied here has one agent with multiple private valuations, and thus is not a single-parameter environment.]
:::
