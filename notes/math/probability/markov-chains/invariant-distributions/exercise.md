::: {.problem #prob-eecs126hw-3-q5 origin="external" source="eecs126hw-3-q5"}
**Moving Books Arround.** You have $N$ books on your shelf, labelled $1,2,\dots,N$. You pick a book $j$ with probability $1/N$. Then you place it on the left of all others on the shelf. You repeat the process, independently. Construct a Markov chain which takes values in the set of all $N!$ permutations of the books.

(a) Find the transition probabilities of the Markov chain.

(b) Find its stationary distribution.

Hint: You can guess the stationary distribution before computing it.
:::

::: {.problem #prob-mit6041f10-8-q1 origin="external" source="mit6041f10-8-q1"}
Oscar goes for a run each morning. When he leaves his house for his run, he is equally likely to go out either the front or back door; and similarly, when he returns, he is equally likely to go to either the front or back door. Oscar owns only five pairs of running shoes which he takes off immediately after the run at whichever door he happens to be. If there are no shoes at the door from which he leaves to go running, he runs barefooted. We are interested in determining the long-term proportion of time that he runs barefooted.

(a) Set the scenario up as a Markov chain, specifying the states and transition probabilities.
(b) Determine the long-run proportion of time Oscar runs barefooted.
:::

::: {.problem #prob-mit18s096finps-2-q4 origin="external" source="mit18s096finps-2-q4"}
(a) Construct an example of a finite Markov chain with non-unique stationary distributions.

(b) A Markov chain with transition probabilities $p_{ij}$ is called doubly stochastic if each row of the transition matrix sums to one, i.e.,
$$\sum_{i=1}^mp_{ij}=1,\qquad j=1,2,\cdots,m.$$
Prove that $\pi_j=\frac1m$ gives the stationary distribution of a doubly stochastic process over a state space $S$ of size $m$.
:::

::: {.problem #prob-mit18s096finps-2-q9 origin="external" source="mit18s096finps-2-q9"}
A person walks along a straight line and, at each time period, takes a step to the right with probability $b$, and a step to the left with probability $1-b$. The person starts in one of the positions $1,2,\cdots,m$, but if he reaches position $0$ (or position $m+1$), his step is instantly reflected back to position $1$ (or position $m$, respectively). Equivalently, we may assume that when the person is in positions $1$ or $m$, he will stay in that position with corresponding probability $1-b$ and $b$, respectively.

(a) Model this problem as a Markov chain and describe the transition matrix.

(b) Find the stationary distribution.
:::
