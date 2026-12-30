---
title: "Linear Programming"
sources: [mit6046-15, clrs3e-29]
requires: [cs/algorithms/randomized-algorithms, cs/graph-optimization/maximum-flow, math/combinatorial-optimization/polyhedra/lp-duality]
aliases: [cs/algorithm-design/linear-programming, cs/algorithm-topics/linear-programming]   # old ids (moved)
relations:
  related: [math/optimization/convex-problems/linear-and-quadratic-programs]
status: draft
---

<!-- Added 2026-11-17 from MIT 6.046 (Spring 2015), Lecture 15, in our own wording; example our own (checked by computation); proofs written out in steps. -->

How large or small can a linear function be when its variables must satisfy linear inequalities, how does one prove that a point is optimal, and how is one found?

::: {#def-linear-program .definition name="Linear program"}

A *linear program* (LP) asks to maximise or minimise a linear function of real variables $x_1,\dots,x_n$ subject to linear constraints (equalities or non-strict inequalities). In *standard form* it reads: maximise $c^{\mathsf T}x$ subject to $Ax\le b$ and $x\ge0$, for given $c\in\mathbb R^n$, $A\in\mathbb R^{m\times n}$ and $b\in\mathbb R^m$. A point satisfying the constraints is *feasible*; the feasible points form a convex polyhedron.

:::

Every LP can be put in standard form: minimising $c^{\mathsf T}x$ is maximising $-c^{\mathsf T}x$; an equality is two inequalities; $\ge$ becomes $\le$ after multiplying by $-1$; and a variable without a sign constraint is written as $x'-x''$ with $x',x''\ge0$.

::: {#exm-lp-campaign .example name="Spending on campaigns"}

A campaign can spend on two kinds of advertising. Each unit of the first kind wins $2$ votes in a city and $1$ in the country; each unit of the second wins $1$ and $3$. At least $8$ votes are needed in each region. Minimise the total spending $x_1+x_2$ subject to
$$2x_1+x_2\ge8,\qquad x_1+3x_2\ge8,\qquad x_1,x_2\ge0.$$
The optimum is at the corner where both constraints are tight: $x_1=\frac{16}5$, $x_2=\frac85$, with cost $\frac{24}5$. Each corner of the feasible region is the intersection of two tight constraints, and when an optimum and a corner exist, some corner is optimal (@thm-optimal-vertex).

:::

::: {#fig-linear-programming-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.5cm,y=0.5cm]
\draw[->] (0,0) -- (8.6,0) node[lab, anchor=west] {$x_1$};
\draw[->] (0,0) -- (0,8.6) node[lab, anchor=south] {$x_2$};
\fill[tintA] (0,8.4) -- (0,8) -- (3.2,1.6) -- (8,0) -- (8.4,0) -- (8.4,8.4) -- cycle;
\draw[faint] (0,8) -- (4.2,-0.4); \draw[faint] (0,2.67) -- (8.4,-0.13);
\draw[emph] (0,8) -- (3.2,1.6) -- (8,0);
\draw[faint, dashed] (0,4.8) -- (4.8,0);
\fill (3.2,1.6) circle[pt]; \node[lab,tick, anchor=west] at (3.35,1.75) {$(\frac{16}5,\frac85)$};
\node[lab,tick] at (5.6,5.6) {feasible};
\node[lab,tick, anchor=west] at (4.85,0.35) {$x_1+x_2=\frac{24}5$};
\end{tikzpicture}
\end{center}
```

The feasible region of the campaign example (shaded, unbounded upwards). The objective $x_1+x_2$ is smallest at the corner $(\frac{16}5,\frac85)$ where both constraints are tight; the dashed line is the level set $x_1+x_2=\frac{24}5$, which touches the region only there.

:::

## Duality

<!-- 2026-11-26: the duality blocks def-dual-lp, thm-weak-duality and thm-strong-duality were merged into math/combinatorial-optimization/polyhedra/lp-duality (owner decision, best-version rule), which also proves strong duality. -->

Every LP has a *dual* LP with one variable $y_i$ per primal constraint (@def-dual-lp): the dual of "maximise $c^{\mathsf T}x$ subject to $Ax\le b$, $x\ge0$" is "minimise $b^{\mathsf T}y$ subject to $A^{\mathsf T}y\ge c$, $y\ge0$". Any dual feasible $y$ *certifies* an upper bound on the primal optimum (weak duality, @thm-weak-duality), and the best such bound equals the optimum (strong duality, @thm-strong-duality); both are proved in @sec-math-combinatorial-optimization-polyhedra-lp-duality.

In the example above, multiplying the constraints by $y_1=\frac25$ and $y_2=\frac15$ and adding gives $x_1+x_2\ge\frac{24}5$, which proves that $\frac{24}5$ is optimal.

### Maximum flow and minimum cut

Duality applied to flows gives back the max-flow min-cut theorem. Give each vertex a number $p_v$: it is the multiplier of the conservation equation at $v$, and a cut is the special case where every $p_v$ is $0$ or $1$.

::: {#prp-flow-dual .proposition name="The dual of maximum flow is minimum cut"}

In a flow network with finite capacities $c_{uv}$, the maximum flow is the linear program that maximises the net flow $|f|$ out of $s$ subject to $0\le f_{uv}\le c_{uv}$ on every edge and conservation at every $u\ne s,t$. Its dual is: minimise $\sum_{uv}c_{uv}d_{uv}$ subject to
$$d_{uv}\ge p_u-p_v,\quad d_{uv}\ge0,\quad p_s=1,\quad p_t=0.$$
The optimum of the dual is the minimum capacity of an $s$-$t$ cut.

:::

::: {.proof}

1. This program has the same maximum as in @def-flow-network: a flow $f$ there gives $f_{uv}=\max(f(u,v),0)$, and back $f(u,v)=f_{uv}-f_{vu}$, with the same value.

2. In $\sum_{uv}f_{uv}(p_u-p_v)$, each $p_u$ multiplies the net flow out of $u$. That is $0$ except at $s$ and $t$, and $p_s=1$, $p_t=0$. So for every flow
$$|f|=\sum_{uv}f_{uv}(p_u-p_v)\le\sum_{uv}c_{uv}d_{uv}.$$
These are the multipliers of @def-dual-lp: $d_{uv}$ belongs to $f_{uv}\le c_{uv}$, $p_u$, of any sign, to the conservation at $u$, and $d_{uv}-p_u+p_v\ge0$ to $-f_{uv}\le0$. So this is the dual.

3. A cut $(S,T)$ gives a feasible dual point: $p=1$ on $S$ and $0$ on $T$, and $d_{uv}=1$ exactly on the edges from $S$ to $T$. Its value is $c(S,T)$. So the dual optimum is at most the minimum cut.

4. Conversely, take an optimal $(p,d)$ (it exists by @thm-strong-duality), draw $\theta$ uniformly in $(0,1)$ and let $S=\{v:p_v>\theta\}$. Then $s\in S$ and $t\notin S$.

5. The edge $uv$ leaves $S$ only if $p_v\le\theta<p_u$, which has probability at most $\max(0,p_u-p_v)\le d_{uv}$. So the expected capacity of the cut is at most the dual optimum, and some cut is that cheap.

:::

The flow program is feasible ($f=0$) and so is its dual, so by @thm-strong-duality their optima are equal. The maximum flow therefore equals the minimum cut: a second proof of @thm-max-flow-min-cut.

## Solving linear programs

The *simplex method* (Dantzig, 1947) walks from corner to corner of the feasible region and never makes the objective worse. To run it by hand on a standard form with $b\ge0$, write one *slack variable* per constraint and name the objective $z$:
$$x_{n+i}=b_i-\sum_{j=1}^na_{ij}x_j\ge0,\qquad z=c^{\mathsf T}x.$$
This is the *slack form*. The variables on the left are *basic*. Setting all the others to $0$ gives a feasible point.

A *pivot* picks a non-basic $x_e$ with a positive coefficient in $z$ and raises it until the first basic variable $x_l$ reaches $0$. That is the row with the smallest ratio of constant to the amount lost per unit of $x_e$. Then it solves that row for $x_e$ and substitutes the result everywhere. If no row limits $x_e$, the program is unbounded.

When no coefficient in $z$ is positive, $z$ is a constant $v$ plus terms that are at most $0$, so the current point, of value $v$, is optimal.

Choosing the smallest eligible index for both $e$ and $l$ (*Bland's rule*) never repeats a set of basic variables, so the method stops (not proved here). If some $b_i<0$, a starting point comes from an auxiliary program (@exm-simplex-auxiliary-program). The same method for equality constraints is @def-simplex-method.

In the pseudocode, row $i\in B$ reads $x_i=\beta_i-\sum_{j\in N}\alpha_{ij}x_j$, and $z=v+\sum_{j\in N}\gamma_jx_j$.

```{=latex}
\begin{algorithm}
\caption{Simplex on the slack form, $b\ge0$}
\begin{algorithmic}
\INPUT $A$, $b\ge0$, $c$
\OUTPUT optimal $x$, $y$, $v$, or ``unbounded''
\STATE $N\gets\{1..n\}$; $B\gets\{n{+}1..n{+}m\}$; $v\gets0$
\STATE $\alpha_{n+i,j}\gets a_{ij}$; $\beta_{n+i}\gets b_i$; $\gamma_j\gets c_j$
\STATE all other entries of $\alpha$, $\gamma$ are $0$
\WHILE{some $j\in N$ has $\gamma_j>0$}
    \STATE $e\gets$ the smallest such $j$
    \IF{no $i\in B$ has $\alpha_{ie}>0$}
        \RETURN unbounded
    \ENDIF
    \STATE $l\gets\arg\min\{\beta_i/\alpha_{ie}:\alpha_{ie}>0\}$
    \STATE \COMMENT{ties: smallest $i$}
    \STATE $\alpha_{ll}\gets1$; divide $\beta_l$, row $\alpha_l$ by $\alpha_{le}$
    \STATE move row $l$ and $\beta_l$ to the index $e$; $\alpha_{ee}\gets0$
    \FOR{every other basic row $i$}
        \STATE $t\gets\alpha_{ie}$; $\alpha_{ie}\gets0$; $\alpha_{il}\gets0$
        \STATE $\beta_i\gets\beta_i-t\beta_e$; $\alpha_i\gets\alpha_i-t\alpha_e$
    \ENDFOR
    \STATE $t\gets\gamma_e$; $\gamma_e\gets0$; $\gamma_l\gets0$
    \STATE $v\gets v+t\beta_e$; $\gamma\gets\gamma-t\alpha_e$
    \STATE swap $e$ and $l$ between $N$ and $B$
\ENDWHILE
\STATE $x_j\gets\beta_j$ if $j\in B$, else $0$, for $j\le n$
\STATE $y_i\gets-\gamma_{n+i}$ \COMMENT{$0$ if basic}
\RETURN $x$, $y$, $v$
\end{algorithmic}
\end{algorithm}
```

The last slack form also solves the dual: take $y_i$ to be minus the coefficient of the slack $x_{n+i}$ in $z$. Writing $\bar c_j$ for the final coefficient of $x_j$, $j\le n$, the last line of the slack form says that for every $x$
$$c^{\mathsf T}x=v+\sum_j\bar c_jx_j-\sum_iy_i(b_i-a_i^{\mathsf T}x),$$
with all $\bar c_j\le0$ and $y\ge0$. Comparing coefficients of $x_j$ gives $A^{\mathsf T}y\ge c$, and comparing constants gives $b^{\mathsf T}y=v$. So $y$ is a dual point with the same value. A full run is @exm-linear-programming-simplex.

Simplex is fast in practice but takes exponentially many steps on some inputs. The *ellipsoid method* (Khachiyan, 1979) was the first polynomial-time algorithm, but it is slow in practice. *Interior-point methods* (Karmarkar, 1984) move through the inside of the region; they are polynomial and practical. None of these three claims is proved here.

If the variables must be *integers*, the problem (integer linear programming) is NP-hard (@sec-cs-time-complexity-np-complete-reductions).

Many problems are linear programs: maximum flow, shortest paths, and diet, production and transport planning. For shortest paths from $s$ to $t$, with $t$ reachable and no negative cycle, maximise $d(t)$ subject to $d(v)\le d(u)+w(u,v)$ on every edge and $d(s)=0$; it is worked in @exm-lp-shortest-path.
<!-- Added 2026-12-09: examples after CLRS 3e (Section 29.2, shortest paths as a linear program) in our own words. -->
<!-- 2026-12-29: slack form, pivot rule, dual reading and prp-flow-dual added after MIT 6.046 Lecture 15 and CLRS 3e Chapter 29, in our own words; the former remark is now prose. -->
