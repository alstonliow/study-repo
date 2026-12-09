<!-- Added 2026-12-09: examples after Sipser 3e (Example 9.25 and 9.29, the circuit-to-formula construction of Theorem 9.34) in our own words. -->

::: {#exm-parity-circuit .example name="Parity with a linear-size circuit" level="easy"}

*Problem:* Let $\mathrm{parity}_n(x_1,\dots,x_n)=1$ iff the number of ones is odd. Give circuits for it (@def-boolean-circuit) of size $O(n)$ and show that the language of strings with an odd number of ones has circuit complexity $O(n)$ (@def-circuit-family).

*Solution:*

1. The exclusive or of two bits is $x\oplus y=(x\wedge\neg y)\vee(\neg x\wedge y)$. This uses two $\neg$ gates, two $\wedge$ gates and one $\vee$ gate, so $5$ gates.

2. $\mathrm{parity}_n=x_1\oplus x_2\oplus\dots\oplus x_n$, because $\oplus$ is associative and $a\oplus b$ is the sum of $a,b$ modulo $2$. Put the $n$ inputs at the leaves of a binary tree of $\oplus$ blocks. A tree with $n$ leaves has $n-1$ internal nodes.

3. The circuit therefore has at most $5(n-1)$ gates, which is $O(n)$, and the family $(C_n)$ with $C_n$ this circuit decides the language. For $n=4$ the tree is $(x_1\oplus x_2)\oplus(x_3\oplus x_4)$, with $15$ gates, and on input $1011$ the two lower blocks give $1$ and $0$ and the top block gives $1$: three ones, odd, accepted.

:::

::: {#exm-circuit-to-formula .example name="From a circuit to a 3-CNF formula" level="medium"}

*Problem:* Apply the reduction of @thm-3sat-via-circuits to the circuit $C$ with inputs $x_1,x_2$, a gate $g_1=\neg x_1$, a gate $g_2=g_1\wedge x_2$, and output gate $g_2$. Show that $C$ and the formula have matching satisfiability.

*Solution:*

1. The variables are $x_1,x_2,g_1,g_2$.

2. The $\neg$ gate $g_1$ contributes $(x_1\vee g_1)\wedge(\neg x_1\vee\neg g_1)$.

3. The $\wedge$ gate $g_2$ with inputs $g_1,x_2$ contributes $(\neg g_1\vee\neg x_2\vee g_2)\wedge(g_1\vee\neg g_2)\wedge(x_2\vee\neg g_2)$.

4. The output clause is $(g_2)$, padded to $(g_2\vee g_2\vee g_2)$.

5. $C$ outputs $1$ iff $x_1=0$ and $x_2=1$. In $\varphi$, the clauses of step 2 force $g_1=\neg x_1$, those of step 3 force $g_2=g_1\wedge x_2$, and step 4 forces $g_2=1$. Together they give $g_1=1$, $x_1=0$, $x_2=1$: the same unique satisfying input, extended by the gate values $g_1=g_2=1$.

:::
