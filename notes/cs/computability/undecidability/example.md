<!-- Added 2026-12-09: examples after Sipser 3e (Example 4.13, Example 4.15) in our own words, plus one own example. -->

::: {#exm-even-numbers-same-size .example name="The even numbers are as many as all numbers" level="easy"}

*Problem:* Show that $\mathbb N=\{1,2,3,\dots\}$ and $E=\{2,4,6,\dots\}$ have the same size in the sense of one-to-one correspondence, although $E\subsetneq\mathbb N$.

*Solution:*

1. Define $f:\mathbb N\to E$ by $f(n)=2n$.

2. $f$ is one-to-one: $2m=2n$ implies $m=n$.

3. $f$ is onto: every even number $e$ equals $f(e/2)$ with $e/2\in\mathbb N$.

4. So $f$ pairs $1,2,3,\dots$ with $2,4,6,\dots$ and $E$ is countable. The proper-subset relation does not decide size for infinite sets, which is why enumeration arguments such as the one for @thm-atm-undecidable compare lists, not inclusion.

:::

::: {#exm-rationals-countable .example name="The positive rationals can be listed" level="medium"}

*Problem:* Show that $\mathbb Q^+=\{m/n: m,n\in\mathbb N\}$ is countable.

*Solution:*

1. Arrange the fractions in an infinite table whose row $n$ and column $m$ hold $m/n$.

2. Walk through the table along the finite diagonals $m+n=2,3,4,\dots$. The diagonal with $m+n=s$ has $s-1$ entries, so each diagonal is finite and every entry lies on exactly one of them.

3. Write down the entries in this order, skipping a fraction equal to one already listed: $1/1$; then $2/1,\ 1/2$; then $3/1,\ 2/2\ (\text{skip}),\ 1/3$; then $4/1,\ 3/2,\ 2/3,\ 1/4$; and so on. The list begins $1,\,2,\,\tfrac12,\,3,\,\tfrac13,\,4,\,\tfrac32,\,\tfrac23,\,\tfrac14,\dots$

4. Every positive rational $m/n$ appears (at the latest on diagonal $m+n$), and appears once. Pairing the $k$-th listed number with $k$ is a correspondence with $\mathbb N$.

5. A walk row by row instead would never leave the first row, which is why the diagonals are needed. The same idea lets a TM run infinitely many computations "in parallel", as in @thm-ntm-equivalent.

:::

::: {#exm-language-characteristic-sequence .example name="Languages as binary sequences, and a diagonal language" level="medium"}

*Problem:* List the strings of $\{0,1\}^*$ as $s_1=\varepsilon,s_2=0,s_3=1,s_4=00,s_5=01,\dots$ (length first, then lexicographic). Encode a language by its characteristic sequence and use diagonalization to build a language missing from a given list.

*Solution:*

1. The characteristic sequence of $L$ has $i$-th bit $1$ iff $s_i\in L$. For $L_1=\{\text{strings of even length}\}$ the first bits are $1,0,0,1,1,1,1,\dots$ (as $s_1=\varepsilon$ has length $0$, $s_2,s_3$ have length $1$, and $s_4,\dots,s_7$ length $2$).

2. Suppose the languages $L_1,L_2,L_3,L_4,\dots$ have these sequences (first four bits shown): $L_1\colon 1001$, $L_2\colon 0110$, $L_3\colon 1111$, $L_4\colon 0000$.

3. Define $D$ by: $s_i\in D$ iff $s_i\notin L_i$. The diagonal bits are $1,1,1,0$, so $D$ has bits $0,0,0,1,\dots$ for $s_1,\dots,s_4$.

4. $D$ differs from $L_i$ at the string $s_i$ for every $i$, so $D$ is not on the list. Hence no list of languages is complete: the set of languages is uncountable, whereas the set of TMs (strings over a finite alphabet) is countable, and some language has no TM (@prp-most-problems-undecidable).

5. The proof of @thm-atm-undecidable carries out the same flip with $L_i=L(M_i)$ and the question "does $M_i$ accept $\langle M_i\rangle$?", where the diagonal language is decided by the assumed decider.

:::
