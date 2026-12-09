<!-- Added 2026-12-09: examples after Sipser 3e (Example 2.16, Example 2.25) in our own words. -->

::: {#exm-pda-equal-a-b-or-c .example name="A PDA that guesses which count to match" level="hard"}

*Problem:* Build a PDA (@def-pda) for $L=\{a^ib^jc^k: i,j,k\ge0,\ i=j \text{ or } i=k\}$.

*Solution:*

1. Both parts begin the same way: push a marker $\$$ and push one $a$ on the stack for each $a$ read. Then the machine does not yet know whether to compare the $a$'s with the $b$'s or with the $c$'s, so it guesses by nondeterminism.

2. Branch for $i=j$: read each $b$ and pop an $a$. When the marker $\$$ is on top, pop it, and then read any number of $c$'s without touching the stack.

3. Branch for $i=k$: first read any number of $b$'s without touching the stack, then read each $c$ and pop an $a$. When $\$$ is on top, pop it and accept.

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[state] (1) at (0,0) {$q_1$};
\node[state] (2) at (3,0) {$q_2$};
\node[state] (3) at (6,1.6) {$q_3$};
\node[accept state] (4) at (9.2,1.6) {$q_4$};
\node[state] (5) at (6,-1.6) {$q_5$};
\node[state] (6) at (9.2,-1.6) {$q_6$};
\node[accept state] (7) at (12.4,-1.6) {$q_7$};
\draw[start] (1.west) -- ++(-0.6,0);
\draw (1) edge[trans] node[edge label] {$\varepsilon,\varepsilon\to\$$} (2);
\draw (2) edge[trans, loop above] node[edge label] {$a,\varepsilon\to a$} (2);
\draw (2) edge[trans] node[edge label, above left] {$\varepsilon,\varepsilon\to\varepsilon$} (3);
\draw (2) edge[trans] node[edge label, below left] {$\varepsilon,\varepsilon\to\varepsilon$} (5);
\draw (3) edge[trans, loop above] node[edge label] {$b,a\to\varepsilon$} (3);
\draw (3) edge[trans] node[edge label] {$\varepsilon,\$\to\varepsilon$} (4);
\draw (4) edge[trans, loop above] node[edge label] {$c,\varepsilon\to\varepsilon$} (4);
\draw (5) edge[trans, loop below] node[edge label] {$b,\varepsilon\to\varepsilon$} (5);
\draw (5) edge[trans] node[edge label] {$\varepsilon,\varepsilon\to\varepsilon$} (6);
\draw (6) edge[trans, loop below] node[edge label] {$c,a\to\varepsilon$} (6);
\draw (6) edge[trans] node[edge label] {$\varepsilon,\$\to\varepsilon$} (7);
\end{tikzpicture}
\end{center}
```

4. Trace on $aabcc$ ($i=k=2$, $j=1$). Push $\$$, read $a,a$ (stack $aa\$$), and guess the lower branch. The $b$ is read in $q_5$ and the machine moves to $q_6$; the two $c$'s pop both $a$'s; $\$$ is popped and the input is used up in the accept state $q_7$. The upper branch dies on this input: after one $b$ the stack is $a\$$, and the $c$ cannot be read in $q_3$.

5. Trace on $aabbc$ ($i=j=2$): the upper branch pops both $a$'s with the $b$'s, pops $\$$ and then reads $c$ in $q_4$, accepting. On $aabc$ both branches fail: the upper one has an $a$ left on the stack when $c$ arrives, the lower one has $a$ on the stack but only one $c$, so it cannot reach $\$$ before the input ends.

6. Every accepting branch of the upper part matches $i=j$ and every one of the lower part matches $i=k$, so the machine recognizes exactly $L$. The guess is needed because the stored $a$'s are popped while they are compared, so they can be compared with only one of the two blocks.

:::

::: {#exm-cfg-to-pda-trace .example name="Running the grammar-to-PDA construction" level="medium"}

*Problem:* Apply @thm-cfg-to-pda to $S\to aTb\mid b$, $T\to Ta\mid\varepsilon$, and run the resulting PDA on $aab$ and on $ba$.

*Solution:*

1. The grammar generates $a^*b$: $T$ generates $a^*$ (each use of $T\to Ta$ adds an $a$), so $S\to aTb$ gives $a\,a^*\,b$ and $S\to b$ gives $b$.

2. The PDA pushes $\$$ and $S$, and then repeats according to the top of the stack. The stack is written with the top on the left; "input" is the part read so far.

| step | input | stack | action |
|---|---|---|---|
| 1 | | $S\$$ | start: push $\$$, then $S$ |
| 2 | | $aTb\$$ | guess $S\to aTb$ (leftmost symbol $a$ on top) |
| 3 | $a$ | $Tb\$$ | top is a terminal: read $a$, match, pop |
| 4 | $a$ | $Tab\$$ | guess $T\to Ta$ |
| 5 | $a$ | $ab\$$ | guess $T\to\varepsilon$ |
| 6 | $aa$ | $b\$$ | read $a$, match, pop |
| 7 | $aab$ | $\$$ | read $b$, match, pop |
| 8 | $aab$ | | $\$$ on top and input used up: pop and accept |

3. The sequence of guesses $S\to aTb$, $T\to Ta$, $T\to\varepsilon$ is the leftmost derivation $S\Rightarrow aTb\Rightarrow aTab\Rightarrow aab$. At each moment the input read, followed by the stack contents, is the current sentential form: after step 5 it is the $a$ read followed by the stack $ab$, which is $aab$.

4. On $ba$: the guess $S\to b$ matches the $b$, leaving $\$$ on top with the input $a$ not read, so this branch dies. With the guess $S\to aTb$ the terminal $a$ on top does not match the first input symbol $b$, and that branch dies too. No branch accepts, so $ba\notin L$.

:::
