::: {.problem #prob-cs70hw-11-q4 origin="external" source="cs70hw-11-q4"}
**Graph.** Consider a random graph (undirected, no multi-edges, no self-loops) on $n$ nodes, where each possible edge exists independently with probability $p$. Let $X$ be the number of isolated nodes (nodes with degree 0).

(a) What is $E(X)$? Consider $X$ to be the sum of the indicators $X_i$ that vertex $i$ is isolated. Why isn't $X$ a binomial random variable?

(b) (optional) What is $\mathrm{Var}(X)$?
:::

::: {.problem #prob-cs70hw-11-q5 origin="external" source="cs70hw-11-q5"}
**Triangles in Random Graphs.** Let's say we make a simple and undirected graph $G$ on $n$ vertices by randomly adding $m$ edges, without replacement. In other words, we choose the first edge uniformly from all $\binom{n}{2}$ possible edges, then the second one uniformly from among the remaining $\binom{n}{2} - 1$ edges, etc. What is the expected number of triangles in $G$? (A triangle is a triplet of distinct vertices with all three edges present between them.)
:::

::: {.problem #prob-mit6042f10-12-q2 origin="external" source="mit6042f10-12-q2"}
Here are seven propositions:
$$\begin{array}{ccccc}
x_1 & \lor & x_3 & \lor & \lnot x_7\\
\lnot x_5 & \lor & x_6 & \lor & x_7\\
x_2 & \lor & \lnot x_4 & \lor & x_6\\
\lnot x_4 & \lor & x_5 & \lor & \lnot x_7\\
x_3 & \lor & \lnot x_5 & \lor & \lnot x_8\\
x_9 & \lor & \lnot x_8 & \lor & x_2\\
\lnot x_3 & \lor & x_9 & \lor & x_4
\end{array}$$
Note that:

1. Each proposition is the OR of three terms of the form $x_i$ or the form $\lnot x_i$.
2. The variables in the three terms in each proposition are all different.

Suppose that we assign true/false values to the variables $x_1, \ldots, x_9$ independently and with equal probability.

(a) What is the expected number of true propositions?

(b) Use your answer to prove that there exists an assignment to the variables that makes all of the propositions true.
:::

::: {.problem #prob-eecs126hw-2-q2 origin="external" source="eecs126hw-2-q2"}
**Lightbulbs.** Consider an $n\times n$ array of switches. Each row $i$ of switches corresponds to a single lightbulb $L_i$, so that $L_i$ lights up if at least $i$ switches in row $i$ are flipped on. All of the switches start in the "off" position, and each are flipped "on" with probability $p$, independently of all others. What is the expected number of lightbulbs that will be lit up? Express your answer in closed form without any summations.
:::

::: {.problem #prob-mit1805s22-2-q5 origin="external" source="mit1805s22-2-q5"}
(Seating arrangement and relative height) A total of $n$ people randomly take their seats around a circular table with $n$ chairs. No two people have the same height. What is the expected number of people who are shorter than both of their immediate neighbors?
:::

::: {.problem #prob-clrs3e-5-q1 origin="external" source="clrs3e-5-q1"}
**Probabilistic counting**

With a $b$-bit counter, we can ordinarily only count up to $2^b-1$. With R. Morris's *probabilistic counting*, we can count up to a much larger value at the expense of some loss of precision.

We let a counter value of $i$ represent a count of $n_i$ for $i=0,1,\dots,2^b-1$, where the $n_i$ form an increasing sequence of nonnegative values. We assume that the initial value of the counter is $0$, representing a count of $n_0=0$. The INCREMENT operation works on a counter containing the value $i$ in a probabilistic manner. If $i=2^b-1$, then the operation reports an overflow error. Otherwise, the INCREMENT operation increases the counter by $1$ with probability $1/(n_{i+1}-n_i)$, and it leaves the counter unchanged with probability $1-1/(n_{i+1}-n_i)$.

If we select $n_i=i$ for all $i\ge0$, then the counter is an ordinary one. More interesting situations arise if we select, say, $n_i=2^{i-1}$ for $i>0$ or $n_i=F_i$ (the $i$th Fibonacci number---see Section 3.2).

For this problem, assume that $n_{2^b-1}$ is large enough that the probability of an overflow error is negligible.

**a.** Show that the expected value represented by the counter after $n$ INCREMENT operations have been performed is exactly $n$.

**b.** The analysis of the variance of the count represented by the counter depends on the sequence of the $n_i$. Let us consider a simple case: $n_i=100i$ for all $i\ge0$. Estimate the variance in the value represented by the register after $n$ INCREMENT operations have been performed.
:::
