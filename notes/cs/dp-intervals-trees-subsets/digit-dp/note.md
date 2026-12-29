---
title: "Digit DP"
sources: []
requires: [cs/algorithm-design/subproblem-design]
aliases: [cs/algorithm-design/digit-dp]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 for the CSES problem Counting Numbers, in our own wording. TODO: add a source. -->

<!-- 2026-12-28: the memo by the number of digits left (shared by all bounds), count and sum, digit sets, remainders, other bases and F(-1)=0 added, in our own words; values checked against direct counting. -->

How many integers in $[a,b]$ have some property of their decimal digits (no two equal adjacent digits, digit sum divisible by $7$, ...)? When the range is huge ($b\sim10^{18}$), count digit by digit.

::: {#def-digit-dp .definition name="Digit dynamic program"}

For an upper bound $N=d_1d_2\dots d_L$ (decimal digits) count the integers $0\le x\le N$ with the property by choosing the digits of $x$ from the left, padded to $L$ digits with leading zeros. A state is $(i,\text{tight},\text{rest})$:

- $i$ is the number of digits already chosen;
- $\text{tight}$ says whether the chosen digits equal $d_1\dots d_i$, so the next digit is at most $d_{i+1}$ (otherwise any digit $0..9$ is allowed);
- $\text{rest}$ is whatever the property needs to remember (the previous digit, the digit sum modulo $7$, whether a nonzero digit has appeared yet).

Let $F(i,\text{tight},\text{rest})$ be the number of ways to choose the remaining digits.

:::

::: {#thm-digit-dp .theorem name="Digit DP"}

The recurrence $F(L,\cdot,\text{rest})=[\text{rest is accepted}]$ and

$$
F(i,t,r)=\sum_{c=0}^{u}F\bigl(i+1,\; t\wedge(c=u),\; \delta(r,c)\bigr),\qquad u=\begin{cases}d_{i+1}&t\\9&\text{otherwise,}\end{cases}
$$

where $\delta$ updates the memory with the chosen digit $c$ (and rejects invalid choices, contributing $0$), gives the number $F(0,\text{true},r_0)$ of integers in $[0,N]$ with the property. The number of states is $L\cdot 2\cdot|\text{rest}|$, each with $10$ transitions. With $F_N$ the number for the bound $N$ and $F_{-1}=0$, the count for $[a,b]$ is $F_b-F_{a-1}$.

:::

::: {.proof}

1. *Bijection.* Padded strings of length $L$ correspond to the integers in $[0,10^L-1]$. A string is $\le N$ iff at the first position where it differs from $N$ its digit is smaller, which is exactly the case where the tight flag is dropped; as long as the flag holds the next digit is at most $d_{i+1}$.

2. *Correct state.* The future choices and the final verdict depend on the prefix only through $(i,t,r)$, so $F$ is well defined and the recurrence sums over the possible next digits.

3. *Leading zeros.* If the property must ignore leading zeros (for example "no two equal adjacent digits" would otherwise reject $00$), keep a flag in $r$ saying whether a nonzero digit has been placed and do not update the memory while it is false.

4. *Difference.* The numbers in $[a,b]$ are those in $[0,b]$ but not in $[0,a-1]$.

:::

::: {#exm-digit-dp-1 .example name="No equal adjacent digits up to 25"}

Count the $0\le x\le25$ with no two equal adjacent digits. Of the $26$ numbers exactly $11$ and $22$ are bad, so the answer is $24$. The DP finds this without listing: the first digit $0$ or $1$ drops the tight flag and allows any second digit except the first digit itself, and the first digit $2$ keeps the flag, so the second digit is at most $5$ and not $2$.

:::

::: {#fig-digit-dp-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (a) at (0,0) {tight, $d=2$};
\node[box] (b) at (3,0.8) {$c=0,1$: free};
\node[hl box] (c) at (3,-0.8) {$c=2$: tight};
\draw[->] (a) -- (b); \draw[->] (a) -- (c);
\node[box] (d) at (6.4,-0.8) {$c\le5$};
\draw[->] (c) -- (d);
\end{tikzpicture}
\end{center}
```

@exm-digit-dp-1: for $N=25$ the first digit $0$ or $1$ drops the tight flag (all second digits are allowed), the first digit $2$ keeps it (second digit at most $5$).

:::

```{=latex}
\begin{algorithm}
\caption{Digit DP: no equal adjacent digits}
\begin{algorithmic}
\INPUT The digits $d_1\dots d_L$ of $N$
\OUTPUT The number of $0\le x\le N$ with no two equal adjacent digits
\PROCEDURE{Count}{$i,t,p$}
    \IF{$i=L$}
        \RETURN $1$
    \ENDIF
    \IF{$M(i,t,p)$ is stored}
        \RETURN $M(i,t,p)$
    \ENDIF
    \STATE $u\gets d_{i+1}$ if $t$, else $9$; $r\gets0$
    \FOR{$c=0$ to $u$}
        \IF{$c\ne p$}
            \STATE $p'\gets c$, or none for a leading $0$
            \STATE $r\gets r+$ \CALL{Count}{$i+1,t\wedge c=u,p'$}
        \ENDIF
    \ENDFOR
    \STATE $M(i,t,p)\gets r$
    \RETURN $r$
\ENDPROCEDURE
\RETURN \CALL{Count}{$0,\text{true},\text{none}$}
\end{algorithmic}
\end{algorithm}
```

::: {#fig-digit-dp-2 .animation}
The calls of the digit DP for $N=25$ as a tree: the root with the first digit $0$, $1$ or $2$, and under each of those the second digit, tried on a strip of the digits $0$ to $9$.
:::

## Many bounds: count the digits still to choose

A state that is not tight does not depend on $N$. Name it by the number $k$ of digits *still to choose*, and its value serves every bound: with many queries, or with $F_b-F_{a-1}$, the memo is filled once and never cleared. The tight states need no memo, since they lie on one path, along the digits of $N$.

::: {#prp-digit-dp-free-states .proposition name="Splitting at the first smaller digit"}

Let $r_0$ be the start memory, $r_i=\delta(r_{i-1},d_i)$, and let $\mathrm{Free}(k,r)$ count the accepted ways to choose $k$ more digits from memory $r$. Then $F_N$ is the sum of $\mathrm{Free}(L-i,\delta(r_{i-1},c))$ over all positions $i$ and digits $c<d_i$, plus $1$ if $r_L$ is accepted. Choices that $\delta$ rejects count $0$, together with everything after them.

:::

::: {.proof}

A number $x<N$ has a first position $i$ where its digit $c$ is smaller than $d_i$. Before it the digits are those of $N$, and after it all $L-i$ digits are free. So each $x<N$ is counted in exactly one term, and the last $1$ is for $x=N$.

:::

The same walk gives the *sum* of the accepted numbers, if $\mathrm{Free}$ returns the pair (count, sum of the values of the $k$ digits).

```{=latex}
\begin{algorithm}
\caption{Count and sum with a shared memo}
\begin{algorithmic}
\INPUT Digits $d_1\dots d_L$ of $N$, memory $r_0$, update $\delta$
\OUTPUT Count and sum of the accepted $x$ with $0\le x\le N$
\PROCEDURE{Free}{$k,r$}
    \IF{$k=0$}
        \RETURN $(1,0)$ if $r$ is accepted, else $(0,0)$
    \ENDIF
    \IF{$M(k,r)$ is not stored}
        \STATE $n\gets0$; $s\gets0$
        \FOR{$c=0$ to $9$ with $\delta(r,c)$ not rejected}
            \STATE $(n',s')\gets$ \CALL{Free}{$k-1,\delta(r,c)$}
            \STATE $n\gets n+n'$; $s\gets s+s'+c\cdot10^{k-1}\cdot n'$
        \ENDFOR
        \STATE $M(k,r)\gets(n,s)$
    \ENDIF
    \RETURN $M(k,r)$
\ENDPROCEDURE
\STATE $r\gets r_0$; $h\gets0$; $n\gets0$; $s\gets0$ \COMMENT{$h$: digits of $N$ so far}
\FOR{$i=1$ \TO $L$}
    \FOR{$c=0$ to $d_i-1$ with $\delta(r,c)$ not rejected}
        \STATE $(n',s')\gets$ \CALL{Free}{$L-i,\delta(r,c)$}
        \STATE $n\gets n+n'$; $s\gets s+s'+(10h+c)\cdot10^{L-i}\cdot n'$
    \ENDFOR
    \IF{$\delta(r,d_i)$ is rejected}
        \RETURN $(n,s)$
    \ENDIF
    \STATE $r\gets\delta(r,d_i)$; $h\gets10h+d_i$
\ENDFOR
\IF{$r$ is accepted}
    \STATE $n\gets n+1$; $s\gets s+N$
\ENDIF
\RETURN $(n,s)$
\end{algorithmic}
\end{algorithm}
```

What the memory holds depends on the property:

- *Which digits were used:* a $10$-bit mask. While it is empty, a digit $0$ leaves it empty, so leading zeros do not count.
- *Digit sum:* the sum itself, or its remainder if only that matters.
- *Divisible by $m$:* the value so far mod $m$, updated by $r\gets(10r+c)\bmod m$.
- *Base $B$:* the same program with digits $0..B-1$ and powers of $B$.

Under a modulus, keep $h$, the powers of $10$, $n$ and $s$ reduced, and reduce after every single multiplication. Add the modulus before reducing a difference $F_b-F_{a-1}$. If $a$ is given as a string of thousands of digits, do not subtract $1$: the count is $F_b-F_a$, plus $1$ if $a$ itself is accepted.

@exm-digit-dp-sum runs the walk for $N=253$ and a digit sum divisible by $5$.
