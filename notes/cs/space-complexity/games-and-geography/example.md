<!-- Added 2026-12-09: examples after Sipser 3e (Example 8.10) in our own words. -->

::: {#exm-formula-game-two .example name="Two formula games" level="easy"}

*Problem:* In the formula game (@def-formula-game), who wins on
$\phi_1=\exists x_1\,\forall x_2\,\exists x_3\,[(x_1\vee x_2)\wedge(x_2\vee x_3)\wedge(\bar x_2\vee\bar x_3)]$
and on
$\phi_2=\exists x_1\,\forall x_2\,\exists x_3\,[(x_1\vee x_2)\wedge(x_2\vee x_3)\wedge(x_2\vee\bar x_3)]$?

*Solution:*

1. *Order of play.* In both games E sets $x_1$, then A sets $x_2$, then E sets $x_3$. By @thm-formula-game-pspace-complete, E wins iff the quantified formula is true.

2. *$\phi_1$: a strategy for E.* E sets $x_1=1$, which satisfies the first clause. After A's move $x_2$, E sets $x_3=\bar x_2$. Then $x_2\vee x_3=x_2\vee\bar x_2=1$ and $\bar x_2\vee\bar x_3=\bar x_2\vee x_2=1$. All three clauses hold whatever A did, so E wins and $\phi_1$ is true.

3. *A sample play of $\phi_1$.* E: $x_1=1$; A: $x_2=0$; E: $x_3=1$. The clauses read $1$, $0\vee1=1$, $1\vee0=1$, so E wins.

4. *$\phi_2$: a strategy for A.* Whatever E sets for $x_1$, A sets $x_2=0$. The last two clauses become $x_3$ and $\bar x_3$, which cannot both be true, so the conjunction is false whatever E plays for $x_3$. So A wins and $\phi_2$ is false.

5. *The change.* Replacing the last clause $(\bar x_2\vee\bar x_3)$ by $(x_2\vee\bar x_3)$ turns a game E wins into one A wins.

:::

::: {#exm-alternating-padding .example name="Padding with dummy quantifiers" level="easy"}

*Problem:* The formula game needs alternating quantifiers. Rewrite $\phi=\exists x\,\exists y\,\forall z\,[\psi]$ as an alternating formula with the same truth value.

*Solution:*

1. *Insert a dummy.* Add a fresh variable $d$ that does not occur in $\psi$, in the place where the alternation is missing: $\phi'=\exists x\,\forall d\,\exists y\,\forall z\,[\psi]$.

2. *Same truth value.* For fixed $x$, the formula $\forall d\,\exists y\,\forall z\,[\psi]$ does not depend on $d$, so it has the value of $\exists y\,\forall z\,[\psi]$. Hence $\phi'$ is true iff $\phi$ is true.

3. *Size.* The change adds a constant number of symbols per inserted quantifier, so the construction is polynomial. This is the padding used in the proof of @thm-formula-game-pspace-complete.

:::
