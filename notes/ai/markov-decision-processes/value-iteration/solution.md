<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs221hw-4-q1" status="draft"}
With $\gamma=1$, $Q_i(s,a)=\sum_{s'}T(s,a,s')\big(\text{Reward}(s,a,s')+V^*_{i-1}(s')\big)$ and $V^*_i(s)=\max_a Q_i(s,a)$. End states keep value $0$; moving to $-2$ earns $10$, to $+2$ earns $50$, any other move $-5$.

**(a)** Iteration $i=1$ (all $V^*_0=0$):

1. $s=-1$: $a_1$: $0.8(10)+0.2(-5)=7$; $a_2$: $0.7(10)+0.3(-5)=5.5$. Max $7$.
2. $s=0$: $a_1$: $0.8(-5)+0.2(-5)=-5$; $a_2$: $0.7(-5)+0.3(-5)=-5$. Max $-5$.
3. $s=+1$: $a_1$: $0.8(-5)+0.2(50)=6$; $a_2$: $0.7(-5)+0.3(50)=11.5$. Max $11.5$.

So $V^*_1=(0,\ 7,\ -5,\ 11.5,\ 0)$ on $(-2,-1,0,+1,+2)$.

Iteration $i=2$:

1. $s=-1$: $a_1$: $0.8(10)+0.2(-5-5)=6$; $a_2$: $0.7(10)+0.3(-5-5)=4$. Max $6$.
2. $s=0$: $a_1$: $0.8(-5+7)+0.2(-5+11.5)=2.9$; $a_2$: $0.7(-5+7)+0.3(-5+11.5)=3.35$. Max $3.35$.
3. $s=+1$: $a_1$: $0.8(-5-5)+0.2(50)=2$; $a_2$: $0.7(-5-5)+0.3(50)=8$. Max $8$.

So $V^*_2=(0,\ 6,\ 3.35,\ 8,\ 0)$.

**(b)** Using $V^*_2$:

1. $s=-1$: $a_1$: $0.8(10)+0.2(-5+3.35)=7.67$; $a_2$: $0.7(10)+0.3(-5+3.35)=6.505$. $\pi^*(-1)=a_1$.
2. $s=0$: $a_1$: $0.8(-5+6)+0.2(-5+8)=1.4$; $a_2$: $0.7(-5+6)+0.3(-5+8)=1.6$. $\pi^*(0)=a_2$.
3. $s=+1$: $a_1$: $0.8(-5+3.35)+0.2(50)=8.68$; $a_2$: $0.7(-5+3.35)+0.3(50)=13.845$. $\pi^*(+1)=a_2$.
:::

::: {.solution for="prob-cs188hw-4-q1" status="draft"}
All numbers were checked by value iteration (@def-value-iteration) in Python. In the first grid only exiting pays, so a plan that exits from a square after $k$ moves is worth $\gamma^{k}$ times that square's reward. From $H$: Up enters $E$ at once ($-25\gamma$); Left leads along $H,G,D,A$ ($125\gamma^{3}$); Right leads to $I$ and then $F$ ($25\gamma^{2}$). ($I$ cannot reach $C$ without entering $F$.) Down from $H$ stays in place; it only wastes a step, and with $\gamma=1$ its Q-value $\gamma V^*(H)$ merely ties with the optimal one, so like the handout we compare Up, Left and Right.

1. **Left:** $125$ against $25$ and $-25$.
2. **Left and Right (tie):** $125\cdot\frac{1}{125}=1$ and $25\cdot\frac{1}{25}=1$, both above $-5$.
3. **Right:** $25\cdot\frac{1}{100}=0.25$ beats $125\cdot\frac{1}{1000}=0.125$.
4. **0.9 and 1** (exactly $p>\frac34$). With $\gamma=1$, $V(G)=125$ and $V(E)=-25$. Left is worth $Q_L=-25p+125(1-p)=125-150p$. Right is worth $Q_R=p\,V(I)-25(1-p)$ with $V(I)=\max(25,V(H))$. Where Right is optimal, $V(H)=Q_R<25$, so $V(I)=25$ and $Q_R=50p-25$; then $Q_R>Q_L$ iff $200p>150$. For $p=0.9$: $Q_R=20>-10=Q_L$; for $p=0.5$: Left gives $50$ while Right gives only $12.5$.
5. **0.5, 0.9 and 1** (exactly $p>\frac{21}{43}\approx0.488$). Now $V(D)=12.5$, $V(G)=1.25$ and $V(I)=\gamma\cdot25=2.5$, so
$$
Q_R=\tfrac1{10}\bigl(2.5p-25(1-p)\bigr)=2.75p-2.5,\qquad Q_L=\tfrac1{10}\bigl(-25p+1.25(1-p)\bigr)=0.125-2.625p,
$$
and $Q_R>Q_L$ iff $5.375p>2.625$; both beat Up ($-2.5$) for $p>0$. (If staying in place forever, worth $0$, is admitted as an option, Right is strictly best only when $Q_R>0$, that is $p>\frac{10}{11}$, leaving only $p=1$.)
6. **$V^*(A)=100$, $V^*(C)=100$, $\pi^*(A)=$ Right.** From $C$, Down enters $D$ for $+100$ (Up gives $-100$, Right $-50$, Left back to $A$). From $A$, Right reaches $C$ for $0+100$, while Down costs $-1$ at $B$ before reaching $D$ ($99$).
7. **$V(A)=25$, $V(C)=25$.** Without Left, the two best actions at $C$ are Down ($100$) and Right ($-50$), so $V(C)=\frac12\cdot100+\frac12\cdot(-50)=25$, and $A$ still goes Right: $V(A)=0+25=25$.
8. **$V(A)=99$, $\pi(A)=$ Down.** Going Right is now worth $25$, while Down to $B$ ($-1$) and then Right to $D$ ($+100$) is worth $99$.
:::

::: {.solution for="prob-value-iteration-code" status="draft"}
```{.python}
import numpy as np


def value_iteration(T, R, end, gamma, tol=1e-10):
    """Return (V, pi) for the MDP with transition array T and reward array R."""
    V = np.zeros(T.shape[0])
    while True:
        # Q[s, a] = sum_t T[s, a, t] (R[s, a, t] + gamma V[t])
        Q = np.einsum("sat,sat->sa", T, R + gamma * V)
        new = np.where(end, 0.0, Q.max(axis=1))
        done = np.max(np.abs(new - V)) < tol
        V = new
        if done:
            return V, np.argmax(Q, axis=1)
```

1. `R + gamma * V` broadcasts $V$ over the last axis, so entry $(s,a,t)$ is $\text{Reward}(s,a,t)+\gamma V(t)$; weighting by $T$ and summing over $t$ gives all Q-values at once.
2. End states are reset to $0$ in every iteration, as in the definition.
3. `np.argmax` returns the first maximal index, which is the smallest tied action. The policy is computed from the Q-values of the last iteration, which agree with the returned $V$ up to the tolerance.
4. In the tests, `best_by_brute_force` checks the result independently: for each of the $2^S$ deterministic policies it solves the linear equations $V=r_\pi+\gamma P_\pi V$ of policy evaluation and keeps the best value of each state.
:::

::: {.solution for="prob-cs234hw-1-q1" status="draft"}
**(a)** Yes, for example $H=5$.

1. Reaching $10$ from $3$ takes at least $7$ buys, so for $H<7$ the only rewards are sales, of $+1$ each.

2. Selling only earns $3$, since there are $3$ items. The run sell, sell, sell, buy, sell earns $4$, which is the best with $5$ steps: at most $3+b$ sales are possible with $b$ buys, and $(3+b)+b\le5$ gives $b\le1$.

3. So every optimal behaviour for $H=5$ contains both a buy and a sell.

**(b)** Yes. With a small $\gamma$ the $+100$, which arrives at the $7$th step at the earliest and so is worth at most $100\gamma^6$, is negligible against sales made now. The optimal policy then sells at $3,2,1$, buys at $0$, sells at $1$, and so on, never going above $3$. (Value iteration confirms this for $\gamma=0.5$; at $\gamma=0.6$ the optimal policy stocks up. Very close to $1$ it stops again, because buying and selling for ever is then worth more than one $+100$ that ends the episode.)

**(c)** Yes: $H=1$ and $\gamma=0$. In both, the optimal action in every state maximises the immediate reward: sell, except at $s=9$, where buy earns $100$ (at $s=0$ both actions earn $0$).

**(d)** No. For $H=9$ the best return is $101$: one sale and eight buys, which visits some state twice and sells there once and buys there once. No stationary policy can do that, and for every $\gamma$ the infinite-horizon problem has a stationary optimal policy.
:::

::: {.solution for="prob-cs234hw-1-q3" status="draft"}
**(a)** For every $s$, the rewards cancel:
$$
\begin{aligned}
\big\lvert(B^\pi V)(s)-(B^\pi V')(s)\big\rvert
&=\gamma\,\Big\lvert\sum_{s'}p(s'\mid s,\pi(s))\big(V(s')-V'(s')\big)\Big\rvert\\
&\le\gamma\sum_{s'}p(s'\mid s,\pi(s))\,\big\lvert V(s')-V'(s')\big\rvert\\
&\le\gamma\lVert V-V'\rVert .
\end{aligned}
$$
Take the maximum over $s$.

**(b)** Let $V=B^\pi V$ and $V'=B^\pi V'$. By (a), $\lVert V-V'\rVert=\lVert B^\pi V-B^\pi V'\rVert\le\gamma\lVert V-V'\rVert$, so $(1-\gamma)\lVert V-V'\rVert\le0$. Since $\gamma<1$, $V=V'$.

**(c)** $B^\pi V'(s)-B^\pi V(s)=\gamma\sum_{s'}p(s'\mid s,\pi(s))\big(V'(s')-V(s')\big)\ge0$, as every term is non-negative.

**(d)** Exactly for $V=V^\star$: $\lVert BV-V\rVert=0$ means $BV=V$, and $B$ is a contraction with the single fixed point $V^\star$.

**(e)**

1. Insert $B^\pi V$ and use $V^\pi=B^\pi V^\pi$ and (a):
$$
\begin{aligned}
\lVert V-V^\pi\rVert&\le\lVert V-B^\pi V\rVert+\lVert B^\pi V-B^\pi V^\pi\rVert\\
&\le\lVert V-B^\pi V\rVert+\gamma\lVert V-V^\pi\rVert .
\end{aligned}
$$

2. Solve for $\lVert V-V^\pi\rVert$.

3. The same two steps with $B$, $V^\star=BV^\star$ and the contraction property of $B$ give $\lVert V-V^\star\rVert\le\lVert V-BV\rVert/(1-\gamma)$.

**(f)** As $\pi$ is greedy for $V$, $B^\pi V=BV$. So (e) gives both $\lVert V-V^\pi\rVert\le\frac{\varepsilon}{1-\gamma}$ and $\lVert V-V^\star\rVert\le\frac{\varepsilon}{1-\gamma}$. Hence
$$V^\pi(s)\ge V(s)-\frac{\varepsilon}{1-\gamma}\ge V^\star(s)-\frac{2\varepsilon}{1-\gamma}.$$

**(g)** Any setting where a policy must meet a minimum standard before it is used, for example a dosing policy for patients: the bound guarantees how much worse than optimal it can be at most.

**(h)** No. The bound only puts both values within $\frac{2\varepsilon}{1-\gamma}$ of $V^\star$. Take $\gamma=\frac12$ and states $s_0,g,z$: from $s_0$ one action leads to $g$ and one to $z$, both with reward $0$; $g$ loops with reward $1$, $z$ loops with reward $0$. Write values in the order $(s_0,g,z)$. Both $V=(2,4,0)$ and $V'=(1,\frac12,2)$ have $\varepsilon=1$. The greedy policy of $V$ goes to $g$ and that of $V'$ goes to $z$, so $V^\pi(s_0)=1$ and $V^{\pi'}(s_0)=0$.

**(i)** No policy is better than the optimal one, so $V^\pi\le V^\star\le V$. Hence, by (e) and $B^\pi V=BV$,
$$V^\star(s)-V^\pi(s)\le V(s)-V^\pi(s)\le\frac{\varepsilon}{1-\gamma}.$$

**(j)** $B$ is monotone, as in (c): $U\le U'$ implies $BU\le BU'$. From $BV\le V$ we get by induction $B^{n+1}V\le B^nV\le V$. Letting $n\to\infty$, $B^nV\to V^\star$, so $V^\star\le V$.

**(k)**

1. Since $V^\pi=B^\pi V^\pi$ and $BV=B^\pi V$,
$$\lVert V^\pi-BV\rVert\le\gamma\lVert V^\pi-V\rVert\le\frac{\gamma\varepsilon}{1-\gamma}.$$

2. In the same way $\lVert V^\star-BV\rVert=\lVert BV^\star-BV\rVert\le\gamma\lVert V^\star-V\rVert\le\frac{\gamma\varepsilon}{1-\gamma}$.

3. By the triangle inequality, $V^\pi(s)\ge V^\star(s)-\frac{2\gamma\varepsilon}{1-\gamma}$.

4. If $V^\star\le V$, monotonicity gives $V^\star=BV^\star\le BV$. So $V^\star(s)-V^\pi(s)\le BV(s)-V^\pi(s)\le\frac{\gamma\varepsilon}{1-\gamma}$ by step 1.
:::
