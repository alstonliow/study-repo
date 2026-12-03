---
title: "CKY Parsing"
sources: [res-slp3-normal-form-for-parsing, res-slp3-cky-parsing]
requires: [ai/constituency-parsing/syntactic-ambiguity]
status: draft
---

<!-- Added 2026-12-03 from Jurafsky and Martin, Speech and Language Processing (3rd ed. draft, Aug 2026), sections 19.4 and 19.6, in our own wording; the toy grammar, the correctness proof and the complexity argument are our own. -->

*Parsing* takes a grammar and a sentence and returns all trees the grammar assigns to the sentence (or just whether there is one: *recognition*). Trying all derivations is hopeless because of ambiguity (@prp-binary-bracketings); the Cocke–Kasami–Younger (CKY) algorithm is a dynamic program over spans that finds all parses in cubic time. It needs the grammar in Chomsky normal form (@def-chomsky-normal-form): every rule is $A\to BC$ or $A\to w$.

::: {#rmk-cnf-for-parsing .remark name="Converting a grammar" uses="thm-chomsky-normal-form"}

@thm-chomsky-normal-form gives a CNF grammar for the same language. For parsing, the conversion must also keep the trees recoverable: a long rule $A\to B\,C\,D$ is split with a new symbol $A\to B\,X$, $X\to C\,D$, and a unit rule $A\to B$ is replaced by copying $B$'s rules to $A$. The extra symbols are marked so that they can be removed again, which turns the binary parse tree back into a tree of the original grammar.

:::

## The algorithm

Number the fenceposts $0,\dots,n$ so that word $x_k$ lies between $k-1$ and $k$; a span $(i,j)$ covers $x_{i+1},\dots,x_j$.

::: {#def-cky-recognition .definition name="CKY chart"}

For a CNF grammar $G$ and a sentence $x_1\dots x_n$, the *chart* has a cell $T[i,j]$ for every $0\le i<j\le n$, holding the set of variables $A$ that derive the words of the span, $A\Rightarrow^*x_{i+1}\cdots x_j$. The sentence is *recognised* iff the start variable is in $T[0,n]$.

:::

::: {#thm-cky .theorem name="CKY parsing"}

The chart is filled by

- $T[k-1,k]=\{A: A\to x_k\in G\}$ for $k=1,\dots,n$,
- for $j-i\ge2$: $T[i,j]=\{A:\ A\to BC\in G,\ B\in T[i,m],\ C\in T[m,j]\ \text{for some } i<m<j\}$.

Filling in order of increasing span length is correct, and costs $O(n^3\,|G|)$ time and $O(n^2)$ cells, where $|G|$ is the number of rules.

:::

::: {.proof}

1. *Correctness, by induction on $j-i$.* For length 1, in CNF a variable derives a single word $x_k$ only through a rule $A\to x_k$, so the base case is the lexicon.

2. For length at least 2 the first step of a derivation of $x_{i+1}\cdots x_j$ from $A$ cannot be a terminal rule and must be $A\to BC$. Then $B$ derives a prefix and $C$ the remaining suffix of the span, both non-empty, so there is a split point $m$ with $i<m<j$ such that $B$ derives $x_{i+1}\cdots x_m$ and $C$ derives $x_{m+1}\cdots x_j$. By induction these are exactly the memberships $B\in T[i,m]$, $C\in T[m,j]$, and the converse holds by combining the two derivations.

3. *Cost.* There are $O(n^2)$ cells, each has up to $n-1$ split points $m$, and for each split every rule is checked once: $O(n^2\cdot n\cdot|G|)$. $\square$

:::

To recover parses, store with each member $A\in T[i,j]$ the pairs (rule, split point $m$) that put it there. Following these *back pointers* from the start variable in $T[0,n]$ enumerates the trees. The exponentially many trees (@prp-binary-bracketings) are stored implicitly in this *packed* chart of size $O(n^2)$, which is why CKY can list ambiguity without time blow-up (extracting all trees still takes time proportional to their number).

```{=latex}
\begin{algorithm}
\caption{CKY recognition}
\begin{algorithmic}
\INPUT CNF grammar $G$, words $x_1,\dots,x_n$
\OUTPUT whether the start variable derives the sentence
\FOR{$k=1$ \textbf{to} $n$}
  \STATE $T[k-1,k]\gets\{A: A\to x_k\in G\}$
\ENDFOR
\FOR{$\ell=2$ \textbf{to} $n$}
  \FOR{$i=0$ \textbf{to} $n-\ell$}
    \STATE $j\gets i+\ell$; $\ T[i,j]\gets\emptyset$
    \FOR{$m=i+1$ \textbf{to} $j-1$}
      \STATE add $A$ to $T[i,j]$ for every $A\to BC\in G$ with $B\in T[i,m]$, $C\in T[m,j]$
    \ENDFOR
  \ENDFOR
\ENDFOR
\RETURN $S\in T[0,n]$
\end{algorithmic}
\end{algorithm}
```

::: {#exm-cky .example name="A four-word sentence"}

CNF grammar: $S\to NP\ VP$, $VP\to V\ NP$, $NP\to Det\ N$, $NP\to\textit{she}$, $V\to\textit{saw}$, $Det\to\textit{the}$, $N\to\textit{dog}$. For "she saw the dog" ($n=4$):

| span | cell | reason |
|---|---|---|
| $(0,1),(1,2),(2,3),(3,4)$ | NP, V, Det, N | lexicon |
| $(0,2)$ | $\emptyset$ | no rule $A\to NP\ V$ |
| $(1,3)$ | $\emptyset$ | no rule $A\to V\ Det$ |
| $(0,3)$ | $\emptyset$ | splits $NP+\emptyset$ and $\emptyset+Det$ give nothing |
| $(2,4)$ | NP | $NP\to Det\ N$ |
| $(1,4)$ | VP | split $m=2$: $V\in T[1,2]$, $NP\in T[2,4]$ |
| $(0,4)$ | S | split $m=1$: $NP\in T[0,1]$, $VP\in T[1,4]$ |

$S\in T[0,4]$, so the sentence is accepted, and the back pointers give its unique tree.

:::

::: {#fig-cky-parsing-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.5cm,y=1.1cm]
\foreach \i/\j/\t in {0/1/NP,1/2/V,2/3/Det,3/4/N,2/4/NP,1/4/VP,0/4/S} {
  \node[box] at ({(\i+\j)/2},{\j-\i}) {\t};
}
\foreach \i/\j in {0/2,1/3,0/3} {
  \node[box, draw=rule, fill=none, text=rule] at ({(\i+\j)/2},{\j-\i}) {$\emptyset$};
}
\foreach \w [count=\k from 0] in {she,saw,the,dog} { \node[lab] at (\k+0.5,-0.2) {\w}; }
\node[tick, anchor=west] at (4.3,4) {span $(0,4)$};
\node[tick, anchor=west] at (4.3,1) {length 1};
\end{tikzpicture}
\end{center}
```

The CKY chart of "she saw the dog": a cell at height $\ell$ covers a span of $\ell$ words

:::
