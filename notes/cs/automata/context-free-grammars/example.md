<!-- Added 2026-12-09: examples after Sipser 3e (Example 2.45, Example 2.10) in our own words. -->

::: {#exm-cfg-union-of-two-languages .example name="A grammar for a union of two languages" level="easy"}

*Problem:* Give a CFG (@def-cfg) for $L=\{a^mb^m: m\ge1\}\cup\{a^mb^{2m}: m\ge1\}$.

*Solution:*

1. Write a grammar for each part and add a new start variable $R$ with $R\to S\mid T$:

$$
R\to S\mid T,\qquad S\to aSb\mid ab,\qquad T\to aTbb\mid abb .
$$

2. Each use of $S\to aSb$ adds one $a$ and one $b$ around the middle, so after $m-1$ uses followed by $S\to ab$ we get $S\overset{*}{\Rightarrow}a^mb^m$. In the same way $T\overset{*}{\Rightarrow}a^mb^{2m}$.

3. Example: $R\Rightarrow S\Rightarrow aSb\Rightarrow aaSbb\Rightarrow aaabbb$ and $R\Rightarrow T\Rightarrow aTbb\Rightarrow aaTbbbb\Rightarrow aaabbbbbb$.

4. Every derivation starts with $R\to S$ or $R\to T$ and then stays inside one part. So $L(G)$ is exactly the union.

5. Because $m\ge1$, a string $a^mb^m$ is never of the form $a^nb^{2n}$. So the choice at the first step is determined by the number of $b$'s and every string has one parse tree: the grammar is unambiguous (@def-ambiguous-grammar).

:::

::: {#exm-cnf-conversion-worked .example name="Converting a grammar to Chomsky normal form" level="hard"}

*Problem:* Convert the grammar $S\to ASA\mid aB$, $A\to B\mid S$, $B\to b\mid\varepsilon$ to Chomsky normal form (@def-chomsky-normal-form), following the steps of @thm-chomsky-normal-form.

*Solution:*

1. *New start.* Add $S_0\to S$.

2. *Remove $B\to\varepsilon$.* The right sides containing $B$ are $aB$ and (in $A\to B$) $B$. Add $S\to a$ and $A\to\varepsilon$, and delete $B\to\varepsilon$. Now $B\to b$ only.

3. *Remove $A\to\varepsilon$.* The right side $ASA$ contains $A$ twice, so add the copies with one or both deleted: $S\to SA$, $S\to AS$, $S\to S$. The last one is a useless unit rule and is dropped. The rules are now
$$
S_0\to S,\quad S\to ASA\mid aB\mid a\mid SA\mid AS,\quad A\to B\mid S,\quad B\to b .
$$

4. *Remove unit rules.* Remove $S_0\to S$ by giving $S_0$ all right sides of $S$. Remove $A\to B$ by adding $A\to b$. Remove $A\to S$ by giving $A$ all right sides of $S$:
$$
\begin{aligned}
S_0,\ S&\to ASA\mid aB\mid a\mid SA\mid AS,\\
A&\to b\mid ASA\mid aB\mid a\mid SA\mid AS,\\
B&\to b .
\end{aligned}
$$

5. *Shorten and convert.* Replace $ASA$ by $AA_1$ with $A_1\to SA$, and $aB$ by $U_aB$ with $U_a\to a$. The result, in Chomsky normal form:
$$
\begin{aligned}
S_0,\ S&\to AA_1\mid U_aB\mid a\mid SA\mid AS,\\
A&\to b\mid AA_1\mid U_aB\mid a\mid SA\mid AS,\\
A_1&\to SA,\qquad U_a\to a,\qquad B\to b .
\end{aligned}
$$

6. Check on $ab$: in the original, $S\Rightarrow aB\Rightarrow ab$; in the new grammar, $S_0\Rightarrow U_aB\Rightarrow aB\Rightarrow ab$, which takes $2|w|-1=3$ steps, as the theorem says. The string $a$ is derived by $S_0\to a$, matching $S\Rightarrow aB\Rightarrow a$.

:::
