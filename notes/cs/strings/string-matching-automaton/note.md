---
title: "String-Matching Automaton"
sources: [res-clrs-string-matching, clrs3e-32]
requires: [cs/strings/string-matching, cs/search-trees/tries]
aliases: [cs/algorithm-topics/string-matching-automaton]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-23 from CLRS (3rd edition), Chapter 32, in our own wording; proofs written out in steps. The examples are our own. Split from cs/algorithm-topics/string-matching on 2026-11-25 (one algorithm per note, SPEC §8.6). -->

The naive matcher (@prp-naive-string-matching) forgets how much of the pattern it has already matched. A finite automaton built from the pattern remembers exactly that, and reads each character of the text once. Built on a trie of many patterns, it finds all of them in one pass.

::: {#def-suffix-function .definition name="Suffix function, string-matching automaton"}

The *suffix function* of $P$ is $\sigma(x)=\max\{k:P_k\sqsupset x\}$, the length of the longest prefix of $P$ that is a suffix of $x$. The *string-matching automaton* of $P$ is the DFA (@def-dfa) with states $\{0,1,\dots,m\}$, start state $0$, accept state $m$, and transitions
$$
\delta(q,a)=\sigma(P_qa)
$$
for $0\le q\le m$ and $a\in\Sigma$.

:::

The state records how much of $P$ we are in the middle of matching. Run the DFA on $T$, and report the shift $i-m$ whenever it enters state $m$ after reading $T[i]$.

::: {#lem-suffix-function .lemma name="Suffix-function recursion"}

For every string $x$ and character $a$: if $q=\sigma(x)$, then $\sigma(xa)=\sigma(P_qa)$.

:::

::: {.proof}

1. Let $r=\sigma(xa)$. Since $P_q\sqsupset x$, also $P_qa\sqsupset xa$, so any prefix of $P$ that is a suffix of $P_qa$ is a suffix of $xa$. Hence $\sigma(P_qa)\le r$.

2. Conversely $r\le q+1$: if $r\ge1$, then $P_r\sqsupset xa$ means $P_{r-1}\sqsupset x$, so $r-1\le\sigma(x)=q$.

3. So $P_r$ and $P_qa$ are both suffixes of $xa$, and $|P_r|=r\le q+1=|P_qa|$. The shorter of two suffixes of one string is a suffix of the longer, so $P_r\sqsupset P_qa$, and $r\le\sigma(P_qa)$.

:::

::: {#thm-string-matching-automaton .theorem name="The automaton tracks the longest match"}

After reading $T_i$, the string-matching automaton is in state $\sigma(T_i)$. Hence it enters state $m$ exactly after reading $T[s+m]$ for each valid shift $s$, and it finds all valid shifts in $O(n)$ time once $\delta$ is built.

:::

::: {.proof}

1. By induction on $i$. For $i=0$ the state is $0=\sigma(\varepsilon)$.

2. If the state after $T_i$ is $q=\sigma(T_i)$, then after reading $a=T[i+1]$ it is $\delta(q,a)=\sigma(P_qa)=\sigma(T_ia)=\sigma(T_{i+1})$ by @lem-suffix-function.

3. The state is $m$ exactly when $P\sqsupset T_i$, that is, when $i-m$ is a valid shift.

4. Each character costs one table look-up: $O(n)$ time.

:::

To build $\delta$ from the definition, for every state $q$ and character $a$ start with $k=\min(m,q+1)$ and decrease $k$ until $P_k\sqsupset P_qa$. This costs $O(m^3|\Sigma|)$ time; the prefix function brings it down to $O(m|\Sigma|)$ (@sec-cs-strings-knuth-morris-pratt).

::: {#fig-string-matching-3}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.7cm]
\node[state] (q0) at (0,0) {$0$};
\node[state] (q1) at (1,0) {$1$};
\node[state] (q2) at (2,0) {$2$};
\node[state] (q3) at (3,0) {$3$};
\node[accept state] (q4) at (4,0) {$4$};
\draw[start] (q0.west) -- ++(-0.5,0);
\draw[trans] (q0) -- node[lab, above] {$a$} (q1);
\draw[trans] (q1) -- node[lab, above] {$b$} (q2);
\draw[trans] (q2) -- node[lab, above] {$a$} (q3);
\draw[trans] (q3) -- node[lab, above] {$b$} (q4);
\draw[trans] (q0) to[loop above] node[lab, above] {$b$} (q0);
\draw[trans] (q1) to[loop above] node[lab, above] {$a$} (q1);
\draw[trans] (q2) to[bend left=35] node[lab, below] {$b$} (q0);
\draw[trans] (q3) to[bend left=40] node[lab, below] {$a$} (q1);
\draw[trans] (q4) to[bend right=40] node[lab, above] {$a$} (q3);
\draw[trans] (q4) to[bend left=50] node[lab, below] {$b$} (q0);
\end{tikzpicture}
\end{center}
```

The string-matching automaton of $P=abab$ over $\{a,b\}$. Forward edges extend the match. The others fall back to the longest prefix of $P$ that is still a suffix of what was read: for example from state $4$ ($abab$ read), reading $a$ leaves $ababa$, whose longest such suffix is $aba$, state $3$.

:::

The automaton of a longer pattern, run on a text, is worked in @exm-automaton-ababaca.

## Many patterns: Aho–Corasick

<!-- Added 2026-12-30: the Aho–Corasick automaton, in our own words, proofs written out; run checked by script against direct search. TODO: add a source. -->

Now search $T$ for patterns $P^{(1)},\dots,P^{(k)}$ of total length $L$ at once. Put them all into one trie (@def-trie) and name each node by the string it spells. The state is the longest suffix of the text read so far that is a node. For one pattern the trie is a path, and this is the automaton above.

::: {#def-aho-corasick .definition name="Aho–Corasick automaton"}

For a string $x$, let $\sigma(x)$ be the longest suffix of $x$ that is a node of the trie. The states are the nodes, the start state is the root $\varepsilon$, and $\mathrm{go}(v,a)=\sigma(va)$. For a node $v\ne\varepsilon$, the *link* $\mathrm{link}(v)$ is the longest proper suffix of $v$ that is a node. Further, $\mathrm{end}(v)$ is the number of patterns equal to $v$, and $\mathrm{out}(v)$ the number of patterns that are suffixes of $v$.

:::

::: {#thm-aho-corasick .theorem name="The Aho–Corasick automaton"}

1. After reading $T_i$ the state is $\sigma(T_i)$, and exactly $\mathrm{out}(\sigma(T_i))$ patterns end at position $i$.

2. If $va$ is a node, $\mathrm{go}(v,a)=va$. Otherwise $\mathrm{go}(v,a)=\mathrm{go}(\mathrm{link}(v),a)$, and at the root $\mathrm{go}(\varepsilon,a)=\varepsilon$.

3. If $u=va$ is a node, then $\mathrm{link}(u)=\mathrm{go}(\mathrm{link}(v),a)$ for $v\ne\varepsilon$, and $\mathrm{link}(u)=\varepsilon$ for $v=\varepsilon$.

4. For $v\ne\varepsilon$, $\mathrm{out}(v)=\mathrm{end}(v)+\mathrm{out}(\mathrm{link}(v))$.

:::

::: {.proof}

1. *$\sigma(xa)=\sigma(\sigma(x)a)$.* Let $ua$ be a suffix of $xa$ that is a node. Then $u$ is a suffix of $x$ and a node, since a trie holds every prefix of its nodes. So $u$ is a suffix of $\sigma(x)$, and $ua$ is a suffix of $\sigma(x)a$. Conversely, every suffix of $\sigma(x)a$ is a suffix of $xa$.

2. *The state.* By step 1 and induction on $i$, the state after $T_i$ is $\sigma(T_i)$. A pattern is a node, so it is a suffix of $T_i$ exactly when it is a suffix of $\sigma(T_i)$.

3. *Missing child.* If $va$ is not a node, $\sigma(va)$ is shorter than $va$. If it is not $\varepsilon$, write it as $ua$. Then $u$ is a proper suffix of $v$ and a node, so a suffix of $\mathrm{link}(v)$. Hence $\sigma(va)=\sigma(\mathrm{link}(v)a)$. At the root nothing shorter than $a$ is left but $\varepsilon$.

4. *Links.* The longest *proper* node suffix of $va$ is found by the same argument.

5. *Counts.* A pattern that is a suffix of $v$ is either $v$ itself or a suffix of $\mathrm{link}(v)$.

:::

Each right-hand side uses a node shorter than $v$ or $u$. So a breadth-first search of the trie computes everything. In C++ one array `go[v][a]` first holds the children and is then filled up.

```{=latex}
\begin{algorithm}
\caption{Aho--Corasick: build and count}
\begin{algorithmic}
\INPUT Trie of the patterns with $\mathrm{end}(v)$; text $T$
\STATE queue $\gets$ the root; $\mathrm{out}(\text{root})\gets0$
\WHILE{the queue is not empty}
    \STATE $v\gets$ pop the front of the queue
    \IF{$v\ne$ root}
        \STATE $\mathrm{out}(v)\gets\mathrm{end}(v)+\mathrm{out}(\mathrm{link}(v))$
    \ENDIF
    \FOR{each letter $a\in\Sigma$}
        \STATE $f\gets$ root
        \IF{$v\ne$ root}
            \STATE $f\gets\mathrm{go}(\mathrm{link}(v),a)$
        \ENDIF
        \IF{$v$ has a child $u$ by $a$}
            \STATE $\mathrm{link}(u)\gets f$; $\mathrm{go}(v,a)\gets u$; push $u$
        \ELSE
            \STATE $\mathrm{go}(v,a)\gets f$
        \ENDIF
    \ENDFOR
\ENDWHILE
\STATE $q\gets$ root; $\mathrm{total}\gets0$; $\mathrm{vis}\gets0$
\FOR{each letter $c$ of $T$}
    \STATE $q\gets\mathrm{go}(q,c)$; $\mathrm{vis}(q)\gets\mathrm{vis}(q)+1$
    \STATE $\mathrm{total}\gets\mathrm{total}+\mathrm{out}(q)$
\ENDFOR
\FOR{each $v\ne$ root, in reverse queue order}
    \STATE add $\mathrm{vis}(v)$ to $\mathrm{vis}(\mathrm{link}(v))$
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

Building takes $O(L|\Sigma|)$ time and the text $O(|T|)$. Here `total` counts all occurrences of all patterns. For each pattern separately, use `vis`: a node $w$ is a suffix of $T_i$ exactly when the chain of links from the state after $T_i$ passes through $w$. So after the last loop, $\mathrm{vis}(w)$ is the number of occurrences of $w$. A small run is in @exm-string-matching-automaton-aho.
