::: {.problem #prob-mit6441ps-8-q2 origin="external" source="mit6441ps-8-q2"}
Consider the following (memoryless) channel. It has a side switch $U$ that can be in positions ON and OFF. If $U$ is on then the channel from $X$ to $Y$ is $\mathrm{BSC}(\delta)$ and if $U$ is off then $Y$ is Bernoulli$(1/2)$ regardless of $X$. The receiving party sees $Y$ but not $U$. A design constraint is that $U$ should be in the ON position no more than the fraction $s$ of all channel uses, $0\le s\le1$. Questions:

1. One strategy is to put $U$ into ON over the first $sn$ time units and ignore the tail $(1-s)n$ readings of $Y$. What is the maximal rate in bits per channel use achievable with this strategy?
2. How much does the communication rate increase if the encoder is allowed to modulate the $U$ switch together with the input $X$ (while still satisfying the $s$-constraint on $U$).
3. Now assume nobody has access to $U$, which is random, independent of $X$, memoryless across different channel uses and $\mathbb P[U=\mathrm{ON}]=s$. Find capacity.
:::

::: {.problem #prob-mit6441ps-8-q3 origin="external" source="mit6441ps-8-q3"}
(Capacity-cost at $P=P_0$.) Recall that we have shown that for stationary memoryless channels and $P>P_0$ capacity equals $f(P)$:
$$C(P)=f(P),\tag{2}$$
where
$$P_0\triangleq\inf_{x\in\mathcal A}c(x),\tag{3}$$
$$f(P)\triangleq\sup_{X:\ \mathbb E[c(X)]\le P}I(X;Y).\tag{4}$$
Show:

1. If $P_0$ is not admissible, i.e., $c(x)>P_0$ for all $x\in\mathcal A$, then $C(P_0)$ is undefined (even $M=1$ is not possible).
2. If there exists a unique $x_0$ such that $c(x_0)=P_0$ then $C(P_0)=f(P_0)=0$.
3. If there are more than one $x$ with $c(x)=P_0$ then we still have $C(P_0)=f(P_0)$.
4. Give example of a channel with discontinuity of $C(P)$ at $P=P_0$. (Hint: select a suitable cost function for the channel $Y=(-1)^Z\cdot\operatorname{sign}(X)$, where $Z$ is Bernoulli and $\operatorname{sign}\colon\mathbb R\to\{-1,0,1\}$.)
:::

::: {.problem #prob-mit6441ps-8-q4 origin="external" source="mit6441ps-8-q4"}
Consider a stationary memoryless additive non-Gaussian noise channel:
$$Y_i=X_i+Z_i,\qquad\mathbb E[Z_i]=0,\quad\operatorname{Var}[Z_i]=1$$
with the input constraint $\|x^n\|_2\le\sqrt{nP}\iff\sum_{i=1}^nx_i^2\le nP$.

1. Prove that capacity $C(P)$ of this channel satisfies
$$\frac12\log(1+P)\le C(P)\le\frac12\log(1+P)+D(P_Z\,\|\,\mathcal N(0,1)),$$
where $P_Z$ is the distribution of the noise. (Hints: Gaussian saddle point and the golden formula $I(X;Y)\le D(P_{Y\mid X}\|Q_Y\mid P_X)$.)
2. If $D(P_Z\|\mathcal N(0,1))=\infty$ ($Z$ is very non-Gaussian), then it is possible that the capacity is infinite. Consider $Z$ is $\pm1$ equiprobably. Show that the capacity is infinite by a) proving the maximal mutual information is infinite; b) giving an explicit scheme to achieve infinite capacity.
:::

::: {.problem #prob-mit6441ps-8-q5 origin="external" source="mit6441ps-8-q5"}
(Time varying channel, Problem 9.12 [1]) A train pulls out of the station at constant velocity. The received signal energy thus falls off with time as $1/i^2$. The total received signal at time $i$ is
$$Y_i=\frac1iX_i+Z_i,$$
where $Z_1,Z_2,\dots\overset{\text{i.i.d.}}\sim\mathcal N(0,\sigma^2)$. The transmitter constraint for block length $n$ is
$$\frac1n\sum_{i=1}^nx_i^2(w)\le P,\qquad w\in\{1,2,\dots,2^{nR}\}.$$
Using Fano's inequality, show that the capacity $C$ is equal to zero for this channel.

*Note (these notes):* [1] is Cover and Thomas, *Elements of Information Theory*, 2nd ed.
:::

::: {.problem #prob-mit6441ps-9-q1 origin="external" source="mit6441ps-9-q1"}
Let $\{Z_j,j=1,2,\dots\}$ be a stationary Gaussian process with variance $1$ such that $Z_j$ form a Markov chain $Z_1\to\dots\to Z_n\to\dots$ Consider an additive channel
$$Y^n=X^n+Z^n$$
with power constraint $\sum_{j=1}^n|x_j|^2\le nP$. Suppose that $I(Z_1;Z_2)=\epsilon$, then capacity-cost function
$$C(P)=\frac12\log(1+P)+B\epsilon+o(\epsilon)$$
as $\epsilon\to0$. Compute $B$ and interpret your answer. How does the frequency spectrum of optimal signal change with increasing $\epsilon$?
:::

::: {.problem #prob-mit6441ps-9-q2 origin="external" source="mit6441ps-9-q2"}
A semiconductor company offers a random number generator that outputs a block of random $n$ bits $Y_1,\dots,Y_n$. The company wants to secretly embed a signature in every chip. To that end, it decides to encode the $k$-bit signature in $n$ real numbers $X_j\in[0,1]$. To each individual signature a chip is manufactured that produces the outputs $Y_j\sim\mathrm{Bern}(X_j)$. In order for the embedding to be inconspicuous the average bias $P$ should be small:
$$\Bigl|\frac1n\sum_{j=1}^nX_j-\frac12\Bigr|\le P.$$
As a function of $P$ how many signature bits per output ($k/n$) can be reliably embedded in this fashion? Is there a simple coding scheme achieving this performance?
:::
