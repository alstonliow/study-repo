<!-- Added 2026-12-09: examples after Sipser 3e (Example 1.53, Example 1.56) in our own words. -->

::: {#exm-regex-describe-languages .example name="Reading and writing regular expressions" level="easy"}

*Problem:* Over $\Sigma=\{0,1\}$, give regular expressions (@def-regular-expression) for (a) the strings in which every $0$ is followed by at least one $1$, (b) the nonempty strings that start and end with the same symbol, and compare (c) $(0\cup\varepsilon)1^*$ with $01^*\cup1^*$.

*Solution:*

1. For (a), a legal string is a run of $1$'s followed by blocks that each begin with a single $0$ and continue with at least one $1$. Write this as $1^*(01^+)^*$, where $1^+=11^*$. A string such as $0011$ is excluded: the first $0$ is followed by a $0$, and cannot be the start of a block $01^+$.

2. For (b), a one-symbol string is a special case, because the first and last symbol coincide: $0\Sigma^*0\cup1\Sigma^*1\cup0\cup1$. The first two terms need two symbols (a first and a last one), so without the terms $0$ and $1$ the expression would miss the strings of length one. The empty string is not described, as required.

3. For (c), $0\cup\varepsilon$ describes $\{0,\varepsilon\}$, so concatenating it with $1^*$ gives either $1^*$ (choose $\varepsilon$) or $01^*$ (choose $0$). Hence $(0\cup\varepsilon)1^*=01^*\cup1^*$.

4. A pitfall of the same kind: $1^*\emptyset=\emptyset$, since concatenating with the empty language leaves no strings at all, whereas $1^*\varepsilon=1^*$.

:::

::: {#exm-regex-to-nfa-star .example name="Building an NFA for (ab ∪ a)*" level="medium"}

*Problem:* Apply the construction of @thm-regex-to-nfa to $(ab\cup a)^*$ over $\{a,b\}$, and find a smaller equivalent NFA.

*Solution:*

1. For the symbols, take one NFA for each occurrence: $p_1\xrightarrow{a}p_2$ and $p_3\xrightarrow{b}p_4$ for $ab$, and $r_1\xrightarrow{a}r_2$ for the second $a$.

2. Concatenation $ab$: an $\varepsilon$-arrow from the accept state $p_2$ to the start state $p_3$. Union $ab\cup a$: a new start state $u_0$ with $\varepsilon$-arrows to $p_1$ and $r_1$, and a new accept state $u_1$ receiving $\varepsilon$-arrows from $p_4$ and $r_2$.

3. Star: a new start state $q_0$ which is also an accept state (so that $\varepsilon$ is accepted) with an $\varepsilon$-arrow to $u_0$, and an $\varepsilon$-arrow from the old accept state $u_1$ back to $u_0$ (to repeat). The accept states are $q_0$ and $u_1$.

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[accept state] (q0) at (0,0) {$q_0$};
\node[state] (u0) at (1.8,0) {$u_0$};
\node[state] (p1) at (3.8,1.2) {$p_1$};
\node[state] (p2) at (5.6,1.2) {$p_2$};
\node[state] (p3) at (7.4,1.2) {$p_3$};
\node[state] (p4) at (9.2,1.2) {$p_4$};
\node[state] (r1) at (3.8,-1.2) {$r_1$};
\node[state] (r2) at (5.6,-1.2) {$r_2$};
\node[accept state] (u1) at (11,0) {$u_1$};
\draw[start] (q0.west) -- ++(-0.7,0);
\draw (q0) edge[trans] node[edge label] {$\varepsilon$} (u0);
\draw (u0) edge[trans] node[edge label] {$\varepsilon$} (p1);
\draw (u0) edge[trans] node[edge label] {$\varepsilon$} (r1);
\draw (p1) edge[trans] node[edge label] {$a$} (p2);
\draw (p2) edge[trans] node[edge label] {$\varepsilon$} (p3);
\draw (p3) edge[trans] node[edge label] {$b$} (p4);
\draw (p4) edge[trans] node[edge label] {$\varepsilon$} (u1);
\draw (r1) edge[trans] node[edge label] {$a$} (r2);
\draw (r2) edge[trans] node[edge label] {$\varepsilon$} (u1);
\draw (u1) edge[trans, bend left=30] node[edge label] {$\varepsilon$} (u0);
\end{tikzpicture}
\end{center}
```

4. Check: $aab$ is read as $a$ through the lower branch to $u_1$, back to $u_0$ by the $\varepsilon$-arrow, and then $ab$ through the upper branch to $u_1$, an accept state. The string $b$ is rejected, since no branch can read $b$ before an $a$.

5. The construction is mechanical and wasteful. The language is the set of concatenations of the blocks $a$ and $ab$, that is, the strings over $\{a,b\}$ that start with $a$ (or are empty) and have no $bb$. Two states are enough: $s$ (start and accept) and $t$, with $s\xrightarrow{a}s$, $s\xrightarrow{a}t$ and $t\xrightarrow{b}s$. The branch that stays in $s$ handles a block $a$; the branch through $t$ handles a block $ab$.

:::
