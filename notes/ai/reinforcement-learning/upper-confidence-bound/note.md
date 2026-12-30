---
title: "The Upper Confidence Bound Algorithm"
sources: [res-lattimore-bandits-ucb]
requires: [ai/reinforcement-learning/multi-armed-bandits, math/probability/limit-theorems/chernoff-bounds]
status: draft
---

<!-- Repaired 2026-12-30: algorithm block; the remark became prose with the proof of the gap-free bound (the book, Theorem 7.2, in our own steps); two paragraphs on optimism in MDPs (UCBVI as reported in section 38.9) and on contextual bandits (the confidence ellipsoid of chapter 19, one per arm), in our own words; the bonus on the estimated reward is the usual form. -->

<!-- Added 2026-12-03 from Lattimore and Szepesvári, Bandit Algorithms (2020), chapter 7 (the optimism principle, the UCB algorithm and its logarithmic regret bound), in our own wording. The proof is written out in our own steps with our own choice of the constants; the numbers in the example are our own. -->

Exploring for a fixed number of rounds needs a guess of how hard the problem is (@thm-etc-regret). Can the data decide how much each arm is explored? The answer here is *optimism in the face of uncertainty*: act as if each arm were as good as is plausible given the data. An arm that has been tried rarely has a wide range of plausible means, so it looks promising and is tried; an arm that has been tried often is judged on its average. Rewards lie in an interval of length $2$, so that for $s$ independent rewards of an arm with mean $\mu$ and empirical mean $\hat\mu$ (@thm-hoeffding-inequality),

$$
\Pr(\hat\mu-\mu\ge\varepsilon)\le e^{-s\varepsilon^2/2},\qquad \Pr(\mu-\hat\mu\ge\varepsilon)\le e^{-s\varepsilon^2/2}.
$$

::: {#def-ucb .definition name="Upper confidence bound (UCB)"}

Let $\hat\mu_i(t)$ be the empirical mean of the rewards of arm $i$ in the first $t$ rounds and $T_i(t)$ its number of pulls. For a confidence parameter $\delta\in(0,1)$, the *UCB index* of arm $i$ before round $t+1$ is

$$
\operatorname{UCB}_i(t)=\begin{cases}\infty&T_i(t)=0,\\[2pt]\displaystyle\hat\mu_i(t)+\sqrt{\frac{2\ln(1/\delta)}{T_i(t)}}&\text{otherwise,}\end{cases}
$$

and the *UCB algorithm* pulls, in round $t+1$, an arm maximizing $\operatorname{UCB}_i(t)$. The square root is the *exploration bonus*.

:::

By the tail bound, the index of an arm lies above its mean $\mu_i$ except with probability about $\delta$. The bonus is large for arms with few pulls and shrinks as $1/\sqrt{T_i}$ when the arm is pulled. Every arm is pulled once first, since an unpulled arm has index $\infty$.

With $\delta=1/n^2$, the choice of @thm-ucb-regret, the bonus is $\sqrt{4\ln n/T_i}$. A program keeps only the number of pulls $T_i$ and the sum $S_i$ of rewards of each arm.

```{=latex}
\begin{algorithm}
\caption{UCB}
\begin{algorithmic}
\INPUT $k$ arms, horizon $n$
\STATE $T_i\gets0$, $S_i\gets0$ for $i=1,\dots,k$
\FOR{$t=1,\dots,n$}
    \IF{some arm has $T_i=0$}
        \STATE $a\gets$ the smallest such $i$
    \ELSE
        \STATE $I_i\gets S_i/T_i+\sqrt{4\ln n/T_i}$ for all $i$
        \STATE $a\gets$ smallest $i$ with maximal $I_i$
    \ENDIF
    \STATE pull arm $a$, receive reward $x$
    \STATE $T_a\gets T_a+1$, $S_a\gets S_a+x$
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

Rewards in $[0,1]$, such as $0/1$ rewards, lie in an interval of length $2$, so everything here applies to them. A bonus half as large already has the same tail bound for them. A run of $14$ rounds with every index is in @exm-upper-confidence-bound-run.

::: {#exm-ucb-choice .example name="Choosing an arm"}

With horizon $n=100$ take $\delta=1/n^2$, so $2\ln(1/\delta)=4\ln100\approx18.4$. Arm A has been pulled $40$ times with $\hat\mu=0.50$, arm B $5$ times with $\hat\mu=0.40$. Then $\operatorname{UCB}_A=0.50+\sqrt{18.4/40}\approx1.18$ and $\operatorname{UCB}_B=0.40+\sqrt{18.4/5}\approx2.32$. UCB pulls B although its average is lower: with only $5$ pulls its mean could still be well above A's.

:::

::: {#fig-upper-confidence-bound-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=2.8cm,y=0.9cm]
\draw[->] (0,0) -- (2.65,0) node[lab,anchor=west] {value};
\foreach \x in {0,0.5,1,1.5,2,2.5} { \draw (\x,0.07) -- (\x,-0.07); \node[lab,tick] at (\x,-0.35) {\x}; }
\node[lab,anchor=east] at (-0.1,2) {A (40 pulls)};
\node[lab,anchor=east] at (-0.1,1) {B (5 pulls)};
\draw[faint] (0.5,2) -- (1.18,2);
\draw[hl] (1.18,1.85) -- (1.18,2.15);
\fill (0.5,2) circle (2pt);
\draw[faint] (0.4,1) -- (2.32,1);
\draw[hl] (2.32,0.85) -- (2.32,1.15);
\fill (0.4,1) circle (2pt);
\node[lab,tick] at (1.18,2.5) {1.18};
\node[lab,tick] at (2.32,1.5) {2.32};
\end{tikzpicture}
\end{center}
```

The values of @exm-ucb-choice. Dot: empirical mean; the line reaches up to the UCB index (marked). B's line is longer because it has few pulls, and its index is higher than A's, so UCB pulls B.

:::

::: {#thm-ucb-regret .theorem name="Regret of UCB"}

For rewards in an interval of length $2$ and horizon $n\ge2$, UCB with $\delta=1/n^2$ has

$$
R_n\ \le\ \sum_{i:\Delta_i>0}\Bigl(\frac{16\ln n}{\Delta_i}+3\Delta_i\Bigr).
$$

:::

::: {.proof}

For the analysis, let the rewards be generated in advance: for each arm $i$ an infinite independent sequence $X_{i,1},X_{i,2},\dots$ with the distribution $P_i$, where the $s$-th pull of arm $i$ returns $X_{i,s}$. This gives the same law for the whole interaction. Write $\hat\mu_{i,s}=\frac1s\sum_{u\le s}X_{i,u}$. Let arm $1$ be optimal and fix an arm $i$ with $\Delta_i>0$.

1. By @lem-regret-decomposition it is enough to show $E[T_i(n)]\le\frac{16\ln n}{\Delta_i^2}+3$ for every such $i$.

2. Put $u=\lceil16\ln n/\Delta_i^2\rceil$. Let $G$ be the event that both hold:
   (a) for all $s\in\{1,\dots,n\}$, $\hat\mu_{1,s}+\sqrt{2\ln(1/\delta)/s}>\mu_1$; that is, the index of arm $1$ never falls below its mean;
   (b) $\hat\mu_{i,u}+\sqrt{2\ln(1/\delta)/u}<\mu_1$.

3. *On $G$, $T_i(n)\le u$.* Otherwise there is a round at which arm $i$ has just been pulled for the $u$-th time and is pulled again. At that moment its index is $\hat\mu_{i,u}+\sqrt{2\ln(1/\delta)/u}$, which is below $\mu_1$ by (b), and so below the index of arm $1$ by (a). Then the algorithm would not pull $i$, a contradiction.

4. *(a) fails with probability at most $n\delta$.* For one $s$, failure means $\mu_1-\hat\mu_{1,s}\ge\sqrt{2\ln(1/\delta)/s}$, which has probability at most $e^{-\ln(1/\delta)}=\delta$ by the tail bound. Take the union over $s\le n$.

5. *(b) fails with probability at most $\delta$.* Here $\ln(1/\delta)=2\ln n$, so $u\ge16\ln n/\Delta_i^2$ gives $\sqrt{2\ln(1/\delta)/u}=\sqrt{4\ln n/u}\le\Delta_i/2$. Failure of (b) then forces $\hat\mu_{i,u}\ge\mu_1-\Delta_i/2=\mu_i+\Delta_i/2$, which has probability at most $e^{-u\Delta_i^2/8}\le e^{-2\ln n}=\delta$.

6. Hence $\Pr(G^c)\le(n+1)\delta=(n+1)/n^2$. Since $T_i(n)\le n$ always, $E[T_i(n)]\le u+n\Pr(G^c)\le u+1+\tfrac1n\le\frac{16\ln n}{\Delta_i^2}+3$. If $u>n$ the bound $T_i(n)\le n\le u$ holds trivially.

7. Multiply by $\Delta_i$ and sum over $i$.

:::

So UCB has regret of order $\sum_i\frac{\log n}{\Delta_i}$ without knowing any gap. For two arms this is the order that explore-then-commit reaches only with $m$ tuned to the unknown $\Delta$ (@prp-etc-two-arms). Arms with large gaps are soon pulled rarely; arms with small gaps are pulled more, but a pull of them costs little.

The bound is useless when some gap is tiny, since it divides by $\Delta_i$. A second bound uses no gaps: for every bandit,
$$
R_n\le8\sqrt{nk\ln n}+3\sum_i\Delta_i.
$$
To prove it, fix a threshold $\Delta>0$. The arms with $\Delta_i<\Delta$ cost at most $n\Delta$ in all, since there are only $n$ pulls. By step 1 of the proof above and @lem-regret-decomposition, the others cost at most
$$
\sum_{\Delta_i\ge\Delta}\Bigl(\frac{16\ln n}{\Delta_i}+3\Delta_i\Bigr)
\le\frac{16k\ln n}{\Delta}+3\sum_i\Delta_i.
$$
Now put $\Delta=4\sqrt{k\ln n/n}$: the two main terms are each $4\sqrt{nk\ln n}$. No algorithm can have worst-case regret of smaller order than $\sqrt{nk}$ (not proved here). The choice $\delta=1/n^2$ needs the horizon $n$ in advance; other versions let $\delta$ depend on the round.

Optimism also works when there are states. In a tabular MDP (finitely many states and actions), a simple form adds a bonus proportional to $1/\sqrt{N(s,a)}$ to the estimated reward, $N(s,a)$ the visit count, and plans with the estimated model. UCBVI, an algorithm of this kind for episodes of length $H$, has regret of leading order $\sqrt{HSAn}$ up to logarithms after $n$ steps, with $S$ states and $A$ actions (not proved here).

In a *contextual bandit* a feature vector $x$ is seen before choosing, and arm $a$ has mean reward $\theta_a^{\mathsf T}x$ with $\theta_a$ unknown. *LinUCB* fits $\theta_a$ by ridge regression on the rounds that pulled $a$:
$$
A_a=\lambda I+\sum xx^{\mathsf T},\qquad b_a=\sum rx,
$$
with $r$ the reward and $\lambda>0$, and $\hat\theta_a=A_a^{-1}b_a$. It pulls the arm with the largest
$$
\hat\theta_a^{\mathsf T}x+\beta\sqrt{x^{\mathsf T}A_a^{-1}x}.
$$
The square root is large when few earlier features point in the direction of $x$; $\beta>0$ sets the size of the bonus.
