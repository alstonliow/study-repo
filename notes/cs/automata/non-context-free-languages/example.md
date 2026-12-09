<!-- Added 2026-12-09: examples after Sipser 3e (Example 2.37) in our own words. -->

::: {#exm-increasing-counts-not-cf .example name="Nondecreasing numbers of a, b, c" level="hard"}

*Problem:* Show that $C=\{a^ib^jc^k: 0\le i\le j\le k\}$ is not context-free.

*Solution:*

1. Suppose $C$ is context-free with pumping length $p$ (@thm-pumping-lemma-cfl), and take $s=a^pb^pc^p\in C$. Let $s=uvxyz$ with $|vxy|\le p$, $|vy|>0$ and $uv^ixy^iz\in C$ for all $i\ge0$.

2. Let $\alpha,\beta,\gamma$ be the numbers of $a$'s, $b$'s and $c$'s in $vy$. They are not all $0$. The string $vxy$ has length at most $p$, so it cannot contain both an $a$ and a $c$ (a whole block $b^p$ lies between them); hence $\alpha=0$ or $\gamma=0$.

3. The string $uv^ixy^iz$ has $p+(i-1)\alpha$ $a$'s, $p+(i-1)\beta$ $b$'s and $p+(i-1)\gamma$ $c$'s. If it is in $C$, these counts satisfy $a\text{-count}\le b\text{-count}\le c\text{-count}$ (if the symbols are out of order it is not in $C$ at all, and we are done). Three cases:

    a. $\alpha>0$ (so $\gamma=0$). Pump up, $i=2$: there are $p+\alpha$ $a$'s and $p$ $c$'s, more $a$'s than $c$'s.
    b. $\alpha=0$ and $\gamma>0$. Pump down, $i=0$: there are $p$ $a$'s and $p-\gamma<p$ $c$'s, fewer $c$'s than $a$'s.
    c. $\alpha=\gamma=0$, so $\beta>0$. Pump down, $i=0$: there are $p$ $a$'s and $p-\beta<p$ $b$'s, fewer $b$'s than $a$'s.

4. In each case a pumped string is outside $C$, a contradiction. So $C$ is not context-free.

5. Pumping up alone is not enough: with $vy=c$ the string $uv^2xy^2z$ has more $c$'s and stays in $C$. The language $\{a^kb^kc^k\}$ needs only pumping up (@exm-anbncn-not-cf); here the inequalities forbid it, which is why case b and case c pump down.

:::

::: {#exm-crossing-dependencies-not-cf .example name="Crossing dependencies" level="medium"}

*Problem:* Show that $E=\{a^ib^jc^id^j: i,j\ge0\}$ is not context-free.

*Solution:*

1. Suppose $E$ is context-free with pumping length $p\ge1$ and take $s=a^pb^pc^pd^p\in E$, with a split $s=uvxyz$ as in @thm-pumping-lemma-cfl.

2. Since $|vxy|\le p$ and each block has length $p$, the string $vxy$ meets at most two blocks, and these are adjacent. So $vy$ cannot contain both $a$ and $c$, nor both $b$ and $d$, and $vy$ is not empty.

3. Let $\alpha,\beta,\gamma,\delta$ be the numbers of $a$'s, $b$'s, $c$'s and $d$'s in $vy$. A string $a^{p'}b^{q'}c^{r'}d^{t'}$ lies in $E$ only if $p'=r'$ and $q'=t'$. Consider $uv^2xy^2z$, whose counts are $p+\alpha$, $p+\beta$, $p+\gamma$, $p+\delta$. If it is not of the form $a^*b^*c^*d^*$, it is outside $E$ already.

4. Some count among $\alpha,\beta,\gamma,\delta$ is positive. If $\alpha>0$ then $\gamma=0$, so $p+\alpha\ne p+\gamma$; if $\gamma>0$ then $\alpha=0$, the same; and symmetrically for $\beta$ and $\delta$. In every case one of the two equalities fails.

5. So $uv^2xy^2z\notin E$, contradicting the pumping lemma, and $E$ is not context-free. The two matchings $a$ with $c$ and $b$ with $d$ cross, while a stack (or the nesting of a grammar) can only match symbols in a nested way, as in $\{a^ib^jc^jd^i\}$, which is context-free.

:::
