::: {.problem #prob-cs364ae-8-q69 origin="external" source="cs364ae-8-q69"}
Exhibit a game with a pure Nash equilibrium and an initial outcome from which best-response dynamics cycles forever.

[Hint: a game with two players and three strategies per player should be plenty.]
:::

::: {.problem #prob-cs364ae-8-q70 origin="external" source="cs364ae-8-q70"}
Suppose a finite cost-minimization game admits a function $\Phi$ with the property that, for every outcome $s$, every player $i$, and every deviation $s_i'$ with $C_i(s_i',s_{-i})<C_i(s)$, $\Phi(s_i',s_{-i})<\Phi(s)$. Is this enough to conclude that the game has at least one PNE?
:::

::: {.problem #prob-cs364ae-8-q71 origin="external" source="cs364ae-8-q71"}
Recall the result from lecture: in every atomic selfish routing game such that all $k$ players share the same source vertex and same sink vertex, and such that $c_e(x+1)\in[c_e(x),\alpha\cdot c_e(x)]$ for every $e\in E$ and positive integer $x$, MaxGain $\epsilon$-best-response-dynamics converges to an $\epsilon$-pure Nash equilibrium in $O\!\left(\frac{k\alpha}\epsilon\log\frac{\Phi(s^0)}{\Phi_{\min}}\right)$ iterations. Here $s^0$ is the initial state, $\Phi_{\min}$ is the minimum value of $\Phi$, and in every iteration of MaxGain $\epsilon$-best-response dynamics, among all players that have an $\epsilon$-move (i.e., a deviation $s_i'$ such that $C_i(s_i',s_{-i})<(1-\epsilon)C_i(s)$), the one with maximum (absolute) gain $C_i(s)-C_i(s_i',s_{-i})$ is chosen.

Show that the same result holds for the MaxRelativeGain variant of $\epsilon$-best-response dynamics, where among all players with an $\epsilon$-move, the one with maximum relative gain $[C_i(s)-C_i(s_i',s_{-i})]/C_i(s)$ is chosen.
:::

::: {.problem #prob-cs364ap-5-q30 origin="external" source="cs364ap-5-q30"}
Recall atomic selfish routing games with parallel edges (two vertices, a common source $s$ and a common sink $t$, and $m$ parallel edges from $s$ to $t$). This problem considers the generalization in which players can have different cost functions: each player $j$ incurs a cost $c_i^j(k)$ on the $i$th edge if it is one of $k$ players using the edge. Assume that for each fixed $j$ and $i$, $c_i^j(k)$ is nondecreasing in $k$.

Consider the version of best-response dynamics in which you begin at an arbitrary outcome, and as long as the current outcome is not a (pure-strategy) Nash equilibrium, an arbitrary player who can benefit by deviating is allowed to switch its strategy (i.e., its chosen edge). Assume that a deviating player switches to its best (i.e., cost-minimizing) strategy. You can assume that there are no ties, with all $c_i^j(k)$'s distinct.

Solve two of the following four problems for full credit. You will receive extra credit for each problem after the first two that you solve.

(i) Prove that best-response dynamics need not converge.

(ii) Prove that, despite (i), a pure-strategy Nash equilibrium always exists.

(iii) Give a polynomial-time algorithm for computing a pure-strategy Nash equilibrium.

(iv) Show that if there are only two edges, then best-response dynamics converges to a pure-strategy Nash equilibrium.
:::
