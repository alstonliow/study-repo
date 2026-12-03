---
title: "Myerson's Lemma"
sources: [cs364a-3]
requires: [cs/agt/myerson-lemma/single-parameter-environments]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 3, in our own wording; proofs written out in steps. -->

::: {#thm-myerson-lemma .theorem name="Myerson's lemma"}

Fix a single-parameter environment (@def-single-parameter-environment).

1. An allocation rule $\mathbf x$ is implementable if and only if it is monotone.

2. If $\mathbf x$ is monotone, there is a unique payment rule $\mathbf p$ such that $(\mathbf x,\mathbf p)$ is DSIC and $p_i(0,\mathbf b_{-i})=0$ for all $i$ and $\mathbf b_{-i}$. It is given by
$$
p_i(b_i,\mathbf b_{-i})\;=\;b_i\,x_i(b_i,\mathbf b_{-i})-\int_0^{b_i}x_i(z,\mathbf b_{-i})\,dz .
$$

:::

For a piecewise constant $x_i(\cdot,\mathbf b_{-i})$ with $x_i(0,\mathbf b_{-i})=0$, jumping by $c_j$ at the breakpoints $z_1<\dots<z_\ell$ in $[0,b_i]$, the formula reads
$$
p_i(b_i,\mathbf b_{-i})=\sum_{j=1}^{\ell}z_j\,c_j ,
$$
the *critical-bid* form: the bidder pays, for each jump, the bid at which the jump happens.

::: {#fig-myersons-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.8cm,y=2.2cm]
\fill[shade] (0,0)--(2,0)--(2,0.4)--(0,0.4)--cycle;
\fill[shade] (0,0.4)--(5,0.4)--(5,1)--(0,1)--cycle;
\draw[->] (0,0)--(8,0) node[right,lab] {$z$};
\draw[->] (0,0)--(0,1.25) node[above,lab] {$x_i(z,\mathbf b_{-i})$};
\draw[bold] (0,0)--(2,0) (2,0.4)--(5,0.4) (5,1)--(7,1);
\draw[dashed,faint] (2,0)--(2,0.4) (5,0.4)--(5,1);
\node[tick] at (2,-0.12) {$z_1$};
\node[tick] at (5,-0.12) {$z_2$};
\node[tick] at (7,-0.12) {$b_i$};
\node[lab] at (1,0.2) {$z_1c_1$};
\node[lab] at (2.5,0.7) {$z_2c_2$};
\end{tikzpicture}
\end{center}
```

The payment $\sum_jz_jc_j$ is the shaded area between the allocation curve and the level $x_i(b_i,\mathbf b_{-i})$.

:::

The proof of the first half rests on comparing two bids.

::: {.proof}

Fix $i$ and $\mathbf b_{-i}$ and write $x(z)=x_i(z,\mathbf b_{-i})$, $p(z)=p_i(z,\mathbf b_{-i})$. Assume $(\mathbf x,\mathbf p)$ is DSIC.

*Necessity of monotonicity.*

1. A bidder with value $y$ prefers bidding $y$ to bidding $z$, and a bidder with value $z$ prefers bidding $z$ to bidding $y$:
$$
y\,x(y)-p(y)\ \ge\ y\,x(z)-p(z),\qquad z\,x(z)-p(z)\ \ge\ z\,x(y)-p(y).
$$

2. Rearranging gives the *payment difference sandwich*
$$
z\,\bigl(x(y)-x(z)\bigr)\ \le\ p(y)-p(z)\ \le\ y\,\bigl(x(y)-x(z)\bigr).
$$

3. The outer terms give $z\Delta\le y\Delta$ for $\Delta=x(y)-x(z)$, that is $(y-z)\Delta\ge 0$. For $y>z$ this means $\Delta\ge 0$: $x$ is nondecreasing.

*Uniqueness of the payments (piecewise constant $x$, $x(0)=0$).*

4. Let $y>z$ be so close that $x$ has at most one breakpoint $w\in(z,y]$ between them. If there is none, $\Delta=0$ and the sandwich gives $p(y)=p(z)$. If there is one, with jump $c$ at $w$, letting $z\uparrow w$ and $y\downarrow w$ in the sandwich gives $p(y)-p(z)\to w\,c$.

5. Summing these differences from $0$ (where $p(0)=0$) to $b_i$ gives $p(b_i)=\sum_jz_jc_j$, the payment above.

:::

::: {.proof}

*Sufficiency.* Let $x$ be monotone and define $p(b)=b\,x(b)-\int_0^bx(z)\,dz$ (so $p(0)=0$ and $p\ge 0$ because $x$ is nondecreasing). The utility of a bidder with value $v$ who bids $b$ is
$$
u(b)=v\,x(b)-p(b)=\int_0^bx(z)\,dz-(b-v)\,x(b).
$$

1. Truthful bidding gives $u(v)=\int_0^vx(z)\,dz\ge 0$.

2. If $b>v$: $u(b)=\int_0^vx(z)\,dz+\int_v^b\bigl(x(z)-x(b)\bigr)dz\le u(v)$, because $x(z)\le x(b)$ for $z\le b$.

3. If $b<v$: $u(b)=\int_0^bx(z)\,dz+(v-b)\,x(b)\le\int_0^bx(z)\,dz+\int_b^vx(z)\,dz=u(v)$, because $x(z)\ge x(b)$ for $z\ge b$.

4. So no bid beats $b=v$ for any $\mathbf b_{-i}$, and the mechanism is DSIC.

:::

::: {#exm-myerson-single-item .example name="Vickrey from Myerson"}

The allocation rule "highest bidder wins" is monotone. For bidder $i$ and $B=\max_{j\ne i}b_j$, $x_i(z,\mathbf b_{-i})$ jumps from $0$ to $1$ at $z=B$. Myerson's payment of a winner is $B\cdot 1$, the second-highest bid, and losers pay $0$: this is the Vickrey auction (@def-vickrey-auction). Since the lemma fixes the payments of a monotone rule, every DSIC auction that always awards the item to the highest bidder and charges losers nothing has these payments: the Vickrey auction is the only such auction.

:::

::: {#rmk-myersons-lemma-design .remark}

The lemma turns mechanism design into algorithm design. Choose any monotone allocation rule that does what you want (high surplus, say); the payments are then forced. The rest of the part uses this recipe with a *design approach* in three steps: (1) assume truthful bids and write down the goal as an allocation rule; (2) check that the rule is monotone; (3) compute the payments with Myerson's formula.

:::
