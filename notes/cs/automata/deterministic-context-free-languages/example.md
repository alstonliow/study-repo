<!-- Added 2026-12-09: examples after Sipser 3e (Example 2.40, 2.45, 2.46), in our own words. -->

::: {#exm-dpda-0n1n .example name="A DPDA for $0^k1^k$" level="easy"}

*Problem:* Give a DPDA (@def-dpda) for $\{0^k1^k:k\ge0\}$.

*Solution:*

1. Take the PDA of @exm-pda-0n1n: $q_1\xrightarrow{\varepsilon,\varepsilon\to\$}q_2$, a loop $0,\varepsilon\to0$ at $q_2$, $1,0\to\varepsilon$ from $q_2$ to $q_3$, a loop $1,0\to\varepsilon$ at $q_3$, and $q_3\xrightarrow{\varepsilon,\$\to\varepsilon}q_4$. It is already almost deterministic: in each state at most one transition applies to a given (input, top) pair.

2. Check the condition of @def-dpda state by state. At $q_1$ the only move is $\delta(q_1,\varepsilon,\varepsilon)$, so exactly one entry is nonempty for every $a$ and $x$. At $q_2$ the push loop is $\delta(q_2,0,\varepsilon)$ and the pop is $\delta(q_2,1,0)$; for input $0$ only the first applies, for input $1$ with top $0$ only the second, and for input $1$ with top $\$$ none does. At $q_3$ the moves are $\delta(q_3,1,0)$ and $\delta(q_3,\varepsilon,\$)$; with top $\$$ only the $\varepsilon$-move applies, with top $0$ and input $1$ only the pop, and with top $0$ and input $0$ none does. At $q_4$ no move exists.

3. Add a dead state $q_d\notin F$ with $\delta(q_d,a,\varepsilon)=(q_d,\varepsilon)$ for $a\in\{0,1\}$, and fill the three gaps found in step 2: $\delta(q_2,1,\$)=\delta(q_3,0,0)=(q_d,\varepsilon)$ and $\delta(q_4,a,\varepsilon)=(q_d,\varepsilon)$. Now exactly one entry is nonempty in every situation, the accept states stay $q_1$ and $q_4$, and a string outside $\{0^k1^k\}$ either ends in $q_2$ or $q_3$ or is read to the end in $q_d$.

Hence $\{0^k1^k\}$ is a DCFL.

:::

::: {#exm-handles-dcfg .example name="Handles in two similar grammars" level="medium"}

*Problem:* Let $G_1$: $R\to S\mid T$, $S\to aSb\mid ab$, $T\to aTbb\mid abb$, and $G_2$: $R\to1S\mid2T$ with the same $S,T$. Find the handles of the valid strings $aaabbb$ and $aaabbbbbb$ in $G_1$ and decide which grammar is deterministic (@def-dcfg).

*Solution:*

1. Leftmost reductions in $G_1$: $aaabbb\to aaSbb\to aSb\to S\to R$ with first handle $ab$ (rule $S\to ab$), and $aaabbbbbb\to aaTbbbb\to aTbb\to T\to R$ with first handle $abb$ (rule $T\to abb$).

2. The two valid strings share the prefix $aaabb$ followed by a $b$, but the handles are the last two symbols $ab$ in the first and the last three symbols $abb$ in the second: after reading $aaabb$ one cannot tell whether the handle $ab$ already ended or $abb$ will. So the handle of $aaabbb$ is not forced and $G_1$ is not a DCFG. A DPDA faces the same problem: it must decide before the $b$'s whether to match each $a$ with one $b$ or two.

3. In $G_2$ the first symbol, $1$ or $2$, fixes the case, so every handle is determined by the prefix up to it. The valid strings $1aaabbb$ and $2aaabbbbbb$ have forced handles $ab$ and $abb$ respectively, and $G_2$ is a DCFG.

:::
