::: {.problem #prob-cs364ae-1-q4 origin="external" source="cs364ae-1-q4"}
Compare and contrast an eBay auction with the sealed-bid second-price auction described in class. (Read up on eBay auctions if you don't already know how they work.) Should you bid differently in the two auctions?
:::

::: {.problem #prob-cs364ae-1-q5 origin="external" source="cs364ae-1-q5"}
Consider a single-item auction with at least three bidders. Prove that awarding the item to the highest bidder, at a price equal to the third-highest bid, yields an auction that is not dominant-strategy incentive compatible (DSIC).
:::

::: {.problem #prob-cs364ae-1-q6 origin="external" source="cs364ae-1-q6"}
Suppose there are $k$ identical copies of a good and $n>k$ bidders. Suppose also that each bidder can receive at most one good. What is the analog of the second-price auction? Prove that your auction is DSIC.
:::

::: {.problem #prob-cs364ae-1-q7 origin="external" source="cs364ae-1-q7"}
Suppose you want to hire a contractor to perform some task, like remodeling a house. Each contractor has a private cost for performing the task. Give an analog of the Vickrey auction in which contractors report their costs and the auction chooses a contractor and a payment. Truthful reporting should be a dominant strategy in your auction and, assuming truthful bids, your auction should select the contractor with the smallest private cost.

[Aside: auctions of this type are called procurement or reverse auctions.]
:::

::: {.problem #prob-cs364ap-1-q2 origin="external" source="cs364ap-1-q2"}
(a) Prove that for every false bid $b_i\ne v_i$ by a bidder in a Vickrey auction, there exist bids $b_{-i}$ by the other bidders such that $i$'s payoff when bidding $b_i$ is strictly less than when bidding $v_i$.

(b) Consider a Vickrey auction with $n$ bidders and suppose a subset $S$ of the bidders decide to collude, meaning that they submit false bids in a coordinated way to maximize the sum of their payoffs. Prove necessary and sufficient conditions on the set $S$ (in terms of the private valuations of the bidders) such that the bidders of $S$ can increase their collective payoff via non-truthful bidding.

(c) We proved that the Vickrey auction is truthful under the assumption that every bidder's utility function is quasi-linear — of the form $u_i(v_i,p_i)=v_i\cdot x_i-p_i$ (where $x_i$ is $1$ if $i$ wins and $0$ otherwise). State some significantly weaker assumptions on the utility functions $u_i(v_i,p_i)$ under which truthful bidding is a dominant strategy for every bidder.
:::

::: {.problem #prob-cs364ap-1-q6 origin="external" source="cs364ap-1-q6"}
In this problem we compare the revenue achieved by first- and second-price auctions for a single good. Analyzing what happens in a first-price auction is not trivial; the easiest way to proceed is to assume that each valuation $v_i$ is drawn i.i.d. from a known prior distribution $F$. A strategy of a bidder $i$ in a first-price auction is then a predetermined formula for (under)bidding: formally, a function $b_i(\cdot)$ that maps its valuation $v_i$ to a bid $b_i(v_i)$. You should conceptually think of this strategy (i.e., this function) as being announced to all of the other bidders in advance; but of course, the other bidders do not know the actual value of $v_i$ (and hence do not know the corresponding bid $b_i(v_i)$). We will call such a family $b_1(\cdot),\cdots,b_n(\cdot)$ of bidding functions a (Bayes-Nash) equilibrium if for every bidder $i$ and every valuation $v_i$, the bid $b_i(v_i)$ maximizes $i$'s expected payoff, where the expectation is with respect to the random draws of the other bidders' valuations (which, via their bidding functions, induce a distribution over their bids).

(a) Suppose each valuation is an independent draw from the uniform distribution on $[0,1]$. Prove that one equilibrium is given by setting $b_i(v_i)=v_i(n-1)/n$ for every $i$ and $v_i$.

(b) Prove that the expected revenue of the seller at this equilibrium of the first-price auction is exactly the expected revenue of the seller with truthful bidding in a Vickrey auction (where in both cases the expectation is over the valuation draws).

(c) (Extra credit) Extend the conclusion in (b) to the case of an arbitrary distribution $F$ with positive and differentiable density $f$ on support $[0,1]$.

[Hint: You can prove this directly, but Myerson's Lemma will shorten the argument somewhat.]
:::
