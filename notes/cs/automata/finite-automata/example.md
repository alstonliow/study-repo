<!-- Added 2026-12-09: examples after Sipser 3e (Example 1.13 and 1.17, Example 1.21, Example 1.24) in our own words. -->

::: {#exm-dfa-running-sum-reset .example name="A running sum modulo 3 with a reset symbol" level="easy"}

*Problem:* Over the alphabet $\Sigma=\{\mathsf R,0,1,2\}$ let $A$ be the language of strings in which the sum of the digits, counted from the last $\mathsf R$ (or from the start if there is none), is divisible by $3$. Give a DFA for $A$ (@def-dfa) and run it on $12\mathsf R21$ and on $221\mathsf R1$.

*Solution:*

1. Only the running sum modulo $3$ matters, so three states $q_0,q_1,q_2$ suffice, where $q_j$ means "the sum since the last reset is $\equiv j$". The start state is $q_0$ (empty sum) and it is the only accept state.

2. A digit $d$ moves $q_j$ to $q_{(j+d)\bmod 3}$, and $\mathsf R$ moves every state to $q_0$:

$$
\delta(q_j,0)=q_j,\qquad \delta(q_j,1)=q_{(j+1)\bmod3},\qquad \delta(q_j,2)=q_{(j+2)\bmod3},\qquad \delta(q_j,\mathsf R)=q_0 .
$$

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[accept state] (0) at (0,0) {$q_0$};
\node[state] (1) at (3,1.8) {$q_1$};
\node[state] (2) at (6,0) {$q_2$};
\draw[start] (0.west) -- ++(-0.7,0);
\draw (0) edge[trans, loop left] node[edge label] {$0,\mathsf R$} (0);
\draw (1) edge[trans, loop above] node[edge label] {0} (1);
\draw (2) edge[trans, loop right] node[edge label] {0} (2);
\draw (0) edge[trans, bend left=15] node[edge label] {1} (1);
\draw (1) edge[trans, bend left=15] node[edge label] {$2,\mathsf R$} (0);
\draw (1) edge[trans, bend left=15] node[edge label] {1} (2);
\draw (2) edge[trans, bend left=15] node[edge label] {2} (1);
\draw (2) edge[trans, bend left=15] node[edge label] {$1,\mathsf R$} (0);
\draw (0) edge[trans, bend left=15] node[edge label] {2} (2);
\end{tikzpicture}
\end{center}
```

3. On $12\mathsf R21$ the states are $q_0\to q_1\to q_0\to q_0\to q_2\to q_0$ (after $1,2,\mathsf R,2,1$). The final state $q_0$ is an accept state, so the string is accepted: the sum after the reset is $2+1=3$.

4. On $221\mathsf R1$ the states are $q_0\to q_2\to q_1\to q_2\to q_0\to q_1$. The last state $q_1$ is not accepting, so the string is rejected: after the reset only the digit $1$ is left.

5. For the same language with "divisible by $i$" in place of "divisible by $3$", take states $q_0,\dots,q_{i-1}$ and $\delta(q_j,d)=q_{(j+d)\bmod i}$. The number of states is a parameter, so this machine is described by a formula, not drawn.

:::

::: {#exm-dfa-contains-pattern .example name="Strings containing 001" level="medium"}

*Problem:* Design a DFA over $\{0,1\}$ for $L=\{w: w \text{ contains } 001 \text{ as a substring}\}$.

*Solution:*

1. Read as the machine would: after each symbol, what must be remembered? Only how much of the pattern $001$ has just been seen at the end of the input, or that it has been found. This gives four states: $s_0$ (no useful suffix), $s_1$ (the input ends in $0$), $s_2$ (it ends in $00$) and $s_3$ (the pattern has occurred).

2. From $s_0$: a $1$ is useless, so stay in $s_0$; a $0$ starts the pattern, so go to $s_1$.

3. From $s_1$: a $0$ gives $00$, so go to $s_2$; a $1$ gives $01$, which is no prefix of $001$, so go back to $s_0$.

4. From $s_2$: a $1$ completes $001$, so go to $s_3$; a further $0$ still leaves the suffix $00$ (the last two symbols), so stay in $s_2$.

5. From $s_3$ every symbol keeps us in $s_3$. Only $s_3$ accepts.

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[state] (0) at (0,0) {$s_0$};
\node[state] (1) at (2.6,0) {$s_1$};
\node[state] (2) at (5.2,0) {$s_2$};
\node[accept state] (3) at (7.8,0) {$s_3$};
\draw[start] (0.west) -- ++(-0.7,0);
\draw (0) edge[trans, loop above] node[edge label] {1} (0);
\draw (0) edge[trans, bend left=25] node[edge label] {0} (1);
\draw (1) edge[trans, bend left=25] node[edge label] {1} (0);
\draw (1) edge[trans] node[edge label] {0} (2);
\draw (2) edge[trans, loop above] node[edge label] {0} (2);
\draw (2) edge[trans] node[edge label] {1} (3);
\draw (3) edge[trans, loop above] node[edge label] {0,1} (3);
\end{tikzpicture}
\end{center}
```

6. Check: $1001$ gives $s_0\to s_0\to s_1\to s_2\to s_3$, accepted; $0100$ gives $s_0\to s_1\to s_0\to s_1\to s_2$, rejected; and $11111110011111$ is accepted because it reaches $s_3$ at the first $1$ after $00$ and stays there.

:::

::: {#exm-regular-operations-words .example name="The regular operations on finite sets of words" level="easy"}

*Problem:* Let $A=\{\text{good},\text{bad}\}$ and $B=\{\text{boy},\text{girl}\}$ be languages over the letters $a,\dots,z$. Write out $A\cup B$, $A\circ B$ and the shortest elements of $A^*$ (@def-regular-operations).

*Solution:*

1. The union is just the four words: $A\cup B=\{\text{good},\text{bad},\text{boy},\text{girl}\}$.

2. The concatenation joins one word of $A$ with one of $B$, in this order. There are $2\cdot2=4$ pairs, and all four joined words differ: $A\circ B=\{\text{goodboy},\text{goodgirl},\text{badboy},\text{badgirl}\}$. The word $\text{boygood}$ is not in it, since $B$ comes second.

3. $A^*$ takes any number $k\ge0$ of words from $A$. For $k=0$ this is $\varepsilon$; for $k=1$, $\text{good}$ and $\text{bad}$; for $k=2$ the four words $\text{goodgood},\text{goodbad},\text{badgood},\text{badbad}$; and so on, $2^k$ words for each $k$.

4. So $A^*$ is infinite although $A$ is finite, and every word of it is a sequence of the two blocks. Contrast the finite sets $A\cup B$ and $A\circ B$: this is why star is the operation that produces infinite regular languages.

:::
