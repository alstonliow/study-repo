<!-- Added 2026-12-09: examples after Sipser 3e (Example 1.33, Example 1.35 and Example 1.41) in our own words. -->

::: {#exm-nfa-unary-two-or-three .example name="Multiples of 2 or of 3 with epsilon arrows" level="easy"}

*Problem:* Give an NFA (@def-nfa) over $\{0\}$ for $L=\{0^k: k \text{ is a multiple of } 2 \text{ or of } 3\}$ and decide $0^3$ and $0^5$.

*Solution:*

1. Run a cycle of length $2$ and a cycle of length $3$ side by side. The start state $s$ has $\varepsilon$-arrows to $a_1$ (on the $2$-cycle $a_1,a_2$) and to $b_1$ (on the $3$-cycle $b_1,b_2,b_3$). The accept states are $a_1$ and $b_1$: being back at the start of a cycle means the number of $0$'s read is a multiple of its length.

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[state] (s) at (0,0) {$s$};
\node[accept state] (a1) at (2.8,1.6) {$a_1$};
\node[state] (a2) at (5.6,1.6) {$a_2$};
\node[accept state] (b1) at (2.8,-1.2) {$b_1$};
\node[state] (b2) at (5.6,-1.2) {$b_2$};
\node[state] (b3) at (4.2,-3.0) {$b_3$};
\draw[start] (s.west) -- ++(-0.7,0);
\draw (s) edge[trans] node[edge label] {$\varepsilon$} (a1);
\draw (s) edge[trans] node[edge label] {$\varepsilon$} (b1);
\draw (a1) edge[trans, bend left=20] node[edge label] {0} (a2);
\draw (a2) edge[trans, bend left=20] node[edge label] {0} (a1);
\draw (b1) edge[trans] node[edge label] {0} (b2);
\draw (b2) edge[trans] node[edge label] {0} (b3);
\draw (b3) edge[trans] node[edge label] {0} (b1);
\end{tikzpicture}
\end{center}
```

2. On $0^3$ the machine first moves for free to $a_1$ or $b_1$, then reads three $0$'s. The $a$-branch visits $a_1,a_2,a_1,a_2$ and ends in $a_2$, which does not accept. The $b$-branch visits $b_1,b_2,b_3,b_1$ and ends in the accept state $b_1$. One accepting branch suffices, so $0^3\in L$.

3. On $0^5$ the $a$-branch ends in $a_2$ (odd number of steps), and the $b$-branch ends in $b_3$ ($5\equiv2\pmod3$). Both branches reject, so $0^5\notin L$. The same reasoning gives $\varepsilon\in L$: with no input read, the machine is already in $a_1$ and $b_1$.

4. A branch ending in $a_1$ means $2\mid k$ and a branch ending in $b_1$ means $3\mid k$, so the machine accepts exactly $L$. A DFA would have to track $k \bmod 6$ and needs the product of the two cycles; the NFA just adds $2+3$ states.

:::

::: {#exm-subset-construction-epsilon .example name="Subset construction for an NFA with an epsilon arrow" level="hard"}

*Problem:* Let $N$ be the NFA over $\{a,b\}$ with states $1,2,3$, start state $1$, accept state $1$, and transitions: $\varepsilon$ from $1$ to $3$; $b$ from $1$ to $2$; $a$ from $2$ to $2$ and to $3$; $b$ from $2$ to $3$; $a$ from $3$ to $1$. Convert it to a DFA by @thm-nfa-dfa-equivalence.

*Solution:*

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[accept state] (1) at (0,0) {$1$};
\node[state] (2) at (3.2,0) {$2$};
\node[state] (3) at (1.6,-2.4) {$3$};
\draw[start] (1.west) -- ++(-0.7,0);
\draw (1) edge[trans] node[edge label] {$b$} (2);
\draw (2) edge[trans, loop above] node[edge label] {$a$} (2);
\draw (2) edge[trans] node[edge label] {$a,b$} (3);
\draw (3) edge[trans, bend left=20] node[edge label] {$a$} (1);
\draw (1) edge[trans, bend left=20] node[edge label] {$\varepsilon$} (3);
\end{tikzpicture}
\end{center}
```

1. Let $E(S)$ be the set of states reachable from $S$ by $\varepsilon$-arrows (including $S$). The DFA start state is $E(\{1\})=\{1,3\}$. Its accept states are the subsets that contain $1$.

2. For a subset $S$ and symbol $c$, the next state is $E\big(\bigcup_{q\in S}\delta(q,c)\big)$. Work out only the subsets that are reached:

| $S$ | on $a$ | on $b$ |
|---|---|---|
| $\{1,3\}$ | $E(\{1\})=\{1,3\}$ | $E(\{2\})=\{2\}$ |
| $\{2\}$ | $E(\{2,3\})=\{2,3\}$ | $E(\{3\})=\{3\}$ |
| $\{2,3\}$ | $E(\{2,3,1\})=\{1,2,3\}$ | $E(\{3\})=\{3\}$ |
| $\{3\}$ | $E(\{1\})=\{1,3\}$ | $\varnothing$ |
| $\{1,2,3\}$ | $E(\{2,3,1\})=\{1,2,3\}$ | $E(\{2,3\})=\{2,3\}$ |
| $\varnothing$ | $\varnothing$ | $\varnothing$ |

3. For instance, from $\{1,3\}$ on $a$: state $1$ has no $a$-arrow and state $3$ goes to $1$, so we get $\{1\}$ and then $\{1,3\}$ by the $\varepsilon$-arrow. No new subsets appear after these six, so the DFA has $6$ of the $8$ possible states, and its accept states are $\{1,3\}$ and $\{1,2,3\}$.

4. Check on $baa$: $\{1,3\}\to\{2\}\to\{2,3\}\to\{1,2,3\}$, accepted. Directly in $N$: $1\xrightarrow{b}2\xrightarrow{a}3\xrightarrow{a}1$. On $b$ the DFA ends in $\{2\}$ and rejects; in $N$ the only branch is in state $2$.

:::
